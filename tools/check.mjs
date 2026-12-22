// Check the pack, and optionally compare it with a Hermes key export.
//
//   node tools/check.mjs
//   node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json [--missing missing.txt]
//
// Without --keys it checks the file format, key order, the non-breaking spaces
// (tools/nbsp.mjs) and that the YAML and the Desktop half never define the same
// key. With --keys it also lists pack keys the given Hermes version does not
// have (stale) and counts the keys the pack leaves to English; --missing writes
// those that are not left so on purpose (tools/left-in-english.json) to a file.
import { readFileSync, writeFileSync } from 'node:fs';
import { unbound } from './nbsp.mjs';
import { leafKeys, overlaps, readCatalog, readCompanion, readLeftInEnglish } from './pack.mjs';

const args = process.argv.slice(2);
const option = name => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const problems = [];

const { entries, bad, text } = readCatalog();
if (bad.length) problems.push(`lines that are not "key": "value" pairs: ${bad.slice(0, 10).join(', ')}`);
if (text.includes('\r')) problems.push('CR line endings (use LF)');
const keys = entries.map(([key]) => key);
keys.forEach((key, i) => {
  if (i > 0 && keys[i - 1] >= key) problems.push(`not sorted or duplicated: ${key}`);
});

for (const { name, lines } of unbound()) {
  if (lines.length) problems.push(`run "node tools/nbsp.mjs": ${name} lines ${lines.slice(0, 10).join(', ')}${lines.length > 10 ? ', …' : ''}`);
}

const { plugin, calls } = await readCompanion();
if (calls.length !== 1 || calls[0].id !== 'ko') problems.push('desktop/plugin.js must register exactly the ko locale');
const leaves = leafKeys(calls[0]?.options.translations ?? {});
const shared = keys.filter(key => overlaps(key, leaves));
if (shared.length) problems.push(`defined in both halves: ${shared.join(', ')}`);

console.log(`ko.desktop.yaml: ${entries.length} entries; desktop/plugin.js (${plugin.id}): ${leaves.length} entries`);

const keysPath = option('--keys');
if (keysPath) {
  const exported = new Set(JSON.parse(readFileSync(keysPath, 'utf8')).keys);
  const stale = keys.filter(key => !exported.has(key));
  // intro.stock.<personality> has no exported key: English keeps those lines in a data file.
  const staleLeaves = leaves.filter(
    leaf => !leaf.startsWith('intro.stock.') && ![...exported].some(key => overlaps(key, [leaf]))
  );
  const english = [...exported].filter(key => !keys.includes(key) && !overlaps(key, leaves)).sort();
  const onPurpose = readLeftInEnglish();
  const missing = english.filter(key => !(key in onPurpose));
  console.log(`against ${keysPath}: ${exported.size} keys, ${stale.length} stale in YAML, ${staleLeaves.length} stale in plugin.js, ${english.length} left to English (${english.length - missing.length} on purpose)`);
  if (stale.length) console.log(`stale: ${stale.slice(0, 40).join(', ')}${stale.length > 40 ? ', …' : ''}`);
  if (staleLeaves.length) console.log(`stale in plugin.js: ${staleLeaves.join(', ')}`);
  const missingPath = option('--missing');
  if (missingPath) writeFileSync(missingPath, missing.map(key => `${key}\n`).join(''));
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('OK');
