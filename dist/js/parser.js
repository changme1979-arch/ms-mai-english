(function (global) {
  const EMP_UNDERLINE = 1;
  const EMP_HIGHLIGHT = 2;
  const EMP_COLOR = 4;
  const SENTINEL_T1 = '\uE001'; // color / highlight
  const SENTINEL_T2 = '\uE002'; // label prefix underlined
  const SENTINEL_T3 = '\uE003'; // majority non-partial body underlined
  const SENTINEL_RE = /[\uE001\uE002\uE003]/g;

  const ANSWER_HEADER_TOKEN_RE =
    /(?:^|[^\p{L}\p{N}_])(?:LỚP|KHỐI|PHÒNG|CLASS|GRADE|MÃ[ \t]*ĐỀ|ĐỀ[ \t]*SỐ|ĐỀ|CODE)[ \t]*[:\-]?[ \t]*\d+[ \t]*[A-Z]\d*(?![\p{L}\p{N}_])/giu;

  function parseQuickAnswerKey(raw, expectedCount) {
    const result = {};
    if (!raw || !raw.trim()) return result;

    const normalized = raw
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .toUpperCase()
      .trim();

    // Remove class/exam header codes such as "LỚP 12A1", "LỚP 12A", "MÃ ĐỀ 101A"
    const cleaned = normalized.replace(ANSWER_HEADER_TOKEN_RE, ' ');

    // Pattern 0: Strictly contiguous compact pairs like "1B2C3A4D" or "1A2E3F" (no prose words)
    const compactOnly = cleaned.replace(/\s+/g, '');
    if (/^(?:\d{1,3}[ABCDEF]){2,}$/.test(compactOnly)) {
      const compactMatches = [...compactOnly.matchAll(/(\d{1,3})([ABCDEF])/g)];
      for (const m of compactMatches) {
        const idx = parseInt(m[1], 10);
        if (idx >= 1) result[idx] = m[2];
      }
      if (Object.keys(result).length > 0) return result;
    }

    // Pattern 1: Numbered/paired answers on the same line:
    // "1A 2B 3C", "1. A, 2: B", "Câu 1: Chọn B", "1 - Đáp án D", "1(A) 2(B)", "1E 2F"
    // Require non-word/non-letter Unicode boundary after [ABCDEF] so "12A1" or "1. BẢNG" never matches.
    // Guard E/F against lowercase Vietnamese prose ("1. E ngại") using raw case-sensitive lookahead.
    // Use horizontal whitespace [ \t]* so table rows ("1 2 3 4\nB C A D") never falsely pair "4\nB".
    const rawNoHeader = raw
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim()
      .replace(ANSWER_HEADER_TOKEN_RE, ' ');
    const pairedRe =
      /(?:^|[^\p{L}\p{N}_])(\d{1,3})[ \t]*(?:[.):\-][ \t]*)?(?:(?:CHỌN|ĐÁP[ \t]*ÁN|ANSWER|KEY|IS|LÀ|->|=>|→)[ \t]*[:\-]?[ \t]*)?\(?[ \t]*([ABCDEF])\)?(?![\p{L}\p{N}_])/giu;
    const pairedMatches = [...rawNoHeader.matchAll(pairedRe)];
    if (pairedMatches.length > 0) {
      for (const m of pairedMatches) {
        const idx = parseInt(m[1], 10);
        const letter = m[2].toUpperCase();
        if (letter === 'E' || letter === 'F') {
          const after = rawNoHeader.slice(m.index + m[0].length);
          const followedByLowerProse = /^[ \t]+\p{Ll}{2,}/u.test(after);
          if (followedByLowerProse) continue;
        }
        if (idx >= 1) result[idx] = letter;
      }
      if (Object.keys(result).length > 0) return result;
    }

    // Pattern 1b: Two-row horizontal answer tables:
    // "1  2  3  4\nB  C  A  D"
    const lines = cleaned
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    for (let i = 0; i + 1 < lines.length; i++) {
      const row1Tokens = lines[i].match(/[\p{L}\p{N}]+/gu) || [];
      const row2Tokens = lines[i + 1].match(/[\p{L}\p{N}]+/gu) || [];
      if (
        row1Tokens.length >= 2 &&
        row1Tokens.every((t) => /^\d{1,3}$/.test(t)) &&
        row2Tokens.length >= 2 &&
        row2Tokens.every((t) => /^[ABCDEF]$/.test(t))
      ) {
        const pairCount = Math.min(row1Tokens.length, row2Tokens.length);
        for (let k = 0; k < pairCount; k++) {
          const idx = parseInt(row1Tokens[k], 10);
          if (idx >= 1) result[idx] = row2Tokens[k];
        }
        i++;
      }
    }
    if (Object.keys(result).length > 0) return result;

    // Pattern 2: Unnumbered standalone letters ("B C A D", "B, C, A, D", "ĐÁP ÁN:\nChọn B\nChọn D")
    // or pure continuous letter blocks ("BCAD", "ABCD ABCD") without harvesting letters from words.
    const extractedLetters = [];
    for (const line of lines) {
      // Strip pure header prefixes on the line before inspecting tokens
      const strippedLine = line
        .replace(
          /^\s*(?:BẢNG[ \t]+ĐÁP[ \t]+ÁN|ĐÁP[ \t]+ÁN|ANSWER[ \t]+KEY|ANSWERS|KEY)\b[^:\-\n]*[:\-]?/iu,
          ''
        )
        .trim();
      if (!strippedLine) continue;

      const tokens = strippedLine.match(/[\p{L}\p{N}]+/gu) || [];
      if (tokens.length === 0) continue;

      // If every token on this line is a pure [ABCD]+ block (e.g. "BCAD" or "ABCD BCDA" or "B C A D")
      if (tokens.every((t) => /^[ABCD]+$/.test(t))) {
        for (const t of tokens) {
          for (const ch of t) extractedLetters.push(ch);
        }
        continue;
      }

      // Otherwise ONLY harvest standalone single-letter A/B/C/D tokens (never letters inside Vietnamese words)
      for (const t of tokens) {
        if (/^[ABCD]$/.test(t)) {
          extractedLetters.push(t);
        }
      }
    }

    for (let i = 0; i < extractedLetters.length; i++) {
      if (!expectedCount || i < expectedCount) {
        result[i + 1] = extractedLetters[i];
      }
    }
    return result;
  }

  function isDialogueLikeOptionText(text) {
    const t = (text || '').trim();
    if (!t) return false;
    if (/^["'“”‘’«]/.test(t)) return true;
    if (/_{2,}|\.{4,}|…{2,}/.test(t)) return true;
    return false;
  }

  function isValidOptionRest(delim, rest, allowColon) {
    if (!rest || !rest.trim()) return false;
    if (delim === ':') {
      if (!allowColon) return false;
      if (!/^[ \t]+\S/.test(rest)) return false;
      if (/^[ \t]*["'“”‘’«]/.test(rest)) return false;
      return true;
    }
    if (delim === '-') {
      // Require whitespace after '-' so hyphenated words like A-level, B-complex, C-section, D-day never split
      return /^(?:\*?[ \t]+\S)/.test(rest);
    }
    if (delim === '.') {
      if (/^[ \t]+\S/.test(rest)) return true;
      if (/^\*[ \t]*\S/.test(rest)) return true;
      // Reject abbreviations like A.M., B.C., A.D., B.A., C.E., D.C. or section numbers like A.1
      if (/^[A-Za-z]\./.test(rest)) return false;
      if (/^[A-Z](?:$|[\s,;!?)"'\]])/.test(rest)) return false;
      if (/^\d/.test(rest)) return false;
      // Allow occasional missing space before an actual word (e.g. "A.goes", "A.Apple")
      return /^[A-Za-z][a-z]+/.test(rest);
    }
    if (delim === ')') {
      return /^(?:[ \t]+\S|\*[ \t]*\S|[A-Za-z0-9"'(“‘])/.test(rest);
    }
    return false;
  }

  function findOptionCandidates(line, opts) {
    const allowColon = !(opts && opts.allowColon === false);
    const maxCode = (opts && opts.maxOptionCode) || 68; // 68 = 'D', 70 = 'F'
    const candidates = [];
    const markerRe = /(?:^|([ \t]+))(([\uE001\uE002\uE003]?)(\*?)[ \t]*([ABCDEF])(\*?)[ \t]*([.):\-]))/g;
    let m;
    while ((m = markerRe.exec(line)) !== null) {
      const sep = m[1] || '';
      const fullMarker = m[2];
      const sentinel = m[3] || '';
      const star1 = m[4] || '';
      const letter = m[5];
      const code = letter.charCodeAt(0);
      if (code > maxCode) continue;
      const star2 = m[6] || '';
      const delim = m[7];
      const optStart = m.index + sep.length;
      const afterIdx = optStart + fullMarker.length;
      const letterIndex = optStart + fullMarker.indexOf(letter);
      const rest = line.slice(afterIdx);

      // Avoid matching spaced dotted initials like "A . M."
      if (delim === '.' && fullMarker.indexOf('.') > fullMarker.indexOf(letter) + (star2 ? 2 : 1)) {
        continue;
      }
      if (!isValidOptionRest(delim, rest, allowColon)) continue;

      const family = delim === ':' ? 'colon' : delim === '-' ? 'dash' : 'std';
      candidates.push({
        letter,
        code,
        delim,
        family,
        sentinel,
        hasStar: Boolean(star1 || star2),
        optStart,
        letterIndex,
        afterIdx,
        sepLen: sep.length,
        hasTab: sep.indexOf('\t') >= 0,
      });
    }
    return candidates;
  }

  function buildSequentialChain(familyCands, line, opts) {
    if (familyCands.length < 2) return null;
    const family = familyCands[0].family;
    const allowTwoColon = Boolean(opts && opts.allowTwoColon);
    const maxCode = (opts && opts.maxOptionCode) || 68;
    let bestChain = null;

    for (let s = 0; s < familyCands.length; s++) {
      const first = familyCands[s];
      // Mid-line inline options (with stem text before them) must start with 'A'
      if (first.optStart > 0 && first.letter !== 'A') continue;

      const chain = [first];
      let current = first;
      while (current.code < maxCode) {
        const nextCode = current.code + 1;
        const nextCandidates = [];
        for (let k = 0; k < familyCands.length; k++) {
          const cand = familyCands[k];
          if (cand.optStart <= current.afterIdx) continue;
          if (cand.code !== nextCode) continue;
          // Require matching exact delimiter when extending past 'D' to avoid prose like "E. coli"
          if (nextCode > 68 && cand.delim !== current.delim) continue;
          const between = line.slice(current.afterIdx, cand.optStart).trim();
          if (!between) continue;
          nextCandidates.push(cand);
        }
        if (nextCandidates.length === 0) break;

        // If there are multiple occurrences of the next letter (e.g. "A. Mr. A. Smith   B. Mr. B. Jones"),
        // prefer the candidate preceded by a tab or wider whitespace, then the earliest one.
        let chosen = nextCandidates[0];
        for (let j = 1; j < nextCandidates.length; j++) {
          const c = nextCandidates[j];
          // Don't skip past a later sequential letter if a valid candidate exists before it
          const betterSep =
            (c.hasTab && !chosen.hasTab) ||
            (c.hasTab === chosen.hasTab && c.sepLen >= 2 && chosen.sepLen < 2);
          if (betterSep) {
            chosen = c;
          }
        }
        chain.push(chosen);
        current = chosen;
      }

      if (chain.length < 2) continue;

      // Ensure every segment in the chain has non-empty option text
      let allNonEmpty = true;
      const segTexts = [];
      for (let i = 0; i < chain.length; i++) {
        const segEnd = i + 1 < chain.length ? chain[i + 1].optStart : line.length;
        const segText = line.slice(chain[i].afterIdx, segEnd).trim();
        if (!segText) {
          allNonEmpty = false;
          break;
        }
        segTexts.push(segText);
      }
      if (!allNonEmpty) continue;

      // Extra guard for ':' to avoid splitting dialogue lines ("A: ... B: ...")
      if (family === 'colon') {
        if (first.optStart > 0 && chain.length < 4) continue;
        if (
          chain.length < 3 &&
          !(allowTwoColon && first.optStart === 0 && (first.letter === 'A' || first.letter === 'C'))
        ) {
          continue;
        }
        if (segTexts.some(isDialogueLikeOptionText)) continue;
        if (chain.length === 2 && segTexts.some((t) => /[?!]$/.test(t))) continue;
      }

      if (
        !bestChain ||
        chain.length > bestChain.length ||
        (chain.length === bestChain.length && first.optStart < bestChain[0].optStart)
      ) {
        bestChain = chain;
      }
    }

    return bestChain;
  }

  function findInlineOptionChain(line, opts) {
    if (!line) return null;
    const candidates = findOptionCandidates(line, opts);
    if (candidates.length < 2) return null;

    const byFamily = { std: [], dash: [], colon: [] };
    for (const c of candidates) {
      byFamily[c.family].push(c);
    }

    const chains = [
      buildSequentialChain(byFamily.std, line, opts),
      buildSequentialChain(byFamily.dash, line, opts),
      buildSequentialChain(byFamily.colon, line, opts),
    ].filter(Boolean);

    if (chains.length === 0) return null;
    chains.sort((a, b) => b.length - a.length);
    return chains[0];
  }

  function splitInlineOptions(line, opts) {
    if (!line) return '';
    const chain = findInlineOptionChain(line, opts);
    if (!chain || chain.length < 2) return line;

    const parts = [];
    let cursor = 0;
    for (let i = 0; i < chain.length; i++) {
      const splitAt = chain[i].optStart;
      if (splitAt > cursor) {
        const prefix = line.slice(cursor, splitAt).trimEnd();
        if (prefix) parts.push(prefix);
      }
      const segEnd = i + 1 < chain.length ? chain[i + 1].optStart : line.length;
      parts.push(line.slice(splitAt, segEnd).trim());
      cursor = segEnd;
    }
    return parts.join('\n');
  }

  function parseOptionLine(line, allowColon, opts) {
    if (!line) return null;
    const maxCode = (opts && opts.maxOptionCode) || 68;
    // Case-sensitive: uppercase A..F ONLY (never lowercase a. b. c. d. from 2025 THPT ordering stems)
    const m = line.match(/^(\*?)[ \t]*([ABCDEF])(\*?)[ \t]*([.):\-])([ \t]*)(\*?)[ \t]*(.+)$/);
    if (!m) return null;

    const star1 = m[1];
    const letter = m[2];
    if (letter.charCodeAt(0) > maxCode) return null;
    const star2 = m[3];
    const delim = m[4];
    const spaceAfter = m[5];
    const star3 = m[6];
    const optText = m[7].trim();
    if (!optText) return null;

    // Reconstruct rest after delimiter for exact validation
    const delimIdx = line.indexOf(delim, line.indexOf(letter));
    const rest = line.slice(delimIdx + 1);

    if (delim === ':') {
      if (!allowColon) return null;
      if (!spaceAfter) return null;
      if (isDialogueLikeOptionText(optText)) return null;
    } else if (delim === '-') {
      // Require whitespace after '-' so A-level, B-complex, C-section, D-day never match
      if (!spaceAfter) return null;
    } else if (delim === '.') {
      if (!spaceAfter && !star3) {
        if (/^[A-Za-z]\./.test(rest)) return null;
        if (/^[A-Z](?:$|[\s,;!?)"'\]])/.test(rest)) return null;
        if (/^\d/.test(rest)) return null;
        if (!/^[A-Za-z][a-z]+/.test(rest)) return null;
      }
    }

    return {
      letter,
      delim,
      hasStar: star1 === '*' || star2 === '*' || star3 === '*',
      optText,
    };
  }

  function detectColonOptionBlockEnd(lines, startIdx, opts) {
    const maxCode = (opts && opts.maxOptionCode) || 68;
    const first = parseOptionLine(lines[startIdx], true, opts);
    if (!first || first.delim !== ':' || first.letter !== 'A') return -1;

    let expectedCode = 65; // 'A'
    let lastValidIdx = -1;
    let count = 0;

    for (let i = startIdx; i < lines.length && expectedCode <= maxCode; i++) {
      const parsed = parseOptionLine(lines[i], true, opts);
      if (!parsed || parsed.delim !== ':' || parsed.letter.charCodeAt(0) !== expectedCode) {
        break;
      }
      lastValidIdx = i;
      count++;
      expectedCode++;
    }

    // Require at least A:, B:, C: (usually A:, B:, C:, D:) and make sure standard A./B. options do not follow immediately
    if (count < 3) return -1;
    if (lastValidIdx + 1 < lines.length) {
      const nextStd = parseOptionLine(lines[lastValidIdx + 1], false, opts);
      if (nextStd && nextStd.letter === 'A') return -1;
    }
    return lastValidIdx;
  }

  // ---- Shared Exam Structure Regexes & Helpers ----
  const Q_START_RE = /^\s*(?:Question|Câu|Q)\s*(\d{1,3})\s*[:.\-)]*\s*(.*)$/i;
  const NUM_START_RE = /^\s*(\d{1,3})\s*[.):\-]\s*(.*)$/;

  const SECTION_KEYWORD_UPPER_SRC =
    '(?:PHONETICS|PRONUNCIATION|STRESS|VOCABULARY|GRAMMAR|LEXICO(?:[-\\s]+GRAMMAR)?|USE\\s+OF\\s+ENGLISH|LANGUAGE(?:\\s+(?:FOCUS|KNOWLEDGE|USE))?|LISTENING|SPEAKING|READING(?:\\s+(?:COMPREHENSION|SKILLS))?|CLOZE|WRITING(?:\\s+SKILLS)?|PRACTICE|EXERCISES?|REVIEW|COMMUNICATION|EVERYDAY\\s+ENGLISH|WORD\\s+FORMATION|ERROR\\s+(?:IDENTIFICATION|CORRECTION)|SENTENCE\\s+TRANSFORMATION|NGỮ\\s+ÂM|TỪ\\s+VỰNG|NGỮ\\s+PHÁP|ĐỌC\\s+HIỂU|LUYỆN\\s+TẬP|BÀI\\s+TẬP|ÔN\\s+TẬP|TRỌNG\\s+ÂM|TỰ\\s+LUẬN|TRẮC\\s+NGHIỆM|GIAO\\s+TIẾP)';

  const DOC_OUTLINE_HEADING_RE = new RegExp(
    '^\\s*(?:' +
      '(?:PART|PHẦN|SECTION|UNIT|MODULE|CHAPTER|CHƯƠNG|CHUYÊN\\s+ĐỀ|TOPIC|THEME)\\s+(?:[IVXLCDM]+|\\d+|[A-F])(?:\\b|[.:\\-)]|$).*|' +
      `(?:I{1,3}|IV|VI{0,3}|IX|X{1,3})\\s*[.):\\-]\\s*(?:${SECTION_KEYWORD_UPPER_SRC})(?:[\\s&,/+\-–—:]+.*)?$|` +
      `[A-F]\\s*[.):\\-]\\s*(?:${SECTION_KEYWORD_UPPER_SRC})(?:[\\s&,/+\-–—]+(?:AND|OR|VÀ|[\\p{Lu}]{2,}))*\\s*[.:]?\\s*$|` +
      `(?:${SECTION_KEYWORD_UPPER_SRC})(?:[\\s&,/+\-–—]+(?:AND|OR|VÀ|${SECTION_KEYWORD_UPPER_SRC}))*\\s*[.:]?\\s*$` +
    ')',
    'u'
  );

  const DOC_OUTLINE_PART_UNIT_CI_RE =
    /^\s*(?:(?:PART|PHẦN|SECTION|UNIT|MODULE|CHAPTER|CHƯƠNG|CHUYÊN\s+ĐỀ|TOPIC|THEME)\s+(?:[IVXLCDM]+|\d+|[A-F])(?![\p{L}\p{N}_]).*|(?:I{1,3}|IV|VI{0,3}|IX|X{1,3})\s*[.):\-]\s*(?:PHONETICS|PRONUNCIATION|STRESS|VOCABULARY|GRAMMAR|LEXICO(?:[-\s]+GRAMMAR)?|USE\s+OF\s+ENGLISH|LANGUAGE(?:\s+(?:FOCUS|KNOWLEDGE|USE))?|LISTENING|SPEAKING|READING(?:\s+(?:COMPREHENSION|SKILLS))?|CLOZE|WRITING(?:\s+SKILLS)?|PRACTICE|EXERCISES?|REVIEW|COMMUNICATION|EVERYDAY\s+ENGLISH|WORD\s+FORMATION|ERROR\s+(?:IDENTIFICATION|CORRECTION)|SENTENCE\s+TRANSFORMATION|NGỮ\s+ÂM|TỪ\s+VỰNG|NGỮ\s+PHÁP|ĐỌC\s+HIỂU|LUYỆN\s+TẬP|BÀI\s+TẬP|ÔN\s+TẬP|TRỌNG\s+ÂM|TỰ\s+LUẬN|TRẮC\s+NGHIỆM|GIAO\s+TIẾP)(?![\p{L}\p{N}_]).*)$/iu;

  function isDocOutlineHeading(line) {
    const trimmed = String(line || '').trim();
    if (!trimmed) return false;
    return DOC_OUTLINE_HEADING_RE.test(trimmed) || DOC_OUTLINE_PART_UNIT_CI_RE.test(trimmed);
  }

  const EXERCISE_RUBRIC_RE =
    /^\s*(?:Exercise|Task|Activity|Part|Section|Bài(?:\s+tập)?|Phần)\s+(?:[IVXLCDM]+|\d+|[A-F])(?![\p{L}\p{N}_]).*$/iu;
  const RUBRIC_VERB_START_RE =
    /^\s*(?:Read|Mark|Choose|Complete|Fill|Write|Decide|Indicate|Identify|Select|Determine|Answer|Đọc|Chọn|Điền|Hoàn\s+thành|Xác\s+định|Trả\s+lời|Viết)(?![\p{L}\p{N}_])/iu;

  const TF_TABLE_HEADER_RE =
    /^\s*(?:(?:STT|No\.?|Câu|Statements?|Sentences?|Items?|Questions?|Nội\s+dung|Nhận\s+định|True|False|T|F|Đúng|Sai|T\s*\/\s*F|Đ\s*\/\s*S)(?:[ \t]+|[ \t]*[|¦][ \t]*))+(?:STT|No\.?|Câu|Statements?|Sentences?|Items?|Questions?|Nội\s+dung|Nhận\s+định|True|False|T|F|Đúng|Sai|T\s*\/\s*F|Đ\s*\/\s*S)\s*$/i;

  const CLOZE_BLANK_RE =
    /(?:\((\d{1,2})\)[ \t]*(?:_{2,}|\.{4,}|…{2,})|(?:_{2,}|\.{4,}|…{2,})[ \t]*\((\d{1,2})\)|\[(\d{1,2})\][ \t]*(?:_{2,}|\.{4,}|…{2,}))/g;

  const SECTION_LABEL_WORD_RE =
    /^(?:PHONETICS|PRONUNCIATION|STRESS|VOCABULARY|GRAMMAR|LEXICO(?:[-\s]+GRAMMAR)?|USE\s+OF\s+ENGLISH|LANGUAGE(?:\s+(?:FOCUS|KNOWLEDGE|USE))?|LISTENING|SPEAKING|READING(?:\s+(?:COMPREHENSION|SKILLS))?|CLOZE|WRITING(?:\s+SKILLS)?|PRACTICE|EXERCISES?|REVIEW|COMMUNICATION|EVERYDAY\s+ENGLISH|WORD\s+FORMATION|ERROR\s+(?:IDENTIFICATION|CORRECTION)|SENTENCE\s+TRANSFORMATION|NGỮ\s+ÂM|TỪ\s+VỰNG|NGỮ\s+PHÁP|ĐỌC\s+HIỂU|LUYỆN\s+TẬP|BÀI\s+TẬP|ÔN\s+TẬP|TRỌNG\s+ÂM|TỰ\s+LUẬN|TRẮC\s+NGHIỆM|GIAO\s+TIẾP)(?:[\s&,/+\-–—]+(?:AND|OR|VÀ|[A-ZÀ-Ỹa-zà-ỹ]{2,}))*[.:]?$/i;

  function isUppercaseOrTitleSectionLabels(optionStrings) {
    if (!Array.isArray(optionStrings) || optionStrings.length === 0) return false;
    return optionStrings.every((optStr) => {
      const body = String(optStr || '')
        .replace(/^[A-F]\.\s*/i, '')
        .trim();
      if (!body) return false;
      if (SECTION_LABEL_WORD_RE.test(body)) return true;
      const clean = body.replace(/[.:]+$/, '').trim();
      // Uppercase multi-letter label (no lowercase letters)
      if (/^(?=.*[\p{Lu}]{3,})[\p{Lu}\d\s&,/+\-–—]+$/u.test(clean)) return true;
      return false;
    });
  }

  function isOrderingPermutationOption(text) {
    const clean = String(text || '')
      .trim()
      .replace(/[.;]+$/, '')
      .trim();
    return /^[a-f](?:\s*[-–—→,\/]\s*[a-f]){2,7}$/i.test(clean);
  }

  function splitInlineOrderingItems(line) {
    const src = String(line || '').trim();
    if (!src) return '';
    // Match sequential lowercase markers a. ... b. ... c. ... (up to f.)
    const markerRe = /(?:^|([ \t]+))([a-f])([.)])([ \t]+)(?=\S)/g;
    const cands = [];
    let m;
    while ((m = markerRe.exec(src)) !== null) {
      const sep = m[1] || '';
      const letter = m[2];
      const delim = m[3];
      const optStart = m.index + sep.length;
      const afterIdx = m.index + m[0].length;
      const prevChar = optStart > 0 ? src[optStart - 1] : '';
      const prevNonWs = src.slice(0, optStart).trimEnd().slice(-1);
      // Skip if preceded by non-whitespace (e.g. 12a.)
      if (optStart > 0 && !/[ \t]/.test(prevChar)) continue;
      // Avoid matching abbreviations like "a. m." or "e. g."
      const rest = src.slice(afterIdx);
      if (/^[a-z]\./i.test(rest)) continue;
      cands.push({
        letter,
        code: letter.charCodeAt(0),
        delim,
        optStart,
        afterIdx,
        sepLen: sep.length,
        hasTab: sep.indexOf('\t') >= 0,
        afterSentencePunct: /[.?!:"”'’\])]/.test(prevNonWs),
      });
    }
    if (cands.length < 2) return src;

    let bestChain = null;
    for (let s = 0; s < cands.length; s++) {
      const first = cands[s];
      if (first.letter !== 'a') continue;
      // If 'a.' is mid-line, require >= 2 spaces, tab, or colon/sentence punctuation before it
      if (first.optStart > 0 && !first.hasTab && first.sepLen < 2 && !first.afterSentencePunct) continue;

      const chain = [first];
      let cur = first;
      while (cur.code < 102) {
        // up to 'f' (102)
        const nextCode = cur.code + 1;
        const next = cands.find(
          (c) =>
            c.optStart > cur.afterIdx &&
            c.code === nextCode &&
            c.delim === cur.delim &&
            (c.hasTab || c.sepLen >= 2 || c.afterSentencePunct) &&
            src.slice(cur.afterIdx, c.optStart).trim().length > 0
        );
        if (!next) break;
        chain.push(next);
        cur = next;
      }
      if (chain.length >= 2 && (!bestChain || chain.length > bestChain.length)) {
        bestChain = chain;
      }
    }

    if (!bestChain || bestChain.length < 2) return src;
    const parts = [];
    let cursor = 0;
    for (let i = 0; i < bestChain.length; i++) {
      const splitAt = bestChain[i].optStart;
      if (splitAt > cursor) {
        const prefix = src.slice(cursor, splitAt).trimEnd();
        if (prefix) parts.push(prefix);
      }
      const segEnd = i + 1 < bestChain.length ? bestChain[i + 1].optStart : src.length;
      parts.push(src.slice(splitAt, segEnd).trim());
      cursor = segEnd;
    }
    return parts.join('\n');
  }

  function joinBlockStemLines(stemLines) {
    const lines = Array.isArray(stemLines) ? stemLines.map((l) => String(l || '').trim()).filter(Boolean) : [];
    if (lines.length === 0) return '';
    if (lines.length === 1) return lines[0];
    const hasStructuredMultiline = lines.some(
      (l) =>
        /^[a-f][.)]\s+\S/.test(l) ||
        /^\[(?:Adapted|Source|Nguồn)\b/i.test(l) ||
        /^(?:Person|Speaker|[A-Z][a-z]{1,12})\s*:\s+\S/.test(l) ||
        /^(?:[-•*]|\(\d{1,2}\)|\([a-f]\))\s+\S/.test(l)
    );
    return lines.join(hasStructuredMultiline ? '\n' : ' ').trim();
  }

  function extractClozeBlankNumbers(text) {
    const nums = new Set();
    const s = String(text || '');
    CLOZE_BLANK_RE.lastIndex = 0;
    let m;
    while ((m = CLOZE_BLANK_RE.exec(s)) !== null) {
      const n = parseInt(m[1] || m[2] || m[3], 10);
      if (n >= 1 && n <= 99) nums.add(n);
    }
    CLOZE_BLANK_RE.lastIndex = 0;
    return Array.from(nums).sort((a, b) => a - b);
  }

  function inferRangeFromClozeNumbers(nums) {
    if (!Array.isArray(nums) || nums.length < 2) return null;
    const start = nums[0];
    const end = nums[nums.length - 1];
    if (start >= 1 && end >= start && end - start <= 60) {
      return { start, end };
    }
    return null;
  }

  const NON_OPTION_PRECEDING_WORD_RE =
    /^(?:Vitamin|Type|Class|Grade|Group|Part|Section|Form|Plan|Blood|Hepatitis|Appendix|Figure|Table|Option|Plan|Tier|Room|Block|Gate|Model|Level|Schedule|Annex)$/i;

  function repairInlineOptionLineWithFlags(lineText, lineFlags) {
    const raw = String(lineText || '');
    const trimmed = raw.trim();
    if (!trimmed || isDocOutlineHeading(trimmed)) {
      return {
        text: raw,
        flags: Array.isArray(lineFlags) ? lineFlags.slice() : null,
        origIndices: null,
        changed: false,
      };
    }

    let work = raw;
    const hasFlags = Array.isArray(lineFlags) && lineFlags.length === raw.length;
    const flags = hasFlags ? lineFlags.slice() : null;
    const origIndices = Array.from({ length: raw.length }, (_, idx) => idx);
    let changed = false;

    const insertDotAt = (pos) => {
      work = work.slice(0, pos) + '.' + work.slice(pos);
      if (flags) flags.splice(pos, 0, 0);
      origIndices.splice(pos, 0, -1);
      changed = true;
    };

    const getStdCands = (str) => findOptionCandidates(str, { allowColon: false, maxOptionCode: 68 });

    const repairSpacedLetter = (targetLetter, sliceStart, sliceEnd) => {
      const slice = work.slice(sliceStart, sliceEnd);
      const re = new RegExp(`([ \\t]{2,}|\\t)(\\*?${targetLetter})(?=[ \\t]+\\S)`);
      const m = slice.match(re);
      if (!m) return false;
      const insertPos = sliceStart + m.index + m[1].length + m[2].length;
      insertDotAt(insertPos);
      return true;
    };

    const runSpacedRepairs = () => {
      for (let pass = 0; pass < 2; pass++) {
        let passChanged = false;
        let cands = getStdCands(work);
        if (!cands.some((c) => c.letter === 'B')) {
          const nextC = cands.find((c) => c.letter === 'C' || c.letter === 'D');
          const prevA = cands.find((c) => c.letter === 'A' && (!nextC || c.optStart < nextC.optStart));
          const hasBareA = !prevA && nextC && /(?:^|[ \t])\*?A[ \t]+\S/.test(work.slice(0, nextC.optStart));
          if (nextC && (prevA || hasBareA)) {
            const start = prevA ? prevA.afterIdx : 0;
            if (repairSpacedLetter('B', start, nextC.optStart)) passChanged = true;
          }
        }
        cands = getStdCands(work);
        if (!cands.some((c) => c.letter === 'C')) {
          const prevB = cands.find((c) => c.letter === 'B');
          const nextD = prevB && cands.find((c) => c.letter === 'D' && c.optStart > prevB.afterIdx);
          if (prevB && (nextD || cands.some((c) => c.letter === 'A' && c.optStart < prevB.optStart))) {
            const end = nextD ? nextD.optStart : work.length;
            if (repairSpacedLetter('C', prevB.afterIdx, end)) passChanged = true;
          }
        }
        cands = getStdCands(work);
        if (!cands.some((c) => c.letter === 'D')) {
          const prevC = cands.find((c) => c.letter === 'C');
          if (prevC && cands.some((c) => c.letter === 'B' && c.optStart < prevC.optStart)) {
            if (repairSpacedLetter('D', prevC.afterIdx, work.length)) passChanged = true;
          }
        }
        if (!passChanged) break;
      }
    };

    runSpacedRepairs();

    // Repair missing dot on 'A' before sequential 'B.'/'B)' and 'C.'/'C)'
    const candsAfterSpaced = getStdCands(work);
    const bCand = candsAfterSpaced.find((c) => c.letter === 'B');
    const cCand = bCand && candsAfterSpaced.find((c) => c.letter === 'C' && c.optStart > bCand.afterIdx);
    const hasABeforeB = bCand && candsAfterSpaced.some((c) => c.letter === 'A' && c.optStart < bCand.optStart);
    if (bCand && cCand && !hasABeforeB) {
      const prefix = work.slice(0, bCand.optStart);
      const aRe = /(^|[ \t]+)(\*?A)([ \t]+)(?=\S)/g;
      const matches = [];
      let am;
      while ((am = aRe.exec(prefix)) !== null) {
        matches.push(am);
      }
      for (let k = matches.length - 1; k >= 0; k--) {
        const m = matches[k];
        const sep = m[1] || '';
        const marker = m[2];
        const afterA = m.index + m[0].length;
        const aPos = m.index + sep.length;
        const beforeText = prefix.slice(0, aPos).trimEnd();
        const prevWordMatch = beforeText.match(/([\p{L}\p{N}_]+)$/u);
        if (prevWordMatch && NON_OPTION_PRECEDING_WORD_RE.test(prevWordMatch[1])) continue;
        if (/[,&/]$/.test(beforeText)) continue;

        const between = prefix.slice(afterA).trim();
        if (!between) continue;
        const words = between.split(/\s+/).filter(Boolean);
        if (words.length > 12) continue;
        if (/_{2,}|\.{4,}|…{2,}/.test(between)) continue;
        if (/[.?!]\s+\S/.test(between)) continue;

        insertDotAt(aPos + marker.length);
        break;
      }
    }

    if (changed) {
      runSpacedRepairs();
    }

    return {
      text: work,
      flags,
      origIndices: changed ? origIndices : null,
      changed,
    };
  }

  function normalizeMalformedOptionMarkers(lines) {
    if (!Array.isArray(lines)) return [];
    const out = lines.map((raw) => {
      const s = String(raw ?? '');
      if (!s.trim()) return s;
      const sm = s.match(/^([\uE001\uE002\uE003]?)(.*)$/);
      const leadSent = sm ? sm[1] : '';
      const rest = sm ? sm[2] : s;
      if (isDocOutlineHeading(rest)) return s;
      const rep = repairInlineOptionLineWithFlags(rest, null);
      return leadSent + rep.text;
    });

    const stripSent = (l) => String(l || '').replace(SENTINEL_RE, '');
    const getPrevNonEmptyIdx = (idx) => {
      for (let p = idx - 1; p >= 0; p--) {
        if (out[p].trim()) return p;
      }
      return -1;
    };
    const getNextNonEmptyIdx = (idx) => {
      for (let n = idx + 1; n < out.length; n++) {
        if (out[n].trim()) return n;
      }
      return -1;
    };
    const parseBareLine = (line) => {
      const m = String(line || '').match(/^([ \t]*)([\uE001\uE002\uE003]?)(\*?)([ABCD])[ \t]+(\S.*)$/);
      if (!m) return null;
      const body = m[5].trim();
      if (/^[.):\-]/.test(body)) return null;
      const plain = stripSent(line).trim();
      if (
        isDocOutlineHeading(plain) ||
        Q_START_RE.test(plain) ||
        EXERCISE_RUBRIC_RE.test(plain) ||
        EXAM_META_HEADER_RE.test(plain) ||
        /^(?:Đáp\s*án|Answer|Key|Giải\s*thích|Explanation)\b/i.test(plain)
      ) {
        return null;
      }
      return { leadWs: m[1], sent: m[2], star: m[3], letter: m[4], body };
    };
    const getStdOptLetter = (line) => {
      const p = parseOptionLine(stripSent(line).trim(), false, { maxOptionCode: 68 });
      return p ? p.letter : '';
    };

    for (let pass = 0; pass < 2; pass++) {
      let anyChanged = false;
      for (let i = 0; i < out.length; i++) {
        const bare = parseBareLine(out[i]);
        if (!bare) continue;
        const prevIdx = getPrevNonEmptyIdx(i);
        const nextIdx = getNextNonEmptyIdx(i);
        const prevOpt = prevIdx >= 0 ? getStdOptLetter(out[prevIdx]) : '';
        const nextOpt = nextIdx >= 0 ? getStdOptLetter(out[nextIdx]) : '';
        const prevBare = prevIdx >= 0 ? parseBareLine(out[prevIdx]) : null;
        const nextBare = nextIdx >= 0 ? parseBareLine(out[nextIdx]) : null;

        let shouldFix = false;
        if (bare.letter === 'A') {
          if (nextOpt === 'B' || (nextBare && nextBare.letter === 'B')) {
            const afterNextIdx = nextIdx >= 0 ? getNextNonEmptyIdx(nextIdx) : -1;
            const afterNextOpt = afterNextIdx >= 0 ? getStdOptLetter(out[afterNextIdx]) : '';
            if (nextOpt === 'B' || afterNextOpt === 'C') shouldFix = true;
          }
        } else if (bare.letter === 'B') {
          if ((prevOpt === 'A' || (prevBare && prevBare.letter === 'A')) && (nextOpt === 'C' || (nextBare && nextBare.letter === 'C'))) {
            shouldFix = true;
          }
        } else if (bare.letter === 'C') {
          if (prevOpt === 'B' && (nextOpt === 'D' || (nextBare && nextBare.letter === 'D'))) {
            shouldFix = true;
          }
        } else if (bare.letter === 'D') {
          if (prevOpt === 'C' && bare.body.length <= 180 && !NUM_START_RE.test(stripSent(out[i]).trim())) {
            const prev2Idx = prevIdx >= 0 ? getPrevNonEmptyIdx(prevIdx) : -1;
            if (prev2Idx >= 0 && getStdOptLetter(out[prev2Idx]) === 'B') {
              shouldFix = true;
            }
          }
        }

        if (shouldFix) {
          out[i] = `${bare.leadWs}${bare.sent}${bare.star}${bare.letter}. ${bare.body}`;
          anyChanged = true;
        }
      }
      if (!anyChanged) break;
    }

    return out;
  }

  function detectExerciseModeFromRubric(line) {
    const s = String(line || '').trim();
    if (!s) return null;
    if (/(?:^|[^\p{L}\p{N}_])(?:Mark\s+the\s+letter|A,\s*B,\s*C,?\s*(?:or|and)\s*D|trắc\s+nghiệm\s+A,?\s*B,?\s*C,?\s*D|trắc\s+nghiệm\s+nhiều\s+phương\s+án)(?![\p{L}\p{N}_])/iu.test(s)) {
      return null;
    }
    if (
      /(?:^|[^\p{L}\p{N}_])(?:T\s*\(\s*True\s*\)\s*(?:or|\/)\s*F\s*\(\s*False\s*\)|True\s*(?:or|\/)\s*False|T\s*\/\s*F|Đúng\s*(?:hay|hoặc|\/)\s*Sai|trắc\s+nghiệm\s+đúng\s*[-/]?\s*sai|câu\s+hỏi\s+đúng\s+sai|Đ\s*\/\s*S)(?![\p{L}\p{N}_])/iu.test(
        s
      )
    ) {
      return 'tf';
    }
    if (
      /(?:^|[^\p{L}\p{N}_])(?:Fill\s+in\s+(?:each|the)\s+(?:blank|gap|space)s?|no\s+more\s+than\s+(?:ONE|TWO|THREE|FOUR|FIVE|\d+)\s+words?|Complete\s+(?:the\s+|each\s+)?(?:sentences?|blanks?|gaps?|summary|notes?|table)\s+with\s+(?:words?|no\s+more|suitable)|Short[- ]answer|Điền\s+(?:từ|vào\s+chỗ\s+trống)|Trả\s+lời\s+ngắn|Hoàn\s+thành\s+câu\s+(?:với|bằng)\s+(?:từ|cụm\s+từ))(?![\p{L}\p{N}_])/iu.test(
        s
      )
    ) {
      return 'fill';
    }
    return null;
  }

  function stripTrueFalseAnswerFromLine(rawLine) {
    let text = String(rawLine || '').trim();
    if (!text) return { statement: '', token: '' };

    // Pipe/tab table format at end: "... | X |" (True col) vs "... | | X" (False col)
    let m = text.match(/^(.*?)\s*[|¦]\s*(X|✓|✔|√|☑|\*)\s*[|¦]\s*$/i);
    if (m && m[1].trim()) {
      return { statement: m[1].trim(), token: 'True' };
    }
    m = text.match(/^(.*?)\s*[|¦]\s*[|¦]\s*(X|✓|✔|√|☑|\*)\s*$/i);
    if (m && m[1].trim()) {
      return { statement: m[1].trim(), token: 'False' };
    }

    // Explicit arrow, pipe, colon, parenthesized, or spaced TF token at end
    m = text.match(
      /^(.*?)(?:\s*(?:->|=>|→|[|¦])\s*|\s*:\s*|\s*\(\s*)(True|False|T|F|Đúng|Sai|Đ|S)\s*\)?\.?\s*$/i
    );
    if (m && m[1].trim()) {
      return { statement: m[1].trim(), token: m[2].trim() };
    }

    // 2+ spaces or tab before TF token
    m = text.match(/^(.*?)(?:[ \t]{2,}|\t)(True|False|T|F|Đúng|Sai|Đ|S)\.?\s*$/i);
    if (m && m[1].trim()) {
      return { statement: m[1].trim(), token: m[2].trim() };
    }

    // After sentence-ending punctuation (. ? !) + space: case-sensitive for single T/F/Đ/S or capitalized True/False/Đúng/Sai
    m = text.match(/^(.*[.?!])[ \t]+(True|False|Đúng|Sai|T|F|Đ|S)\.?\s*$/);
    if (m && m[1].trim()) {
      return { statement: m[1].trim(), token: m[2].trim() };
    }

    return { statement: text, token: '' };
  }

  function extractInlineFillAnswer(rawLine) {
    const text = String(rawLine || '').trim();
    if (!text) return { statement: '', acceptedAnswers: [], correct: '' };

    let statement = text;
    let rawAns = '';

    // 1. Arrow delimiter: "... -> ans1 | ans2"
    let m = text.match(/^(.*?)\s*(?:->|=>|→)\s*(.+)$/);
    if (m && m[1].trim() && m[2].trim()) {
      statement = m[1].trim();
      rawAns = m[2].trim();
    } else {
      // 2. Explicit label at end: "... (Đáp án: ans)" or "... Đáp án: ans" or "Key: ans"
      m = text.match(/^(.*?)\s*(?:[\s(\[])(?:Đáp\s*án(?:\s*đúng)?|Key|Answer)\s*[:\-]\s*([^)\]\n]+)[)\]]?\s*$/iu);
      if (m && m[1].trim() && m[2].trim()) {
        statement = m[1].trim();
        rawAns = m[2].trim();
      } else {
        // 3. Pipe delimiter: "... | ans1 | ans2" (first pipe splits stem from accepted answers)
        m = text.match(/^(.*?)\s+[|¦]\s+(.+)$/);
        if (m && m[1].trim() && m[2].trim()) {
          statement = m[1].trim();
          rawAns = m[2].trim();
        } else {
          // 4. Tab-separated column: "...\tans"
          m = text.match(/^(.*?)\t+([^\t]+)$/);
          if (m && m[1].trim() && m[2].trim()) {
            statement = m[1].trim();
            rawAns = m[2].trim();
          } else {
            // 5. Trailing bracketed answer: "... [ancient]" (exclude citations like [Adapted from ...] or pure digits)
            m = text.match(/^(.*?)\s*\[([^\]\n]+)\]\s*$/);
            if (
              m &&
              m[1].trim() &&
              m[2].trim() &&
              !/^(?:Adapted|Source|Nguồn|\d{1,2})\b/i.test(m[2].trim())
            ) {
              statement = m[1].trim();
              rawAns = m[2].trim();
            } else {
              // 6. After sentence-ending punctuation + 3+ spaces: "1. She is _____.   happy"
              m = text.match(/^(.*[.?!])[ \t]{3,}([^.?!\n]{1,48})$/);
              if (m && m[1].trim() && m[2].trim() && !/^\([^)]+\)$/.test(m[2].trim())) {
                statement = m[1].trim();
                rawAns = m[2].trim();
              }
            }
          }
        }
      }
    }

    const acceptedAnswers = rawAns
      ? rawAns
          .split(/\s*\|\s*/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    return {
      statement,
      acceptedAnswers,
      correct: acceptedAnswers[0] || '',
    };
  }

  function parseFlexibleTrailingKeys(keyPayload) {
    const quick = parseQuickAnswerKey(keyPayload);
    const out = Object.assign({}, quick);
    if (!keyPayload || !keyPayload.trim()) return out;

    const lines = keyPayload
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    // Support numbered lines with E/F, True/False, Đúng/Sai, or fill-in answers (e.g. "6. goes|went", "Câu 5: Đúng")
    const pairLineRe = /^(?:Câu|Question|Bài|Q)?\s*(\d{1,3})\s*[.):\-]\s*(.+)$/i;
    const inlinePairRe = /(?:^|\s)(\d{1,3})\s*[.):\-]\s*([^\s,;|]+(?:\s*\|\s*[^\s,;|]+)*)/g;

    for (const line of lines) {
      if (ANSWER_HEADER_TOKEN_RE.test(line)) {
        ANSWER_HEADER_TOKEN_RE.lastIndex = 0;
      }
      const lm = line.match(pairLineRe);
      if (lm) {
        const idx = parseInt(lm[1], 10);
        const val = lm[2].trim();
        if (idx >= 1 && val) {
          const isTfGroupKeyLine =
            /(?:^|[^\p{L}\p{N}_])[a-f]\s*(?:[.):\-=>]+|\s+)\s*(?:Đúng|Sai|Đ|S|True|False|T|F)(?![\p{L}\p{N}_])/iu.test(val) ||
            /^[ĐSđsTFtf](?:[\s,;|\-–—/]+[ĐSđsTFtf]){1,5}$/iu.test(val) ||
            /^[ĐSđsTFtf]{2,6}$/iu.test(val);
          if (isTfGroupKeyLine) {
            out[idx] = val;
            continue;
          }
          if (!out[idx]) {
            if (/^[A-F]$/i.test(val)) {
              out[idx] = val.toUpperCase();
            } else {
              // Only treat full rest of line as answer if there aren't other numbered items on the same line
              const multiCount = (line.match(/(?:^|\s)\d{1,3}\s*[.):\-]/g) || []).length;
              if (multiCount <= 1) {
                out[idx] = val;
                continue;
              }
            }
          }
        }
      }
      let im;
      while ((im = inlinePairRe.exec(line)) !== null) {
        const idx = parseInt(im[1], 10);
        const val = im[2].trim();
        if (idx >= 1 && val && !out[idx]) {
          out[idx] = /^[A-F]$/i.test(val) ? val.toUpperCase() : val;
        }
      }
      inlinePairRe.lastIndex = 0;
    }
    return out;
  }

  function extractTrailingAnswerKey(normalized, opts) {
    const flexible = Boolean(opts && opts.flexible);
    // Search from the end for a genuine trailing Answer Key block (never truncate mid-exam on a per-question "Đáp án: B" line)
    const lineStartRe =
      /(?:^|\n)[ \t]*(?:BẢNG[ \t]+ĐÁP[ \t]+ÁN|ĐÁP[ \t]+ÁN|ANSWER[ \t]+KEY|ANSWERS|ANSWER(?=[ \t]*[:\-]|[ \t]*$))\b/gi;
    const positions = [];
    let lm;
    while ((lm = lineStartRe.exec(normalized)) !== null) {
      positions.push(lm.index);
    }

    for (let p = positions.length - 1; p >= 0; p--) {
      const pos = positions[p];
      if (pos <= normalized.length * 0.25) continue;

      const slice = normalized.slice(pos).replace(/^\n/, '');
      const firstNewline = slice.indexOf('\n');
      const firstLine = firstNewline >= 0 ? slice.slice(0, firstNewline) : slice;
      const afterHeaderOnFirstLine = firstLine
        .replace(/^[ \t]*(?:BẢNG[ \t]+ĐÁP[ \t]+ÁN|ĐÁP[ \t]+ÁN|ANSWER[ \t]+KEY|ANSWERS?)\b[ \t]*[:\-]?[ \t]*/i, '')
        .trim();
      const restLines = firstNewline >= 0 ? slice.slice(firstNewline + 1) : '';

      // If it's a single-question inline answer like "Đáp án: B" or "Đáp án: goes" with no rest lines, skip
      const singleQuestionAns =
        afterHeaderOnFirstLine &&
        !restLines.trim() &&
        !/\d{1,3}\s*[.):\-]/.test(afterHeaderOnFirstLine) &&
        (!/^[A-D]{2,}$/i.test(afterHeaderOnFirstLine));
      if (singleQuestionAns) continue;

      // Reject if subsequent exam questions, fill blanks, exercise headers, or A.-D. / a)-b) blocks appear inside this trailing slice
      if (/(?:^|\n)[ \t]*(?:Bài|Exercise|Task|Part|Section)[ \t]*(?:\d+|[IVXLCDM]+|[A-F])\b/i.test(restLines)) continue;
      if (/_{2,}/.test(restLines)) continue;
      if (/(?:^|\n)[ \t]*\*?[ \t]*A[.)][ \t]+\S[\s\S]*(?:^|\n|[ \t]+)B[.)][ \t]+\S/.test(restLines)) {
        continue;
      }
      if (/(?:^|\n)[ \t]*a[.)][ \t]+\S[\s\S]*(?:^|\n)[ \t]*b[.)][ \t]+\S/.test(restLines)) {
        continue;
      }
      const qPrefixLines = restLines
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => /^(?:Question|Câu)[ \t]*\d+\b/i.test(l));
      const hasQuestionStemAfterHeader = qPrefixLines.some((ql) => {
        const after = ql.replace(/^(?:Question|Câu)[ \t]*\d+[ \t]*[:.)\-]?[ \t]*/i, '').trim();
        if (!after || after.length > 65) return true;
        const looksLikeKeyVal =
          /^(?:[A-F]|Đúng|Sai|Đ|S|True|False|T|F|[ĐSđsTFtf\s,;|.\-–—/]+)$/iu.test(after) ||
          /^[a-f]\s*[:.\-=>]+\s*(?:Đúng|Sai|Đ|S|True|False|T|F)/iu.test(after);
        return !looksLikeKeyVal;
      });
      if (hasQuestionStemAfterHeader) continue;

      const keyPayload = (afterHeaderOnFirstLine ? afterHeaderOnFirstLine + '\n' : '') + restLines;
      const parsedKeys = flexible ? parseFlexibleTrailingKeys(keyPayload) : parseQuickAnswerKey(keyPayload);
      const keyCount = Object.keys(parsedKeys).length;

      // Accept if it's a standalone header line with >= 1 parsed key, or inline header with paired/multi keys
      const isStandaloneHeader =
        !afterHeaderOnFirstLine ||
        /^(?:LỚP|KHỐI|ĐỀ|MÃ|PHẦN|CHÍNH|THAM|CHI|CLASS|CODE|KEY)/i.test(afterHeaderOnFirstLine);
      if (keyCount >= 2 || (keyCount >= 1 && (isStandaloneHeader || /\d/.test(afterHeaderOnFirstLine)))) {
        return {
          bodyText: normalized.slice(0, pos).trim(),
          trailingKeys: parsedKeys,
        };
      }
    }

    return { bodyText: normalized, trailingKeys: {} };
  }

  function parseExamText(rawText) {
    if (!rawText || !rawText.trim()) return [];
    const normalized = rawText
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();

    // Check if there is a trailing Answer Key block at the end
    const { bodyText, trailingKeys } = extractTrailingAnswerKey(normalized);

    const rawLines = normalizeMalformedOptionMarkers(
      bodyText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
    );

    const expandedLines = [];
    for (let i = 0; i < rawLines.length; i++) {
      const lineItem = rawLines[i];
      if (isDocOutlineHeading(lineItem)) {
        expandedLines.push(lineItem);
        continue;
      }
      const prevLine = i > 0 ? rawLines[i - 1] : '';
      const nextLine = i + 1 < rawLines.length ? rawLines[i + 1] : '';
      const allowTwoColon =
        (/^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(lineItem) && /^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(nextLine)) ||
        (/^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(lineItem) && /^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(prevLine));
      const splitParts = splitInlineOptions(lineItem, { allowTwoColon, maxOptionCode: 68 })
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      for (const part of splitParts) {
        const orderParts = splitInlineOrderingItems(part)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        for (const op of orderParts) expandedLines.push(op);
      }
    }

    const qStartRe = Q_START_RE;
    const numStartRe = NUM_START_RE;
    const ansRe = /^(?:Đáp án|Answer|Key)\s*[:\-]?\s*([ABCD])(?![\p{L}\p{N}_])/iu;
    const expRe = /^(?:Giải thích|Lời giải|Explanation|Hướng dẫn)\s*[:\-]?\s*(.+)$/i;

    const blocks = [];
    let current = null;
    let pendingStemLines = [];
    let colonBlockEnd = -1;

    const flushTextBlock = () => {
      if (!current) return;
      if (current.trailingStemLines.length > 0 && Object.keys(current.opts).length === 0) {
        current.stemLines.push(...current.trailingStemLines);
        current.trailingStemLines = [];
      }
      if (current.stemLines.length > 0 || Object.keys(current.opts).length > 0) {
        blocks.push(current);
      }
      current = null;
    };

    for (let i = 0; i < expandedLines.length; i++) {
      const line = expandedLines[i];
      if (isDocOutlineHeading(line)) {
        flushTextBlock();
        pendingStemLines = [];
        continue;
      }

      if (i > colonBlockEnd) {
        const detectedEnd = detectColonOptionBlockEnd(expandedLines, i, { maxOptionCode: 68 });
        if (detectedEnd >= i) {
          colonBlockEnd = detectedEnd;
        }
      }
      const allowColon = i <= colonBlockEnd;
      const optParsed = parseOptionLine(line, allowColon, { maxOptionCode: 68 });

      if (!optParsed && EXERCISE_RUBRIC_RE.test(line)) {
        flushTextBlock();
        pendingStemLines = [];
        continue;
      }

      let qMatch = line.match(qStartRe);
      if (!qMatch && !optParsed) {
        const nm = line.match(numStartRe);
        if (nm && parseInt(nm[1], 10) <= 250) {
          qMatch = nm;
        }
      }

      if (qMatch) {
        flushTextBlock();
        current = {
          num: parseInt(qMatch[1], 10),
          hasExplicitNum: true,
          stemLines: qMatch[2] ? [qMatch[2].trim()] : [],
          opts: {},
          explicitCorrect: '',
          starred: [],
          explanation: '',
          inExplanation: false,
          trailingStemLines: [],
        };
        pendingStemLines = [];
        continue;
      }

      const am = line.match(ansRe);
      if (am && current) {
        current.explicitCorrect = am[1].toUpperCase();
        continue;
      }

      const em = line.match(expRe);
      if (em && current) {
        current.explanation = em[1].trim();
        current.inExplanation = true;
        continue;
      }

      if (optParsed) {
        const { letter, hasStar, optText } = optParsed;

        if (!current) {
          current = {
            num: blocks.length + 1,
            hasExplicitNum: false,
            stemLines: pendingStemLines.length > 0 ? [...pendingStemLines] : [],
            opts: {},
            explicitCorrect: '',
            starred: [],
            explanation: '',
            inExplanation: false,
            trailingStemLines: [],
          };
          pendingStemLines = [];
        } else if (
          letter === 'A' &&
          Object.keys(current.opts).length >= 2 &&
          isOrderingPermutationOption(optText) &&
          !Object.values(current.opts).some((o) => isOrderingPermutationOption(o.replace(/^[A-F]\.\s*/i, '')))
        ) {
          // Demote uppercase A..F ordering sentences into lowercase a..f stemLines on the same question
          const orderedLetters = Object.keys(current.opts).sort();
          for (const l of orderedLetters) {
            const body = current.opts[l].replace(/^[A-F]\.\s*/i, '').trim();
            current.stemLines.push(`${l.toLowerCase()}. ${body}`);
          }
          if (current.trailingStemLines.length > 0) {
            current.stemLines.push(...current.trailingStemLines);
            current.trailingStemLines = [];
          }
          current.opts = {};
          current.starred = [];
        } else if (
          (letter === 'A' && Object.keys(current.opts).length >= 2) ||
          Object.prototype.hasOwnProperty.call(current.opts, letter)
        ) {
          const nextStems = current.trailingStemLines.length > 0 ? [...current.trailingStemLines] : [];
          current.trailingStemLines = [];
          blocks.push(current);
          current = {
            num: blocks.length + 1,
            hasExplicitNum: false,
            stemLines: nextStems,
            opts: {},
            explicitCorrect: '',
            starred: [],
            explanation: '',
            inExplanation: false,
            trailingStemLines: [],
          };
        }

        current.opts[letter] = `${letter}. ${optText}`;
        if (hasStar && !current.starred.includes(letter)) {
          current.starred.push(letter);
        }
        current.inExplanation = false;
        continue;
      }

      if (!current) {
        pendingStemLines.push(line);
      } else if (Object.keys(current.opts).length === 0) {
        current.stemLines.push(line);
      } else if (current.inExplanation) {
        current.explanation += ' ' + line;
      } else {
        current.trailingStemLines.push(line);
      }
    }

    flushTextBlock();

    const parsedQuestions = [];
    for (let idx = 0; idx < blocks.length; idx++) {
      const blk = blocks[idx];
      const optValues = Object.values(blk.opts);
      if (Object.keys(blk.opts).length < 2 && blk.stemLines.length === 0) continue;
      if (!blk.hasExplicitNum && blk.stemLines.length === 0 && isUppercaseOrTitleSectionLabels(optValues)) {
        continue;
      }
      const finalOptions = ['A', 'B', 'C', 'D'].map(
        (letter) => blk.opts[letter] || `${letter}. (Đáp án ${letter})`
      );
      // Only honor inline '*' marks when unambiguous (exactly 1 starred option);
      // otherwise let trailing ĐÁP ÁN block take priority cleanly.
      const unambiguousInline = blk.starred.length === 1 ? blk.starred[0] : '';
      const qId = parsedQuestions.length + 1;
      const finalCorrect =
        blk.explicitCorrect ||
        unambiguousInline ||
        trailingKeys[blk.num] ||
        trailingKeys[qId] ||
        'A';
      parsedQuestions.push({
        id: qId,
        question: joinBlockStemLines(blk.stemLines) || `Question ${qId}`,
        options: finalOptions,
        correct: finalCorrect,
        explanation: blk.explanation || 'Xem lại kiến thức bài học tương ứng trong khóa học.',
      });
    }

    return parsedQuestions;
  }

  // ---- Rich Document Parser (Passages, MCQ A..F, Fill-in, True/False, Weighted Points) ----
  const PASSAGE_EXPLICIT_HEADER_RE =
    /^(?:Đoạn\s*văn|Bài\s*đọc(?:\s*hiểu)?|Đọc\s*hiểu|Reading\s*Passage|Cloze\s*Passage|Passage)\s*(?:số\s*)?([A-Z0-9]+)?(?:\s*[:.\-–—]\s*(.*))?$/iu;
  const PASSAGE_INSTRUCTION_RE =
    /^(?:Read\s+the\s+following\s+(?:passage|text|article|advertisement|announcement|leaflet|notice|email|letter|dialogue|extract|brochure|blog|story|biography|report|review|post|flyer|interview|conversation|message)|Đọc\s+(?:đoạn\s+văn|bài\s+đọc|văn\s+bản|thông\s+báo|tờ\s+rơi|thư|bài\s+báo|quảng\s+cáo|hội\s+thoại|bài\s+viết)\s+(?:sau|dưới\s+đây)|(?:Hoàn\s+thành|Điền\s+vào\s+(?:mỗi\s+)?chỗ\s+trống\s+trong)\s+(?:đoạn\s+văn|bài\s+đọc))/i;
  const QUESTION_RANGE_LINE_RE =
    /^(?:Questions?|Câu|Bài)\s*(\d{1,3})\s*(?:[-–—~]|to|đến)\s*(\d{1,3})\s*[:.\-)]*\s*(.*)$/i;
  const SECTION_HEADER_RE =
    /^(?:PART|PHẦN|SECTION)\s+(?:[IVXLCDM]+|\d+)\b/i;
  const NON_PASSAGE_INSTRUCTION_RE =
    /^(?:Mark\s+the\s+letter|Choose\s+the\s+word|Indicate\s+the\s+(?:word|sentence|underlined)|Chọn\s+(?:từ|phương\s+án|câu|đáp\s+án)|Tìm\s+(?:từ|lỗi\s+sai)|Hoàn\s+thành\s+(?:câu|đoạn\s+hội\s+thoại)|Viết\s+lại\s+câu)/i;
  const EXAM_META_HEADER_RE =
    /^(?:SỞ\s+GD|TRƯỜNG\s+|BỘ\s+GD|ĐỀ\s+(?:THI|KIỂM\s+TRA|ÔN)|KIỂM\s+TRA|MÔN\s*:|THỜI\s+GIAN|MÃ\s+ĐỀ|HỌ\s+(?:VÀ\s+)?TÊN|LỚP\s*:|NGÀY\s+THI|KHỐI\s*:|TRANG\s+\d|PAGE\s+\d)/i;

  function extractRangeFromText(line) {
    if (!line) return null;
    const m = line.match(
      /(?:from\s+|từ\s+(?:câu\s+)?|questions?\s+|câu\s+)?(\d{1,3})\s*(?:[-–—~]|to|đến)\s*(\d{1,3})/i
    );
    if (!m) return null;
    const start = parseInt(m[1], 10);
    const end = parseInt(m[2], 10);
    if (start >= 1 && end >= start && end - start <= 60) {
      return { start, end };
    }
    return null;
  }

  function detectPassageTrigger(line) {
    if (!line) return null;
    const trimmed = String(line).trim();
    if (!trimmed) return null;

    const rangeMatch = trimmed.match(QUESTION_RANGE_LINE_RE);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1], 10);
      const end = parseInt(rangeMatch[2], 10);
      const tail = (rangeMatch[3] || '').trim();
      const hasNonPassageCue = NON_PASSAGE_INSTRUCTION_RE.test(tail) && !/passage|blank|cloze|đoạn\s*văn|bài\s*đọc|chỗ\s*trống/i.test(tail);
      if (end >= start && !hasNonPassageCue) {
        return {
          title: tail && !PASSAGE_INSTRUCTION_RE.test(tail) ? tail : '',
          range: { start, end },
          isExplicit: true,
        };
      }
      return null;
    }

    const expMatch = trimmed.match(PASSAGE_EXPLICIT_HEADER_RE);
    if (expMatch) {
      const numOrLetter = (expMatch[1] || '').trim();
      const extraTitle = (expMatch[2] || '').trim();
      const range = extractRangeFromText(trimmed);
      const cleanLabel = numOrLetter ? `Đoạn văn ${numOrLetter}` : 'Đoạn văn';
      const title = extraTitle && !range ? `${cleanLabel}: ${extraTitle}` : cleanLabel;
      return { title, range, isExplicit: true };
    }

    // Strip optional Exercise/Task/Part/Bài rubric prefix when checking passage/cloze instructions
    const rubricBody = trimmed
      .replace(/^(?:Exercise|Task|Activity|Part|Section|Bài(?:\s+tập)?|Phần)\s*(?:[IVXLCDM]+|\d+|[A-F])?\s*[:.\-)]*\s*/i, '')
      .trim();

    if (PASSAGE_INSTRUCTION_RE.test(trimmed) || (rubricBody && PASSAGE_INSTRUCTION_RE.test(rubricBody))) {
      const range = extractRangeFromText(trimmed);
      return { title: '', range, isExplicit: true };
    }

    // Match Cloze / Passage selection rubrics like:
    // "Exercise 8: Mark the letter A, B, C, or D ... that best fits each of the numbered blanks from 1 to 5."
    const hasClozeOrPassageCue =
      /(?:numbered\s+blanks?|blanks?\s+from\s+\d+|\bcloze\b|\bpassage\b|\barticle\b|\badvertisement\b|\bannouncement\b|\bleaflet\b|\bnotice\b|\bbrochure\b|đoạn\s*văn|bài\s*đọc|chỗ\s+trống\s+(?:từ|trong\s+đoạn))/i.test(
        rubricBody || trimmed
      );
    const isSentenceLevelOnly =
      /(?:each\s+of\s+the\s+following\s+(?:sentences|questions)|in\s+each\s+sentence|mỗi\s+câu\s+sau)/i.test(
        rubricBody || trimmed
      ) && !/numbered\s+blanks?|đoạn\s*văn|bài\s*đọc/i.test(rubricBody || trimmed);
    if (
      hasClozeOrPassageCue &&
      !isSentenceLevelOnly &&
      /^(?:Mark\s+the\s+letter|Choose\s+the|Complete\s+the|Read\s+the|Select\s+the|Fill\s+in|Chọn|Đọc|Hoàn\s+thành|Điền)/i.test(
        rubricBody || trimmed
      )
    ) {
      const range = extractRangeFromText(trimmed);
      return { title: '', range, isExplicit: true };
    }

    if (SECTION_HEADER_RE.test(trimmed) && /(?:reading|đọc\s*hiểu|cloze|đoạn\s*văn)/i.test(trimmed)) {
      return { title: trimmed, range: extractRangeFromText(trimmed), isExplicit: false };
    }

    return null;
  }

  function isStemLikeReadingQuestion(stemText) {
    return /(?:passage|paragraph|author|writer|best\s+title|main\s+idea|refers\s+to|according\s+to|inferred|đoạn\s*văn|bài\s*đọc|tác\s+giả|ý\s+chính|tiêu\s+đề|nội\s+dung\s+nào)/i.test(
      stemText || ''
    );
  }

  function hasFillBlankMarker(text) {
    return /_{2,}|\.{4,}|…{2,}|\[\s*\]|\(\s*\)/.test(text || '');
  }

  function normalizeTrueFalseChoiceText(text) {
    const clean = (text || '').trim().replace(/[.!?:;]+$/, '').toLowerCase();
    if (clean === 'true' || clean === 't' || clean === 'đúng' || clean === 'đ') return 'true';
    if (clean === 'false' || clean === 'f' || clean === 'sai' || clean === 's') return 'false';
    return '';
  }

  function detectTrueFalseFromStem(stemText, trailingLines) {
    const combined = [stemText || '', ...(trailingLines || [])].join('\n');
    const explicitTagRe =
      /(?:\(|\[)?\b(?:True\s*\/\s*False|True\s+or\s+False|T\s*\/\s*F|Đúng\s*\/\s*Sai|Đúng\s+hay\s+Sai|Đ\s*\/\s*S)\b(?:\)|\])?/i;
    if (!explicitTagRe.test(combined)) return null;
    const isEn = /true|false|\bT\s*\/\s*F\b/i.test(combined);
    return { lang: isEn ? 'en' : 'vi' };
  }

  function resolveTfLetterFromToken(token, options) {
    const norm = normalizeTrueFalseChoiceText(token);
    if (!norm) {
      const upper = (token || '').trim().toUpperCase();
      return upper === 'A' || upper === 'B' ? upper : '';
    }
    for (let i = 0; i < options.length; i++) {
      const letter = String.fromCharCode(65 + i);
      const body = options[i].replace(/^[A-F]\.\s*/i, '');
      if (normalizeTrueFalseChoiceText(body) === norm) {
        return letter;
      }
    }
    return norm === 'true' ? 'A' : 'B';
  }

  function normalizeTfGroupToken(raw) {
    if (raw === true) return 'TRUE';
    if (raw === false) return 'FALSE';
    const clean = String(raw || '')
      .trim()
      .replace(/[.!?:;()\[\]]+$/g, '')
      .replace(/^[(\[]+/g, '')
      .trim()
      .toLowerCase();
    if (!clean) return '';
    if (clean === 'đúng' || clean === 'dung' || clean === 'đ' || clean === 'true' || clean === 't') return 'TRUE';
    if (clean === 'sai' || clean === 's' || clean === 'false' || clean === 'f') return 'FALSE';
    return '';
  }

  function parseTfGroupStatementLine(line) {
    if (!line) return null;
    // Strictly lowercase a..f (never uppercase A. B. C. D.)
    const m = String(line).match(/^(\*?)[ \t]*([a-f])(\*?)[ \t]*([.)])[ \t]*(\*?)[ \t]*(.+)$/);
    if (!m) return null;
    const key = m[2];
    const delim = m[4];
    const hasStar = m[1] === '*' || m[3] === '*' || m[5] === '*';
    const text = m[6].trim();
    if (!text) return null;
    // Avoid matching abbreviations inside prose like "a.m." or "e.g."
    if (delim === '.' && /^(?:m\.|p\.m\.|g\.|i\.e\.|etc\.)/i.test(text)) return null;
    return { key, delim, hasStar, text };
  }

  function stripInlineTfGroupAnswer(rawText, hasStar) {
    const raw = String(rawText || '').trim();
    if (!raw) return { text: '', correct: hasStar ? 'TRUE' : '' };

    let m = raw.match(/^(.*?)\s*[\(\[]\s*(Đúng|Sai|Đ|S|True|False|T|F)\s*[\)\]]\.?\s*$/iu);
    if (m && m[1].trim()) {
      const tok = normalizeTfGroupToken(m[2]);
      if (tok) return { text: m[1].trim(), correct: tok };
    }

    m = raw.match(/^(.*?)\s*(?:[|¦]|->|=>|→|[—–])\s*(Đúng|Sai|Đ|S|True|False|T|F)\.?\s*$/iu);
    if (m && m[1].trim()) {
      const tok = normalizeTfGroupToken(m[2]);
      if (tok) return { text: m[1].trim(), correct: tok };
    }

    m = raw.match(/^(.*?)\s*:\s*(Đúng|Sai|True|False)\.?\s*$/iu);
    if (m && m[1].trim()) {
      const tok = normalizeTfGroupToken(m[2]);
      if (tok) return { text: m[1].trim(), correct: tok };
    }

    return { text: raw, correct: hasStar ? 'TRUE' : '' };
  }

  function parseTfGroupAnswerKeyString(rawKey, statements) {
    const map = {};
    const raw = String(rawKey || '').trim();
    if (!raw) return map;

    const namedRe = /(?:^|[^\p{L}\p{N}_])([a-f])\s*(?:[.):\-=>]+|\s+)\s*(Đúng|Sai|Đ|S|True|False|T|F)(?![\p{L}\p{N}_])/giu;
    let m;
    let foundNamed = false;
    while ((m = namedRe.exec(raw)) !== null) {
      const tok = normalizeTfGroupToken(m[2]);
      if (tok) {
        map[m[1].toLowerCase()] = tok;
        foundNamed = true;
      }
    }
    if (foundNamed) return map;

    // Positional tokens: "Đ - S - Đ - Đ" or "Đ, S, Đ, S" or "T F T F"
    const seqTokens = raw
      .split(/[\s,;|\-–—/]+/)
      .map((part) => normalizeTfGroupToken(part))
      .filter(Boolean);
    const subKeys = Array.isArray(statements) && statements.length
      ? statements.map((s) => s.key)
      : ['a', 'b', 'c', 'd', 'e', 'f'];
    if (seqTokens.length >= 2) {
      seqTokens.forEach((tok, idx) => {
        if (idx < subKeys.length) map[subKeys[idx]] = tok;
      });
      return map;
    }

    // Compact string like "ĐSĐS" or "TFTT"
    const compact = raw.replace(/\s+/g, '');
    if (/^[ĐSđsTFtf]{2,6}$/u.test(compact)) {
      Array.from(compact).forEach((ch, idx) => {
        const tok = normalizeTfGroupToken(ch);
        if (tok && idx < subKeys.length) map[subKeys[idx]] = tok;
      });
    }
    return map;
  }

  function extractTfGroupFromLines(linesInput) {
    const lines = (Array.isArray(linesInput) ? linesInput : String(linesInput || '').split('\n'))
      .map((l) => String(l || '').trim())
      .filter((l) => l.length > 0);
    if (lines.length < 2) return null;

    const stemParts = [];
    const statements = [];
    let expectedCode = 97; // 'a'

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const parsed = parseTfGroupStatementLine(line);
      if (parsed && parsed.key.charCodeAt(0) === expectedCode) {
        const stripped = stripInlineTfGroupAnswer(parsed.text, parsed.hasStar);
        statements.push({
          key: parsed.key,
          text: stripped.text,
          correct: stripped.correct,
        });
        expectedCode += 1;
      } else if (statements.length === 0) {
        stemParts.push(line);
      } else {
        // Wrapped continuation line of the previous statement unless a trailing answer/explanation leaked in
        if (/^(?:Đáp\s*án|Answer|Key)\s*[:\-]/i.test(line)) continue;
        const last = statements[statements.length - 1];
        last.text = `${last.text} ${line}`.replace(/\s+/g, ' ').trim();
        // Re-check inline answer after appending wrapped tail
        const rechecked = stripInlineTfGroupAnswer(last.text, false);
        if (rechecked.correct) {
          last.text = rechecked.text;
          if (!last.correct) last.correct = rechecked.correct;
        }
      }
    }

    if (statements.length < 2) return null;
    // Avoid mistaking standalone bare 2-line prose if a/b look like permutation hints
    if (statements.some((s) => isOrderingPermutationOption(s.text))) return null;

    return {
      stem: joinBlockStemLines(stemParts),
      statements,
    };
  }

  function splitMultipleTfGroupsFromLines(linesInput) {
    const rawLines = (Array.isArray(linesInput) ? linesInput : []).map((l) => String(l || '').trim()).filter(Boolean);
    if (rawLines.length === 0) return [];
    const groups = [];
    let cur = [];
    let seenCount = 0;

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      const parsed = parseTfGroupStatementLine(line);
      if (parsed && parsed.key === 'a') {
        if (seenCount >= 2 && cur.length > 0) {
          // Move any trailing stem-like lines (lines right before new 'a)' that don't start with b..f) to next block
          const movedStem = [];
          while (cur.length > 0 && !parseTfGroupStatementLine(cur[cur.length - 1])) {
            const candidate = cur[cur.length - 1];
            if (/[:?]$/.test(candidate) || /^(?:Câu|Các|Cho|Phát\s*biểu|Xét|Thực\s*hiện|Thí\s*nghiệm)/i.test(candidate)) {
              movedStem.unshift(cur.pop());
            } else {
              break;
            }
          }
          groups.push(cur);
          cur = movedStem;
          seenCount = 0;
        }
        seenCount = Math.max(seenCount, 1);
      } else if (parsed && parsed.key.charCodeAt(0) === 97 + seenCount) {
        seenCount += 1;
      }
      cur.push(line);
    }
    if (cur.length > 0) groups.push(cur);
    return groups.filter((g) => extractTfGroupFromLines(g) !== null);
  }

  function distributeQuestionPoints(questions, totalScore) {
    const count = questions.length;
    if (count === 0) return;
    const totalCents = Math.round(totalScore * 100);
    const baseCents = Math.floor(totalCents / count);
    const remainder = totalCents - baseCents * count;
    for (let i = 0; i < count; i++) {
      // Distribute extra 0.01 cents evenly at the end so exact sum equals totalScore
      const cents = baseCents + (i >= count - remainder ? 1 : 0);
      questions[i].points = Number((cents / 100).toFixed(2));
    }
  }

  function parseExamDocument(rawText, options) {
    const opts = options && typeof options === 'object' ? options : {};
    const autoDetectAnswers = opts.autoDetectAnswers !== false;
    const autoDetectPassages = opts.autoDetectPassages !== false;
    const rawTotal = Number(opts.totalScore);
    const totalScore = Number.isFinite(rawTotal) && rawTotal > 0 ? rawTotal : 10;
    const externalKeyMap = opts.keyMap && typeof opts.keyMap === 'object' ? opts.keyMap : null;

    const emptyResult = {
      questions: [],
      passages: [],
      stats: {
        total: 0,
        mcqCount: 0,
        fillCount: 0,
        tfCount: 0,
        passageCount: 0,
        missingAnswerIndices: [],
      },
    };
    if (!rawText || !rawText.trim()) return emptyResult;

    const normalized = rawText
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();

    const { bodyText, trailingKeys } = extractTrailingAnswerKey(normalized, { flexible: true });

    // Preserve empty lines as paragraph breaks for reading passages
    const rawLines = normalizeMalformedOptionMarkers(bodyText.split('\n').map((l) => l.trim()));
    const expandedLines = [];
    for (let i = 0; i < rawLines.length; i++) {
      const rawLine = rawLines[i];
      if (!rawLine) {
        if (expandedLines.length > 0 && expandedLines[expandedLines.length - 1] !== '') {
          expandedLines.push('');
        }
        continue;
      }
      if (isDocOutlineHeading(rawLine)) {
        expandedLines.push(rawLine);
        continue;
      }
      const prevLine = i > 0 ? rawLines[i - 1] : '';
      const nextLine = i + 1 < rawLines.length ? rawLines[i + 1] : '';
      const allowTwoColon =
        (/^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(rawLine) && /^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(nextLine)) ||
        (/^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(rawLine) && /^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(prevLine));
      const splitParts = splitInlineOptions(rawLine, { allowTwoColon, maxOptionCode: 70 })
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      for (const part of splitParts) {
        const orderParts = splitInlineOrderingItems(part)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        for (const op of orderParts) expandedLines.push(op);
      }
    }

    const qStartRe = Q_START_RE;
    const numStartRe = NUM_START_RE;
    const ansColonRe = /^(?:Đáp\s*án(?:\s*đúng)?|Answer(?:\s*key)?|Correct(?:\s*answer)?|Key)\s*[:\-]\s*(.+)$/iu;
    const ansSpaceRe = /^(?:Đáp\s*án(?:\s*đúng)?|Answer|Key)\s+(?:là\s+|is\s+)?([ABCDEF]|True|False|Đúng|Sai)\s*\.?$/iu;
    const expRe = /^(?:Giải thích|Lời giải|Explanation|Hướng dẫn)\s*[:\-]?\s*(.+)$/i;

    const blocks = [];
    const passages = [];
    let current = null;
    let pendingStemLines = [];
    let activePassageDraft = null; // currently collecting prose lines for a passage
    let activePassageCtx = null; // { id, range, linkedCount, lastLinkedQNum } for linking upcoming questions
    let activeExerciseMode = null; // 'tf' | 'fill' | null
    let activeExerciseLang = 'en';
    let colonBlockEnd = -1;

    const updateExerciseModeFromLine = (rubricLine) => {
      const mode = detectExerciseModeFromRubric(rubricLine);
      activeExerciseMode = mode;
      if (mode === 'tf') {
        activeExerciseLang = /đúng|sai|đ\s*\/\s*s/i.test(rubricLine) ? 'vi' : 'en';
      } else {
        activeExerciseLang = 'en';
      }
    };

    const finalizeActivePassage = () => {
      if (!activePassageDraft) return;
      const content = activePassageDraft.lines
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      if (content) {
        const pid = `p-${passages.length + 1}`;
        let range = activePassageDraft.range;
        if (!range) {
          const clozeNums = extractClozeBlankNumbers(content);
          range = inferRangeFromClozeNumbers(clozeNums);
        }
        const defaultTitle = range
          ? `Đoạn văn ${passages.length + 1} (Câu ${range.start}–${range.end})`
          : `Đoạn văn ${passages.length + 1}`;
        passages.push({
          id: pid,
          title: activePassageDraft.title || defaultTitle,
          content,
          audioUrl: '',
          imageUrl: '',
        });
        activePassageCtx = { id: pid, range, linkedCount: 0, lastLinkedQNum: 0 };
      } else {
        activePassageCtx = null;
      }
      activePassageDraft = null;
    };

    const flushCurrentBlock = () => {
      if (!current) return;
      if (current.trailingStemLines.length > 0 && Object.keys(current.opts).length === 0) {
        current.stemLines.push(...current.trailingStemLines);
        current.trailingStemLines = [];
      }
      if (current.stemLines.length > 0 || Object.keys(current.opts).length > 0 || current.explicitAnswerRaw) {
        blocks.push(current);
      }
      current = null;
    };

    const flushPendingTfGroups = () => {
      if (!pendingStemLines || pendingStemLines.length < 2) return;
      if (extractTfGroupFromLines(pendingStemLines)) {
        const groups = splitMultipleTfGroupsFromLines(pendingStemLines);
        for (const gLines of groups) {
          const gNum = blocks.length + 1;
          blocks.push({
            num: gNum,
            hasExplicitNum: false,
            stemLines: gLines,
            opts: {},
            explicitAnswerRaw: '',
            starred: [],
            explanation: '',
            inExplanation: false,
            trailingStemLines: [],
            passageId: resolvePassageIdForQuestion(gNum),
            exerciseMode: 'tf',
            exerciseLang: activeExerciseLang,
          });
        }
        pendingStemLines = [];
      }
    };

    const resolvePassageIdForQuestion = (qNum) => {
      if (!autoDetectPassages || !activePassageCtx) return '';
      if (activePassageCtx.range) {
        const { start, end } = activePassageCtx.range;
        if (qNum >= start && qNum <= end) {
          const pid = activePassageCtx.id;
          activePassageCtx.linkedCount += 1;
          activePassageCtx.lastLinkedQNum = qNum;
          if (qNum >= end || activePassageCtx.linkedCount >= end - start + 1) {
            activePassageCtx = null;
          }
          return pid;
        }
        if (qNum > end) {
          activePassageCtx = null;
          return '';
        }
        return '';
      }
      if (activePassageCtx.lastLinkedQNum > 0 && qNum < activePassageCtx.lastLinkedQNum) {
        activePassageCtx = null;
        return '';
      }
      activePassageCtx.linkedCount += 1;
      activePassageCtx.lastLinkedQNum = qNum;
      return activePassageCtx.id;
    };

    const tryAutoDetectPassageFromLines = (linesArr, nextQuestionStem) => {
      if (!autoDetectPassages || !Array.isArray(linesArr) || linesArr.length === 0 || activePassageCtx) return;
      const proseCandidate = linesArr
        .filter((l) => !EXAM_META_HEADER_RE.test(l))
        .join('\n')
        .trim();
      if (!proseCandidate) return;
      const clozeNums = extractClozeBlankNumbers(proseCandidate);
      const hasCloze = clozeNums.length >= 2;
      if ((hasCloze && proseCandidate.length >= 30) || (proseCandidate.length >= 120 && isStemLikeReadingQuestion(nextQuestionStem || ''))) {
        const pid = `p-${passages.length + 1}`;
        const inferredRange = hasCloze ? inferRangeFromClozeNumbers(clozeNums) : null;
        const defaultTitle = inferredRange
          ? `Đoạn văn ${passages.length + 1} (Câu ${inferredRange.start}–${inferredRange.end})`
          : `Đoạn văn ${passages.length + 1}`;
        passages.push({
          id: pid,
          title: defaultTitle,
          content: proseCandidate,
          audioUrl: '',
          imageUrl: '',
        });
        activePassageCtx = { id: pid, range: inferredRange, linkedCount: 0, lastLinkedQNum: 0 };
      }
    };

    for (let i = 0; i < expandedLines.length; i++) {
      const line = expandedLines[i];
      if (line === '') {
        if (activePassageDraft && activePassageDraft.lines.length > 0) {
          const prev = activePassageDraft.lines[activePassageDraft.lines.length - 1];
          if (prev !== '') activePassageDraft.lines.push('');
        }
        continue;
      }

      // 0. Intercept outline/section headings BEFORE optParsed / isSequentialOpt
      if (isDocOutlineHeading(line)) {
        flushCurrentBlock();
        flushPendingTfGroups();
        finalizeActivePassage();
        activePassageCtx = null;
        activeExerciseMode = null;
        activeExerciseLang = 'en';
        pendingStemLines = [];
        if (
          autoDetectPassages &&
          SECTION_HEADER_RE.test(line) &&
          /(?:reading|đọc\s*hiểu|cloze|đoạn\s*văn)/i.test(line)
        ) {
          activePassageDraft = {
            title: line.trim(),
            range: extractRangeFromText(line),
            lines: [],
          };
        }
        continue;
      }

      if (i > colonBlockEnd) {
        const detectedEnd = detectColonOptionBlockEnd(expandedLines, i, { maxOptionCode: 70 });
        if (detectedEnd >= i) {
          colonBlockEnd = detectedEnd;
        }
      }
      const allowColon = i <= colonBlockEnd;
      const optParsed = parseOptionLine(line, allowColon, { maxOptionCode: 70 });

      // Prevent stray 'E.' / 'F.' lines unless previous option letters exist sequentially
      const isSequentialOpt =
        optParsed &&
        (optParsed.letter <= 'D' ||
          (optParsed.letter === 'E' && current && Object.prototype.hasOwnProperty.call(current.opts, 'D')) ||
          (optParsed.letter === 'F' && current && Object.prototype.hasOwnProperty.call(current.opts, 'E')));

      // 1. Check passage header / exercise / section break BEFORE matching single question numbers
      const rawPassageTrigger = detectPassageTrigger(line);
      const passageTrigger = autoDetectPassages ? rawPassageTrigger : null;
      if (passageTrigger && !isSequentialOpt) {
        flushCurrentBlock();
        flushPendingTfGroups();
        finalizeActivePassage();
        activePassageCtx = null;
        updateExerciseModeFromLine(line);
        pendingStemLines = [];
        activePassageDraft = {
          title: passageTrigger.title,
          range: passageTrigger.range,
          lines: [],
        };
        continue;
      }

      if (!isSequentialOpt && TF_TABLE_HEADER_RE.test(line)) {
        if (activePassageDraft) finalizeActivePassage();
        flushCurrentBlock();
        activeExerciseMode = 'tf';
        if (/đúng|sai|đ\s*\/\s*s/i.test(line)) {
          activeExerciseLang = 'vi';
        }
        pendingStemLines = [];
        continue;
      }

      const detectedRubricMode = detectExerciseModeFromRubric(line);
      const isRubricOrSection =
        !isSequentialOpt &&
        (SECTION_HEADER_RE.test(line) ||
          EXERCISE_RUBRIC_RE.test(line) ||
          (RUBRIC_VERB_START_RE.test(line) && (detectedRubricMode !== null || rawPassageTrigger !== null)) ||
          (NON_PASSAGE_INSTRUCTION_RE.test(line) && !rawPassageTrigger));

      if (isRubricOrSection) {
        flushCurrentBlock();
        flushPendingTfGroups();
        finalizeActivePassage();
        activePassageCtx = null;
        updateExerciseModeFromLine(line);
        pendingStemLines = [];
        continue;
      }

      // Check range lines even when autoDetectPassages is false so "Questions 6-10:" isn't parsed as Question 6
      if (!isSequentialOpt && QUESTION_RANGE_LINE_RE.test(line)) {
        flushCurrentBlock();
        continue;
      }

      let qMatch = null;
      let isExplicitQPrefix = false;
      if (!isSequentialOpt) {
        const qm = line.match(qStartRe);
        if (qm) {
          qMatch = qm;
          isExplicitQPrefix = true;
        } else {
          const nm = line.match(numStartRe);
          if (nm && parseInt(nm[1], 10) <= 250) {
            qMatch = nm;
          }
        }
      }

      // If collecting passage prose and a plain numbered line appears (e.g. "1. Be kind."), verify it looks like a question
      if (qMatch && activePassageDraft && !isExplicitQPrefix) {
        const stemTail = (qMatch[2] || '').trim();
        let lookaheadIsQuestion = hasFillBlankMarker(stemTail);
        if (!lookaheadIsQuestion && activeExerciseMode === 'tf') {
          if (stripTrueFalseAnswerFromLine(stemTail).token) lookaheadIsQuestion = true;
        }
        if (!lookaheadIsQuestion && activeExerciseMode === 'fill') {
          if (extractInlineFillAnswer(stemTail).acceptedAnswers.length > 0) lookaheadIsQuestion = true;
        }
        if (!lookaheadIsQuestion) {
          for (let la = i + 1; la < Math.min(expandedLines.length, i + 6); la++) {
            const nxt = expandedLines[la];
            if (!nxt) continue;
            if (parseOptionLine(nxt, true, { maxOptionCode: 70 }) || ansColonRe.test(nxt) || ansSpaceRe.test(nxt)) {
              lookaheadIsQuestion = true;
              break;
            }
            if (activeExerciseMode === 'tf' && /^\d{1,3}\s*[.):\-]/.test(nxt)) {
              lookaheadIsQuestion = true;
              break;
            }
            if (qStartRe.test(nxt) || detectPassageTrigger(nxt) || EXERCISE_RUBRIC_RE.test(nxt)) break;
          }
        }
        if (!lookaheadIsQuestion) {
          activePassageDraft.lines.push(line);
          continue;
        }
      }

      if (qMatch) {
        if (
          autoDetectPassages &&
          current &&
          Object.keys(current.opts).length >= 2 &&
          current.trailingStemLines.length > 0 &&
          !activePassageDraft &&
          !activePassageCtx
        ) {
          const trailingCloze = extractClozeBlankNumbers(current.trailingStemLines.join('\n'));
          const trailingLen = current.trailingStemLines.join('\n').trim().length;
          if (trailingCloze.length >= 2 || (trailingLen >= 120 && isStemLikeReadingQuestion(qMatch[2] || ''))) {
            const promotedLines = [...current.trailingStemLines];
            current.trailingStemLines = [];
            flushCurrentBlock();
            tryAutoDetectPassageFromLines(promotedLines, qMatch[2] || '');
          } else {
            flushCurrentBlock();
          }
        } else {
          flushCurrentBlock();
        }

        flushPendingTfGroups();
        if (activePassageDraft) {
          finalizeActivePassage();
        } else if (autoDetectPassages && pendingStemLines.length > 0 && !activePassageCtx) {
          tryAutoDetectPassageFromLines(pendingStemLines, qMatch[2] || '');
        }
        const qNum = parseInt(qMatch[1], 10);
        const passageId = resolvePassageIdForQuestion(qNum);
        current = {
          num: qNum,
          hasExplicitNum: true,
          stemLines: qMatch[2] ? [qMatch[2].trim()] : [],
          opts: {},
          explicitAnswerRaw: '',
          starred: [],
          explanation: '',
          inExplanation: false,
          trailingStemLines: [],
          passageId,
          exerciseMode: activeExerciseMode,
          exerciseLang: activeExerciseLang,
        };
        pendingStemLines = [];
        continue;
      }

      const am = line.match(ansColonRe) || line.match(ansSpaceRe);
      if (am && current) {
        current.explicitAnswerRaw = am[1].trim();
        current.inExplanation = false;
        continue;
      }

      const em = line.match(expRe);
      if (em && current) {
        current.explanation = em[1].trim();
        current.inExplanation = true;
        continue;
      }

      if (isSequentialOpt) {
        const { letter, hasStar, optText } = optParsed;
        if (!current) {
          if (activePassageDraft) finalizeActivePassage();
          const qNum = blocks.length + 1;
          current = {
            num: qNum,
            hasExplicitNum: false,
            stemLines: pendingStemLines.length > 0 ? [...pendingStemLines] : [],
            opts: {},
            explicitAnswerRaw: '',
            starred: [],
            explanation: '',
            inExplanation: false,
            trailingStemLines: [],
            passageId: resolvePassageIdForQuestion(qNum),
            exerciseMode: activeExerciseMode,
            exerciseLang: activeExerciseLang,
          };
          pendingStemLines = [];
        } else if (
          letter === 'A' &&
          Object.keys(current.opts).length >= 2 &&
          isOrderingPermutationOption(optText) &&
          !Object.values(current.opts).some((o) => isOrderingPermutationOption(o.replace(/^[A-F]\.\s*/i, '')))
        ) {
          // Demote earlier uppercase A..F ordering sentences into lowercase a..f stemLines on the same question
          const orderedLetters = Object.keys(current.opts).sort();
          for (const l of orderedLetters) {
            const body = current.opts[l].replace(/^[A-F]\.\s*/i, '').trim();
            current.stemLines.push(`${l.toLowerCase()}. ${body}`);
          }
          if (current.trailingStemLines.length > 0) {
            current.stemLines.push(...current.trailingStemLines);
            current.trailingStemLines = [];
          }
          current.opts = {};
          current.starred = [];
        } else if (
          (letter === 'A' && Object.keys(current.opts).length >= 2) ||
          Object.prototype.hasOwnProperty.call(current.opts, letter)
        ) {
          const nextStems = current.trailingStemLines.length > 0 ? [...current.trailingStemLines] : [];
          current.trailingStemLines = [];
          blocks.push(current);
          const qNum = blocks.length + 1;
          current = {
            num: qNum,
            hasExplicitNum: false,
            stemLines: nextStems,
            opts: {},
            explicitAnswerRaw: '',
            starred: [],
            explanation: '',
            inExplanation: false,
            trailingStemLines: [],
            passageId: resolvePassageIdForQuestion(qNum),
            exerciseMode: activeExerciseMode,
            exerciseLang: activeExerciseLang,
          };
        }

        current.opts[letter] = `${letter}. ${optText}`;
        if (hasStar && !current.starred.includes(letter)) {
          current.starred.push(letter);
        }
        current.inExplanation = false;
        continue;
      }

      if (activePassageDraft) {
        activePassageDraft.lines.push(line);
      } else if (
        activeExerciseMode === 'tf' &&
        stripTrueFalseAnswerFromLine(line).token &&
        !isDocOutlineHeading(line)
      ) {
        if (current) {
          if (Object.keys(current.opts).length === 0) {
            const curHasToken =
              Boolean(current.explicitAnswerRaw) ||
              Boolean(stripTrueFalseAnswerFromLine(current.stemLines.join(' ')).token);
            if (!curHasToken) {
              current.stemLines.push(line);
              flushCurrentBlock();
              continue;
            }
          }
          flushCurrentBlock();
        }
        const nextStems =
          pendingStemLines.length > 0 ? [...pendingStemLines, line] : [line];
        pendingStemLines = [];
        current = {
          num: blocks.length + 1,
          hasExplicitNum: false,
          stemLines: nextStems,
          opts: {},
          explicitAnswerRaw: '',
          starred: [],
          explanation: '',
          inExplanation: false,
          trailingStemLines: [],
          passageId: resolvePassageIdForQuestion(blocks.length + 1),
          exerciseMode: 'tf',
          exerciseLang: activeExerciseLang,
        };
        flushCurrentBlock();
      } else if (!current) {
        pendingStemLines.push(line);
      } else if (Object.keys(current.opts).length === 0) {
        current.stemLines.push(line);
      } else if (current.inExplanation) {
        current.explanation += ' ' + line;
      } else {
        current.trailingStemLines.push(line);
      }
    }

    flushCurrentBlock();
    flushPendingTfGroups();
    if (activePassageDraft) finalizeActivePassage();

    const keptBlocks = blocks.filter((blk) => {
      const optValues = Object.values(blk.opts);
      if (optValues.length < 2 && blk.stemLines.length === 0 && !blk.explicitAnswerRaw) return false;
      if (!blk.hasExplicitNum && !blk.passageId && blk.stemLines.length === 0 && isUppercaseOrTitleSectionLabels(optValues)) {
        return false;
      }
      return true;
    });

    let hasNumberRestart = false;
    let maxSeenExplicitNum = 0;
    for (let bIdx = 0; bIdx < keptBlocks.length; bIdx++) {
      const blk = keptBlocks[bIdx];
      if (blk.hasExplicitNum && blk.num > 0) {
        if (blk.num <= maxSeenExplicitNum || (bIdx > 0 && blk.num === 1)) {
          hasNumberRestart = true;
          break;
        }
        maxSeenExplicitNum = blk.num;
      }
    }

    const parsedQuestions = [];
    const missingAnswerIndices = [];
    let mcqCount = 0;
    let fillCount = 0;
    let tfCount = 0;
    let tfGroupCount = 0;

    for (let idx = 0; idx < keptBlocks.length; idx++) {
      const blk = keptBlocks[idx];
      const optLetters = Object.keys(blk.opts).sort();
      let stemLinesCopy = blk.stemLines.slice();
      let stemText = joinBlockStemLines(stemLinesCopy);

      const qId = parsedQuestions.length + 1;
      const extKeyVal =
        externalKeyMap &&
        (hasNumberRestart
          ? externalKeyMap[qId] ?? externalKeyMap[String(qId)]
          : externalKeyMap[blk.num] ?? externalKeyMap[qId] ?? externalKeyMap[String(blk.num)] ?? externalKeyMap[String(qId)]);
      const trailingVal = hasNumberRestart
        ? trailingKeys[qId] || ''
        : trailingKeys[blk.num] || trailingKeys[qId] || '';
      const unambiguousInline = blk.starred.length === 1 ? blk.starred[0] : '';

      let type = 'mcq';
      let finalOptions = [];
      let correct = '';
      let acceptedAnswers = [];
      let statements = [];

      if (optLetters.length >= 2) {
        const rawKeyCandidate = blk.explicitAnswerRaw || extKeyVal || trailingVal || '';
        const maxCode = optLetters[optLetters.length - 1].charCodeAt(0);
        const maxIdx = Math.max(1, maxCode - 65);
        for (let c = 0; c <= maxIdx; c++) {
          const letter = String.fromCharCode(65 + c);
          finalOptions.push(blk.opts[letter] || `${letter}. (Đáp án ${letter})`);
        }

        // Check if 2-option True/False or Đúng/Sai
        if (finalOptions.length === 2) {
          const b0 = normalizeTrueFalseChoiceText(finalOptions[0].replace(/^A\.\s*/i, ''));
          const b1 = normalizeTrueFalseChoiceText(finalOptions[1].replace(/^B\.\s*/i, ''));
          if (b0 && b1 && b0 !== b1) {
            type = 'tf';
          }
        }

        if (autoDetectAnswers) {
          const candidate = rawKeyCandidate || unambiguousInline;
          if (type === 'tf') {
            correct = resolveTfLetterFromToken(candidate, finalOptions);
          } else if (candidate) {
            const trimmedCand = String(candidate).trim();
            if (/^[A-F]$/i.test(trimmedCand)) {
              const candLetter = trimmedCand.toUpperCase();
              if (candLetter.charCodeAt(0) - 65 < finalOptions.length) {
                correct = candLetter;
              }
            } else {
              // Match answer text against option body when trailing/inline answer wrote the word itself
              const matchedIdx = finalOptions.findIndex(
                (o) => o.replace(/^[A-F]\.\s*/i, '').trim().toLowerCase() === trimmedCand.toLowerCase()
              );
              if (matchedIdx >= 0) {
                correct = String.fromCharCode(65 + matchedIdx);
              }
            }
          }
        }
      } else {
        const tfGroupRes = extractTfGroupFromLines(stemLinesCopy);
        if (tfGroupRes && tfGroupRes.statements.length >= 2) {
          type = 'tf_group';
          stemText = tfGroupRes.stem || '';
          finalOptions = [];
          acceptedAnswers = [];
          statements = tfGroupRes.statements.map((s) => ({ ...s }));
          const groupKeyRaw = blk.explicitAnswerRaw || extKeyVal || trailingVal || '';
          if (autoDetectAnswers && groupKeyRaw) {
            const parsedMap = parseTfGroupAnswerKeyString(groupKeyRaw, statements);
            statements.forEach((st) => {
              if (parsedMap[st.key]) st.correct = parsedMap[st.key];
            });
          }
        } else {
          // No A..F options or a..f group parsed -> True/False (via rubric or cue) or Fill-in-the-blank
          let inlineTfToken = '';
          if (blk.exerciseMode === 'tf') {
            if (stemLinesCopy.length >= 2 && /^(?:True|False|T|F|Đúng|Sai|Đ|S)$/i.test(stemLinesCopy[stemLinesCopy.length - 1])) {
              inlineTfToken = stemLinesCopy.pop();
              stemText = joinBlockStemLines(stemLinesCopy);
            } else {
              const stripped = stripTrueFalseAnswerFromLine(stemText);
              stemText = stripped.statement;
              inlineTfToken = stripped.token;
            }
          }

          const preFillKey = blk.explicitAnswerRaw || inlineTfToken || extKeyVal || trailingVal || '';
          const tfHint = detectTrueFalseFromStem(stemText, blk.trailingStemLines);
          const ansIsTf = Boolean(normalizeTrueFalseChoiceText(preFillKey));

          if (blk.exerciseMode !== 'fill' && (blk.exerciseMode === 'tf' || tfHint || (ansIsTf && !hasFillBlankMarker(stemText)))) {
            type = 'tf';
            const useEn =
              blk.exerciseMode === 'tf'
                ? blk.exerciseLang !== 'vi' && !/đúng|sai/i.test(preFillKey)
                : tfHint
                ? tfHint.lang === 'en'
                : /^(?:true|false|t|f)$/i.test(String(preFillKey).trim());
            finalOptions = useEn ? ['A. True', 'B. False'] : ['A. Đúng', 'B. Sai'];
            if (autoDetectAnswers && preFillKey) {
              correct = resolveTfLetterFromToken(preFillKey, finalOptions);
            }
          } else {
            type = 'fill';
            finalOptions = [];
            const inlineFill = extractInlineFillAnswer(stemText);
            if (inlineFill.acceptedAnswers.length > 0 && !blk.explicitAnswerRaw) {
              stemText = inlineFill.statement;
            }
            // Never assign single letters A..F from trailingKeys to type === 'fill'
            const safeTrailingVal =
              trailingVal && /^[A-F]$/i.test(String(trailingVal).trim()) ? '' : trailingVal;
            const fillKeyCandidate =
              blk.explicitAnswerRaw ||
              inlineFill.acceptedAnswers.join(' | ') ||
              extKeyVal ||
              safeTrailingVal ||
              '';
            if (autoDetectAnswers && fillKeyCandidate) {
              acceptedAnswers = String(fillKeyCandidate)
                .split(/\s*\|\s*/)
                .map((s) => s.trim())
                .filter(Boolean);
              correct = acceptedAnswers[0] || '';
            }
          }
        }
      }

      if (type === 'mcq') mcqCount += 1;
      else if (type === 'fill') fillCount += 1;
      else if (type === 'tf') tfCount += 1;
      else if (type === 'tf_group') tfGroupCount += 1;

      const hasAnswer =
        type === 'tf_group'
          ? statements.length >= 2 && statements.every((s) => s.correct === 'TRUE' || s.correct === 'FALSE')
          : Boolean(correct);
      if (!hasAnswer) {
        missingAnswerIndices.push(parsedQuestions.length);
      }

      const linkedPid = autoDetectPassages ? blk.passageId || '' : '';
      const displayQuestion =
        stemText ||
        (type === 'tf_group'
          ? `Câu ${blk.num || qId}. Chọn Đúng hoặc Sai cho mỗi ý sau:`
          : linkedPid
          ? `Question ${blk.num || qId} — Chỗ trống (${blk.num || qId})`
          : `Question ${qId}`);

      parsedQuestions.push({
        id: qId,
        type,
        question: displayQuestion,
        options: finalOptions,
        statements: type === 'tf_group' ? statements : [],
        correct,
        acceptedAnswers,
        explanation: blk.explanation || '',
        points: 0,
        passageId: linkedPid,
        imageUrl: '',
        audioUrl: '',
      });
    }

    distributeQuestionPoints(parsedQuestions, totalScore);

    return {
      questions: parsedQuestions,
      passages: autoDetectPassages ? passages : [],
      stats: {
        total: parsedQuestions.length,
        mcqCount,
        fillCount,
        tfCount,
        tfGroupCount,
        passageCount: autoDetectPassages ? passages.length : 0,
        missingAnswerIndices,
      },
    };
  }

  // Native zero-CDN-dependency ZIP extractor using DataView + DecompressionStream('deflate-raw')
  async function extractZipEntriesNative(arrayBuffer, matchFn) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    const decoder = new TextDecoder('utf-8');
    const out = {};

    // Locate End of Central Directory (EOCD: signature 0x06054b50)
    let eocdOffset = -1;
    const minEocd = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minEocd; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }

    if (eocdOffset >= 0) {
      const totalEntries = view.getUint16(eocdOffset + 10, true);
      const cdOffset = view.getUint32(eocdOffset + 16, true);
      let ptr = cdOffset;
      for (let e = 0; e < totalEntries && ptr + 46 <= bytes.length; e++) {
        if (view.getUint32(ptr, true) !== 0x02014b50) break;
        const method = view.getUint16(ptr + 10, true);
        const compSize = view.getUint32(ptr + 20, true);
        const nameLen = view.getUint16(ptr + 28, true);
        const extraLen = view.getUint16(ptr + 30, true);
        const commentLen = view.getUint16(ptr + 32, true);
        const localHeaderOffset = view.getUint32(ptr + 42, true);
        const name = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        ptr += 46 + nameLen + extraLen + commentLen;

        if (matchFn(name) && localHeaderOffset + 30 <= bytes.length) {
          if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) continue;
          const lfNameLen = view.getUint16(localHeaderOffset + 26, true);
          const lfExtraLen = view.getUint16(localHeaderOffset + 28, true);
          const dataStart = localHeaderOffset + 30 + lfNameLen + lfExtraLen;
          const compBytes = bytes.subarray(dataStart, dataStart + compSize);
          if (method === 0) {
            out[name] = decoder.decode(compBytes);
          } else if (method === 8 && typeof DecompressionStream === 'function') {
            const ds = new DecompressionStream('deflate-raw');
            const writer = ds.writable.getWriter();
            writer.write(compBytes);
            writer.close();
            const decompressedBuf = await new Response(ds.readable).arrayBuffer();
            out[name] = decoder.decode(new Uint8Array(decompressedBuf));
          }
        }
      }
    }
    return out;
  }

  async function extractZipEntryNative(arrayBuffer, targetPath) {
    const targetLower = targetPath.toLowerCase();
    const map = await extractZipEntriesNative(arrayBuffer, (name) => name.toLowerCase() === targetLower);
    const firstKey = Object.keys(map)[0];
    return firstKey ? map[firstKey] : null;
  }

  function getRunEmphasisMask(rNode) {
    const rPr = rNode.getElementsByTagName('w:rPr')[0] || rNode.getElementsByTagName('rPr')[0];
    if (!rPr) return 0;
    let mask = 0;
    const u = rPr.getElementsByTagName('w:u')[0] || rPr.getElementsByTagName('u')[0];
    if (u) {
      const uVal = (u.getAttribute('w:val') || u.getAttribute('val') || 'single').toLowerCase();
      if (uVal && uVal !== 'none') mask |= EMP_UNDERLINE;
    }
    const hl = rPr.getElementsByTagName('w:highlight')[0] || rPr.getElementsByTagName('highlight')[0];
    if (hl) {
      const hVal = (hl.getAttribute('w:val') || hl.getAttribute('val') || '').toLowerCase();
      if (hVal && hVal !== 'none') mask |= EMP_HIGHLIGHT;
    }
    const col = rPr.getElementsByTagName('w:color')[0] || rPr.getElementsByTagName('color')[0];
    if (col) {
      const cVal = (col.getAttribute('w:val') || col.getAttribute('val') || '').toUpperCase();
      if (/^(FF0000|C00000|EE0000|D00000|CC0000|B41625|E11D48|DC2626|00B050|008000)$/.test(cVal)) {
        mask |= EMP_COLOR;
      }
    }
    return mask;
  }

  function isRunEmphasizedAsAnswer(rNode) {
    return getRunEmphasisMask(rNode) !== 0;
  }

  function isMajorityWholeBodyEmphasized(lineText, lineFlags, bodyStart, bodyEnd, bitMask) {
    let totalNonSpace = 0;
    let empNonSpace = 0;
    let hasValidEmpRun = false;

    let i = bodyStart;
    while (i < bodyEnd) {
      if (/\s/.test(lineText[i])) {
        i++;
        continue;
      }

      if ((lineFlags[i] & bitMask) !== 0) {
        const runStart = i;
        while (i < bodyEnd && (lineFlags[i] & bitMask) !== 0) {
          if (!/\s/.test(lineText[i])) {
            totalNonSpace++;
            empNonSpace++;
          }
          i++;
        }

        // Trim trailing whitespace from the emphasized span to check adjacent word letters
        let runEnd = i;
        while (runEnd > runStart && /\s/.test(lineText[runEnd - 1])) runEnd--;
        const runText = lineText.slice(runStart, runEnd).trim();
        const prevChar = runStart > bodyStart ? lineText[runStart - 1] : '';
        const nextChar = runEnd < bodyEnd ? lineText[runEnd] : '';
        const touchesWordLetter = /\p{L}/u.test(prevChar) || /\p{L}/u.test(nextChar);
        const isPartialSingleWord = touchesWordLetter && !/\s/.test(runText);

        if (!isPartialSingleWord) {
          hasValidEmpRun = true;
        }
      } else {
        totalNonSpace++;
        i++;
      }
    }

    if (totalNonSpace === 0 || empNonSpace === 0) return false;
    // Never treat partial-word phonetic underlines (e.g., "<u>a</u>pple", "<u>th</u>is", "<u>ea</u>t", "work<u>ed</u>") as answer keys
    if (!hasValidEmpRun) return false;
    // Require strict majority (> 50%) of the option text to be emphasized
    return empNonSpace > totalNonSpace * 0.5;
  }

  function evaluateOptionEmphasisTier(lineText, lineFlags, seg) {
    const strongMask = EMP_HIGHLIGHT | EMP_COLOR;
    // Tier 1: Option label prefix or majority of option body is highlighted or answer-colored
    if ((lineFlags[seg.letterIndex] & strongMask) !== 0) return 1;
    if (isMajorityWholeBodyEmphasized(lineText, lineFlags, seg.bodyStart, seg.bodyEnd, strongMask)) {
      return 1;
    }
    // Tier 2: Option label prefix itself (A./B./C./D.) is underlined (e.g. "<u>B.</u> answer" or "<u>B. answer</u>")
    if ((lineFlags[seg.letterIndex] & EMP_UNDERLINE) !== 0) return 2;
    // Tier 3: Majority of whole-word option body is underlined (never short phonetic substrings inside a word)
    if (isMajorityWholeBodyEmphasized(lineText, lineFlags, seg.bodyStart, seg.bodyEnd, EMP_UNDERLINE)) {
      return 3;
    }
    return 0;
  }

  function locateLineOptionSegments(lineText) {
    const raw = String(lineText || '');
    const mapSegmentsBack = (segs, origIndices) => {
      if (!origIndices) return segs;
      const toOrig = (pos) => {
        if (pos <= 0) return 0;
        if (pos >= origIndices.length) return raw.length;
        for (let k = pos; k < origIndices.length; k++) {
          if (origIndices[k] >= 0) return origIndices[k];
        }
        return raw.length;
      };
      return segs.map((s) => ({
        letter: s.letter,
        optStart: toOrig(s.optStart),
        letterIndex: toOrig(s.letterIndex),
        bodyStart: toOrig(s.bodyStart),
        bodyEnd: toOrig(s.bodyEnd),
      }));
    };

    const findOnStr = (str) => {
      const chain = findInlineOptionChain(str, { allowColon: false, maxOptionCode: 70 });
      if (chain && chain.length >= 2) {
        return chain.map((c, idx) => {
          const segEnd = idx + 1 < chain.length ? chain[idx + 1].optStart : str.length;
          let bodyStart = c.afterIdx;
          while (bodyStart < segEnd && /\s/.test(str[bodyStart])) bodyStart++;
          let bodyEnd = segEnd;
          while (bodyEnd > bodyStart && /\s/.test(str[bodyEnd - 1])) bodyEnd--;
          return {
            letter: c.letter,
            optStart: c.optStart,
            letterIndex: c.letterIndex,
            bodyStart,
            bodyEnd,
          };
        });
      }
      return null;
    };

    const direct = findOnStr(raw);
    if (direct) return direct;

    const repaired = repairInlineOptionLineWithFlags(raw, null);
    if (repaired.changed) {
      const repSegs = findOnStr(repaired.text);
      if (repSegs) return mapSegmentsBack(repSegs, repaired.origIndices);
    }

    const trimmedStartMatch = raw.match(/^[ \t]*/);
    const leadWs = trimmedStartMatch ? trimmedStartMatch[0].length : 0;
    const trimmed = raw.slice(leadWs);
    const single = parseOptionLine(trimmed, false, { maxOptionCode: 70 });
    if (single) {
      const letterRel = trimmed.indexOf(single.letter);
      const delimRel = trimmed.indexOf(single.delim, letterRel);
      let bodyStart = leadWs + delimRel + 1;
      while (bodyStart < raw.length && /\s/.test(raw[bodyStart])) bodyStart++;
      let bodyEnd = raw.length;
      while (bodyEnd > bodyStart && /\s/.test(raw[bodyEnd - 1])) bodyEnd--;
      return [
        {
          letter: single.letter,
          optStart: leadWs,
          letterIndex: leadWs + letterRel,
          bodyStart,
          bodyEnd,
        },
      ];
    }

    return [];
  }

  function annotateSubLineWithSentinels(lineText, lineFlags) {
    if (!lineText || !lineText.trim()) return '';
    if (isDocOutlineHeading(lineText)) return lineText.trim();

    const repaired = repairInlineOptionLineWithFlags(lineText, lineFlags);
    const workText = repaired.changed ? repaired.text : lineText;
    const workFlags = repaired.changed && repaired.flags ? repaired.flags : lineFlags;

    const segments = locateLineOptionSegments(workText);
    if (segments.length === 0) return workText.trim();

    const insertions = [];
    for (const seg of segments) {
      if (workText[seg.optStart] === '*') continue;
      const tier = evaluateOptionEmphasisTier(workText, workFlags, seg);
      if (tier > 0) {
        const sentinel = tier === 1 ? SENTINEL_T1 : tier === 2 ? SENTINEL_T2 : SENTINEL_T3;
        insertions.push({ pos: seg.optStart, sentinel });
      }
    }

    if (insertions.length === 0) return workText.trim();

    let annotated = workText;
    for (let i = insertions.length - 1; i >= 0; i--) {
      const ins = insertions[i];
      annotated = annotated.slice(0, ins.pos) + ins.sentinel + annotated.slice(ins.pos);
    }
    return annotated.trim();
  }

  function extractParagraphWithSentinels(pNode) {
    const chars = [];
    const flags = [];
    const pushText = (str, mask) => {
      for (let i = 0; i < str.length; i++) {
        chars.push(str[i]);
        flags.push(mask);
      }
    };

    const walk = (node) => {
      for (let child = node.firstChild; child; child = child.nextSibling) {
        if (child.nodeType !== 1) continue;
        const ln = (child.localName || child.nodeName.replace(/^.*:/, '')).toLowerCase();
        if (ln === 'r') {
          const mask = getRunEmphasisMask(child);
          for (let rc = child.firstChild; rc; rc = rc.nextSibling) {
            if (rc.nodeType !== 1) continue;
            const rln = (rc.localName || rc.nodeName.replace(/^.*:/, '')).toLowerCase();
            if (rln === 't') {
              pushText(rc.textContent || '', mask);
            } else if (rln === 'tab') {
              pushText('\t', 0);
            } else if (rln === 'br' || rln === 'cr') {
              pushText('\n', 0);
            }
          }
        } else if (ln === 'tab') {
          pushText('\t', 0);
        } else if (ln === 'br' || ln === 'cr') {
          pushText('\n', 0);
        } else if (ln !== 'ppr' && ln !== 'numpr') {
          walk(child);
        }
      }
    };
    walk(pNode);

    const rawText = chars.join('');
    if (!rawText.trim()) return '';

    // Split on embedded line breaks (<w:br/>) while preserving per-character emphasis flags
    const outSubLines = [];
    let segStart = 0;
    for (let i = 0; i <= rawText.length; i++) {
      if (i === rawText.length || rawText[i] === '\n') {
        const subText = rawText.slice(segStart, i);
        const subFlags = flags.slice(segStart, i);
        const annotated = annotateSubLineWithSentinels(subText, subFlags);
        if (annotated) outSubLines.push(annotated);
        segStart = i + 1;
      }
    }
    return outSubLines.join('\n');
  }

  function resolveDocxOptionSentinels(lines) {
    const qStartRe = Q_START_RE;
    const numStartRe = NUM_START_RE;

    const resolved = normalizeMalformedOptionMarkers(lines);
    const groups = [];
    let currentGroup = [];
    let seenLetters = new Set();

    const flushGroup = () => {
      if (currentGroup.length > 0) {
        groups.push(currentGroup);
        currentGroup = [];
        seenLetters = new Set();
      }
    };

    for (let lineIdx = 0; lineIdx < resolved.length; lineIdx++) {
      const line = resolved[lineIdx];
      const plainLine = line.replace(SENTINEL_RE, '');

      if (isDocOutlineHeading(plainLine)) {
        flushGroup();
        continue;
      }

      // Collect option occurrences on this line (either inline chain or single option line)
      let lineOpts = [];
      const chain = findInlineOptionChain(line, { allowColon: false, maxOptionCode: 70 });
      if (chain && chain.length >= 2) {
        lineOpts = chain.map((c) => ({
          lineIdx,
          letter: c.letter,
          sentinelPos: c.sentinel ? c.optStart + line.slice(c.optStart, c.letterIndex).indexOf(c.sentinel) : -1,
          tier:
            c.sentinel === SENTINEL_T1 ? 1 : c.sentinel === SENTINEL_T2 ? 2 : c.sentinel === SENTINEL_T3 ? 3 : 0,
        }));
      } else {
        const sm = line.match(/^([ \t]*)([\uE001\uE002\uE003]?)(.*)$/);
        const single = sm ? parseOptionLine(sm[3], false, { maxOptionCode: 70 }) : null;
        const allowSingle =
          single &&
          (single.letter <= 'D' ||
            (single.letter === 'E' && seenLetters.has('D')) ||
            (single.letter === 'F' && seenLetters.has('E')));
        if (allowSingle) {
          const sent = sm[2] || '';
          lineOpts = [
            {
              lineIdx,
              letter: single.letter,
              sentinelPos: sent ? sm[1].length : -1,
              tier: sent === SENTINEL_T1 ? 1 : sent === SENTINEL_T2 ? 2 : sent === SENTINEL_T3 ? 3 : 0,
            },
          ];
        }
      }

      if (lineOpts.length === 0) {
        if (qStartRe.test(plainLine) || (numStartRe.test(plainLine) && parseInt(plainLine.match(numStartRe)[1], 10) <= 250)) {
          flushGroup();
        }
        continue;
      }

      for (const opt of lineOpts) {
        if ((opt.letter === 'A' && seenLetters.size >= 2) || seenLetters.has(opt.letter)) {
          flushGroup();
        }
        seenLetters.add(opt.letter);
        currentGroup.push(opt);
      }
    }
    flushGroup();

    // Decide per question group which single option (if any) earns '*'
    const replacementsByLine = new Map();
    for (const group of groups) {
      const t1 = new Set(group.filter((o) => o.tier === 1).map((o) => o.letter));
      const t2 = new Set(group.filter((o) => o.tier === 2).map((o) => o.letter));
      const t3 = new Set(group.filter((o) => o.tier === 3).map((o) => o.letter));

      let winnerTier = 0;
      let winnerLetter = '';
      if (t1.size === 1) {
        winnerTier = 1;
        winnerLetter = [...t1][0];
      } else if (t1.size === 0 && t2.size === 1) {
        winnerTier = 2;
        winnerLetter = [...t2][0];
      } else if (t1.size === 0 && t2.size === 0 && t3.size === 1) {
        winnerTier = 3;
        winnerLetter = [...t3][0];
      }

      for (const o of group) {
        if (o.sentinelPos < 0) continue;
        const charToPut = o.tier === winnerTier && o.letter === winnerLetter ? '*' : '';
        if (!replacementsByLine.has(o.lineIdx)) replacementsByLine.set(o.lineIdx, []);
        replacementsByLine.get(o.lineIdx).push({ pos: o.sentinelPos, rep: charToPut });
      }
    }

    for (const [lineIdx, reps] of replacementsByLine.entries()) {
      reps.sort((a, b) => b.pos - a.pos);
      let s = resolved[lineIdx];
      for (const r of reps) {
        s = s.slice(0, r.pos) + r.rep + s.slice(r.pos + 1);
      }
      resolved[lineIdx] = s;
    }

    // Guarantee zero sentinel characters ever leak into output text
    return resolved.map((l) => l.replace(SENTINEL_RE, ''));
  }

  function extractParagraphText(pNode) {
    const annotated = extractParagraphWithSentinels(pNode);
    if (!annotated) return '';
    return resolveDocxOptionSentinels(annotated.split('\n')).join('\n').trim();
  }

  function isPositiveTableMark(val) {
    return /^(?:x|v|✓|✔|√|☑|●|•|\*|\+|1|true|t|đúng|đ|yes)$/i.test(String(val || '').trim());
  }

  function combineTableStatementCells(cells) {
    const nonEmpty = (cells || []).map((c) => String(c || '').trim()).filter(Boolean);
    if (nonEmpty.length === 0) return '';
    if (nonEmpty.length >= 2 && /^\d{1,3}\.?$/.test(nonEmpty[0])) {
      return `${nonEmpty[0].replace(/\.?$/, '.')} ${nonEmpty.slice(1).join(' ')}`.trim();
    }
    return nonEmpty.join(' ').trim();
  }

  function detectTrueFalseTableSpec(tableRows, prevContextLine) {
    if (!Array.isArray(tableRows) || tableRows.length < 2) return null;
    for (let r = 0; r < Math.min(2, tableRows.length); r++) {
      const row = tableRows[r];
      if (!row || row.length < 2) continue;
      let trueCol = -1;
      let falseCol = -1;
      let tfSingleCol = -1;
      for (let c = 0; c < row.length; c++) {
        const cell = String(row[c] || '')
          .replace(SENTINEL_RE, '')
          .trim();
        if (trueCol < 0 && /^(?:true|t|đúng|đ)$/i.test(cell)) {
          trueCol = c;
        } else if (falseCol < 0 && /^(?:false|f|sai|s)$/i.test(cell)) {
          falseCol = c;
        } else if (tfSingleCol < 0 && /^(?:t\s*\/\s*f|true\s*\/\s*false|đ\s*\/\s*s|đúng\s*\/\s*sai|t\s+or\s+f)$/i.test(cell)) {
          tfSingleCol = c;
        }
      }
      if (trueCol >= 0 && falseCol >= 0 && trueCol !== falseCol && row.length >= 3) {
        const headerCombined = `${row[trueCol]} ${row[falseCol]}`;
        const isVi = /đúng|sai|^đ$|^s$/i.test(headerCombined);
        return { headerRowIdx: r, trueCol, falseCol, tfSingleCol: -1, isVi };
      }
      if (tfSingleCol >= 0 && row.length >= 2) {
        const isVi = /đ\s*\/\s*s|đúng/i.test(row[tfSingleCol]);
        return { headerRowIdx: r, trueCol: -1, falseCol: -1, tfSingleCol, isVi };
      }
    }

    // Headerless TF table directly following a TF rubric line (last 2 cols contain only marks or empty)
    if (detectExerciseModeFromRubric(prevContextLine) === 'tf') {
      const firstLen = tableRows[0] ? tableRows[0].length : 0;
      if (firstLen >= 3) {
        const trueCol = firstLen - 2;
        const falseCol = firstLen - 1;
        let hasAnyMark = false;
        const validShape = tableRows.every((row) => {
          if (row.length < 3) return false;
          const t = String(row[trueCol] || '').replace(SENTINEL_RE, '').trim();
          const f = String(row[falseCol] || '').replace(SENTINEL_RE, '').trim();
          const tOk = !t || isPositiveTableMark(t) || /^(?:false|f|sai|s)$/i.test(t);
          const fOk = !f || isPositiveTableMark(f) || /^(?:true|t|đúng|đ)$/i.test(f);
          if (t || f) hasAnyMark = true;
          return tOk && fOk;
        });
        if (validShape && hasAnyMark) {
          const isVi = /đúng|sai|đ\s*\/\s*s/i.test(prevContextLine || '');
          return { headerRowIdx: -1, trueCol, falseCol, tfSingleCol: -1, isVi };
        }
      }
    }

    return null;
  }

  function detectAnswerColumnTableSpec(tableRows) {
    if (!Array.isArray(tableRows) || tableRows.length < 2) return null;
    for (let r = 0; r < Math.min(2, tableRows.length); r++) {
      const row = tableRows[r];
      if (!row || row.length < 2) continue;
      let ansCol = -1;
      for (let c = 0; c < row.length; c++) {
        const cell = String(row[c] || '')
          .replace(SENTINEL_RE, '')
          .trim();
        if (/^(?:answers?|đáp\s*án|key)$/i.test(cell)) {
          ansCol = c;
          break;
        }
      }
      if (ansCol >= 0) {
        // Avoid misidentifying an MCQ key table ("Câu | Đáp án") as question rows
        const hasLongStmt = tableRows.slice(r + 1).some((dr) => {
          const stmt = combineTableStatementCells(dr.filter((_, ci) => ci !== ansCol));
          return stmt.length >= 15;
        });
        if (hasLongStmt) {
          return { headerRowIdx: r, ansCol };
        }
      }
    }
    return null;
  }

  function parseWordDocumentXmlToText(xmlText) {
    if (!xmlText || typeof DOMParser === 'undefined') return '';
    const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const body = xmlDoc.getElementsByTagName('w:body')[0] || xmlDoc.getElementsByTagName('body')[0] || xmlDoc.documentElement;
    if (!body) return '';

    const outLines = [];
    let recentTfRubricLine = '';
    const walkBlock = (container) => {
      for (let node = container.firstChild; node; node = node.nextSibling) {
        if (node.nodeType !== 1) continue;
        const ln = (node.localName || node.nodeName.replace(/^.*:/, '')).toLowerCase();
        if (ln === 'p') {
          const line = extractParagraphWithSentinels(node);
          if (line) {
            for (const sub of line.split('\n')) {
              const trimmedSub = sub.trim();
              if (trimmedSub) {
                outLines.push(trimmedSub);
                const plainSub = trimmedSub.replace(SENTINEL_RE, '');
                if (detectExerciseModeFromRubric(plainSub) === 'tf') {
                  recentTfRubricLine = plainSub;
                } else if (EXERCISE_RUBRIC_RE.test(plainSub) || isDocOutlineHeading(plainSub)) {
                  recentTfRubricLine = '';
                }
              }
            }
          }
        } else if (ln === 'tbl') {
          const rows = node.getElementsByTagName('w:tr').length
            ? node.getElementsByTagName('w:tr')
            : node.getElementsByTagName('tr');
          const tableRows = [];
          for (let r = 0; r < rows.length; r++) {
            const tr = rows[r];
            const cells = tr.getElementsByTagName('w:tc').length
              ? tr.getElementsByTagName('w:tc')
              : tr.getElementsByTagName('tc');
            const rawCells = [];
            for (let c = 0; c < cells.length; c++) {
              const tc = cells[c];
              const ps = tc.getElementsByTagName('w:p').length
                ? tc.getElementsByTagName('w:p')
                : tc.getElementsByTagName('p');
              const pParts = [];
              for (let p = 0; p < ps.length; p++) {
                const pt = extractParagraphWithSentinels(ps[p]);
                if (pt) pParts.push(pt);
              }
              rawCells.push(pParts.join('\n').trim());
            }
            if (rawCells.some(Boolean)) {
              tableRows.push(rawCells);
            }
          }

          if (tableRows.length === 0) continue;

          const prevCtxLine = outLines.length > 0 ? outLines[outLines.length - 1] : '';
          const tfSpec = detectTrueFalseTableSpec(tableRows, recentTfRubricLine || prevCtxLine);
          if (tfSpec) {
            for (let r = tfSpec.headerRowIdx + 1; r < tableRows.length; r++) {
              const row = tableRows[r];
              const stmtCells = [];
              for (let c = 0; c < row.length; c++) {
                if (c === tfSpec.trueCol || c === tfSpec.falseCol || c === tfSpec.tfSingleCol) continue;
                if (row[c]) stmtCells.push(row[c]);
              }
              const stmtLine = combineTableStatementCells(stmtCells).replace(/\n+/g, ' ').trim();
              if (!stmtLine) continue;

              let markTrue = false;
              let markFalse = false;
              if (tfSpec.tfSingleCol >= 0) {
                const norm = normalizeTrueFalseChoiceText(
                  String(row[tfSpec.tfSingleCol] || '').replace(SENTINEL_RE, '').trim()
                );
                if (norm === 'true') markTrue = true;
                else if (norm === 'false') markFalse = true;
              } else {
                const tVal = String(row[tfSpec.trueCol] || '').replace(SENTINEL_RE, '').trim();
                const fVal = String(row[tfSpec.falseCol] || '').replace(SENTINEL_RE, '').trim();
                if (isPositiveTableMark(tVal)) markTrue = true;
                if (isPositiveTableMark(fVal)) markFalse = true;
                if (!markTrue && !markFalse) {
                  if (/^(?:false|f|sai|s)$/i.test(tVal)) markFalse = true;
                  else if (/^(?:true|t|đúng|đ)$/i.test(fVal)) markTrue = true;
                }
              }

              outLines.push(stmtLine);
              if (tfSpec.isVi) {
                if (markTrue && !markFalse) outLines.push('A. *Đúng   B. Sai');
                else if (markFalse && !markTrue) outLines.push('A. Đúng   B. *Sai');
                else outLines.push('A. Đúng   B. Sai');
              } else {
                if (markTrue && !markFalse) outLines.push('A. *True   B. False');
                else if (markFalse && !markTrue) outLines.push('A. True   B. *False');
                else outLines.push('A. True   B. False');
              }
            }
            continue;
          }

          const ansSpec = detectAnswerColumnTableSpec(tableRows);
          if (ansSpec) {
            for (let r = ansSpec.headerRowIdx + 1; r < tableRows.length; r++) {
              const row = tableRows[r];
              const stmtCells = [];
              for (let c = 0; c < row.length; c++) {
                if (c !== ansSpec.ansCol && row[c]) stmtCells.push(row[c]);
              }
              const stmtLine = combineTableStatementCells(stmtCells).replace(/\n+/g, ' ').trim();
              const ansVal = String(row[ansSpec.ansCol] || '').replace(SENTINEL_RE, '').trim();
              if (stmtLine) {
                outLines.push(ansVal ? `${stmtLine} -> ${ansVal}` : stmtLine);
              }
            }
            continue;
          }

          for (const rawCells of tableRows) {
            const nonEmpty = rawCells.filter(Boolean);
            if (nonEmpty.length) {
              const joinedRow = nonEmpty.join('   ');
              for (const sub of joinedRow.split('\n')) {
                if (sub.trim()) outLines.push(sub.trim());
              }
            }
          }
        } else {
          walkBlock(node);
        }
      }
    };
    walkBlock(body);
    return resolveDocxOptionSentinels(outLines).join('\n');
  }

  async function extractTextFromDocx(file) {
    const arrayBuffer = await file.arrayBuffer();
    let xmlText = null;

    // 1. Try JSZip if available
    if (global.JSZip && typeof global.JSZip.loadAsync === 'function') {
      try {
        const zip = await global.JSZip.loadAsync(arrayBuffer);
        const docEntry =
          zip.file('word/document.xml') ||
          (typeof zip.file === 'function' ? zip.file(/word\/document\.xml$/i)?.[0] : null);
        if (docEntry) {
          xmlText = await docEntry.async('string');
        }
      } catch (_) {}
    }

    // 2. Fallback to zero-dependency native browser ZIP + DecompressionStream('deflate-raw')
    if (!xmlText) {
      try {
        xmlText = await extractZipEntryNative(arrayBuffer, 'word/document.xml');
      } catch (_) {}
    }

    if (xmlText) {
      const parsedText = parseWordDocumentXmlToText(xmlText);
      if (parsedText && parsedText.trim()) {
        return parsedText;
      }
    }

    // 3. Fallback to mammoth if available
    if (global.mammoth && typeof global.mammoth.extractRawText === 'function') {
      const res = await global.mammoth.extractRawText({ arrayBuffer });
      if (res && typeof res.value === 'string' && res.value.trim()) {
        return res.value;
      }
    }

    throw new Error('Không thể đọc nội dung file Word (.docx). Hãy kiểm tra định dạng file .docx hợp lệ.');
  }

  // =========================================================================
  // MS_MAI_RECOGNIZER — Multi-Format Ingestion, PDF.js, AI Vision + Tesseract OCR, CSV/XLSX Keys
  // =========================================================================
  const PDFJS_CDN_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
  const PDFJS_WORKER_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  const TESSERACT_CDN_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  const MAX_EXAM_FILE_BYTES = 20 * 1024 * 1024;
  const _scriptLoadCache = new Map();

  function loadExternalScriptOnce(url, isReadyFn) {
    if (isReadyFn()) return Promise.resolve();
    if (_scriptLoadCache.has(url)) return _scriptLoadCache.get(url);

    const promise = new Promise((resolve, reject) => {
      if (typeof document === 'undefined') {
        reject(new Error(`Không thể tải thư viện ngoài (${url}) trong môi trường không có DOM.`));
        return;
      }
      const existing = Array.from(document.getElementsByTagName('script')).find(
        (s) => s.src === url
      );
      if (existing) {
        if (isReadyFn()) {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener(
          'error',
          () => {
            _scriptLoadCache.delete(url);
            reject(new Error(`Không thể tải thư viện từ ${url}`));
          },
          { once: true }
        );
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => {
        if (isReadyFn()) {
          resolve();
        } else {
          _scriptLoadCache.delete(url);
          reject(new Error(`Thư viện từ ${url} đã tải nhưng chưa khởi tạo.`));
        }
      };
      script.onerror = () => {
        _scriptLoadCache.delete(url);
        reject(new Error(`Lỗi mạng khi tải thư viện từ ${url}.`));
      };
      document.head.appendChild(script);
    });

    _scriptLoadCache.set(url, promise);
    return promise;
  }

  async function ensurePdfJsLoaded() {
    await loadExternalScriptOnce(PDFJS_CDN_URL, () => Boolean(global.pdfjsLib));
    if (global.pdfjsLib && global.pdfjsLib.GlobalWorkerOptions) {
      global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    }
    return global.pdfjsLib;
  }

  async function ensureTesseractLoaded() {
    await loadExternalScriptOnce(TESSERACT_CDN_URL, () => Boolean(global.Tesseract));
    return global.Tesseract;
  }

  async function readTextFileUtf8(file) {
    if (typeof file.arrayBuffer === 'function') {
      const buf = await file.arrayBuffer();
      return new TextDecoder('utf-8').decode(buf).replace(/^\uFEFF/, '');
    }
    if (typeof file.text === 'function') {
      return (await file.text()).replace(/^\uFEFF/, '');
    }
    throw new Error('Không thể đọc file văn bản.');
  }

  function getFileExt(name) {
    const m = String(name || '').toLowerCase().match(/\.([a-z0-9]+)$/);
    return m ? `.${m[1]}` : '';
  }

  function applyHighContrastGrayscale(ctx, width, height) {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const pixelCount = width * height;
    const hist = new Uint32Array(256);
    const lums = new Uint8Array(pixelCount);

    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      const a = data[i + 3] / 255;
      // Blend semi-transparent pixels over white paper background
      const r = data[i] * a + 255 * (1 - a);
      const g = data[i + 1] * a + 255 * (1 - a);
      const b = data[i + 2] * a + 255 * (1 - a);
      const lum = Math.min(255, Math.max(0, Math.round(0.299 * r + 0.587 * g + 0.114 * b)));
      lums[p] = lum;
      hist[lum]++;
    }

    // Find 0.1% dark-ink low percentile and 90% paper-background high percentile
    const lowTarget = Math.max(1, Math.floor(pixelCount * 0.001));
    const highTarget = Math.max(1, Math.floor(pixelCount * 0.9));
    let acc = 0;
    let pLow = 0;
    let pHigh = 255;
    for (let k = 0; k < 256; k++) {
      acc += hist[k];
      if (acc >= lowTarget) {
        pLow = k;
        break;
      }
    }
    acc = 0;
    for (let k = 0; k < 256; k++) {
      acc += hist[k];
      if (acc >= highTarget) {
        pHigh = k;
        break;
      }
    }

    const canStretch = pLow <= 160 && pHigh - pLow >= 32 && pLow < pHigh - 16;
    if (!canStretch) {
      // Skip histogram stretch on ultra-sparse or flat bright images so white backgrounds never black out
      for (let i = 0, p = 0; i < data.length; i += 4, p++) {
        const gentle = (lums[p] - 128) * 1.15 + 128;
        const val = gentle < 0 ? 0 : gentle > 255 ? 255 : Math.round(gentle);
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
      return;
    }

    const effLow = Math.min(pLow, 160);
    const span = pHigh - effLow;

    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      const stretched = ((lums[p] - effLow) * 255) / span;
      // Gentle S-curve contrast boost while keeping anti-aliased thin Vietnamese diacritics crisp
      const boosted = (stretched - 128) * 1.22 + 128;
      const val = boosted < 0 ? 0 : boosted > 255 ? 255 : Math.round(boosted);
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function encodeOcrCanvasToDataUrl(canvas) {
    const pngUrl = canvas.toDataURL('image/png');
    // Keep below 5 MB server payload limit per image
    if (pngUrl.length <= 4_500_000) return pngUrl;
    return canvas.toDataURL('image/jpeg', 0.9);
  }

  function createThumbnailFromSource(source, srcWidth, srcHeight) {
    const maxThumbW = 320;
    const scale = srcWidth > maxThumbW ? maxThumbW / srcWidth : 1;
    const tw = Math.max(1, Math.round(srcWidth * scale));
    const th = Math.max(1, Math.round(srcHeight * scale));
    const tCanvas = document.createElement('canvas');
    tCanvas.width = tw;
    tCanvas.height = th;
    const tCtx = tCanvas.getContext('2d');
    tCtx.fillStyle = '#FFFFFF';
    tCtx.fillRect(0, 0, tw, th);
    tCtx.drawImage(source, 0, 0, tw, th);
    return tCanvas.toDataURL('image/jpeg', 0.78);
  }

  function computeOcrDimensions(rawWidth, rawHeight) {
    let w = Math.max(1, rawWidth);
    let h = Math.max(1, rawHeight);
    if (w < 1600) {
      const up = 1600 / w;
      w = 1600;
      h = Math.round(h * up);
    }
    if (w > 2400) {
      const down = 2400 / w;
      w = 2400;
      h = Math.round(h * down);
    }
    if (h > 2400) {
      const downH = 2400 / h;
      if (w * downH >= 1200) {
        w = Math.round(w * downH);
        h = 2400;
      }
    }
    return { width: w, height: h };
  }

  async function preprocessImageFileForOcr(file) {
    if (typeof document === 'undefined') {
      throw new Error('Xử lý OCR ảnh yêu cầu môi trường trình duyệt.');
    }
    const img = await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const el = new Image();
      el.onload = () => {
        URL.revokeObjectURL(url);
        resolve(el);
      };
      el.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`Không thể đọc file ảnh "${file.name}".`));
      };
      el.src = url;
    });

    const natW = img.naturalWidth || img.width || 1600;
    const natH = img.naturalHeight || img.height || 1200;
    const previewUrl = createThumbnailFromSource(img, natW, natH);
    const { width, height } = computeOcrDimensions(natW, natH);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);
    applyHighContrastGrayscale(ctx, width, height);

    return {
      dataUrl: encodeOcrCanvasToDataUrl(canvas),
      previewUrl,
    };
  }

  function groupPdfTextItemsIntoLines(items) {
    if (!Array.isArray(items) || items.length === 0) return '';
    const tokens = [];
    for (const item of items) {
      const str = item && typeof item.str === 'string' ? item.str : '';
      if (!str.trim()) continue;
      const tr = item.transform || [1, 0, 0, 1, 0, 0];
      const x = Number(tr[4] || 0);
      const y = Number(tr[5] || 0);
      const h = Math.abs(Number(tr[3] || item.height || 10)) || 10;
      const w = Math.abs(Number(item.width || 0));
      tokens.push({ str, x, y, h, w });
    }
    if (tokens.length === 0) return '';

    // Sort top-to-bottom (PDF Y grows upward), then left-to-right
    tokens.sort((a, b) => b.y - a.y || a.x - b.x);

    const lines = [];
    let currentLine = null;
    for (const tok of tokens) {
      const tol = Math.max(3.5, tok.h * 0.45);
      if (!currentLine || Math.abs(currentLine.y - tok.y) > tol) {
        currentLine = { y: tok.y, items: [tok] };
        lines.push(currentLine);
      } else {
        currentLine.items.push(tok);
      }
    }

    const outLines = [];
    for (const line of lines) {
      line.items.sort((a, b) => a.x - b.x);
      let text = '';
      let prevEnd = null;
      for (const tok of line.items) {
        if (prevEnd !== null) {
          const gap = tok.x - prevEnd;
          const spaceThreshold = Math.max(1.5, tok.h * 0.18);
          if (gap > tok.h * 1.4) {
            text += '   ';
          } else if (gap > spaceThreshold && !text.endsWith(' ') && !tok.str.startsWith(' ')) {
            text += ' ';
          }
        }
        text += tok.str;
        prevEnd = tok.x + tok.w;
      }
      const trimmed = text.replace(/[ \t]+$/g, '');
      if (trimmed.trim()) outLines.push(trimmed.trim());
    }
    return outLines.join('\n');
  }

  function cleanOcrNoise(rawText) {
    if (!rawText) return '';
    const normalized = rawText
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ');

    const lines = normalized.split('\n');
    // Detect whether numbered questions >= 2 exist to decide if leading "I." is a misread "1."
    const hasFollowingNumbers = lines.some((l) =>
      /^\s*(?:Question|Câu|Bài|Q)?\s*[2-9]\d?\s*[.):\-]/i.test(l)
    );

    const cleanedLines = [];
    for (const rawLine of lines) {
      let line = rawLine.trim();
      if (!line) {
        if (cleanedLines.length > 0 && cleanedLines[cleanedLines.length - 1] !== '') {
          cleanedLines.push('');
        }
        continue;
      }

      // Strip stray outer table pipes ("| Câu 1 ... |" -> "Câu 1 ..."), keeping internal Answer a|b intact
      line = line.replace(/^[|¦]+\s*/, '').replace(/\s*[|¦]+$/, '');
      // Replace isolated pipe separators between inline options ("A. foo | B. bar" -> "A. foo   B. bar")
      line = line.replace(/\s+[|¦]\s+(?=\*?[A-F]\s*[.):\-])/g, '   ');

      // Fix OCR "l." / "|" / "I." on question prefixes
      line = line.replace(/^((?:Question|Câu|Bài|Q)\s+)[lI|](\s*[:.\-)])/i, '$11$2');
      line = line.replace(/^([l|])([0-9])\s*([.):\-]\s+)/, '1$2$3');
      line = line.replace(/^(I)([0-9])\s*([.):\-]\s+)/, '1$2$3');
      line = line.replace(/^[l|]\s*([.):])\s+/, '1$1 ');
      if (
        hasFollowingNumbers &&
        /^I\s*([.):])\s+/.test(line) &&
        !/^I\.\s+(?:PART|PHẦN|SECTION|READING|GRAMMAR|VOCABULARY|WRITING|LISTENING)/i.test(line)
      ) {
        line = line.replace(/^I\s*([.):])\s+/, '1$1 ');
      }
      // Fix O -> 0 inside leading two-digit numbers (e.g. "1O." -> "10.", "2O)" -> "20)")
      line = line.replace(/^([1-9])O(\s*[.):\-]\s+)/, '$10$2');

      // Fix spaced dots in option markers ("A . word" -> "A. word", "(A) word" -> "A. word")
      line = line.replace(/(^|\s)(\*?)([A-F])\s+\.(\s+\S)/g, '$1$2$3.$4');
      line = line.replace(/(^|\s)\(([A-F])\)\s+(\S)/g, '$1$2. $3');

      // Fix comma option markers when at least A, and B, appear inline or line-start A,
      if (/(?:^|\s)A,\s+\S[\s\S]*\sB,\s+\S/.test(line)) {
        line = line.replace(/(^|\s)([A-F]),(\s+)/g, '$1$2.$3');
      }

      cleanedLines.push(line.trim());
    }

    return cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function translateTesseractStatus(status) {
    const map = {
      'loading tesseract core': 'Đang khởi động lõi OCR...',
      'initializing tesseract': 'Đang chuẩn bị bộ OCR...',
      'loading language traineddata': 'Đang tải ngôn ngữ Việt - Anh...',
      'initializing api': 'Đang cấu hình nhận diện...',
      'recognizing text': 'Đang đọc chữ từ ảnh...',
    };
    return map[String(status || '').toLowerCase()] || 'Đang xử lý OCR...';
  }

  async function extractFromFiles(files, options) {
    const fileList = Array.from(files || []).filter(Boolean);
    const opts = options && typeof options === 'object' ? options : {};
    const onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : null;
    const token = typeof opts.token === 'string' ? opts.token.trim() : '';
    const allowServerOcr = opts.allowServerOcr !== false;

    if (fileList.length === 0) {
      return { rawText: '', engine: 'none', pageCount: 0, warnings: [], previews: [] };
    }

    const allowedExts = new Set(['.docx', '.txt', '.pdf', '.jpg', '.jpeg', '.png', '.webp']);
    for (const f of fileList) {
      const ext = getFileExt(f.name);
      if (!allowedExts.has(ext)) {
        throw new Error(`Định dạng file "${f.name}" chưa hỗ trợ. Chấp nhận: .docx, .txt, .pdf, .jpg, .png, .webp.`);
      }
      if (typeof f.size === 'number' && f.size > MAX_EXAM_FILE_BYTES) {
        throw new Error(`File "${f.name}" vượt quá giới hạn tối đa 20 MB.`);
      }
    }

    const textSegments = [];
    const ocrPayloads = [];
    const previews = [];
    const warnings = [];
    let pageCount = 0;
    let directEngine = '';

    for (let fIdx = 0; fIdx < fileList.length; fIdx++) {
      const file = fileList[fIdx];
      const ext = getFileExt(file.name);
      const basePct = Math.round((fIdx / fileList.length) * 35);

      if (ext === '.docx') {
        onProgress?.({ pct: basePct + 5, stage: 'docx', message: `Đang đọc file Word: ${file.name}` });
        const text = await extractTextFromDocx(file);
        pageCount += 1;
        directEngine = directEngine || 'docx';
        textSegments.push({ text });
      } else if (ext === '.txt') {
        onProgress?.({ pct: basePct + 5, stage: 'text', message: `Đang đọc file văn bản: ${file.name}` });
        const text = await readTextFileUtf8(file);
        pageCount += 1;
        directEngine = directEngine || 'text';
        textSegments.push({ text });
      } else if (ext === '.pdf') {
        onProgress?.({ pct: basePct + 5, stage: 'pdf', message: `Đang tải trình đọc PDF cho ${file.name}...` });
        const pdfjsLib = await ensurePdfJsLoaded();
        const buf = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
        const numPages = pdf.numPages || 0;
        pageCount += numPages;

        const pageTexts = [];
        let nonWsChars = 0;
        for (let p = 1; p <= numPages; p++) {
          const page = await pdf.getPage(p);
          const tc = await page.getTextContent();
          const lineText = groupPdfTextItemsIntoLines(tc.items);
          pageTexts.push(lineText);
          nonWsChars += lineText.replace(/\s+/g, '').length;
        }

        const avgDensity = numPages > 0 ? nonWsChars / numPages : 0;
        if (avgDensity >= 40) {
          directEngine = directEngine || 'pdf-text';
          textSegments.push({ text: pageTexts.filter(Boolean).join('\n\n') });
        } else {
          warnings.push(
            `File PDF "${file.name}" là bản scan ít chữ (${Math.round(avgDensity)} ký tự/trang) — tự động chuyển sang OCR ảnh 2×.`
          );
          for (let p = 1; p <= numPages; p++) {
            onProgress?.({
              pct: Math.min(45, basePct + Math.round((p / Math.max(1, numPages)) * 20)),
              stage: 'pdf-render',
              message: `Đang kết xuất trang PDF ${p}/${numPages} để OCR...`,
            });
            const page = await pdf.getPage(p);
            const rawVp = page.getViewport({ scale: 2.0 });
            const maxDim = Math.max(rawVp.width, rawVp.height);
            const scaleFactor = maxDim > 2400 ? (2.0 * 2400) / maxDim : 2.0;
            const vp = scaleFactor !== 2.0 ? page.getViewport({ scale: scaleFactor }) : rawVp;

            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(vp.width));
            canvas.height = Math.max(1, Math.round(vp.height));
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: ctx, viewport: vp }).promise;

            const pageLabel = `${file.name} (Trang ${p})`;
            const previewUrl = createThumbnailFromSource(canvas, canvas.width, canvas.height);
            applyHighContrastGrayscale(ctx, canvas.width, canvas.height);

            previews.push({ name: pageLabel, previewUrl });
            const segIdx = textSegments.length;
            textSegments.push({ text: '' });
            ocrPayloads.push({
              dataUrl: encodeOcrCanvasToDataUrl(canvas),
              name: pageLabel,
              segmentIdx: segIdx,
            });
          }
        }
      } else {
        onProgress?.({ pct: basePct + 5, stage: 'preprocess', message: `Đang tối ưu ảnh: ${file.name}` });
        const { dataUrl, previewUrl } = await preprocessImageFileForOcr(file);
        pageCount += 1;
        previews.push({ name: file.name, previewUrl });
        const segIdx = textSegments.length;
        textSegments.push({ text: '' });
        ocrPayloads.push({
          dataUrl,
          name: file.name,
          segmentIdx: segIdx,
        });
      }
    }

    let ocrEngine = '';
    if (ocrPayloads.length > 0) {
      if (allowServerOcr && token && typeof global.fetch === 'function') {
        try {
          onProgress?.({
            pct: 48,
            stage: 'ai-vision',
            message: `Đang gửi ${ocrPayloads.length} ảnh tới AI Vision OCR...`,
          });
          let allServerOk = true;
          for (let start = 0; start < ocrPayloads.length; start += 10) {
            const batch = ocrPayloads.slice(start, start + 10);
            const res = await global.fetch('/api/exam/ocr', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                images: batch.map(({ dataUrl, name }) => ({ dataUrl, name })),
              }),
            });
            if (!res.ok) {
              allServerOk = false;
              break;
            }
            const json = await res.json();
            if (!json || json.ok !== true || typeof json.rawText !== 'string' || !json.rawText.trim()) {
              allServerOk = false;
              break;
            }
            textSegments[batch[0].segmentIdx].text = json.rawText.trim();
            for (let b = 1; b < batch.length; b++) {
              textSegments[batch[b].segmentIdx].text = '';
            }
          }
          if (allServerOk) {
            ocrEngine = 'ai-vision';
            onProgress?.({ pct: 100, stage: 'done', message: 'Hoàn tất nhận diện AI Vision OCR!' });
          }
        } catch (_) {
          // Network or server error -> cleanly fallback to client Tesseract
        }
      }

      if (!ocrEngine) {
        onProgress?.({
          pct: 50,
          stage: 'loading-ocr',
          message: 'Đang tải bộ nhận diện Tesseract (Việt + Anh)...',
        });
        const Tesseract = await ensureTesseractLoaded();
        let activeIdx = 0;
        const totalOcr = ocrPayloads.length;
        const worker = await Tesseract.createWorker('vie+eng', 1, {
          logger: (m) => {
            if (!onProgress || !m) return;
            const stepProg = typeof m.progress === 'number' ? m.progress : 0;
            const pct = Math.min(99, Math.round(50 + ((activeIdx + stepProg) / totalOcr) * 49));
            onProgress({
              pct,
              stage: m.status || 'ocr',
              message: `Trang ${activeIdx + 1}/${totalOcr}: ${translateTesseractStatus(m.status)}`,
            });
          },
        });
        try {
          for (let i = 0; i < totalOcr; i++) {
            activeIdx = i;
            const item = ocrPayloads[i];
            const res = await worker.recognize(item.dataUrl);
            const raw = (res && res.data && res.data.text) || '';
            textSegments[item.segmentIdx].text = cleanOcrNoise(raw);
          }
        } finally {
          try {
            await worker.terminate();
          } catch (_) {}
        }
        ocrEngine = 'tesseract';
        onProgress?.({ pct: 100, stage: 'done', message: 'Hoàn tất nhận diện OCR!' });
      }
    } else {
      onProgress?.({ pct: 100, stage: 'done', message: 'Hoàn tất đọc tài liệu!' });
    }

    const rawText = textSegments
      .map((s) => (s.text || '').trim())
      .filter(Boolean)
      .join('\n\n')
      .trim();

    return {
      rawText,
      engine: ocrEngine || directEngine || 'text',
      pageCount,
      warnings,
      previews,
    };
  }

  // ---- Pure-JS CSV & XLSX Parser (No DOMParser dependency, works in Browser + Node) ----
  function decodeXmlEntities(str) {
    if (!str || str.indexOf('&') < 0) return str || '';
    return str
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, '&');
  }

  function parseCsvRows(rawText) {
    const text = String(rawText || '').replace(/^\uFEFF/, '');
    if (!text.trim()) return [];

    // Detect delimiter from first non-empty line outside quotes
    const firstLine = text.split(/\r?\n/).find((l) => l.trim()) || '';
    let inQ = false;
    let commas = 0;
    let semis = 0;
    let tabs = 0;
    for (let i = 0; i < firstLine.length; i++) {
      const ch = firstLine[i];
      if (ch === '"') inQ = !inQ;
      else if (!inQ) {
        if (ch === ',') commas++;
        else if (ch === ';') semis++;
        else if (ch === '\t') tabs++;
      }
    }
    const delim = tabs > commas && tabs > semis ? '\t' : semis > commas ? ';' : ',';

    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delim) {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r') {
        if (text[i + 1] === '\n') i++;
        row.push(field.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        field = '';
      } else if (ch === '\n') {
        row.push(field.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    row.push(field.trim());
    if (row.some(Boolean)) rows.push(row);
    return rows;
  }

  function colLettersToIndex(letters) {
    let idx = 0;
    const upper = String(letters || '').toUpperCase();
    for (let i = 0; i < upper.length; i++) {
      idx = idx * 26 + (upper.charCodeAt(i) - 64);
    }
    return Math.max(0, idx - 1);
  }

  function parseXlsxSharedStrings(xmlText) {
    if (!xmlText) return [];
    const strings = [];
    const siRe = /<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/gi;
    const tRe = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/gi;
    let sm;
    while ((sm = siRe.exec(xmlText)) !== null) {
      const body = sm[1];
      let combined = '';
      let tm;
      tRe.lastIndex = 0;
      while ((tm = tRe.exec(body)) !== null) {
        combined += decodeXmlEntities(tm[1]);
      }
      strings.push(combined);
    }
    return strings;
  }

  function parseXmlAttr(attrStr, attrName) {
    const re = new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*["']([^"']*)["']`, 'i');
    const m = String(attrStr || '').match(re);
    return m ? m[1] : '';
  }

  function parseXlsxWorksheetRows(xmlText, sharedStrings) {
    if (!xmlText) return [];
    const rows = [];
    const rowRe = /<row(?:\s[^>]*)?>([\s\S]*?)<\/row>/gi;
    const cellRe = /<c\b([^>]*)(?:\/>|>([\s\S]*?)<\/c>)/gi;
    const tRe = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/gi;

    let rm;
    while ((rm = rowRe.exec(xmlText)) !== null) {
      const rowBody = rm[1];
      const rowArr = [];
      let autoCol = 0;
      let cm;
      cellRe.lastIndex = 0;
      while ((cm = cellRe.exec(rowBody)) !== null) {
        const attrs = cm[1] || '';
        const body = cm[2] || '';
        const ref = parseXmlAttr(attrs, 'r');
        const colMatch = ref.match(/^([A-Z]+)/i);
        const colIdx = colMatch ? colLettersToIndex(colMatch[1]) : autoCol;
        autoCol = colIdx + 1;

        const cellType = parseXmlAttr(attrs, 't');
        let value = '';
        if (cellType === 'inlineStr') {
          let tm;
          tRe.lastIndex = 0;
          while ((tm = tRe.exec(body)) !== null) {
            value += decodeXmlEntities(tm[1]);
          }
        } else {
          const vm = body.match(/<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/i);
          const rawV = vm ? decodeXmlEntities(vm[1]) : '';
          if (cellType === 's') {
            const idx = parseInt(rawV, 10);
            value = Number.isFinite(idx) && idx >= 0 && idx < sharedStrings.length ? sharedStrings[idx] : '';
          } else if (cellType === 'b') {
            value = rawV === '1' ? 'TRUE' : 'FALSE';
          } else {
            value = rawV;
          }
        }
        while (rowArr.length <= colIdx) rowArr.push('');
        rowArr[colIdx] = String(value || '').trim();
      }
      if (rowArr.some(Boolean)) rows.push(rowArr);
    }
    return rows;
  }

  function extractKeyMapFromTableRows(rows) {
    const keyMap = {};
    if (!Array.isArray(rows) || rows.length === 0) return keyMap;

    let headerRowIdx = -1;
    let qCol = 0;
    let aCol = 1;
    const qHeaderRe = /^(?:câu(?:\s*hỏi)?|stt|question|no\.?|#|mã\s*câu)$/i;
    const aHeaderRe = /^(?:đáp\s*án(?:\s*đúng)?|answer(?:\s*key)?|key|correct)$/i;

    for (let r = 0; r < Math.min(rows.length, 4); r++) {
      const cols = rows[r];
      let foundQ = -1;
      let foundA = -1;
      for (let c = 0; c < cols.length; c++) {
        const cell = String(cols[c] || '').trim();
        if (foundQ < 0 && qHeaderRe.test(cell)) foundQ = c;
        else if (foundA < 0 && aHeaderRe.test(cell)) foundA = c;
      }
      if (foundQ >= 0 && foundA >= 0) {
        headerRowIdx = r;
        qCol = foundQ;
        aCol = foundA;
        break;
      }
    }

    const startRow = headerRowIdx >= 0 ? headerRowIdx + 1 : 0;
    for (let r = startRow; r < rows.length; r++) {
      const cols = rows[r];
      const qCell = String(cols[qCol] || '').trim();
      const aCell = String(cols[aCol] || '').trim();
      const qMatch = qCell.match(/^(?:Câu|Question|Bài|Q)?\s*(\d{1,3})$/i);
      if (!qMatch || !aCell) continue;
      const qNum = parseInt(qMatch[1], 10);
      if (qNum < 1) continue;
      keyMap[qNum] = /^[a-f]$/i.test(aCell) ? aCell.toUpperCase() : aCell;
    }

    return keyMap;
  }

  async function extractAnswerKeyFile(file) {
    if (!file) throw new Error('Chưa chọn file đáp án.');
    if (typeof file.size === 'number' && file.size > MAX_EXAM_FILE_BYTES) {
      throw new Error(`File "${file.name}" vượt quá giới hạn 20 MB.`);
    }
    const ext = getFileExt(file.name);

    if (ext === '.txt') {
      const rawText = await readTextFileUtf8(file);
      const keyMap = parseFlexibleTrailingKeys(rawText);
      return { keyMap, rawText };
    }

    if (ext === '.docx') {
      const rawText = await extractTextFromDocx(file);
      const keyMap = parseFlexibleTrailingKeys(rawText);
      return { keyMap, rawText };
    }

    if (ext === '.csv') {
      const rawText = await readTextFileUtf8(file);
      const rows = parseCsvRows(rawText);
      let keyMap = extractKeyMapFromTableRows(rows);
      if (Object.keys(keyMap).length === 0) {
        keyMap = parseFlexibleTrailingKeys(rawText);
      }
      return { keyMap, rawText };
    }

    if (ext === '.xlsx') {
      const buf = await file.arrayBuffer();
      let sharedStringsXml = null;
      const sheetEntries = [];

      if (global.JSZip && typeof global.JSZip.loadAsync === 'function') {
        try {
          const zip = await global.JSZip.loadAsync(buf);
          const ssEntry =
            zip.file('xl/sharedStrings.xml') ||
            (typeof zip.file === 'function' ? zip.file(/^xl\/sharedStrings\.xml$/i)?.[0] : null);
          if (ssEntry) {
            sharedStringsXml = await ssEntry.async('string');
          }
          const sheetFiles =
            typeof zip.file === 'function' ? zip.file(/^xl\/worksheets\/sheet\d+\.xml$/i) || [] : [];
          for (const sf of sheetFiles) {
            sheetEntries.push({ name: sf.name, xml: await sf.async('string') });
          }
        } catch (_) {}
      }

      if (sheetEntries.length === 0) {
        const nativeFiles = await extractZipEntriesNative(
          buf,
          (name) =>
            /^xl\/sharedStrings\.xml$/i.test(name) ||
            /^xl\/worksheets\/sheet\d+\.xml$/i.test(name)
        );
        for (const [name, xml] of Object.entries(nativeFiles)) {
          if (/^xl\/sharedStrings\.xml$/i.test(name)) sharedStringsXml = xml;
          else if (/^xl\/worksheets\/sheet\d+\.xml$/i.test(name)) sheetEntries.push({ name, xml });
        }
      }

      if (sheetEntries.length === 0) {
        throw new Error('Không tìm thấy worksheet hợp lệ trong file Excel (.xlsx).');
      }

      sheetEntries.sort((a, b) => {
        const na = parseInt((a.name.match(/sheet(\d+)/i) || [0, 0])[1], 10);
        const nb = parseInt((b.name.match(/sheet(\d+)/i) || [0, 0])[1], 10);
        return na - nb;
      });

      const sharedStrings = parseXlsxSharedStrings(sharedStringsXml || '');
      let allRows = [];
      for (const sh of sheetEntries) {
        const sheetRows = parseXlsxWorksheetRows(sh.xml, sharedStrings);
        if (sheetRows.length > 0) {
          allRows = sheetRows;
          break;
        }
      }

      const rawText = allRows.map((r) => r.join('\t')).join('\n');
      let keyMap = extractKeyMapFromTableRows(allRows);
      if (Object.keys(keyMap).length === 0 && rawText.trim()) {
        keyMap = parseFlexibleTrailingKeys(rawText);
      }
      return { keyMap, rawText };
    }

    throw new Error(`Định dạng file đáp án "${file.name}" chưa hỗ trợ. Chấp nhận: .xlsx, .csv, .docx, .txt.`);
  }

  // =========================================================================
  // MS_MAI_EXAM_IO — Word/Excel Templates, Word Export, OMR Print, QR Code Generator
  // =========================================================================
  function escapeXml(str) {
    return String(str ?? '')
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function escapeHtmlText(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSafeExamHtml(str) {
    const escaped = escapeHtmlText(str);
    return escaped
      .replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi, '<$1>$2</$1>')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br />');
  }

  function slugifyFilename(title) {
    return String(title || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
  }

  // Zero-dependency stored-mode CRC32 + PKZIP writer fallback when JSZip is unavailable (e.g. Node unit tests)
  const _CRC_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      tbl[n] = c >>> 0;
    }
    return tbl;
  })();

  function crc32Bytes(u8) {
    let c = 0xffffffff;
    for (let i = 0; i < u8.length; i++) {
      c = _CRC_TABLE[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function createStoredZipUint8Array(fileMap) {
    const enc = new TextEncoder();
    const localParts = [];
    const cdParts = [];
    let offset = 0;

    const entries = Object.entries(fileMap);
    for (const [name, content] of entries) {
      const nameBytes = enc.encode(name);
      const dataBytes = content instanceof Uint8Array ? content : enc.encode(String(content));
      const crc = crc32Bytes(dataBytes);

      const lf = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lf.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // stored
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lf.set(nameBytes, 30);

      localParts.push(lf, dataBytes);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      cdParts.push(cd);

      offset += lf.length + dataBytes.length;
    }

    const cdSize = cdParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);

    const totalSize = offset + cdSize + 22;
    const out = new Uint8Array(totalSize);
    let pos = 0;
    for (const part of localParts) {
      out.set(part, pos);
      pos += part.length;
    }
    for (const part of cdParts) {
      out.set(part, pos);
      pos += part.length;
    }
    out.set(eocd, pos);
    return out;
  }

  async function buildZipArchive(fileMap, mimeType) {
    if (global.JSZip) {
      const zip = new global.JSZip();
      for (const [path, content] of Object.entries(fileMap)) {
        zip.file(path, content);
      }
      const u8 = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
      const blob = typeof Blob === 'function' ? new Blob([u8], { type: mimeType }) : null;
      return { bytes: u8, blob };
    }
    const u8 = createStoredZipUint8Array(fileMap);
    const blob = typeof Blob === 'function' ? new Blob([u8], { type: mimeType }) : null;
    return { bytes: u8, blob };
  }

  function triggerBrowserDownload(blobOrUrl, filename) {
    if (typeof document === 'undefined') return false;
    const isString = typeof blobOrUrl === 'string';
    const url = isString ? blobOrUrl : URL.createObjectURL(blobOrUrl);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try {
        document.body.removeChild(a);
        if (!isString) URL.revokeObjectURL(url);
      } catch (_) {}
    }, 1000);
    return true;
  }

  function buildDocxParagraphXml(text, styleOpts) {
    const opts = styleOpts || {};
    const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
    const spaceAfter = opts.spaceAfter !== undefined ? opts.spaceAfter : 100;
    const spaceBefore = opts.spaceBefore !== undefined ? opts.spaceBefore : 0;
    const shading = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : '';
    const pPr = `<w:pPr><w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}"/>${align}${shading}</w:pPr>`;

    // Parse inline <u>, <b>, <strong>, <i>, <em> markup into genuine Word runs safely
    const runs = [];
    const tokenRe = /<(u|b|strong|i|em)>([\s\S]*?)<\/\1>/gi;
    const raw = String(text || '');
    let last = 0;
    let m;
    const pushRun = (segText, inlineMask) => {
      if (!segText) return;
      const isBold = opts.bold || (inlineMask & 1);
      const isUnderline = opts.underline || (inlineMask & 2);
      const isItalic = opts.italic || (inlineMask & 4);
      const sz = opts.sizeHalfPt ? `<w:sz w:val="${opts.sizeHalfPt}"/><w:szCs w:val="${opts.sizeHalfPt}"/>` : '';
      const color = opts.color ? `<w:color w:val="${opts.color}"/>` : '';
      const rPr =
        isBold || isUnderline || isItalic || sz || color
          ? `<w:rPr>${isBold ? '<w:b/>' : ''}${isItalic ? '<w:i/>' : ''}${
              isUnderline ? '<w:u w:val="single"/>' : ''
            }${color}${sz}</w:rPr>`
          : '';
      runs.push(`<w:r>${rPr}<w:t xml:space="preserve">${escapeXml(segText)}</w:t></w:r>`);
    };

    while ((m = tokenRe.exec(raw)) !== null) {
      if (m.index > last) pushRun(raw.slice(last, m.index), 0);
      const tag = m[1].toLowerCase();
      const mask = tag === 'u' ? 2 : tag === 'i' || tag === 'em' ? 4 : 1;
      pushRun(m[2], mask);
      last = m.index + m[0].length;
    }
    if (last < raw.length) pushRun(raw.slice(last), 0);
    if (runs.length === 0) runs.push('<w:r><w:t xml:space="preserve"> </w:t></w:r>');

    return `<w:p>${pPr}${runs.join('')}</w:p>`;
  }

  function buildDocxPackage(paragraphsXml) {
    const contentTypes =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      '</Types>';

    const rootRels =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>';

    const docRels =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';

    const stylesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:docDefaults><w:rPrDefault><w:rPr>' +
      '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>' +
      '<w:sz w:val="24"/><w:szCs w:val="24"/>' +
      '</w:rPr></w:rPrDefault></w:docDefaults>' +
      '</w:styles>';

    const documentXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:body>' +
      paragraphsXml.join('') +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>' +
      '</w:body></w:document>';

    return {
      '[Content_Types].xml': contentTypes,
      '_rels/.rels': rootRels,
      'word/_rels/document.xml.rels': docRels,
      'word/styles.xml': stylesXml,
      'word/document.xml': documentXml,
    };
  }

  async function downloadSampleWordTemplate() {
    const p = buildDocxParagraphXml;
    const paras = [
      p('MS. MAI HUYNH ENGLISH — MẪU ĐỀ THI CHUẨN ĐỊNH DẠNG', { bold: true, sizeHalfPt: 28, align: 'center', color: '991B1B', spaceAfter: 60 }),
      p('Hướng dẫn: Dùng dấu * trước đáp án đúng (hoặc gạch chân/bôi đỏ) hoặc ghi bảng ĐÁP ÁN ở cuối file.', { italic: true, sizeHalfPt: 22, align: 'center', color: '475569', spaceAfter: 200 }),
      p('Question 1: She usually _____ to school by bicycle every morning.', { bold: true, spaceAfter: 60 }),
      p('A. go   *B. goes   C. going   D. gone', { spaceAfter: 40 }),
      p('Giải thích: Chủ ngữ ngôi thứ ba số ít "She" ở thì Hiện tại đơn.', { italic: true, color: '475569', spaceAfter: 160 }),
      p('Question 2: Mark the letter A, B, C, or D to indicate the word whose underlined part differs in pronunciation.', { bold: true, spaceAfter: 60 }),
      p('A. <u>a</u>pple   B. c<u>a</u>t   C. h<u>a</u>t   *D. f<u>a</u>ther', { spaceAfter: 160 }),
      p('Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct answer to each of the questions from 3 to 4.', { bold: true, italic: true, spaceAfter: 80 }),
      p('Solar energy is one of the cleanest renewable power sources in the world today. Many schools are installing solar panels on their roofs to save electricity and educate students about green living.', { fill: 'F8FAFC', spaceAfter: 100 }),
      p('Question 3: What is the passage mainly about?', { bold: true, spaceAfter: 60 }),
      p('A. Fossil fuels   *B. Solar energy in schools   C. Rainy seasons   D. Traffic jams', { spaceAfter: 140 }),
      p('Question 4: Why do many schools install solar panels?', { bold: true, spaceAfter: 60 }),
      p('*A. To save electricity   B. To increase pollution   C. To block sunlight   D. To paint roofs', { spaceAfter: 160 }),
      p('Question 5: The Earth revolves around the Sun. (True / False)', { bold: true, spaceAfter: 60 }),
      p('*A. True   B. False', { spaceAfter: 160 }),
      p('Question 6: By the time we arrived at the station, the train _____ (leave).', { bold: true, spaceAfter: 60 }),
      p('Đáp án: had left|left', { spaceAfter: 200 }),
      p('ĐÁP ÁN THAM KHẢO', { bold: true, spaceAfter: 60 }),
      p('1. B   2. D   3. B   4. A   5. True   6. had left|left', { spaceAfter: 80 }),
    ];
    const pkg = buildDocxPackage(paras);
    const filename = 'Mau-De-Thi-Co-Mai.docx';
    const { bytes, blob } = await buildZipArchive(
      pkg,
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    if (blob) triggerBrowserDownload(blob, filename);
    return { filename, bytes, blob };
  }

  function colIdxToLetters(idx) {
    let n = idx + 1;
    let out = '';
    while (n > 0) {
      const rem = (n - 1) % 26;
      out = String.fromCharCode(65 + rem) + out;
      n = Math.floor((n - 1) / 26);
    }
    return out;
  }

  async function downloadSampleExcelKeyTemplate() {
    const sharedStrings = [];
    const ssMap = new Map();
    const internStr = (s) => {
      const key = String(s ?? '');
      if (ssMap.has(key)) return ssMap.get(key);
      const idx = sharedStrings.length;
      sharedStrings.push(key);
      ssMap.set(key, idx);
      return idx;
    };

    const headers = ['Câu', 'Đáp án', 'Điểm', 'Giải thích'];
    headers.forEach((h) => internStr(h));

    const sampleLetters = ['A', 'B', 'C', 'D'];
    const rowXmls = [];
    // Header row (style 1)
    const headerCells = headers
      .map((h, ci) => `<c r="${colIdxToLetters(ci)}1" t="s" s="1"><v>${internStr(h)}</v></c>`)
      .join('');
    rowXmls.push(`<row r="1">${headerCells}</row>`);

    for (let q = 1; q <= 40; q++) {
      const rowNum = q + 1;
      const ans = sampleLetters[(q - 1) % 4];
      const note = q === 1 ? 'Ghi lời giải (không bắt buộc)' : '';
      const c1 = `<c r="A${rowNum}"><v>${q}</v></c>`;
      const c2 = `<c r="B${rowNum}" t="s"><v>${internStr(ans)}</v></c>`;
      const c3 = `<c r="C${rowNum}"><v>0.25</v></c>`;
      const c4 = note ? `<c r="D${rowNum}" t="s"><v>${internStr(note)}</v></c>` : '';
      rowXmls.push(`<row r="${rowNum}">${c1}${c2}${c3}${c4}</row>`);
    }

    const sharedStringsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${sharedStrings.length}" uniqueCount="${sharedStrings.length}">` +
      sharedStrings.map((s) => `<si><t xml:space="preserve">${escapeXml(s)}</t></si>`).join('') +
      '</sst>';

    const sheet1Xml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<cols>' +
      '<col min="1" max="1" width="10" customWidth="1"/>' +
      '<col min="2" max="2" width="18" customWidth="1"/>' +
      '<col min="3" max="3" width="10" customWidth="1"/>' +
      '<col min="4" max="4" width="42" customWidth="1"/>' +
      '</cols>' +
      `<sheetData>${rowXmls.join('')}</sheetData>` +
      '</worksheet>';

    const stylesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="2">' +
      '<font><sz val="11"/><name val="Calibri"/></font>' +
      '<font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="3">' +
      '<fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF991B1B"/></patternFill></fill>' +
      '</fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="2">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
      '</cellXfs>' +
      '</styleSheet>';

    const workbookXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheets><sheet name="DapAn" sheetId="1" r:id="rId1"/></sheets>' +
      '</workbook>';

    const wbRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>' +
      '</Relationships>';

    const rootRels =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';

    const contentTypes =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>' +
      '</Types>';

    const pkg = {
      '[Content_Types].xml': contentTypes,
      '_rels/.rels': rootRels,
      'xl/_rels/workbook.xml.rels': wbRelsXml,
      'xl/workbook.xml': workbookXml,
      'xl/styles.xml': stylesXml,
      'xl/sharedStrings.xml': sharedStringsXml,
      'xl/worksheets/sheet1.xml': sheet1Xml,
    };
    const filename = 'Mau-Dap-An-Co-Mai.xlsx';
    const { bytes, blob } = await buildZipArchive(
      pkg,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    if (blob) triggerBrowserDownload(blob, filename);
    return { filename, bytes, blob };
  }

  async function exportExamToWord(exam) {
    const ex = exam && typeof exam === 'object' ? exam : {};
    const questions = Array.isArray(ex.questions) ? ex.questions : [];
    const passages = Array.isArray(ex.passages) ? ex.passages : [];
    const passageMap = new Map(passages.map((ps) => [ps.id, ps]));
    const printedPassages = new Set();
    const p = buildDocxParagraphXml;

    const title = ex.title || 'Đề kiểm tra Tiếng Anh';
    const metaParts = [
      ex.subject || 'Tiếng Anh THPT',
      ex.grade ? `Khối ${ex.grade}` : '',
      `${questions.length} câu`,
      `${ex.durationMinutes || 45} phút`,
    ].filter(Boolean);

    const paras = [
      p('MS. MAI HUYNH ENGLISH', { bold: true, sizeHalfPt: 22, align: 'center', color: '991B1B', spaceAfter: 40 }),
      p(title, { bold: true, sizeHalfPt: 30, align: 'center', spaceAfter: 60 }),
      p(metaParts.join('  ·  '), { italic: true, sizeHalfPt: 22, align: 'center', color: '475569', spaceAfter: 120 }),
    ];
    if (ex.description) {
      paras.push(p(ex.description, { italic: true, spaceAfter: 160 }));
    }
    paras.push(p('Họ và tên: ........................................................   Lớp: ...............', { spaceAfter: 200 }));

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (q.passageId && passageMap.has(q.passageId) && !printedPassages.has(q.passageId)) {
        printedPassages.add(q.passageId);
        const ps = passageMap.get(q.passageId);
        if (!ex.hideGroupTitles && ps.title) {
          paras.push(p(ps.title, { bold: true, color: '991B1B', spaceBefore: 140, spaceAfter: 60 }));
        }
        const psLines = String(ps.content || '').split(/\r?\n/);
        for (const line of psLines) {
          if (line.trim()) {
            paras.push(p(line.trim(), { fill: 'F8FAFC', spaceAfter: 60 }));
          }
        }
      }

      paras.push(p(`Question ${i + 1}: ${q.question || ''}`, { bold: true, spaceBefore: 100, spaceAfter: 60 }));
      if (q.type === 'fill') {
        paras.push(p('Trả lời: __________________________________________', { spaceAfter: 120 }));
      } else {
        const opts = Array.isArray(q.options) ? q.options : [];
        for (const opt of opts) {
          paras.push(p(opt, { spaceAfter: 40 }));
        }
        paras.push(p('', { spaceAfter: 60 }));
      }
    }

    // Separate page for ĐÁP ÁN & LỜI GIẢI
    paras.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    paras.push(p('ĐÁP ÁN & LỜI GIẢI', { bold: true, sizeHalfPt: 28, align: 'center', color: '991B1B', spaceAfter: 160 }));

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const ansText =
        q.type === 'fill' && Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length
          ? q.acceptedAnswers.join(' | ')
          : q.correct || '—';
      const ptsText = q.points ? ` (${q.points}đ)` : '';
      paras.push(p(`Câu ${i + 1}${ptsText}: ${ansText}`, { bold: true, spaceAfter: 30 }));
      if (q.explanation) {
        paras.push(p(`Lời giải: ${q.explanation}`, { italic: true, color: '475569', spaceAfter: 80 }));
      }
    }

    const pkg = buildDocxPackage(paras);
    const filename = `${slugifyFilename(title) || 'de-thi-co-mai'}.docx`;
    const { bytes, blob } = await buildZipArchive(
      pkg,
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    if (blob) triggerBrowserDownload(blob, filename);
    return { filename, bytes, blob };
  }

  function printExamWithAnswerSheet(exam) {
    const ex = exam && typeof exam === 'object' ? exam : {};
    const questions = Array.isArray(ex.questions) ? ex.questions : [];
    const passages = Array.isArray(ex.passages) ? ex.passages : [];
    const passageMap = new Map(passages.map((ps) => [ps.id, ps]));
    const printedPassages = new Set();

    const win = typeof global.open === 'function' ? global.open('', '_blank') : null;
    if (!win) {
      throw new Error('Trình duyệt đã chặn cửa sổ in. Vui lòng bật cho phép pop-up rồi thử lại.');
    }

    const questionsHtml = questions
      .map((q, idx) => {
        let passageHtml = '';
        if (q.passageId && passageMap.has(q.passageId) && !printedPassages.has(q.passageId)) {
          printedPassages.add(q.passageId);
          const ps = passageMap.get(q.passageId);
          passageHtml = `
            <div class="passage-box">
              ${!ex.hideGroupTitles && ps.title ? `<div class="passage-title">${escapeHtmlText(ps.title)}</div>` : ''}
              <div class="passage-body">${formatSafeExamHtml(ps.content || '').replace(/\r?\n/g, '<br />')}</div>
            </div>
          `;
        }

        let bodyHtml = '';
        if (q.type === 'fill') {
          bodyHtml = `<div class="fill-line">Trả lời: ....................................................................................</div>`;
        } else {
          const opts = Array.isArray(q.options) ? q.options : [];
          bodyHtml = `<div class="opts-grid">${opts
            .map((o) => `<div class="opt-item">${formatSafeExamHtml(o)}</div>`)
            .join('')}</div>`;
        }

        return `
          ${passageHtml}
          <div class="q-block">
            <div class="q-stem"><span class="q-num">Câu ${idx + 1}:</span> ${formatSafeExamHtml(q.question || '')}</div>
            ${bodyHtml}
          </div>
        `;
      })
      .join('');

    // Build 4-column OMR bubble sheet
    const colCount = 4;
    const perCol = Math.max(1, Math.ceil(questions.length / colCount));
    const omrColumnsHtml = Array.from({ length: colCount }, (_, colIdx) => {
      const start = colIdx * perCol;
      const slice = questions.slice(start, start + perCol);
      if (slice.length === 0) return '<div class="omr-col"></div>';
      const rowsHtml = slice
        .map((q, offset) => {
          const num = start + offset + 1;
          if (q.type === 'fill') {
            return `<div class="omr-row"><span class="omr-num">${num}</span><span class="omr-fill-box"></span></div>`;
          }
          const letters =
            q.type === 'tf'
              ? ['Đ', 'S']
              : (Array.isArray(q.options) && q.options.length >= 2 ? q.options : ['A', 'B', 'C', 'D']).map((_, li) =>
                  String.fromCharCode(65 + li)
                );
          return `
            <div class="omr-row">
              <span class="omr-num">${num}</span>
              <span class="omr-bubbles">${letters.map((l) => `<span class="omr-bubble">${l}</span>`).join('')}</span>
            </div>
          `;
        })
        .join('');
      return `<div class="omr-col">${rowsHtml}</div>`;
    }).join('');

    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>${escapeHtmlText(ex.title || 'In đề thi - Ms. Mai Huynh English')}</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { font-family: "Times New Roman", Times, serif; color: #0f172a; margin: 0; padding: 0; font-size: 13pt; line-height: 1.45; }
  .toolbar { position: sticky; top: 0; z-index: 10; background: #fff1f2; border-bottom: 1px solid #fecdd3; padding: 10px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-family: system-ui, sans-serif; }
  .toolbar-btn { border: 0; border-radius: 999px; padding: 8px 18px; font-weight: 700; font-size: 13px; cursor: pointer; }
  .btn-print { background: #be123c; color: #fff; }
  .btn-close { background: #fff; color: #334155; border: 1px solid #cbd5e1; }
  .sheet { max-width: 210mm; margin: 0 auto; padding: 14mm; }
  .exam-head { text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px; }
  .exam-brand { font-size: 11pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #991b1b; }
  .exam-title { font-size: 16pt; font-weight: 700; margin: 4px 0; text-transform: uppercase; }
  .exam-meta { font-size: 11pt; color: #334155; }
  .student-bar { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 10px; border: 1px solid #64748b; padding: 8px 10px; margin-bottom: 16px; font-size: 11.5pt; }
  .passage-box { border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 6px; padding: 10px 12px; margin: 14px 0; }
  .passage-title { font-weight: 700; color: #991b1b; margin-bottom: 4px; }
  .q-block { break-inside: avoid; margin-bottom: 11px; }
  .q-num { font-weight: 700; }
  .opts-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px 18px; margin-top: 4px; padding-left: 16px; }
  .fill-line { margin-top: 6px; padding-left: 16px; color: #334155; }
  .omr-page { page-break-before: always; padding-top: 4mm; }
  .omr-head { text-align: center; margin-bottom: 14px; }
  .omr-title { font-size: 15pt; font-weight: 700; text-transform: uppercase; }
  .omr-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; border: 1.5px solid #0f172a; padding: 12px; border-radius: 6px; }
  .omr-col { display: flex; flex-direction: column; gap: 6px; border-right: 1px dashed #cbd5e1; padding-right: 8px; }
  .omr-col:last-child { border-right: 0; padding-right: 0; }
  .omr-row { display: flex; align-items: center; gap: 6px; font-family: system-ui, sans-serif; font-size: 9.5pt; }
  .omr-num { width: 22px; font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
  .omr-bubbles { display: inline-flex; gap: 4px; }
  .omr-bubble { width: 19px; height: 19px; border-radius: 999px; border: 1.4px solid #1e293b; display: inline-flex; align-items: center; justify-content: center; font-size: 8.5pt; font-weight: 700; }
  .omr-fill-box { flex: 1; height: 18px; border-bottom: 1.2px solid #1e293b; }
  @media print { .no-print { display: none !important; } .sheet { padding: 0; max-width: none; } }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <span style="font-weight:700;font-size:13px;color:#881337;">Xem trước bản in: ${escapeHtmlText(ex.title || 'Đề thi')} (${questions.length} câu)</span>
    <div style="display:flex;gap:8px;">
      <button type="button" class="toolbar-btn btn-print" onclick="window.print()">In đề &amp; Phiếu tô</button>
      <button type="button" class="toolbar-btn btn-close" onclick="window.close()">Đóng</button>
    </div>
  </div>
  <div class="sheet">
    <header class="exam-head">
      <div class="exam-brand">Ms. Mai Huynh English · Đề kiểm tra</div>
      <h1 class="exam-title">${escapeHtmlText(ex.title || 'Đề thi Tiếng Anh')}</h1>
      <div class="exam-meta">${escapeHtmlText(ex.subject || 'Tiếng Anh THPT')} · Thời gian: ${Number(ex.durationMinutes) || 45} phút · Tổng số câu: ${questions.length}</div>
    </header>
    <div class="student-bar">
      <div>Họ và tên: ........................................</div>
      <div>Lớp: ...................</div>
      <div>Điểm: .................</div>
    </div>
    ${questionsHtml}
    <section class="omr-page">
      <div class="omr-head">
        <div class="exam-brand">Ms. Mai Huynh English</div>
        <h2 class="omr-title">Phiếu Trả Lời Trắc Nghiệm (OMR)</h2>
        <div class="exam-meta">Đề: ${escapeHtmlText(ex.title || '')} · Tô kín một ô tròn duy nhất cho mỗi câu</div>
      </div>
      <div class="student-bar">
        <div>Họ và tên: ........................................</div>
        <div>SBD / Mã HS: .............</div>
        <div>Lớp: .................</div>
      </div>
      <div class="omr-grid">${omrColumnsHtml}</div>
    </section>
  </div>
  <script>
    window.addEventListener('load', function () {
      setTimeout(function () {
        try { window.focus(); window.print(); } catch (e) {}
      }, 250);
    });
  </script>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
    return win;
  }

  // ---- Self-Contained ISO/IEC 18004 Byte-Mode QR Generator (Versions 1..10, EC Level M) ----
  const QR_GF_EXP = new Uint8Array(512);
  const QR_GF_LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      QR_GF_EXP[i] = x;
      QR_GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
  })();

  function qrGfMul(a, b) {
    return a === 0 || b === 0 ? 0 : QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
  }

  function qrRsComputeEc(dataBytes, ecCount) {
    let gen = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(gen.length + 1).fill(0);
      const factor = QR_GF_EXP[i];
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= qrGfMul(gen[j], factor);
      }
      gen = next;
    }
    const buf = new Uint8Array(dataBytes.length + ecCount);
    buf.set(dataBytes);
    for (let i = 0; i < dataBytes.length; i++) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          buf[i + j] ^= qrGfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(dataBytes.length);
  }

  // EC Level M specs for Versions 1..10: [version, totalDataCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, remainderBits, alignCenters]
  const QR_V1_TO_V10_M = [
    null,
    { v: 1, dataCap: 16, ecPerBlk: 10, g1B: 1, g1D: 16, g2B: 0, g2D: 0, rem: 0, align: [] },
    { v: 2, dataCap: 28, ecPerBlk: 16, g1B: 1, g1D: 28, g2B: 0, g2D: 0, rem: 7, align: [6, 18] },
    { v: 3, dataCap: 44, ecPerBlk: 26, g1B: 1, g1D: 44, g2B: 0, g2D: 0, rem: 7, align: [6, 22] },
    { v: 4, dataCap: 64, ecPerBlk: 18, g1B: 2, g1D: 32, g2B: 0, g2D: 0, rem: 7, align: [6, 26] },
    { v: 5, dataCap: 86, ecPerBlk: 24, g1B: 2, g1D: 43, g2B: 0, g2D: 0, rem: 7, align: [6, 30] },
    { v: 6, dataCap: 108, ecPerBlk: 16, g1B: 4, g1D: 27, g2B: 0, g2D: 0, rem: 7, align: [6, 34] },
    { v: 7, dataCap: 124, ecPerBlk: 18, g1B: 4, g1D: 31, g2B: 0, g2D: 0, rem: 0, align: [6, 22, 38] },
    { v: 8, dataCap: 154, ecPerBlk: 22, g1B: 2, g1D: 38, g2B: 2, g2D: 39, rem: 0, align: [6, 24, 42] },
    { v: 9, dataCap: 182, ecPerBlk: 22, g1B: 3, g1D: 36, g2B: 2, g2D: 37, rem: 0, align: [6, 26, 46] },
    { v: 10, dataCap: 216, ecPerBlk: 26, g1B: 4, g1D: 43, g2B: 1, g2D: 44, rem: 0, align: [6, 28, 50] },
  ];

  function qrFormatBitsLevelM(maskId) {
    // EC Level M = 0b00
    const data5 = maskId & 7;
    let rem = data5 << 10;
    for (let i = 4; i >= 0; i--) {
      if ((rem >> (i + 10)) & 1) rem ^= 0x537 << i;
    }
    return ((data5 << 10) | rem) ^ 0x5412;
  }

  function qrVersionBits(version) {
    let rem = version << 12;
    for (let i = 5; i >= 0; i--) {
      if ((rem >> (i + 12)) & 1) rem ^= 0x1f25 << i;
    }
    return (version << 12) | rem;
  }

  function qrScoreMatrixPenalty(grid, size) {
    let penalty = 0;
    // N1: 5+ consecutive same-color modules in row or column
    for (let r = 0; r < size; r++) {
      let runLen = 1;
      for (let c = 1; c < size; c++) {
        if (grid[r][c] === grid[r][c - 1]) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runLen = 1;
        }
      }
    }
    for (let c = 0; c < size; c++) {
      let runLen = 1;
      for (let r = 1; r < size; r++) {
        if (grid[r][c] === grid[r - 1][c]) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runLen = 1;
        }
      }
    }
    // N2: 2x2 same-color blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }
    // N3: 1011101 with 4 light modules on either side
    const matchesPattern = (arr, start) =>
      arr[start] === 1 &&
      arr[start + 1] === 0 &&
      arr[start + 2] === 1 &&
      arr[start + 3] === 1 &&
      arr[start + 4] === 1 &&
      arr[start + 5] === 0 &&
      arr[start + 6] === 1;
    const isLightRun = (arr, start, len) => {
      for (let k = 0; k < len; k++) {
        if (arr[start + k] !== 0) return false;
      }
      return true;
    };
    for (let r = 0; r < size; r++) {
      const row = grid[r];
      for (let c = 0; c <= size - 7; c++) {
        if (matchesPattern(row, c)) {
          if ((c >= 4 && isLightRun(row, c - 4, 4)) || (c + 11 <= size && isLightRun(row, c + 7, 4))) {
            penalty += 40;
          }
        }
      }
    }
    const colArr = new Uint8Array(size);
    for (let c = 0; c < size; c++) {
      for (let r = 0; r < size; r++) colArr[r] = grid[r][c];
      for (let r = 0; r <= size - 7; r++) {
        if (matchesPattern(colArr, r)) {
          if ((r >= 4 && isLightRun(colArr, r - 4, 4)) || (r + 11 <= size && isLightRun(colArr, r + 7, 4))) {
            penalty += 40;
          }
        }
      }
    }
    // N4: dark module ratio deviation from 50%
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) dark += grid[r][c];
    }
    const pct = (dark * 100) / (size * size);
    const k = Math.floor(Math.abs(pct - 50) / 5);
    penalty += k * 10;
    return penalty;
  }

  function createQrMatrix(text) {
    const rawBytes = new TextEncoder().encode(String(text || ''));
    let spec = null;
    for (let v = 1; v <= 10; v++) {
      const candidate = QR_V1_TO_V10_M[v];
      const headerBits = v <= 9 ? 12 : 20;
      const maxPayloadBytes = Math.floor((candidate.dataCap * 8 - headerBits) / 8);
      if (rawBytes.length <= maxPayloadBytes) {
        spec = candidate;
        break;
      }
    }
    if (!spec) {
      // Truncate cleanly if unusually long (>213 bytes) so UI never breaks
      spec = QR_V1_TO_V10_M[10];
    }
    const headerBits = spec.v <= 9 ? 12 : 20;
    const maxPayloadBytes = Math.floor((spec.dataCap * 8 - headerBits) / 8);
    const payload = rawBytes.length > maxPayloadBytes ? rawBytes.subarray(0, maxPayloadBytes) : rawBytes;

    // Build bit stream: Byte Mode (0100) + length + payload + terminator + 0xEC/0x11 padding
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, spec.v <= 9 ? 8 : 16);
    for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);

    const dataCapBits = spec.dataCap * 8;
    const termLen = Math.min(4, dataCapBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (bits.length < dataCapBits) {
      pushBits(padBytes[padIdx % 2], 8);
      padIdx++;
    }

    const dataBytes = new Uint8Array(spec.dataCap);
    for (let i = 0; i < spec.dataCap; i++) {
      let b = 0;
      for (let bit = 0; bit < 8; bit++) b = (b << 1) | bits[i * 8 + bit];
      dataBytes[i] = b;
    }

    // Split into EC blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < spec.g1B; i++) {
      const blk = dataBytes.slice(offset, offset + spec.g1D);
      offset += spec.g1D;
      dataBlocks.push(blk);
      ecBlocks.push(qrRsComputeEc(blk, spec.ecPerBlk));
    }
    for (let i = 0; i < spec.g2B; i++) {
      const blk = dataBytes.slice(offset, offset + spec.g2D);
      offset += spec.g2D;
      dataBlocks.push(blk);
      ecBlocks.push(qrRsComputeEc(blk, spec.ecPerBlk));
    }

    const streamBits = [];
    const maxBlkLen = Math.max(spec.g1D, spec.g2D);
    for (let c = 0; c < maxBlkLen; c++) {
      for (const blk of dataBlocks) {
        if (c < blk.length) {
          for (let bit = 7; bit >= 0; bit--) streamBits.push((blk[c] >> bit) & 1);
        }
      }
    }
    for (let c = 0; c < spec.ecPerBlk; c++) {
      for (const ec of ecBlocks) {
        for (let bit = 7; bit >= 0; bit--) streamBits.push((ec[c] >> bit) & 1);
      }
    }
    for (let r = 0; r < spec.rem; r++) streamBits.push(0);

    // Initialize matrix & function masks
    const size = 17 + 4 * spec.v;
    const base = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const placeFinder = (topR, topC) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = topR + dr;
          const c = topC + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          isFunc[r][c] = 1;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inBox &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          base[r][c] = dark ? 1 : 0;
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns (V2..V10)
    const alignPos = spec.align;
    for (const cy of alignPos) {
      for (const cx of alignPos) {
        if (
          (cy <= 8 && cx <= 8) ||
          (cy <= 8 && cx >= size - 8) ||
          (cy >= size - 8 && cx <= 8)
        ) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            isFunc[cy + dr][cx + dc] = 1;
            base[cy + dr][cx + dc] = Math.max(Math.abs(dr), Math.abs(dc)) !== 1 ? 1 : 0;
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i <= size - 9; i++) {
      isFunc[6][i] = 1;
      base[6][i] = i % 2 === 0 ? 1 : 0;
      isFunc[i][6] = 1;
      base[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Dark module & reserve format info areas
    isFunc[4 * spec.v + 9][8] = 1;
    base[4 * spec.v + 9][8] = 1;
    for (let i = 0; i <= 8; i++) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
    for (let i = size - 8; i < size; i++) {
      isFunc[8][i] = 1;
      if (i >= size - 7) isFunc[i][8] = 1;
    }

    // Version info blocks (V7..V10)
    if (spec.v >= 7) {
      const vBits = qrVersionBits(spec.v);
      for (let k = 0; k < 18; k++) {
        const bit = (vBits >> k) & 1;
        const a = size - 11 + (k % 3);
        const b = Math.floor(k / 3);
        isFunc[a][b] = 1;
        base[a][b] = bit;
        isFunc[b][a] = 1;
        base[b][a] = bit;
      }
    }

    // Zig-zag bit placement
    let bitPtr = 0;
    let dir = -1;
    for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
      if (rightCol === 6) rightCol--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (let d = 0; d < 2; d++) {
          const c = rightCol - d;
          if (!isFunc[r][c]) {
            base[r][c] = bitPtr < streamBits.length ? streamBits[bitPtr++] : 0;
          }
        }
      }
      dir = -dir;
    }

    // Evaluate all 8 masks and pick lowest ISO penalty score
    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
    ];

    let bestGrid = null;
    let bestPenalty = Infinity;
    for (let m = 0; m < 8; m++) {
      const cand = base.map((row) => new Uint8Array(row));
      const fn = maskFns[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && fn(r, c)) cand[r][c] ^= 1;
        }
      }

      const fmt = qrFormatBitsLevelM(m);
      // Copy 1 (top-left)
      for (let k = 0; k <= 5; k++) cand[8][k] = (fmt >> (14 - k)) & 1;
      cand[8][7] = (fmt >> 8) & 1;
      cand[8][8] = (fmt >> 7) & 1;
      cand[7][8] = (fmt >> 6) & 1;
      for (let k = 0; k <= 5; k++) cand[5 - k][8] = (fmt >> (5 - k)) & 1;
      // Copy 2 (bottom-left & top-right)
      for (let k = 0; k <= 6; k++) cand[size - 1 - k][8] = (fmt >> (14 - k)) & 1;
      for (let k = 0; k <= 7; k++) cand[8][size - 8 + k] = (fmt >> (7 - k)) & 1;

      const penalty = qrScoreMatrixPenalty(cand, size);
      if (penalty < bestPenalty) {
        bestPenalty = penalty;
        bestGrid = cand;
      }
    }

    return { version: spec.v, size, grid: bestGrid };
  }

  function renderQrCodeSvg(text, size = 180) {
    const pxSize = Math.max(64, Number(size) || 180);
    const { size: n, grid } = createQrMatrix(text);
    const quiet = 4;
    const total = n + quiet * 2;
    const pathParts = [];
    for (let r = 0; r < n; r++) {
      let c = 0;
      while (c < n) {
        if (grid[r][c] === 1) {
          const startC = c;
          while (c < n && grid[r][c] === 1) c++;
          const runW = c - startC;
          pathParts.push(`M${startC + quiet},${r + quiet}h${runW}v1h-${runW}z`);
        } else {
          c++;
        }
      }
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" ` +
      `width="${pxSize}" height="${pxSize}" role="img" aria-label="Mã QR đề thi" shape-rendering="crispEdges">` +
      `<rect width="${total}" height="${total}" fill="#FFFFFF"/>` +
      `<path d="${pathParts.join('')}" fill="#0F172A"/>` +
      `</svg>`
    );
  }

  async function downloadQrCodePng(text, filename = 'ma-qr-de-thi.png', size = 512) {
    if (typeof document === 'undefined') {
      throw new Error('Xuất PNG mã QR yêu cầu môi trường trình duyệt.');
    }
    const pxSize = Math.max(128, Number(size) || 512);
    const { size: n, grid } = createQrMatrix(text);
    const quiet = 4;
    const total = n + quiet * 2;
    const modPx = Math.max(2, Math.floor(pxSize / total));
    const canvasSize = total * modPx;

    const canvas = document.createElement('canvas');
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = '#0F172A';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === 1) {
          ctx.fillRect((c + quiet) * modPx, (r + quiet) * modPx, modPx, modPx);
        }
      }
    }

    const blob = await new Promise((resolve) => {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((b) => resolve(b), 'image/png');
      } else {
        resolve(null);
      }
    });
    const outName = filename || 'ma-qr-de-thi.png';
    if (blob) {
      triggerBrowserDownload(blob, outName);
      return { filename: outName, blob };
    }
    const dataUrl = canvas.toDataURL('image/png');
    triggerBrowserDownload(dataUrl, outName);
    return { filename: outName, dataUrl };
  }

  // =========================================================================
  // Studio & Repair Helpers Exported on MS_MAI_PARSER
  // =========================================================================
  function formatOrderingQuestion(rawText, correctSequenceStr) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();

    let rawLines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);
    const extractedPermOpts = {};
    const stemCandidateLines = [];

    for (let i = 0; i < rawLines.length; i++) {
      const expanded = splitInlineOptions(rawLines[i], { allowTwoColon: false, maxOptionCode: 70 })
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      for (const part of expanded) {
        const opt = parseOptionLine(part, false, { maxOptionCode: 70 });
        if (opt && isOrderingPermutationOption(opt.optText)) {
          extractedPermOpts[opt.letter] = `${opt.letter}. ${opt.optText.replace(/[.;]+$/, '').trim()}`;
          continue;
        }
        const orderParts = splitInlineOrderingItems(part)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        for (const op of orderParts) stemCandidateLines.push(op);
      }
    }

    const introLines = [];
    const rawItemLines = [];
    const citationLines = [];

    for (let i = 0; i < stemCandidateLines.length; i++) {
      let line = stemCandidateLines[i];
      if (i === 0) {
        const qm = line.match(Q_START_RE);
        if (qm) {
          line = (qm[2] || '').trim();
          if (!line) continue;
        }
      }
      if (/^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i.test(line)) {
        citationLines.push(line.replace(/_$/, ''));
        continue;
      }
      const nextLineIsLowerA =
        i + 1 < stemCandidateLines.length && /^a[.)]\s+/i.test(stemCandidateLines[i + 1]);
      const isIntroCue =
        rawItemLines.length === 0 &&
        stemCandidateLines.length >= 3 &&
        !/^[a-f][.)]\s+/i.test(line) &&
        (nextLineIsLowerA ||
          /^(?:Mark\s+the\s+letter|Arrange|Put\s+the|Reorder|Sắp\s+xếp)/i.test(line) ||
          /:\s*$/.test(line));
      if (isIntroCue) {
        introLines.push(line);
      } else {
        rawItemLines.push(line);
      }
    }

    const itemLines = rawItemLines.map((line, idx) => {
      const stripped = line.replace(/^(?:[a-fA-F][.):\-]|\d{1,2}[.):\-]|[-•*])\s+/, '').trim();
      const letter = String.fromCharCode(97 + Math.min(25, idx));
      return `${letter}. ${stripped}`;
    });

    const stem = [...introLines, ...itemLines, ...citationLines].join('\n').trim();

    const rawSeqLetters = String(correctSequenceStr || '')
      .toLowerCase()
      .match(/[a-f]/g);
    const hasSeqTarget = Array.isArray(rawSeqLetters) && rawSeqLetters.length >= 3;
    const itemCount = Math.max(
      3,
      Math.min(6, Math.max(itemLines.length || 4, hasSeqTarget ? rawSeqLetters.length : 0))
    );
    const baseLetters = ['a', 'b', 'c', 'd', 'e', 'f'].slice(0, itemCount);
    const targetSeq = hasSeqTarget ? rawSeqLetters.join('-') : '';

    // Preserve existing 4 permutation options if rawText already contained them and they include targetSeq
    const existingOptKeys = Object.keys(extractedPermOpts).sort();
    if (
      existingOptKeys.length === 4 &&
      existingOptKeys.join('') === 'ABCD'
    ) {
      const existingOpts = existingOptKeys.map((k) => extractedPermOpts[k]);
      let matchedCorrect = '';
      if (hasSeqTarget) {
        const idx = existingOpts.findIndex(
          (o) => o.replace(/^[A-F]\.\s*/i, '').trim().toLowerCase() === targetSeq
        );
        if (idx >= 0) matchedCorrect = String.fromCharCode(65 + idx);
      } else if (/^[A-D]$/i.test(String(correctSequenceStr || '').trim())) {
        matchedCorrect = String(correctSequenceStr).trim().toUpperCase();
      }
      if (matchedCorrect || !hasSeqTarget) {
        return { stem, options: existingOpts, correct: matchedCorrect };
      }
    }

    const seedLetters = hasSeqTarget ? rawSeqLetters.slice() : baseLetters.slice();
    const canonicalSeq = seedLetters.join('-');
    const pool = [canonicalSeq];
    const seen = new Set(pool);
    const addCandidate = (arr) => {
      const s = arr.join('-');
      if (!seen.has(s)) {
        seen.add(s);
        pool.push(s);
      }
    };

    const swapPair = (arr, i, j) => {
      if (i < 0 || j < 0 || i >= arr.length || j >= arr.length || i === j) return arr;
      const copy = arr.slice();
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
      return copy;
    };

    addCandidate(swapPair(seedLetters, 0, 1));
    addCandidate(swapPair(seedLetters, 1, 2));
    if (seedLetters.length >= 4) {
      addCandidate(swapPair(seedLetters, 2, 3));
    }
    addCandidate([...seedLetters.slice(1), seedLetters[0]]);
    addCandidate([seedLetters[seedLetters.length - 1], ...seedLetters.slice(0, -1)]);
    addCandidate(swapPair(seedLetters, 0, seedLetters.length - 1));
    addCandidate(seedLetters.slice().reverse());

    // Ensure at least 4 distinct permutations even for 3-item sequences
    let guardShift = 0;
    while (pool.length < 4 && guardShift < 12) {
      const a = guardShift % seedLetters.length;
      const b = (guardShift + 1) % seedLetters.length;
      const c = (guardShift + 2) % seedLetters.length;
      addCandidate(swapPair(swapPair(seedLetters, a, b), b, c));
      guardShift += 1;
    }

    const chosen4 = pool.slice(0, 4);
    const slotIdx = hasSeqTarget
      ? targetSeq.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 4
      : 0;
    const arranged = [
      ...chosen4.slice(1, 1 + slotIdx),
      chosen4[0],
      ...chosen4.slice(1 + slotIdx),
    ];

    const options = arranged.map((seq, idx) => `${String.fromCharCode(65 + idx)}. ${seq}`);
    const correct = hasSeqTarget ? String.fromCharCode(65 + slotIdx) : '';

    return { stem, options, correct };
  }

  function splitStuckInlineOptionsFromStem(rawStemText) {
    const normalized = String(rawStemText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();

    if (!normalized) {
      return { question: '', options: [], detectedCorrect: '' };
    }

    const rawLines = normalizeMalformedOptionMarkers(
      normalized
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
    );

    const expanded = [];
    for (let i = 0; i < rawLines.length; i++) {
      const prevLine = i > 0 ? rawLines[i - 1] : '';
      const nextLine = i + 1 < rawLines.length ? rawLines[i + 1] : '';
      const allowTwoColon =
        (/^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(rawLines[i]) && /^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(nextLine)) ||
        (/^\*?[ \t]*C\*?[ \t]*:[ \t]+\S/.test(rawLines[i]) && /^\*?[ \t]*A\*?[ \t]*:[ \t]+\S/.test(prevLine));
      const parts = splitInlineOptions(rawLines[i], { allowTwoColon, maxOptionCode: 70 })
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      for (const p of parts) {
        const oParts = splitInlineOrderingItems(p)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        for (const op of oParts) expanded.push(op);
      }
    }

    const stemLines = [];
    let optsMap = {};
    let starred = [];
    let trailingLines = [];
    let explicitCorrect = '';
    const ansRe = /^(?:Đáp\s*án(?:\s*đúng)?|Answer(?:\s*key)?|Correct(?:\s*answer)?|Key)\s*[:\-]\s*([A-F])\b/iu;

    for (let i = 0; i < expanded.length; i++) {
      const line = expanded[i];
      const am = line.match(ansRe);
      if (am) {
        explicitCorrect = am[1].toUpperCase();
        continue;
      }
      const opt = parseOptionLine(line, true, { maxOptionCode: 70 });
      if (opt) {
        if (
          opt.letter === 'A' &&
          Object.keys(optsMap).length >= 2 &&
          isOrderingPermutationOption(opt.optText) &&
          !Object.values(optsMap).some((o) => isOrderingPermutationOption(o.replace(/^[A-F]\.\s*/i, '')))
        ) {
          for (const l of Object.keys(optsMap).sort()) {
            const body = optsMap[l].replace(/^[A-F]\.\s*/i, '').trim();
            stemLines.push(`${l.toLowerCase()}. ${body}`);
          }
          if (trailingLines.length > 0) {
            stemLines.push(...trailingLines);
            trailingLines = [];
          }
          optsMap = {};
          starred = [];
        }
        if (!Object.prototype.hasOwnProperty.call(optsMap, opt.letter)) {
          optsMap[opt.letter] = `${opt.letter}. ${opt.optText}`;
        }
        if (opt.hasStar && !starred.includes(opt.letter)) {
          starred.push(opt.letter);
        }
        continue;
      }

      if (Object.keys(optsMap).length === 0) {
        stemLines.push(line);
      } else {
        trailingLines.push(line);
      }
    }

    const letters = Object.keys(optsMap).sort();
    if (letters.length < 2) {
      return {
        question: normalized,
        options: [],
        detectedCorrect: '',
      };
    }

    const maxCode = letters[letters.length - 1].charCodeAt(0);
    const maxIdx = Math.max(1, maxCode - 65);
    const options = [];
    for (let c = 0; c <= maxIdx; c++) {
      const l = String.fromCharCode(65 + c);
      options.push(optsMap[l] || `${l}. (Đáp án ${l})`);
    }

    const detectedCorrect = explicitCorrect || (starred.length === 1 ? starred[0] : '');
    const question = joinBlockStemLines(stemLines).trim() || normalized;

    return { question, options, detectedCorrect };
  }

  function parseTrueFalseBatchText(rawText, lang) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();
    if (!normalized) return [];

    const lines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);

    // Check if input uses THPT 2025+ multi-statement format (a) ... b) ... c) ... d) ...)
    let hasLowerA = false;
    let hasLowerB = false;
    for (const l of lines) {
      const sp = parseTfGroupStatementLine(l);
      if (sp?.key === 'a') hasLowerA = true;
      else if (sp?.key === 'b' && hasLowerA) {
        hasLowerB = true;
        break;
      }
    }
    if (hasLowerA && hasLowerB) {
      const docParsed = parseExamDocument(normalized, {
        autoDetectPassages: false,
        autoDetectAnswers: true,
        totalScore: 10,
      });
      const groupItems = (docParsed?.questions || []).filter((q) => q.type === 'tf_group');
      if (groupItems.length > 0) {
        return groupItems;
      }
    }

    let tableSpec = null;
    let inferredLang = '';

    for (let i = 0; i < Math.min(3, lines.length); i++) {
      const line = lines[i];
      if (EXERCISE_RUBRIC_RE.test(line) && detectExerciseModeFromRubric(line) === 'tf') {
        if (/đúng|sai|đ\s*\/\s*s/i.test(line)) inferredLang = 'vi';
        else if (/true|false|t\s*\/\s*f/i.test(line)) inferredLang = 'en';
        continue;
      }
      if (TF_TABLE_HEADER_RE.test(line)) {
        if (/đúng|sai|đ\s*\/\s*s/i.test(line)) inferredLang = 'vi';
        else if (/true|false|t\s*\/\s*f/i.test(line)) inferredLang = 'en';

        const cols = line.includes('\t')
          ? line.split('\t').map((c) => c.trim())
          : line.includes('|') || line.includes('¦')
          ? line.split(/[|¦]/).map((c) => c.trim())
          : null;
        if (cols && cols.length >= 2) {
          let trueCol = -1;
          let falseCol = -1;
          let tfSingleCol = -1;
          cols.forEach((cell, idx) => {
            if (trueCol < 0 && /^(?:true|t|đúng|đ)$/i.test(cell)) trueCol = idx;
            else if (falseCol < 0 && /^(?:false|f|sai|s)$/i.test(cell)) falseCol = idx;
            else if (tfSingleCol < 0 && /^(?:t\s*\/\s*f|true\s*\/\s*false|đ\s*\/\s*s|đúng\s*\/\s*sai)$/i.test(cell)) {
              tfSingleCol = idx;
            }
          });
          if ((trueCol >= 0 && falseCol >= 0) || tfSingleCol >= 0) {
            tableSpec = { trueCol, falseCol, tfSingleCol, colCount: cols.length };
          }
        }
        break;
      }
    }

    if (!inferredLang) {
      if (
        /(?:^|[^\p{L}\p{N}_])(?:đúng|sai)(?![\p{L}\p{N}_])/iu.test(normalized) &&
        !/\b(?:true|false)\b/i.test(normalized)
      ) {
        inferredLang = 'vi';
      } else {
        inferredLang = 'en';
      }
    }
    const useVi = lang === 'vi' ? true : lang === 'en' ? false : inferredLang === 'vi';
    const tfOptions = useVi ? ['A. Đúng', 'B. Sai'] : ['A. True', 'B. False'];

    const items = [];
    const stripNumPrefix = (s) =>
      String(s || '')
        .replace(/^(?:Question|Câu|Q)\s*\d{1,3}\s*[:.\-)]*\s*/i, '')
        .replace(/^\d{1,3}\s*[.):\-]\s*/, '')
        .trim();

    for (const line of lines) {
      if (TF_TABLE_HEADER_RE.test(line)) continue;
      if (EXERCISE_RUBRIC_RE.test(line) || (RUBRIC_VERB_START_RE.test(line) && detectExerciseModeFromRubric(line) === 'tf')) {
        continue;
      }

      // Support A. *True   B. False line attached after a statement
      const splitOpts = splitInlineOptions(line, { allowTwoColon: false, maxOptionCode: 68 })
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (splitOpts.length === 2 && items.length > 0) {
        const o0 = parseOptionLine(splitOpts[0], false, { maxOptionCode: 68 });
        const o1 = parseOptionLine(splitOpts[1], false, { maxOptionCode: 68 });
        if (
          o0 &&
          o1 &&
          o0.letter === 'A' &&
          o1.letter === 'B' &&
          normalizeTrueFalseChoiceText(o0.optText) &&
          normalizeTrueFalseChoiceText(o1.optText)
        ) {
          const prev = items[items.length - 1];
          if (o0.hasStar && !o1.hasStar) prev.correct = 'A';
          else if (o1.hasStar && !o0.hasStar) prev.correct = 'B';
          continue;
        }
      }

      if (tableSpec && (line.includes('\t') || line.includes('|') || line.includes('¦'))) {
        const rawCols = line.includes('\t')
          ? line.split('\t').map((c) => c.trim())
          : line.split(/[|¦]/).map((c) => c.trim());
        // Handle leading/trailing empty cell from "| stmt | X | |"
        const cols =
          rawCols.length > tableSpec.colCount && rawCols[0] === ''
            ? rawCols.slice(1, 1 + tableSpec.colCount)
            : rawCols;
        const stmtParts = [];
        for (let c = 0; c < cols.length; c++) {
          if (c === tableSpec.trueCol || c === tableSpec.falseCol || c === tableSpec.tfSingleCol) continue;
          if (cols[c]) stmtParts.push(cols[c]);
        }
        const rawStmt = combineTableStatementCells(stmtParts);
        const cleanStmt = stripNumPrefix(rawStmt);
        if (!cleanStmt) continue;

        let correct = '';
        if (tableSpec.tfSingleCol >= 0) {
          const token = cols[tableSpec.tfSingleCol] || '';
          correct = token ? resolveTfLetterFromToken(token, tfOptions) : '';
        } else {
          const tVal = cols[tableSpec.trueCol] || '';
          const fVal = cols[tableSpec.falseCol] || '';
          const markT = isPositiveTableMark(tVal);
          const markF = isPositiveTableMark(fVal);
          if (markT && !markF) correct = 'A';
          else if (markF && !markT) correct = 'B';
        }

        items.push({
          type: 'tf',
          question: cleanStmt,
          options: tfOptions.slice(),
          correct,
        });
        continue;
      }

      const { statement, token } = stripTrueFalseAnswerFromLine(line);
      const cleanStmt = stripNumPrefix(statement);
      if (!cleanStmt) continue;
      const correct = token ? resolveTfLetterFromToken(token, tfOptions) : '';
      items.push({
        type: 'tf',
        question: cleanStmt,
        options: tfOptions.slice(),
        correct,
      });
    }

    return items;
  }

  function parseShortAnswerBatchText(rawText) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .trim();
    if (!normalized) return [];

    const lines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);
    const items = [];
    const headerRe = /^(?:STT|No\.?|Câu(?:\s*hỏi)?|Questions?|Sentences?|Items?)(?:[ \t]+|[ \t]*[|¦][ \t]*)+(?:Đáp\s*án|Answers?|Key)\s*$/i;
    const standaloneAnsRe = /^(?:Đáp\s*án(?:\s*đúng)?|Answer(?:\s*key)?|Key)\s*[:\-]\s*(.+)$/iu;

    for (const line of lines) {
      if (headerRe.test(line)) continue;
      if (EXERCISE_RUBRIC_RE.test(line) || (RUBRIC_VERB_START_RE.test(line) && detectExerciseModeFromRubric(line) === 'fill')) {
        continue;
      }

      const ansOnlyMatch = line.match(standaloneAnsRe);
      if (ansOnlyMatch && items.length > 0 && items[items.length - 1].acceptedAnswers.length === 0) {
        const list = ansOnlyMatch[1]
          .split(/\s*\|\s*/)
          .map((s) => s.trim())
          .filter(Boolean);
        items[items.length - 1].acceptedAnswers = list;
        items[items.length - 1].correct = list[0] || '';
        continue;
      }

      const cleaned = line
        .replace(/^(?:Question|Câu|Q)\s*\d{1,3}\s*[:.\-)]*\s*/i, '')
        .replace(/^\d{1,3}\s*[.):\-]\s*/, '')
        .trim();
      if (!cleaned) continue;

      const { statement, acceptedAnswers, correct } = extractInlineFillAnswer(cleaned);
      if (!statement) continue;

      items.push({
        type: 'fill',
        question: statement,
        options: [],
        acceptedAnswers,
        correct,
      });
    }

    return items;
  }

  global.MS_MAI_PARSER = {
    parseQuickAnswerKey,
    parseExamText,
    parseExamDocument,
    extractTextFromDocx,
    parseWordDocumentXmlToText,
    formatOrderingQuestion,
    splitStuckInlineOptionsFromStem,
    extractTfGroupFromLines,
    parseTrueFalseBatchText,
    parseShortAnswerBatchText,
  };

  global.MS_MAI_RECOGNIZER = {
    extractFromFiles,
    extractAnswerKeyFile,
  };

  global.MS_MAI_EXAM_IO = {
    downloadSampleWordTemplate,
    downloadSampleExcelKeyTemplate,
    exportExamToWord,
    printExamWithAnswerSheet,
    renderQrCodeSvg,
    downloadQrCodePng,
  };
})(typeof window !== 'undefined' ? window : globalThis);
