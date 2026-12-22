// Run with: node --test
//
// The text of a GitHub release comes from the two changelogs (tools/release-notes.mjs), and a release is made as
// soon as a new version reaches main. These checks fail before that when an entry cannot become a release.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readChangelog, releaseNotes, REPOSITORY } from '../tools/release-notes.mjs';

const korean = readChangelog('CHANGELOG.md');
const english = readChangelog('CHANGELOG.en.md');

test('releases: both changelogs have the same versions and dates, newest first', () => {
  const list = entries => entries.map(({ version, date }) => `${version} (${date})`);
  assert.deepEqual(list(english), list(korean));
  assert.ok(korean.length >= 23);
  const sorted = [...korean].sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }));
  assert.deepEqual(list(korean), list(sorted));
});

test('releases: the text of a release holds both entries whole', () => {
  const words = text => text.replace(/\]\([^)\s]+\)/g, ']').replace(/<[^>]+>/g, '').split(/\s+/).join(' ');
  for (const [i, { version, body }] of korean.entries()) {
    const text = releaseNotes(version);
    for (const paragraph of `${body}\n\n${english[i].body}`.split('\n\n')) {
      assert.ok(words(text).includes(words(paragraph).trim()), `${version}: ${paragraph.slice(0, 60)}`);
    }
    assert.equal(text.match(/<details>/g).length, text.match(/<\/details>/g).length, version);
    assert.ok(text.length < 125_000, `${version}: GitHub takes at most 125,000 characters`);
  }
  assert.throws(() => releaseNotes('0.0.0'), /both changelogs/);
});

test('releases: links lead out of the release page to the files of that version', () => {
  let toFiles = 0;
  for (const { version } of korean) {
    for (const [, target] of releaseNotes(version).matchAll(/\]\(([^)\s]+)\)/g)) {
      assert.match(target, /^https:\/\//, `${version}: ${target}`);
      if (target.startsWith(`${REPOSITORY}/blob/v${version}/`)) toFiles++;
    }
  }
  assert.ok(toFiles >= 18, `only ${toFiles} links to files`);
  // What changed since the version before; the first version has nothing before it.
  assert.ok(releaseNotes('0.4.17').includes(`${REPOSITORY}/compare/v0.4.16...v0.4.17`));
  assert.ok(!releaseNotes('0.1.0').includes('/compare/'));
});
