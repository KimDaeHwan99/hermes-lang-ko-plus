// Tells whether every new or changed string really appeared on a screen. Counting them by eye is not enough: in
// 0.4.18 one was counted as seen because another string in the same card has the same words.
//
//   node tools/on-screen.mjs v0.4.17 "$HERMES_HOME" > ../on-screen.js
//
// Every string that is new or different since v0.4.17 (a tag or commit of this repository) gets a number at its
// end, such as ⟦12⟧. Only the copy of the pack in the folder of a test Hermes is written, never this repository.
// Start that Hermes again, paste ../on-screen.js into the console of the browser and go through the screens:
// missing() lists the strings that did not appear yet. The steps are in docs/UPDATING.md, "화면에서 확인하기".
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { leafKeys, readCatalog, readCompanion, root } from './pack.mjs';

const ID = 'hermes-lang-ko-plus';
const CATALOG = 'locales/ko.desktop.yaml';
const COMPANION = 'desktop/plugin.js';

/** What every key of the pack holds, as text. A function counts as changed when its own code changed. */
async function contents(catalog, companion) {
  const { calls, dispose } = await readCompanion(companion);
  dispose();
  const at = key => key.split('.').reduce((node, name) => node[name], calls[0].options.translations);
  const text = value => JSON.stringify(value, (_, item) => (typeof item === 'function' ? String(item) : item));
  return new Map([...readCatalog(catalog).entries, ...leafKeys(calls[0].options.translations).map(key => [key, text(at(key))])]);
}

/** A number for each key that is new or different since `ref`: { key: number }. */
async function changedSince(ref) {
  const folder = mkdtempSync(join(tmpdir(), 'on-screen-'));
  try {
    const old = (path, name) => {
      const file = join(folder, name);
      writeFileSync(file, execFileSync('git', ['-C', root, 'show', `${ref}:${path}`], { maxBuffer: 1e8 }));
      return file;
    };
    const before = await contents(old(CATALOG, 'ko.desktop.yaml'), old(COMPANION, 'plugin.mjs'));
    const now = await contents(join(root, CATALOG), join(root, COMPANION));
    const keys = [...now].filter(([key, value]) => before.get(key) !== value).map(([key]) => key);
    return Object.fromEntries(keys.sort().map((key, index) => [key, index + 1]));
  } finally {
    rmSync(folder, { recursive: true });
  }
}

/** The text of ko.desktop.yaml with the numbers. */
export function numberCatalog(text, numbers) {
  return text.split('\n').map(line => {
    if (!line.startsWith('"')) return line;
    const [[key, value]] = Object.entries(JSON.parse(`{${line}}`));
    return key in numbers ? `${JSON.stringify(key)}: ${JSON.stringify(`${value}⟦${numbers[key]}⟧`)}` : line;
  }).join('\n');
}

/** The text of plugin.js with the numbers: the same code, but register() hands over numbered translations. */
export function numberCompanion(text, numbers) {
  const start = 'export default {';
  if (text.split(start).length !== 2) throw new Error(`${COMPANION} does not have exactly one "${start}"`);
  const add = (value, n) => {
    if (typeof value === 'string') return `${value}⟦${n}⟧`;
    if (typeof value === 'function') return (...args) => add(value(...args), n);
    return Array.isArray(value) ? value.map(item => add(item, n)) : value;
  };
  const walk = (node, path) => Object.fromEntries(Object.entries(node).map(([name, value]) => {
    const key = path ? `${path}.${name}` : name;
    if (key in numbers) return [name, add(value, numbers[key])];
    return [name, value && typeof value === 'object' && !Array.isArray(value) ? walk(value, key) : value];
  }));
  return `${text.replace(start, 'const plugin = {')}
const numbers = ${JSON.stringify(numbers)}
const add = ${add}
const walk = ${walk}
const numbered = i18n => (id, options) => i18n.registerAppLocale(id, { ...options, translations: walk(options.translations, '') })
export default { ...plugin, register: ctx => plugin.register({ ...ctx, i18n: { ...ctx.i18n, registerAppLocale: numbered(ctx.i18n) } }) }
`;
}

