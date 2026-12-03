export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  if (host === 'ms-mai-english.pages.dev' || host === 'www.msmaihuynhenglish.com') {
    const target = `https://msmaihuynhenglish.com${url.pathname}${url.search}`;
    return Response.redirect(target, 301);
  }

  if (
    (url.pathname === '/' || url.pathname === '/index.html') &&
    (url.searchParams.has('exam') ||
      url.searchParams.has('legal') ||
      url.searchParams.has('lt') ||
      url.searchParams.has('error'))
  ) {
    return Response.redirect(`${url.origin}/lop-hoc/${url.search}`, 302);
  }

  if (url.pathname === '/lop-hoc') {
    return Response.redirect(`${url.origin}/lop-hoc/${url.search}`, 302);
  }

  return context.next();
}
