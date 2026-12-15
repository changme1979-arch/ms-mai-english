const EMPTY_SHA256 = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

export function isS3Configured(env) {
  return Boolean(
    env &&
      typeof env.S3_ENDPOINT === 'string' &&
      env.S3_ENDPOINT.trim() &&
      typeof env.S3_BUCKET === 'string' &&
      env.S3_BUCKET.trim() &&
      typeof env.S3_ACCESS_KEY === 'string' &&
      env.S3_ACCESS_KEY.trim() &&
      typeof env.S3_SECRET_KEY === 'string' &&
      env.S3_SECRET_KEY.trim()
  );
}

function toHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

async function sha256Hex(data) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return toHex(digest);
}

async function hmacSha256(keyBytes, message) {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    typeof keyBytes === 'string' ? new TextEncoder().encode(keyBytes) : keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(message));
  return new Uint8Array(sig);
}

function encodeRfc3986(str) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

function encodeS3KeyPath(key) {
  return String(key || '')
    .split('/')
    .map((seg) => encodeRfc3986(seg))
    .join('/');
}

async function s3SignedFetch(env, method, key, opts = {}) {
  const endpoint = String(env.S3_ENDPOINT).trim().replace(/\/+$/, '');
  const bucket = String(env.S3_BUCKET).trim();
  const region = String(env.S3_REGION || 'us-east-1').trim() || 'us-east-1';
  const accessKey = String(env.S3_ACCESS_KEY).trim();
  const secretKey = String(env.S3_SECRET_KEY).trim();

  const endpointUrl = new URL(endpoint);
  const basePath = endpointUrl.pathname.replace(/\/+$/, '');
  const encodedBucket = encodeRfc3986(bucket);
  const encodedKey = key ? encodeS3KeyPath(key) : '';
  const canonicalUri = encodedKey
    ? `${basePath}/${encodedBucket}/${encodedKey}`
    : `${basePath}/${encodedBucket}`;

  let canonicalQuery = '';
  if (opts.query && typeof opts.query === 'object') {
    const pairs = Object.entries(opts.query)
      .filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]) => [encodeRfc3986(k), encodeRfc3986(String(v))])
      .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
    canonicalQuery = pairs.map(([k, v]) => `${k}=${v}`).join('&');
  }

  const now = new Date();
  const iso = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const amzDate = iso;
  const dateStamp = iso.slice(0, 8);

  const bodyBytes = opts.body instanceof Uint8Array ? opts.body : null;
  const payloadHash = bodyBytes && bodyBytes.byteLength > 0 ? await sha256Hex(bodyBytes) : EMPTY_SHA256;

  const signHeaders = {
    host: endpointUrl.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  if (opts.contentType) {
    signHeaders['content-type'] = String(opts.contentType);
  }

  const sortedNames = Object.keys(signHeaders).sort();
  const canonicalHeaders = sortedNames.map((n) => `${n}:${signHeaders[n]}\n`).join('');
  const signedHeaders = sortedNames.join(';');

  const canonicalRequest = [
    method,
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const scope = `${dateStamp}/${region}/s3/aws4_request`;
  const canonicalHash = await sha256Hex(canonicalRequest);
  const stringToSign = `AWS4-HMAC-SHA256\n${amzDate}\n${scope}\n${canonicalHash}`;

  const kDate = await hmacSha256(`AWS4${secretKey}`, dateStamp);
  const kRegion = await hmacSha256(kDate, region);
  const kService = await hmacSha256(kRegion, 's3');
  const kSigning = await hmacSha256(kService, 'aws4_request');
  const signature = toHex(await hmacSha256(kSigning, stringToSign));

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const fetchHeaders = new Headers();
  fetchHeaders.set('Authorization', authorization);
  fetchHeaders.set('x-amz-content-sha256', payloadHash);
  fetchHeaders.set('x-amz-date', amzDate);
  if (opts.contentType) {
    fetchHeaders.set('Content-Type', String(opts.contentType));
  }

  const targetUrl = `${endpointUrl.origin}${canonicalUri}${canonicalQuery ? `?${canonicalQuery}` : ''}`;
  return fetch(targetUrl, {
    method,
    headers: fetchHeaders,
    body: bodyBytes && method === 'PUT' ? bodyBytes : undefined,
  });
}

export async function s3PutObject(env, key, bytes, contentType) {
  const res = await s3SignedFetch(env, 'PUT', key, {
    body: bytes,
    contentType: contentType || 'application/octet-stream',
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`S3 PUT failed (${res.status}): ${errText.slice(0, 200)}`);
  }
}

export async function s3GetObject(env, key) {
  const res = await s3SignedFetch(env, 'GET', key);
  if (res.status === 404) {
    return { ok: false, status: 404 };
  }
  if (!res.ok) {
    return { ok: false, status: res.status };
  }
  const buf = await res.arrayBuffer();
  const lenHeader = res.headers.get('content-length');
  const contentLength = lenHeader && /^\d+$/.test(lenHeader) ? parseInt(lenHeader, 10) : buf.byteLength;
  return {
    ok: true,
    status: 200,
    bytes: new Uint8Array(buf),
    contentType: res.headers.get('content-type') || 'application/octet-stream',
    contentLength,
  };
}

export async function s3HeadObject(env, key) {
  const res = await s3SignedFetch(env, 'HEAD', key);
  if (!res.ok) {
    return { ok: false, status: res.status };
  }
  const lenHeader = res.headers.get('content-length');
  const contentLength = lenHeader && /^\d+$/.test(lenHeader) ? parseInt(lenHeader, 10) : null;
  return {
    ok: true,
    status: 200,
    contentType: res.headers.get('content-type') || 'application/octet-stream',
    contentLength,
  };
}

export async function s3DeleteObject(env, key) {
  const res = await s3SignedFetch(env, 'DELETE', key);
  if (!res.ok && res.status !== 404) {
    const errText = await res.text().catch(() => '');
    throw new Error(`S3 DELETE failed (${res.status}): ${errText.slice(0, 200)}`);
  }
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

export async function s3DeletePrefix(env, prefix) {
  let continuationToken = '';
  for (let page = 0; page < 50; page += 1) {
    const query = { 'list-type': '2', prefix };
    if (continuationToken) {
      query['continuation-token'] = continuationToken;
    }
    const res = await s3SignedFetch(env, 'GET', '', { query });
    if (!res.ok) break;
    const xml = await res.text();
    const keys = [];
    const keyRe = /<Key>([\s\S]*?)<\/Key>/g;
    let m;
    while ((m = keyRe.exec(xml)) !== null) {
      const k = decodeXmlEntities(m[1]).trim();
      if (k) keys.push(k);
    }
    for (let i = 0; i < keys.length; i += 10) {
      await Promise.all(keys.slice(i, i + 10).map((k) => s3DeleteObject(env, k).catch(() => {})));
    }
    const truncated = /<IsTruncated>\s*true\s*<\/IsTruncated>/i.test(xml);
    const nextMatch = /<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/i.exec(xml);
    if (!truncated || !nextMatch) break;
    continuationToken = decodeXmlEntities(nextMatch[1]).trim();
    if (!continuationToken) break;
  }
}
