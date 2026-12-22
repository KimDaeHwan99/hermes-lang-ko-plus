// Run with: node --test
//
// The documents repeat facts of the pack: its version, the date of the release, how many strings it has. These
// checks fail when one file was changed and another was forgotten (docs/UPDATING.md, section 5).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { test } from 'node:test';
import { textFiles } from '../tools/invisible.mjs';
import { leafKeys, readCatalog, readCompanion, readLeftInEnglish, root } from '../tools/pack.mjs';

const read = name => readFileSync(join(root, name), 'utf8');
const { entries, text } = readCatalog();
const { calls, dispose } = await readCompanion();
dispose();

test('documents: the newest release is the same in every file', () => {
  const version = read('plugin.yaml').match(/^version: (\S+)$/m)[1];
  const newest = {
    'CHANGELOG.md': /^## (\S+) \((\d{4}-\d\d-\d\d)\)$/m,
    'CHANGELOG.en.md': /^## (\S+) \((\d{4}-\d\d-\d\d)\)$/m,
    'README.md': /^- \*\*(\d[\d.]+)\*\* \((\d{4}-\d\d-\d\d)\): /m,
    'README.en.md': /^- \*\*(\d[\d.]+)\*\* \((\d{4}-\d\d-\d\d)\): /m
  };
  const dates = new Set();
  for (const [name, pattern] of Object.entries(newest)) {
    const [, found, date] = read(name).match(pattern);
    assert.equal(found, version, `${name} against plugin.yaml`);
    dates.add(date);
  }
  assert.equal(dates.size, 1, `different dates for ${version}: ${[...dates].join(', ')}`);
});

test('documents: the numbers of strings are those of the pack', () => {
  const count = number => number.toLocaleString('en-US');
  const strings = count(entries.length);
  const redesigned = count(entries.filter(([key]) => key.startsWith('redesign.')).length);
  // The chat intro lines are counted apart in the documents.
  const scripted = leafKeys(calls[0].options.translations).filter(key => !key.startsWith('intro.')).length;
  const english = Object.keys(readLeftInEnglish()).length;
  assert.ok(text.includes(`\n# ${entries.length} entries.\n`), `locales/ko.desktop.yaml, last comment line: ${entries.length} entries`);
  for (const [name, phrase] of [
    ['README.md', `번역문 ${strings}개`],
    ['README.md', `함수·배열 형태의 ${scripted}개 항목`],
    ['README.md', `일부러 영어로 둔 ${english}개`],
    ['README.md', `| 일부러 영어와 같게 둔 항목 | ${english}개 |`],
    ['README.en.md', `${strings} plain-text strings, ${redesigned} of them`],
    ['README.en.md', `${scripted} entries that a YAML pack cannot express`],
    ['README.en.md', `| Left identical to English on purpose | ${english} |`]
  ]) assert.ok(read(name).includes(phrase), `${name} should say "${phrase}"`);
});

test('documents: bold text shows as bold on GitHub', () => {
  // "**이름(키)**과" stays as typed: ** does not close between a bracket or a quotation mark and a letter.
  const broken = /\*\*[^*\n]+[)\]"'”’`.,!?…]\*\*(?=[\p{L}\p{N}])/gu;
  const documents = textFiles().filter(path => path.endsWith('.md')).map(path => relative(root, path));
  assert.ok(documents.length >= 6);
  for (const name of documents) assert.deepEqual(read(name).match(broken) ?? [], [], name);
  assert.equal('**문구 이름(키)**과'.match(broken)?.length, 1);
  assert.equal('**문구 이름**(키)과, **항목**을, **스위치(앱)** 의'.match(broken), null);
});

test('documents: every link inside the repository leads somewhere', () => {
  // GitHub makes the address of a heading from its text: small letters, no punctuation, hyphens for spaces.
  const anchor = heading => heading.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, '').replaceAll(' ', '-');
  const prose = name => read(name).replace(/^( *)```[\s\S]*?^\1```/gm, '');
  const anchors = name => new Set([...prose(name).matchAll(/^#{1,6} (.+)$/gm)].map(([, heading]) => anchor(heading)));
  let checked = 0;
  for (const path of textFiles().filter(file => file.endsWith('.md'))) {
    const name = relative(root, path);
    for (const [, target] of prose(name).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^[a-z]+:/.test(target)) continue;
      const [file, heading] = decodeURIComponent(target).split('#');
      const to = file ? join(dirname(name), file) : name;
      assert.ok(existsSync(join(root, to)), `${name}: ${target}`);
      if (heading) assert.ok(anchors(to).has(heading), `${name}: no heading for ${target}`);
      checked++;
    }
  }
  assert.ok(checked > 40, `only ${checked} links found`);
});
