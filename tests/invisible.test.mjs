// Run with: node --test
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { INVISIBLE, findInvisible, stripInvisible } from '../tools/invisible.mjs';

test("files: no line has a character that Hermes's install scan reports as hidden text (run \"node tools/invisible.mjs\")", () => {
  assert.deepEqual(findInvisible().map(f => `${f.file}:${f.line} ${f.names.join(', ')}`), []);
});

test('files: the list is the one Hermes 1.0.7 scans for, and the no-break space is not on it', () => {
  assert.equal(INVISIBLE.size, 17);
  for (const c of ['\u200b', '\u200d', '\u2060', '\ufeff', '\u202e', '\u2069']) assert.ok(INVISIBLE.has(c), c.codePointAt(0).toString(16));
  assert.ok(!INVISIBLE.has('\u00a0'));
});

test('files: taking them out leaves everything else as it was', () => {
  assert.equal(stripInvisible('\ufeff한\u2060국\u2060어\u00a0팩\u200b입니다\n둘째 줄'), '한국어\u00a0팩입니다\n둘째 줄');
});

test('files: pictures and Excel sheets are not read as text, so chance bytes in them are not reported', () => {
  const folder = mkdtempSync(join(tmpdir(), 'invisible-'));
  try {
    for (const name of ['note.md', 'cover.jpg', 'sheet.xlsx']) writeFileSync(join(folder, name), '한\u200b국어');
    assert.deepEqual(findInvisible(folder).map(f => f.file), ['note.md']);
  } finally {
    rmSync(folder, { recursive: true });
  }
});
