// Run with: node --test
//
// tools/on-screen.mjs numbers the new and changed strings in a test copy of the pack. The numbers must land on
// those strings only, must never reach this repository, and must never be written into the Hermes in daily use.
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { checkHome, numberCatalog, numberCompanion } from '../tools/on-screen.mjs';
import { leafKeys, readCatalog, readCompanion, root } from '../tools/pack.mjs';

const catalog = readFileSync(join(root, 'locales', 'ko.desktop.yaml'), 'utf8');
const companion = readFileSync(join(root, 'desktop', 'plugin.js'), 'utf8');

/** Runs `use` with an empty folder, then deletes it. */
async function withFolder(use) {
  const folder = mkdtempSync(join(tmpdir(), 'on-screen-test-'));
  try {
    return await use(folder);
  } finally {
    rmSync(folder, { recursive: true });
  }
}

/** Runs `use` with the path of a file that holds `text`, then deletes it. */
const withFile = (name, text, use) => withFolder(folder => {
  writeFileSync(join(folder, name), text);
  return use(join(folder, name));
});

/** Runs `use` while `link` leads to `target`. Only the link is taken away afterwards, never what it leads to. */
function withLink(target, link, use) {
  symlinkSync(target, link, 'junction');
  try {
    use();
  } finally {
    unlinkSync(link);
  }
}

test('on-screen: a number is added to the given strings of the catalog and to nothing else', async () => {
  const { entries } = readCatalog();
  const [[first, text]] = entries;
  const last = entries.at(-1)[0];
  await withFile('ko.desktop.yaml', numberCatalog(catalog, { [first]: 1, [last]: 2 }), path => {
    const numbered = readCatalog(path);
    assert.deepEqual(numbered.bad, []);
    assert.equal(numbered.entries[0][1], `${text}⟦1⟧`);
    assert.ok(numbered.entries.at(-1)[1].endsWith('⟦2⟧'));
    assert.deepEqual(numbered.entries.slice(1, -1), entries.slice(1, -1));
  });
});

test('on-screen: a number is added to what the given functions of desktop/plugin.js return', async () => {
  const translations = async path => {
    const { calls, dispose } = await readCompanion(path);
    dispose();
    return calls[0].options.translations;
  };
  const before = await translations();
  await withFile('plugin.mjs', numberCompanion(companion, { 'assistant.thread.work.connected': 7 }), async path => {
    const after = await translations(path);
    assert.deepEqual(leafKeys(after), leafKeys(before));
    for (const names of ['Gmail', '']) {
      assert.equal(after.assistant.thread.work.connected(names), `${before.assistant.thread.work.connected(names)}⟦7⟧`);
      assert.equal(after.assistant.thread.work.skipped(names), before.assistant.thread.work.skipped(names));
    }
  });
});

test('on-screen: no number is left in the pack', () => {
  for (const text of [catalog, companion]) assert.doesNotMatch(text, /[⟦⟧]/);
});

test('on-screen: the folder of the Hermes in daily use is refused, on Windows too and through a link', async () => {
  assert.throws(() => checkHome(join(homedir(), '.hermes')), /daily use/);
  assert.throws(() => checkHome(join(homedir(), '.hermes', 'profiles', 'work')), /daily use/);
  const { LOCALAPPDATA } = process.env;
  await withFolder(folder => {
    process.env.LOCALAPPDATA = folder; // Hermes for Windows lives in %LOCALAPPDATA%\hermes.
    try {
      assert.throws(() => checkHome(join(folder, 'hermes')), /daily use/);
      mkdirSync(join(folder, 'hermes'));
      assert.throws(() => checkHome(join(folder, 'hermes')), /daily use/);
      withLink(join(folder, 'hermes'), join(folder, 'link'), () => {
        assert.throws(() => checkHome(join(folder, 'link')), /daily use/);
      });
      const desktopHalf = join(folder, 'hermes-test', 'desktop-plugins', 'hermes-lang-ko-plus');
      mkdirSync(dirname(desktopHalf), { recursive: true });
      withLink(join(folder, 'hermes'), desktopHalf, () => {
        assert.throws(() => checkHome(join(folder, 'hermes-test')), /daily use/);
      });
      assert.throws(() => checkHome(join(folder, 'hermes-test')), /does not hold the pack/);
    } finally {
      if (LOCALAPPDATA === undefined) delete process.env.LOCALAPPDATA;
      else process.env.LOCALAPPDATA = LOCALAPPDATA;
    }
  });
});

test('on-screen: a folder that holds the repository itself is refused, a copy is not', () => withFolder(folder => {
  const home = join(folder, 'home');
  const pack = join(home, 'plugins', 'hermes-lang-ko-plus');
  const repository = join(folder, 'repository');
  for (const path of ['plugin.yaml', 'locales/ko.desktop.yaml', 'desktop/plugin.js']) {
    mkdirSync(dirname(join(repository, path)), { recursive: true });
    writeFileSync(join(repository, path), '');
  }
  mkdirSync(dirname(pack), { recursive: true });
  assert.throws(() => checkHome(home, repository), /does not hold the pack/);
  withLink(repository, pack, () => assert.throws(() => checkHome(home, repository), /this repository itself/));
  cpSync(repository, pack, { recursive: true });
  checkHome(home, repository);
  assert.throws(() => checkHome(home, pack), /this repository itself/); // the clone that 'Install from Git' makes
  const desktopHalf = join(home, 'desktop-plugins', 'hermes-lang-ko-plus');
  mkdirSync(dirname(desktopHalf));
  withLink(join(repository, 'locales'), desktopHalf, () => { // a folder that does not have a plugin.js yet
    assert.throws(() => checkHome(home, repository), /this repository itself/);
  });
  rmSync(join(pack, 'locales'), { recursive: true });
  withLink(join(repository, 'locales'), join(pack, 'locales'), () => {
    assert.throws(() => checkHome(home, repository), /this repository itself/);
  });
}));
