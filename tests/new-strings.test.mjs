// Run with: node --test
//
// The weekly check of tools/new-strings.mjs: what it counts as new or changed, the text of its issue, and when it
// writes one.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { code, decide, findStrings, forget, issueText, matchedTo, names, namesIn } from '../tools/new-strings.mjs';
import { leafKeys, overlaps, readCatalog, readCompanion, readLeftInEnglish, root } from '../tools/pack.mjs';

/** A Hermes version as readHermes() gives it. */
const hermes = (strings, { exported = Object.keys(strings), commands = [], wrong = [] } = {}) => ({
  english: Object.fromEntries(Object.entries(strings).map(([key, text]) => [key, { text }])),
  exported: new Set(exported),
  commands,
  result: { wrong }
});
const pack = {
  korean: new Map([['a.old', '예전 문구'], ['a.save', '저장'], ['composer.commandDescs./backup', '백업합니다']]),
  leaves: ['b.branch'],
  left: new Map([['a.brand', 'GitHub']])
};
const release = hermes({ 'a.save': 'Save', 'a.brand': 'GitHub', 'b.branch': 'On' }, { commands: [['backup', 'Back up']] });
const further = hermes({ 'a.save': 'Save all', 'a.brand': 'GitHub', 'b.branch': 'On' }, { commands: [['backup', 'Back up']] });
const find = (version, matched = [release, further]) => findStrings(version, matched, pack);
const found = (...versions) => find(...versions).map(({ kind, key }) => `${kind} ${key}`);

const report = (out, next, versions = {}) => ({ pack: '0.4.17', matched: ['v1.0.8', '02b8f33'], release: 'v1.0.8', main: 'abc1234', ...versions, strings: { release: out, next } });
const entry = (key, english = `English of ${key}`) => ({ kind: 'new', key, english });
const issue = (number, state, told) => ({ number, state, body: issueText(told).body });

test('new strings: the top of the YAML says which Hermes the pack was matched to', () => {
  const [version, commit] = matchedTo(readCatalog().text);
  assert.match(version, /^v\d+\.\d+/);
  assert.match(commit ?? '0000000', /^[0-9a-f]{7,40}$/);
  assert.deepEqual(matchedTo('# English source: … at v1.0.9\n# 1 entries.\n"a": "b"'), ['v1.0.9']);
  assert.throws(() => matchedTo('# English source\n'));
});

test('new strings: the list of strings left in English has none that the pack translates', async () => {
  const { calls, dispose } = await readCompanion();
  dispose();
  const keys = Object.keys(readLeftInEnglish());
  const korean = new Map(readCatalog().entries);
  const leaves = leafKeys(calls[0].options.translations);
  assert.ok(keys.length > 50);
  assert.deepEqual(keys, [...keys].sort());
  assert.deepEqual(keys.filter(key => korean.has(key) || overlaps(key, leaves)), []);
});

test('new strings: new is what is neither in the pack nor left in English on purpose', () => {
  assert.deepEqual(found(release), []);
  assert.deepEqual(found(further), []);
  const next = hermes({ 'a.save': 'Save', 'a.brand': 'GitHub', 'a.fresh': 'Fresh', 'a.sign': '{0} / {1}' });
  assert.deepEqual(found(next), ['new a.fresh']);
  // The top of the YAML may name this very version although its translation is missing: that must not hide the string.
  assert.deepEqual(found(next, [next]), ['new a.fresh']);
  // What was a name is a sentence now.
  assert.deepEqual(found(hermes({ 'a.brand': 'Sign in with GitHub' })), ['new a.brand']);
  // A key without English in the source, and a slash command without a description in the pack.
  const other = hermes({}, { exported: ['plugins.kanban.title', 'a.brand'], commands: [['resume', 'Resume']] });
  assert.deepEqual(found(other), ['new composer.commandDescs./resume', 'new plugins.kanban.title']);
});

test('new strings: changed is what none of the matched versions says under the same key', () => {
  const next = hermes({ 'a.save': 'Save everything', 'a.old': 'Back again', 'b.branch.0': 'On' }, { commands: [['backup', 'Back up it all']] });
  assert.deepEqual(find(next).map(({ kind, key, before, korean }) => [kind, key, before, korean]), [
    ['changed', 'a.old', null, '예전 문구'],
    ['changed', 'a.save', 'Save all', '저장'],
    ['changed', 'b.branch.0', null, 'desktop/plugin.js'],
    ['changed', 'composer.commandDescs./backup', 'Back up', '백업합니다']
  ]);
  // Another capital or space changes nothing for the Korean.
  assert.deepEqual(found(hermes({ 'a.save': 'SAVE\u00a0all' })), []);
});

test('new strings: a translation that does not show is reported too', () => {
  const lost = find(hermes({ 'a.save': 'Save' }, { wrong: ['a.save'] }));
  assert.deepEqual(lost, [{ kind: 'lost', key: 'a.save', english: 'Save', korean: '저장' }]);
  const { title, body } = issueText(report(lost, []));
  assert.equal(title, 'Hermes 새 문구: 번역할 것 1개');
  assert.ok(body.includes('새 문구 1개가 영어로 보입니다'));
});

