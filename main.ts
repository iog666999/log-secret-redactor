import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
// Latin-1 keeps every input byte as one code point. All three patterns are
// ASCII-only and \b is ASCII-only without the u flag, so matching on the
// latin-1 text and writing it back as latin-1 is byte-for-byte identical
// to matching on the decoded UTF-8 text, while avoiding UTF-8 decode and
// encode of the whole log. [\w-] is [A-Za-z0-9_-], [\w.%+-] is the email
// local-part class, and the card groups are unrolled: same matches, in
// the brief's order (keys, then emails, then cards).
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir).find((entry) => entry.endsWith('.in'));
const text = readFileSync(`${inputDir}/${name}`, 'latin1');
const redacted = text
  .replace(/(?:[sp]k|mfk)_[\w-]{12,}/g, '[KEY]')
  .replace(/[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, redacted, 'latin1');
