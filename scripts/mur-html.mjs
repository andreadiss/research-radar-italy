// Keep repeated scientific sectors; contact/identity fields retain their first value.
export function extractTableFields(html) {
  const fields = Object.create(null);
  const normalizedHtml = html.replace(/\r?\n/g, " ");

  for (const [, rawLabel, rawValue] of normalizedHtml.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>\s*<td\b[^>]*>([\s\S]*?)<\/td>/gi)) {
    const label = normalizeLabel(stripHtml(rawLabel));
    const value = stripHtml(rawValue);

    if (!label || !value) continue;
    if (!fields[label]) fields[label] = value;
    else if (["G.S.D.", "S.S.D"].includes(label) && !fields[label].split("\n").includes(value)) {
      fields[label] += `\n${value}`;
    }
  }

  return fields;
}

export function stripHtml(value) {
  return decodeHtml(
    value
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

export function normalizeLabel(value) {
  const label = decodeHtml(value)
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .replace(/:$/, "")
    .trim();
  if (/^G\.?S\.?D\.?$/i.test(label)) return "G.S.D.";
  if (/^S\.?S\.?D\.?$/i.test(label)) return "S.S.D";
  return label;
}

export function decodeHtml(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&agrave;/g, "à")
    .replace(/&egrave;/g, "è")
    .replace(/&eacute;/g, "é")
    .replace(/&igrave;/g, "ì")
    .replace(/&ograve;/g, "ò")
    .replace(/&ugrave;/g, "ù")
    .replace(/&Agrave;/g, "À")
    .replace(/&Egrave;/g, "È")
    .replace(/&Eacute;/g, "É")
    .replace(/&Igrave;/g, "Ì")
    .replace(/&Ograve;/g, "Ò")
    .replace(/&Ugrave;/g, "Ù")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}



// A 200 response may be a verification page, rather than a MUR result.
// Never interpret an unknown/partial category response as withdrawals.
export function assertMurSearchForm(html, selects, url) {
  if (selects.some((select) => /status_id$/i.test(select.name))) return;
  throw murSourceError(html, url, "missing expected MUR search form/status filter");
}

export function assertMurSearchResults(html, detailCount, url) {
  const pageText = stripHtml(html);
  const reported = pageText.match(/\btrovat[oi]\s+(\d+)\s+band[oi]\b/i);
  const expected = reported ? Number(reported[1]) : null;
  const explicitEmpty = /non sono presenti bandi per i criteri di ricerca selezionati/i.test(pageText) || expected === 0;
  if (detailCount === 0 && !explicitEmpty) {
    throw murSourceError(html, url, "missing MUR result links and explicit zero-results message");
  }
  if (expected !== null && expected !== detailCount) {
    throw murSourceError(html, url, `reported ${expected} results but extracted ${detailCount} unique detail links`);
  }
}

function murSourceError(html, url, reason) {
  const text = stripHtml(html);
  const verification = /verify(?:ing)?\s+(?:that\s+)?(?:you|your browser)|not a robot|human verification|javascript is disabled|just a moment|access denied/i.test(text);
  const error = new Error(`MUR source validation failed (${reason}; ${verification ? "verification/access-denial text detected" : "unrecognized or incomplete response"}; ${html.length} characters): ${url}. Previous catalog retained.`);
  error.code = "MUR_SOURCE_INVALID";
  return error;
}