/** Runs in the browser. Notes the numbers that appear and adds missing() to the console. */
export function collect(numbers) {
  const seen = {};
  const note = (text, how) => {
    for (const [, n] of text.matchAll(/⟦(\d+)⟧/g)) if (seen[n] !== 'text') seen[n] = how;
  };
  const look = () => {
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const { data, parentElement } = texts.currentNode;
      if (!data.includes('⟦') || !parentElement.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
      // Text for screen readers only is squeezed into one pixel.
      const { width, height } = parentElement.getBoundingClientRect();
      note(data, width > 1 && height > 1 ? 'text' : 'screen reader');
    }
    for (const name of ['aria-label', 'alt', 'title', 'placeholder']) {
      for (const element of document.querySelectorAll(`[${name}*="⟦"]`)) {
        if (element.checkVisibility({ checkVisibilityCSS: true })) note(element.getAttribute(name), name);
      }
    }
  };
  // Not on every change: a page that keeps moving would never come to rest.
  let timer;
  const soon = () => { timer ??= setTimeout(() => { timer = undefined; look(); }, 50); };
  new MutationObserver(soon).observe(document, { subtree: true, childList: true, characterData: true, attributes: true });
  look();
  const list = keep => Object.entries(numbers).filter(([, n]) => keep(seen[n])).map(([key, n]) => `${n} ${key}${seen[n] ? ` (${seen[n]})` : ''}`);
  globalThis.missing = () => ({ missing: list(how => !how), onlyInNames: list(how => how && how !== 'text') });
  return `${Object.keys(numbers).length} strings to find. missing() lists those that did not appear yet.`;
}

/** The files that get the numbers. Hermes keeps its own copy of the desktop half once the plugin was turned on. */
const packFiles = home => [
  join(home, 'plugins', ID, CATALOG),
  join(home, 'plugins', ID, COMPANION),
  join(home, 'desktop-plugins', ID, 'plugin.js')
];

/** Whether `path` is `folder` or lies in it, after following every link. */
function inside(path, folder) {
  const real = place => `${existsSync(place) ? realpathSync.native(place) : resolve(place)}${sep}`.toLowerCase();
  return real(path).startsWith(real(folder));
}

/** Throws for the folder of the Hermes in daily use, for one without the pack, and for one that leads to `repository`. */
export function checkHome(home, repository = root) {
  // A file that does not exist yet does not show where a link leads, its folder does.
  const written = packFiles(home).flatMap(file => [dirname(file), file]);
  const daily = [join(homedir(), '.hermes'), process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'hermes')];
  if (daily.some(folder => folder && [home, ...written].some(path => inside(path, folder)))) {
    throw new Error(`${home} belongs to the Hermes in daily use. Give the folder of a test Hermes.`);
  }
  if (!existsSync(join(home, 'plugins', ID, 'plugin.yaml'))) throw new Error(`${home} does not hold the pack yet.`);
  if (written.some(path => inside(path, repository))) {
    throw new Error(`The pack in ${home} is this repository itself. Put a copy there, as docs/UPDATING.md says.`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [ref, home] = process.argv.slice(2);
  if (!ref || !home) throw new Error('usage: node tools/on-screen.mjs <tag or commit> <HERMES_HOME of a test Hermes>');
  checkHome(home);
  const numbers = await changedSince(ref);
  const catalog = numberCatalog(readFileSync(join(root, CATALOG), 'utf8'), numbers);
  const companion = numberCompanion(readFileSync(join(root, COMPANION), 'utf8'), numbers);
  const [catalogFile, ...companionFiles] = packFiles(home);
  writeFileSync(catalogFile, catalog);
  for (const file of companionFiles) if (existsSync(dirname(file))) writeFileSync(file, companion);
  console.log(`(${collect})(${JSON.stringify(numbers)})`);
  console.error(`${Object.keys(numbers).length} strings have a number in ${home}. Start the test Hermes again.`);
}
