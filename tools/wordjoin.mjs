// Keeps Korean words whole at the end of a line when GitHub shows the Korean documents.
//
//   node tools/wordjoin.mjs           update README.md, CHANGELOG.md and docs/UPDATING.md
//   node tools/wordjoin.mjs --check   only list the lines that need it (the tests check this too)
//   node tools/wordjoin.mjs --strip   take the characters out again, before editing by hand
//
// GitHub shows Markdown under lang="en" with word-break: normal, so a Korean line can end inside a word
// ("띄 / 어쓰기"), and a repository cannot style its pages. U+2060 WORD JOINER between two letters forbids a
// break there. It is invisible, find in the page still matches the plain word, and GitHub leaves it out of
// heading anchors. Code, link targets, URLs and HTML stay as they are, so a command copied from a code block
// is clean; text copied from the prose carries the invisible characters.
//
// Write and edit these documents as usual, then run this. Do not type U+2060 by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './pack.mjs';

export const WJ = '\u2060';
export const DOCS = ['README.md', 'CHANGELOG.md', 'docs/UPDATING.md'];

const HANGUL = /[\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\uac00-\ud7a3\ud7b0-\ud7ff]/u;
const LETTER = /[\p{L}\p{N}]/u;
/** Marks that close something and must not be left at the end of a line before Korean: ")를", "”를", "50%가". */
const CLOSING = /[)\]}%”’»」』】〉》]/u;
const DASH = /[-\u2010\u2011\u2013]/u;
const DIGIT = /\p{Nd}/u;

/** True when a line must not end between `a` and `b`; `before` is the letter before `a`. */
function holds(before, a, b) {
  if (HANGUL.test(a)) return LETTER.test(b);
  if (HANGUL.test(b)) return LETTER.test(a) || CLOSING.test(a);
  return DASH.test(a) && DIGIT.test(b) && DIGIT.test(before ?? ''); // 2026-12-18
}

/** Where the code span opened by `size` backticks before `from` closes, or -1. */
function closingTicks(line, from, size) {
  for (let i = from; i < line.length; ) {
    if (line[i] !== '`') {
      i++;
      continue;
    }
    let end = i;
    while (line[end] === '`') end++;
    if (end - i === size) return i;
    i = end;
  }
  return -1;
}

/** Index of the parenthesis that closes the one at `open`, or -1. */
function closingParen(line, open) {
  let depth = 0;
  for (let i = open; i < line.length; i++) {
    if (line[i] === '\\') i++;
    else if (line[i] === '(') depth++;
    else if (line[i] === ')' && --depth === 0) return i;
  }
  return -1;
}

const ESCAPABLE = /[!-/:-@[-`{-~]/;
const TAG = /^<(?:\/?[A-Za-z][\w-]*(?:\s[^<>]*)?\/?|!--.*?--)>/;
const AUTOLINK = /^<[A-Za-z][\w+.-]{1,31}:[^\s<>]*>/;
const URL = /^(?:https?:\/\/|www\.)[^\s<]*[^\s<?!.,:*_~'")\]]/;
const IMAGE = /^!\[[^\]]*\]\([^)]*\)/;

/**
 * The characters a reader sees on one line of Markdown, in order, each with the places just before and just
 * after it in the source. Characters of code, URLs and images are `fixed`: nothing goes inside them. Emphasis
 * marks, link brackets and link targets are not seen. Null when a code span or a link target does not close
 * on the line: such a line is left alone.
 */
function seen(line) {
  const out = [];
  const add = (ch, before, after, fixed) => out.push({ ch, before, after, fixed });
  for (let i = 0; i < line.length; ) {
    const c = line[i];
    const rest = line.slice(i);
    let match;
    if (c === '\\' && ESCAPABLE.test(line[i + 1] ?? '')) {
      add(line[i + 1], i, i + 2, false);
      i += 2;
    } else if (c === '`') {
      let open = i;
      while (line[open] === '`') open++;
      const close = closingTicks(line, open, open - i);
      if (close < 0) return null;
      for (let k = open; k < close; k++) add(line[k], k, k + 1, true);
      i = close + (open - i);
    } else if ((match = IMAGE.exec(rest))) {
      add('\ufffc', i, i + match[0].length, true);
      i += match[0].length;
    } else if (c === ']' && line[i + 1] === '(') {
      const close = closingParen(line, i + 1);
      if (close < 0) return null;
      i = close + 1;
    } else if ((match = AUTOLINK.exec(rest))) {
      for (let k = i + 1; k < i + match[0].length - 1; k++) add(line[k], k, k + 1, true);
      i += match[0].length;
    } else if ((match = TAG.exec(rest))) {
      i += match[0].length;
    } else if ((match = URL.exec(rest)) && !LETTER.test(line[i - 1] ?? '')) {
      for (let k = i; k < i + match[0].length; k++) add(line[k], k, k + 1, true);
      i += match[0].length;
    } else if (c === '[' || c === '*' || c === '~') {
      i++;
    } else {
      add(c, i, i + 1, false);
      i++;
    }
  }
  return out;
}

