// Shared readers for the two halves of the pack. Used by the other tools and the tests.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Entries of locales/ko.desktop.yaml in file order, plus every line that is not an entry or comment. */
export function readCatalog(path = join(root, 'locales', 'ko.desktop.yaml')) {
  const entries = [];
  const bad = [];
  const text = readFileSync(path, 'utf8');
  text.split('\n').forEach((line, index) => {
    if (line === '' || line.startsWith('#')) return;
    try {
      const pairs = Object.entries(JSON.parse(`{${line}}`));
      if (pairs.length !== 1 || typeof pairs[0][1] !== 'string') throw new Error('not one string pair');
      entries.push(pairs[0]);
    } catch {
      bad.push(index + 1);
    }
  });
  return { entries, bad, text };
}

/**
 * What desktop/plugin.js registers (`calls`) and adds to the page (`styles`), captured with stand-ins for the
 * Desktop plugin context and the document. `dispose` does what Hermes does when the plugin is turned off.
 */
export async function readCompanion(path = join(root, 'desktop', 'plugin.js')) {
  const plugin = (await import(pathToFileURL(path).href)).default;
  const calls = [];
  const styles = [];
  const disposers = [];
  globalThis.document = {
    createElement: tag => ({ tag, textContent: '', remove() { styles.splice(styles.indexOf(this), 1); } }),
    head: { append: node => styles.push(node) }
  };
  try {
    plugin.register({
      i18n: { registerAppLocale: (id, options) => calls.push({ id, options }) },
      onDispose: dispose => disposers.push(dispose)
    });
  } finally {
    delete globalThis.document;
  }
  return { plugin, calls, styles, dispose: () => disposers.splice(0).forEach(dispose => dispose()) };
}

/** The strings the pack leaves in English on purpose, mostly names, addresses and signs, with that English: { key: text }. */
export const readLeftInEnglish = () => JSON.parse(readFileSync(join(root, 'tools', 'left-in-english.json'), 'utf8'));

/** Dotted keys of every leaf (string, function or array) in a nested translations object. */
export function leafKeys(node, prefix = '') {
  if (node && typeof node === 'object' && !Array.isArray(node)) {
    return Object.entries(node).flatMap(([key, value]) => leafKeys(value, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

/** True when `key` is a companion leaf or sits under or above one. */
export function overlaps(key, leaves) {
  return leaves.some(leaf => key === leaf || key.startsWith(`${leaf}.`) || leaf.startsWith(`${key}.`));
}