test('new strings: nothing in a report can act in the issue', () => {
  for (const text of ['@someone fixes #12', '<b>bold</b> </details> --> <!-- x', 'run `hermes model` or ``x``', '`', 'https://example.com', 'two\nlines | and\u00a0more']) {
    const shown = code(text);
    const [, ticks, inside] = shown.match(/^(`+)([\s\S]*[^`]|[^`])\1$/);
    assert.ok(!inside.split(/[^`]+/).includes(ticks), `${shown}: the text would end its own code`);
    assert.ok(!/[\n\u00a0]/.test(shown));
  }
  assert.equal(code('Save'), '`Save`');
  assert.equal(code('`'), '`` ` ``');
  assert.equal(code(' '), '(빈 문구)');
  // The versions stand in a table, where a | ends the cell even inside code.
  for (const versions of [{ release: 'v1.0.8 | @someone |' }, { pack: '<b>' }, { main: 'https://example.com' }, { matched: ['v1.0.8', 'x'] }]) {
    assert.throws(() => issueText(report([], [entry('a')], versions)), /not a version/);
  }
});

test('new strings: a long list still fits into an issue', () => {
  for (const many of [3000, 9000]) {
    const strings = Array.from({ length: many }, (_, index) => entry(`some.area.of.the.interface.string${index}`));
    const { title, body } = issueText(report(strings.slice(0, 1000), strings.slice(1000)), 'https://github.com/x/y/actions/runs/1');
    assert.equal(title, `Hermes 새 문구: 번역할 것 ${many}개`);
    assert.ok(body.length <= 65536, `${body.length} characters`);
    assert.equal(body.match(/<details>/g).length, body.match(/<\/details>/g).length);
    assert.match(body, /- 그 밖에 \d+개\. 전체 목록은/);
    assert.ok(namesIn(body).length >= 3000);
  }
});

test('new strings: when an issue is opened, updated, closed or left alone', () => {
  const [a, b] = [entry('a'), entry('b')];
  const none = report([], []);
  const next = report([], [a]);
  const more = report([], [a, b]);
  const out = report([a], []);
  assert.deepEqual(decide(none, []), { action: null, open: [], found: 0, released: 0 });
  assert.deepEqual(decide(next, []), { action: 'open', open: [], found: 1, released: 0 });
  assert.deepEqual(decide(out, []), { action: 'open', open: [], found: 1, released: 1 });
  // An open issue is kept up to date. Only what it did not say before is worth a comment.
  assert.deepEqual(decide(next, [issue(7, 'open', next)]), { action: 'update', open: [7], found: 0, released: 0 });
  assert.deepEqual(decide(more, [issue(7, 'open', next)]), { action: 'update', open: [7], found: 1, released: 0 });
  assert.deepEqual(decide(out, [issue(7, 'open', next)]), { action: 'update', open: [7], found: 0, released: 1 });
  assert.deepEqual(decide(out, [issue(7, 'open', out)]), { action: 'update', open: [7], found: 0, released: 0 });
  assert.deepEqual(decide(report([], [entry('a', 'ENGLISH of a')]), [issue(7, 'open', next)]), { action: 'update', open: [7], found: 0, released: 0 });
  // Translated, while the top of the YAML still names the old version: listed as one to look at, but no news.
  const translated = report([], [{ kind: 'changed', key: 'a', before: null, english: 'English of a', korean: '가' }]);
  assert.deepEqual(decide(translated, [issue(7, 'open', next)]), { action: 'update', open: [7], found: 0, released: 0 });
  assert.equal(decide(translated, [issue(7, 'closed', next)]).action, null);
  assert.deepEqual(decide(none, [issue(7, 'open', next)]), { action: 'close', open: [7], found: 0, released: 0 });
  // Closed by hand: quiet until there is another string or a release has one of these.
  assert.equal(decide(next, [issue(7, 'closed', next)]).action, null);
  assert.deepEqual(decide(more, [issue(7, 'closed', next)]), { action: 'open', open: [], found: 1, released: 0 });
  assert.deepEqual(decide(out, [issue(7, 'closed', next)]), { action: 'open', open: [], found: 0, released: 1 });
  // What was handled after that is forgotten, so that it is told about again if it comes back. An older issue does not count.
  const handled = { ...issue(7, 'closed', more), body: forget(issueText(more).body, next) };
  assert.equal(decide(next, [issue(7, 'closed', more)]).action, 'forget');
  assert.equal(decide(next, [handled]).action, null);
  assert.deepEqual(decide(more, [handled]), { action: 'open', open: [], found: 1, released: 0 });
  assert.equal(decide(none, [issue(7, 'closed', out)]).action, 'forget');
  assert.equal(decide(next, [issue(9, 'closed', report([], [b])), issue(7, 'closed', next)]).action, 'open');
  assert.equal(namesIn('An issue someone wrote'), null);
  assert.equal(names(more).length, 2);
});

test('new strings: the job that runs the code of Hermes may not write, the job that writes runs none of it', () => {
  const workflow = readFileSync(join(root, '.github', 'workflows', 'new-strings.yml'), 'utf8');
  const [top, compare, write] = workflow.split(/^ {2}(?:compare|issue):$/m);
  assert.match(top, /^permissions:\n {2}contents: read\n/m);
  assert.doesNotMatch(compare, /write|secrets/);
  assert.match(compare, /new-strings\.mjs compare/);
  assert.match(write, /^ {4}if: github\.ref == 'refs\/heads\/main'$/m);
  assert.match(write, /new-strings\.mjs issue/);
  assert.doesNotMatch(write, /npm|new-strings\.mjs (?:fetch|compare)/);
});
