// Compare the English of two Hermes versions and load the pack through the language registry of both.
//
//   node tools/upstream.mjs --old <hermes source> --new <hermes source> --modules <installed hermes-agent>
//
// --old      the version the pack was last matched to (see the top of locales/ko.desktop.yaml)
// --new      the version to match it to
// --modules  a Hermes folder with its node_modules installed, for esbuild and the app's own imports
//
// It prints the strings that are new, removed, or whose English changed under the same key (with the
// pack's Korean beside them), the strings whose values ({0}, {1}) are not those of the English, the slash
// commands without a Korean description or with one that names a part that only works in the terminal,
// then how many pack strings each version shows in Korean.
// docs/UPDATING.md has the whole procedure. It only prints: the pack and the Hermes folders are never
// written to.
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { leafKeys, overlaps, readCatalog, readCompanion, root } from './pack.mjs';

const args = process.argv.slice(2);
const option = name => {
  const value = args.includes(name) ? args[args.indexOf(name) + 1] : undefined;
  if (!value || !existsSync(value)) {
    console.error(`${name} needs an existing folder. See the top of tools/upstream.mjs.`);
    process.exit(2);
  }
  return resolve(value);
};
const folders = { old: option('--old'), new: option('--new') };
const modules = option('--modules');

const { build } = createRequire(join(modules, 'apps', 'desktop', 'package.json'))('esbuild');
const asEmpty = ['.css', '.svg', '.png', '.jpg', '.webp', '.woff2', '.mp3', '.wav'];
const temp = mkdtempSync(join(tmpdir(), 'ko-pack-'));
const { entries } = readCatalog();
const korean = new Map(entries);
const leaves = leafKeys((await readCompanion()).calls[0].options.translations);

async function load(name) {
  const source = folders[name];
  const outfile = join(temp, `${name}.cjs`);
  await build({
    entryPoints: [join(root, 'tools', 'upstream-entry.ts')],
    outfile,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    logLevel: 'error',
    alias: { '@': join(source, 'apps', 'desktop', 'src') },
    nodePaths: [join(modules, 'apps', 'desktop', 'node_modules'), join(modules, 'node_modules')],
    loader: Object.fromEntries(asEmpty.map(extension => [extension, 'empty'])),
    define: { 'import.meta.env': '{}' }
  });
  const bundle = createRequire(import.meta.url)(outfile);
  const exported = new Set(JSON.parse(readFileSync(join(source, 'locales', '_keys.desktop.json'), 'utf8')).keys);
  return { english: bundle.english(), exported, result: bundle.show(entries, exported) };
}

/** The values a sentence shows, each once: "{0} {1}". */
const values = text => [...new Set(text.match(/\{\d\}/g) ?? [])].sort().join(' ');
/** Leaves a value out on purpose: a redesign.* string cannot branch, and this one has to read well for one agent too. */
const VALUE_LEFT_OUT = new Set(['redesign.agentOverview.needsSetupSummary']);

/** Pack strings that show other values than the English of this version, in either interface. */
function otherValues(english) {
  return entries.filter(([key, text]) => {
    const wordings = [english[key]?.text, english[key]?.classic].filter(wording => wording != null);
    return !VALUE_LEFT_OUT.has(key) && wordings.length > 0 && !wordings.some(wording => values(wording) === values(text));
  });
}

/**
 * The slash commands the chat box offers, as [name, English description, parts that only work in the terminal].
 * Hermes keeps them in Python, outside its list of interface strings, so a new one would stay in English without
 * showing up as a new string.
 * null: the file is not in the checkout, or it is written in a way this does not read.
 */
