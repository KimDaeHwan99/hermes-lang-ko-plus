// Read a Hermes source folder: its English interface strings, the keys a language pack may translate, the slash
// commands of the chat box, and how it shows the pack's own strings. Used by tools/upstream.mjs and
// tools/new-strings.mjs. The folder is only read.
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { root } from './pack.mjs';

const ASSETS = ['.css', '.svg', '.png', '.jpg', '.webp', '.woff2', '.mp3', '.wav'];

/** Shows up in a string that takes a word from a package that is not installed. */
export const NOT_INSTALLED = '(package not installed)';

/** A module for a package that is not installed: each of its exports is a function that returns itself. */
const STAND_IN = `
const any = new Proxy(function () {}, {
  get: (_, name) =>
    name === '__esModule' ? true
    : name === Symbol.toPrimitive ? () => ${JSON.stringify(NOT_INSTALLED)}
    : name === Symbol.iterator ? function* () {}
    : any,
  apply: () => any,
  construct: () => any,
  getPrototypeOf: () => any
});
module.exports = any;
`;

/**
 * Where esbuild finds the packages the string files import. Those files sit among the app's screens, so they pull in
 * React, icons and more, but take no words from them. What is not installed is replaced by STAND_IN. Hermes's own
 * packages are not on npm and could hold strings: @hermes/shared comes from the same source folder, any other is an
 * error.
 */
function packages(source) {
  const shared = join(source, 'apps', 'shared');
  const parts = JSON.parse(readFileSync(join(shared, 'package.json'), 'utf8')).exports;
  return {
    name: 'packages',
    setup(build) {
      build.onResolve({ filter: /^@hermes\/shared(\/|$)/ }, ({ path }) => {
        const part = parts[`.${path.slice('@hermes/shared'.length)}`];
        return part ? { path: join(shared, part) } : { errors: [{ text: `${path} is not in apps/shared/package.json` }] };
      });
      build.onResolve({ filter: /^[^./]/ }, async ({ path, pluginData, ...from }) => {
        if (from.kind === 'entry-point' || path.startsWith('@/') || pluginData === packages) return undefined;
        const found = await build.resolve(path, { ...from, pluginData: packages });
        return found.errors.length && !path.startsWith('@hermes/') ? { path, namespace: 'stand-in' } : found;
      });
      build.onLoad({ filter: /.*/, namespace: 'stand-in' }, () => ({ contents: STAND_IN }));
    }
  };
}

/**
 * What a Hermes version says in English and how it shows the pack.
 *
 *   source   the Hermes folder
 *   modules  a folder with esbuild and nanostores in its node_modules, or an installed hermes-agent
 *   entries  the pack's strings, from readCatalog()
 *
 * english:  { key: { text, source, classic } }, see tools/upstream-entry.ts
 * exported: the keys in Hermes's own list for language packs
 * commands: see slashCommands(), with the English that the app shows for them
 * result:   { shown, ignored, wrong } of the pack's strings
 */
export async function readHermes(source, modules, entries) {
  const { build } = createRequire(join(modules, 'apps', 'desktop', 'package.json'))('esbuild');
  const temp = mkdtempSync(join(tmpdir(), 'ko-pack-'));
  try {
    const outfile = join(temp, 'strings.cjs');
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
      plugins: [packages(source)],
      loader: Object.fromEntries(ASSETS.map(extension => [extension, 'empty'])),
      define: { 'import.meta.env': '{}' }
    });
    const bundle = createRequire(import.meta.url)(outfile);
    const exported = new Set(JSON.parse(readFileSync(join(source, 'locales', '_keys.desktop.json'), 'utf8')).keys);
    // The app puts its own words before those of commands.py, for some commands (/skills) outside its interface strings.
    const commands = slashCommands(source)?.map(([name, english, parts]) => [name, bundle.describe(name, english), parts]) ?? null;
    return { english: bundle.english(), exported, commands, result: bundle.show(entries, exported) };
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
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
