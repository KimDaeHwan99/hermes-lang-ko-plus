// Run with: node --test
//
// The documents repeat facts of the pack: its version, the date of the release, how many strings it has. These
// checks fail when one file was changed and another was forgotten (docs/UPDATING.md, section 5).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { test } from 'node:test';
import { textFiles } from '../tools/invisible.mjs';
import { matchedTo } from '../tools/new-strings.mjs';
import { leafKeys, readCatalog, readCompanion, readLeftInEnglish, root } from '../tools/pack.mjs';
import { releaseNotes, REPOSITORY } from '../tools/release-notes.mjs';

const read = name => readFileSync(join(root, name), 'utf8');
/** A document without its code blocks. */
const prose = name => read(name).replace(/^( *)```[\s\S]*?^\1```/gm, '');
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

test('documents: the matched Hermes version and main commit agree across files', () => {
  const [release, commit] = matchedTo(text);
  const bare = release.replace(/^v/, '');
  for (const [name, phrase] of [
    ['README.md', `Hermes ${bare}에 맞췄고`],
    ['README.en.md', `Matched to**: Hermes ${bare}`],
    ['README.en.md', `Hermes Agent ${bare}`],
    ['docs/BACKGROUND.md', `Hermes ${bare}의 Desktop 영어 문구`]
  ]) assert.ok(read(name).includes(phrase), `${name} should mention ${bare}`);
  if (commit) {
    for (const [name, phrase] of [
      ['README.en.md', `main at \`${commit}\``],
      ['docs/BACKGROUND.md', `개발 코드(\`${commit}\``]
    ]) assert.ok(read(name).includes(phrase), `${name} should mention main commit ${commit}`);
  }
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
    ['README.md', `일부러 영어로 둔 ${english}개`],
    ['CONTRIBUTING.md', `번역문 ${strings}개`],
    ['CONTRIBUTING.md', `함수·배열 형태의 ${scripted}개 항목`],
    ['docs/BACKGROUND.md', `| 일부러 영어와 같게 둔 항목 | ${english}개 |`],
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

// GitHub makes the address of a heading from its text: small letters, no punctuation, hyphens for spaces.
const anchor = heading => heading.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase()
  .replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, '').replaceAll(' ', '-');
const anchors = name => new Set([...prose(name).matchAll(/^#{1,6} (.+)$/gm)].map(([, heading]) => anchor(heading)));

/** Fails when `target`, a link in `from`, leads to a file or heading that is not here. Counts the links it could check. */
function follow(target, from) {
  const link = decodeURIComponent(target);
  // The front page of the repository shows README.md, and /blob/main/ the files as they are now.
  const here = link === REPOSITORY || link.startsWith(`${REPOSITORY}#`) ? `README.md${link.slice(REPOSITORY.length)}`
    : link.startsWith(`${REPOSITORY}/blob/main/`) ? link.slice(`${REPOSITORY}/blob/main/`.length)
      : null;
  if (!here && /^[a-z]+:/.test(link)) return 0;
  const [file, heading] = (here ?? link).split('#');
  const to = here ? file : file ? join(dirname(from), file) : from;
  assert.ok(existsSync(join(root, to)), `${from}: ${target}`);
  if (heading) assert.ok(anchors(to).has(heading), `${from}: no heading for ${target}`);
  return 1;
}
const links = text => [...text.matchAll(/\]\(([^)\s]+)\)/g)].map(([, target]) => target);

test('documents: every link inside the repository leads somewhere', () => {
  const pages = textFiles().map(path => relative(root, path)).filter(name => name.endsWith('.md') || /ISSUE_TEMPLATE.+\.yml$/.test(name));
  let checked = 0;
  for (const name of pages) for (const target of links(prose(name))) checked += follow(target, name);
  assert.ok(checked > 100, `only ${checked} links found`);
  assert.throws(() => follow(`${REPOSITORY}#없는-제목`, 'README.md'), /no heading/);
  assert.throws(() => follow('docs/NOTHING.md', 'README.md'));
});

test('documents: addresses used outside the repository still lead somewhere', () => {
  // The texts of published releases stay as they are: renaming one of these headings would break their links.
  for (const address of ['#설치', '#업데이트는-어떻게-하나요', '/blob/main/README.en.md#install', '/blob/main/README.en.md#update-and-remove',
    '/blob/main/docs/lqa/README.md']) assert.equal(follow(REPOSITORY + address, 'the text of a published release'), 1);
  for (const target of links(releaseNotes('0.4.17'))) follow(target, 'the text of the next release');
});

test('documents: the short table of terms in README.md agrees with docs/TERMS.md', () => {
  const terms = name => [...read(name).matchAll(/^\| ([^|]+) \| \*\*([^*|]+)\*\*/gm)].map(([, english, korean]) => `${english}: ${korean}`);
  const short = terms('README.md');
  assert.ok(short.length >= 8, `only ${short.length} terms found`);
  const all = new Set(terms('docs/TERMS.md'));
  assert.deepEqual(short.filter(term => !all.has(term)), []);
});

test('documents: README.md can be read on the page of Hermes Market too', () => {
  // https://hermesagent.com/marketplace/hermes-lang-ko-plus shows this file (docs/UPDATING.md, section 5). Headings have no
  // address there, so "#설치" leads nowhere and only a full address works; [!NOTE] shows as letters; HTML is left out.
  const page = prose('README.md').replace(/`[^`\n]*`/g, '');
  assert.deepEqual(page.match(/\]\(#[^)]*\)/g) ?? [], [], 'links that need the full address');
  assert.deepEqual(page.match(/^>\s*\[!\w+\].*$/gm) ?? [], [], 'boxes that only GitHub draws');
  assert.deepEqual(page.match(/<\/?[a-z][^>]*>|<!--/gi) ?? [], [], 'HTML');
});