/** One line of Markdown with a joiner wherever a line must not end, or null when the line is left alone. */
function joinLine(line) {
  const chars = seen(line);
  if (!chars) return null;
  const at = new Set();
  for (let k = 1; k < chars.length; k++) {
    const [a, b] = [chars[k - 1], chars[k]];
    if (!holds(chars[k - 2]?.ch, a.ch, b.ch)) continue;
    if (!b.fixed) at.add(b.before);
    else if (!a.fixed) at.add(a.after);
  }
  let out = '';
  for (let i = 0; i <= line.length; i++) out += (at.has(i) ? WJ : '') + (line[i] ?? '');
  return out;
}

const FENCE = /^(`{3,}|~{3,})/;
const DEFINITION = /^\s*\[[^\]]+\]:\s/;

/** `text` without joiners. */
export const unjoin = text => text.replaceAll(WJ, '');

/**
 * `text` with joiners exactly where they belong, and the numbers of the Korean lines left alone because a code
 * span or link target in them does not close on the same line. Code blocks never get joiners.
 */
export function joinReport(text) {
  let fence = null;
  const alone = [];
  const lines = unjoin(text)
    .split('\n')
    .map((line, index) => {
      const body = line.replace(/^(?:\s*>)*\s*/, '');
      const mark = FENCE.exec(body);
      if (fence) {
        if (mark && mark[1][0] === fence[0] && mark[1].length >= fence.length && !body.slice(mark[1].length).trim()) fence = null;
        return line;
      }
      if (mark) {
        fence = mark[1];
        return line;
      }
      if (DEFINITION.test(line)) return line;
      const joined = joinLine(line);
      if (joined !== null) return joined;
      if (HANGUL.test(line)) alone.push(index + 1);
      return line;
    });
  return { text: lines.join('\n'), alone };
}

/** `text` with joiners exactly where they belong. */
export const joinText = text => joinReport(text).text;

/** The documents, each with the line numbers that differ from what `joinText` makes of it. */
export function unjoined() {
  return DOCS.map(name => {
    const path = join(root, name);
    const text = readFileSync(path, 'utf8');
    const { text: fixed, alone } = joinReport(text);
    const after = fixed.split('\n');
    const lines = text.split('\n').flatMap((line, index) => (line === after[index] ? [] : [index + 1]));
    return { name, path, text, fixed, lines, alone };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const strip = process.argv.includes('--strip');
  for (const { name, path, text, fixed, lines, alone } of unjoined()) {
    if (strip) {
      const plain = unjoin(text);
      if (plain !== text) writeFileSync(path, plain);
      console.log(`${name}: ${text.length - plain.length} joiners taken out`);
      continue;
    }
    if (!check && lines.length) writeFileSync(path, fixed);
    const count = fixed.length - unjoin(fixed).length;
    const listed = check && lines.length ? ` (${lines.slice(0, 20).join(', ')}${lines.length > 20 ? ', …' : ''})` : '';
    console.log(`${name}: ${count} joiners, ${lines.length} lines ${check ? 'to fix' : 'changed'}${listed}`);
    if (alone.length) console.log(`${name}: left alone, a code span or link target does not close: lines ${alone.join(', ')}`);
    if (check && lines.length) process.exitCode = 1;
  }
}