function slashCommands(source) {
  const path = join(source, 'hermes_cli', 'commands.py');
  if (!existsSync(path)) return null;
  // One "    CommandDef(...)" per command; a blank line ends the group it stands in.
  const parts = readFileSync(path, 'utf8').replaceAll('\r', '').split(/^ {4}CommandDef\(/m).slice(1);
  const commands = parts.map(part => part.split('\n\n')[0]);
  const read = commands.map(command => [command, ...(command.match(/^\s*"([^"]+)",\s*"((?:[^"\\]|\\.)*)"/) ?? []).slice(1)]);
  if (!read.length || read.some(([, name]) => !name)) return null;
  // Hermes Desktop does not offer the commands of messaging apps, nor those with a `desktop` note (hidden, terminal …).
  return read.filter(([command]) => !/\b(gateway_only=True|desktop=")/.test(command)).map(([command, name, english]) => [name, english, terminalOnly(command)]);
}

/** The subcommands left out of `desktop_subcommands`: Hermes Desktop answers them with a usage line. */
function terminalOnly(command) {
  const list = name => command.match(new RegExp(`\\b${name}=\\(([^)]*)\\)`))?.[1].match(/[\w-]+/g) ?? [];
  const here = list('desktop_subcommands');
  return here.length ? list('subcommands').filter(part => !here.includes(part)) : [];
}

const oneLine = text => (text == null ? '(not plain text, read the source)' : text.replace(/\n/g, '\\n'));
const where = key => (overlaps(key, leaves) ? ' [desktop/plugin.js]' : korean.has(key) ? ' [in the pack]' : '');

try {
  const before = await load('old');
  const after = await load('new');
  const was = before.english;
  const now = after.english;
  const added = Object.keys(now).filter(key => !(key in was)).sort();
  const removed = Object.keys(was).filter(key => !(key in now)).sort();
  const same = Object.keys(now).filter(key => key in was).sort();
  const reworded = same.filter(key => was[key].text !== now[key].text);
  // The sentence is the same but the function around it is not: mostly English plurals.
  const recoded = same.filter(key => was[key].text === now[key].text && was[key].source !== now[key].source);

  console.log(`## New: ${added.length}`);
  for (const key of added) {
    console.log(`${key}${where(key)}\n  EN ${oneLine(now[key].text)}`);
    if (now[key].classic) console.log(`  EN (classic interface) ${oneLine(now[key].classic)}`);
    if (now[key].source) console.log(`  FN ${now[key].source.slice(0, 400)}`);
  }
  console.log(`\n## English changed under the same key: ${reworded.length}`);
  for (const key of reworded) {
    console.log(`${key}${where(key)}\n  OLD ${oneLine(was[key].text)}\n  NEW ${oneLine(now[key].text)}\n  KO  ${korean.get(key) ?? '-'}`);
  }
  console.log(`\n## Only the code around the sentence changed: ${recoded.length}`);
  for (const key of recoded) {
    console.log(`${key}${where(key)}\n  OLD ${(was[key].source ?? '').slice(0, 400)}\n  NEW ${(now[key].source ?? '').slice(0, 400)}\n  KO  ${korean.get(key) ?? '-'}`);
  }
  console.log(`\n## Removed: ${removed.length}`);
  for (const key of removed) console.log(key + where(key));

  for (const [name, { english }] of [['old', before], ['new', after]]) {
    const other = otherValues(english);
    console.log(`\n## Other values than the English (${name} version): ${other.length}`);
    for (const [key, text] of other) console.log(`${key}\n  EN ${oneLine(english[key].text)}\n  KO ${text}`);
  }

  const commands = slashCommands(folders.new);
  const undescribed = (commands ?? []).filter(([name]) => !korean.has(`composer.commandDescs./${name}`));
  console.log(`\n## Slash commands without a Korean description: ${commands ? `${undescribed.length} of ${commands.length}` : 'not checked, read hermes_cli/commands.py'}`);
  for (const [name, english] of undescribed) console.log(`composer.commandDescs./${name}\n  EN ${english}`);
  const beyond = (commands ?? []).flatMap(([name, , parts]) => {
    const text = korean.get(`composer.commandDescs./${name}`) ?? '';
    return parts.filter(part => new RegExp(`\\b${part}\\b`).test(text)).map(part => [name, part, text]);
  });
  console.log(`\n## Slash commands whose description names a part that only works in the terminal: ${beyond.length}`);
  for (const [name, part, text] of beyond) console.log(`composer.commandDescs./${name}\n  PART ${part}\n  KO   ${text}`);

  console.log('\n## The pack in each version');
  let wrong = 0;
  for (const [name, { result }] of [['old', before], ['new', after]]) {
    wrong += result.wrong.length;
    console.log(`${name}: ${entries.length} strings, ${result.shown} shown in Korean, ${result.ignored} ignored, ${result.wrong.length} wrong`);
    if (result.wrong.length) console.log(`  ${result.wrong.slice(0, 20).join(', ')}`);
  }
  if (wrong) process.exitCode = 1;
} finally {
  rmSync(temp, { recursive: true, force: true });
}
