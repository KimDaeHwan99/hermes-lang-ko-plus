// Keeps out the invisible characters that Hermes's install scan reports as hidden text.
//
//   node tools/invisible.mjs           take them out of every text file of the plugin
//   node tools/invisible.mjs --check   only list the lines that have them (the tests check this too)
//
// Hermes scans a plugin before it installs it. A line with a zero-width or text-direction character is a high
// finding ("invisible unicode character ... possible text hiding/injection"), and one high finding gives the
// plugin a caution verdict: Hermes Desktop then refuses to install it from Git, and the CLI asks for --force.
// 0.4.4 to 0.4.6 put U+2060 WORD JOINER between the letters of the Korean documents so that GitHub would not
// end a line inside a word, and that made 431 such lines. 0.4.7 took them out. Text copied from the documents
// of those versions still carries them, so run this after pasting such text.
//
// The list is INVISIBLE_CHARS in tools/skills_guard.py of Hermes 1.0.7. U+00A0, which tools/nbsp.mjs puts in
// the translations, is not on it.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './pack.mjs';

export const INVISIBLE = new Map([
  ['\u200b', 'zero-width space'], ['\u200c', 'zero-width non-joiner'], ['\u200d', 'zero-width joiner'],
  ['\u2060', 'word joiner'], ['\u2062', 'invisible times'], ['\u2063', 'invisible separator'],
  ['\u2064', 'invisible plus'], ['\ufeff', 'byte order mark'],
  ['\u202a', 'left-to-right embedding'], ['\u202b', 'right-to-left embedding'], ['\u202c', 'pop directional formatting'],
  ['\u202d', 'left-to-right override'], ['\u202e', 'right-to-left override'],
  ['\u2066', 'left-to-right isolate'], ['\u2067', 'right-to-left isolate'],
  ['\u2068', 'first strong isolate'], ['\u2069', 'pop directional isolate']
]);

const ANY = new RegExp(`[${[...INVISIBLE.keys()].join('')}]`, 'u');
const EVERY = new RegExp(ANY.source, 'gu');
const SKIP_FOLDERS = new Set(['.git', 'node_modules']);
/** Pictures, and documents such as the Excel sheets in docs/lqa. Read and written back as text, they would break. */
const NOT_TEXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.xlsx', '.docx', '.pptx', '.pdf', '.zip']);

/** The text without those characters. */
export const stripInvisible = text => text.replace(EVERY, '');

/** Every text file of the plugin, as full paths. */
export function textFiles(folder = root) {
  const out = [];
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_FOLDERS.has(entry.name)) out.push(...textFiles(path));
    } else if (entry.isFile() && !NOT_TEXT.has(extname(entry.name).toLowerCase())) {
      out.push(path);
    }
  }
  return out;
}

/** One { file, line, names } for each line that has one of those characters; file is relative to the plugin. */
export function findInvisible(folder = root) {
  const found = [];
  for (const path of textFiles(folder)) {
    readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
      if (!ANY.test(line)) return;
      const names = [...new Set([...line].filter(c => INVISIBLE.has(c)).map(c => INVISIBLE.get(c)))];
      found.push({ file: relative(folder, path).replaceAll('\\', '/'), line: i + 1, names });
    });
  }
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const found = findInvisible();
  const byFile = Map.groupBy(found, f => f.file);
  if (process.argv.includes('--check')) {
    for (const { file, line, names } of found) console.log(`${file}:${line}: ${names.join(', ')}`);
    console.log(`${found.length} lines to fix`);
    process.exitCode = found.length ? 1 : 0;
  } else {
    for (const [file, lines] of byFile) {
      const path = join(root, file);
      const bytes = readFileSync(path);
      const text = bytes.toString('utf8');
      if (!Buffer.from(text, 'utf8').equals(bytes)) {
        console.log(`${file}: not UTF-8 text, left as it is (if it is not a text file, add its extension to NOT_TEXT)`);
        continue;
      }
      writeFileSync(path, stripInvisible(text));
      console.log(`${file}: ${lines.length} lines fixed`);
    }
    if (!byFile.size) console.log('nothing to fix');
  }
}
