// Find the strings of Hermes that need work in the pack, and keep one issue about them in this repository.
//
//   node tools/new-strings.mjs fetch <folder>
//   node tools/new-strings.mjs compare <folder>
//   node tools/new-strings.mjs issue <folder>
//
// fetch    downloads the parts of Hermes that hold interface strings, each version into a folder of its own in <folder>:
//          the versions the pack was last matched to (the top of locales/ko.desktop.yaml), the newest release and
//          `main`. Needs git and gh.
// compare  writes <folder>/report.json and prints the text of the issue. Needs esbuild and nanostores in
//          <folder>/packages (docs/UPDATING.md says how to get them).
// issue    opens, updates or closes the issue from report.json. Runs on GitHub only.
//
// GitHub runs all three every week: .github/workflows/new-strings.yml.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { NOT_INSTALLED, readHermes } from './hermes.mjs';
import { leafKeys, overlaps, readCatalog, readCompanion, readLeftInEnglish, root } from './pack.mjs';

const HERMES = 'NousResearch/hermes-agent';
const PARTS = ['apps/desktop/src', 'apps/desktop/electron', 'apps/shared', 'locales', 'hermes_cli/commands.py'];
const LABEL = 'untranslated';
/** GitHub takes 65,536 characters in an issue. The lists and the names of the strings stop before that. */
const LONGEST = 60000;
const MOST_NAMES = 4000;

/** The Hermes versions the pack was last matched to, from the top of the YAML: a release and, if it went on, a commit. */
export function matchedTo(text) {
  const release = text.match(/^# .* at (v\d+(?:\.\d+)+)$/m)?.[1];
  const commit = text.match(/^# .* on main up to ([0-9a-f]{7,40}) /m)?.[1];
  if (!release) throw new Error('the top of locales/ko.desktop.yaml does not say which Hermes version the pack was matched to');
  return commit ? [release, commit] : [release];
}

/** `gh api`, as text. gh signs in by itself, on GitHub with the GH_TOKEN of the step. */
const github = (path, options = [], input = '') =>
  execFileSync('gh', ['api', path, ...options], { input, encoding: 'utf8', maxBuffer: 2 ** 26 });

/** Does `work`, which asks something of GitHub, up to three times: now and then that fails for no lasting reason. */
async function patiently(work) {
  for (const wait of [30, 120, 0]) {
    try {
      return work();
    } catch (error) {
      // ENOENT: git or gh is not installed.
      if (!wait || error.code === 'ENOENT') throw error;
      console.error(`${error.message}\nTrying again in ${wait} seconds.`);
      await sleep(wait * 1000);
    }
  }
}

async function fetchSources(folder) {
  const matched = matchedTo(readCatalog().text);
  // The newest release, not the highest tag: Hermes also has older ones like v2026.9.24.
  const release = await patiently(() => execFileSync('gh', ['release', 'view', '--repo', HERMES, '--json', 'tagName', '--jq', '.tagName'], { encoding: 'utf8' }).trim());
  if (!/^v\d+(\.\d+)+$/.test(release)) throw new Error(`unexpected name of the newest release: ${release}`);
  const versions = {};
  for (const name of new Set([...matched, release, 'main'])) {
    versions[name] = await patiently(() => github(`repos/${HERMES}/commits/${name}`, ['-H', 'Accept: application/vnd.github.sha']).trim());
  }
  // Fails if one is left from an earlier run: old and new files would mix.
  mkdirSync(folder, { recursive: true });
  for (const name of Object.keys(versions)) mkdirSync(join(folder, name));

  const store = join(folder, 'hermes.git');
  const git = (args, env) => execFileSync('git', ['--git-dir', store, '-c', 'core.longpaths=true', '-c', 'core.autocrlf=false', ...args], { stdio: 'inherit', env: { ...process.env, ...env } });
  execFileSync('git', ['init', '-q', '--bare', store]);
  // All versions at once: they share most files, so together they are hardly more than one. A sparse clone would be
  // smaller, but GitHub can take many minutes to put one together. A connection that stands still is given up.
  await patiently(() => git(['-c', 'http.lowSpeedLimit=1000', '-c', 'http.lowSpeedTime=180', 'fetch', '-q', '--depth', '1', `https://github.com/${HERMES}.git`, ...new Set(Object.values(versions))]));
  for (const [name, commit] of Object.entries(versions)) {
    git(['--work-tree', join(folder, name), 'checkout', '-q', commit, '--', ...PARTS], { GIT_INDEX_FILE: join(store, `index-${name}`) });
    console.log(`${name} ${commit}`);
  }
  writeFileSync(join(folder, 'versions.json'), JSON.stringify({ matched, release, versions }, null, 1) + '\n');
}

/** The same words to a reader: capitals, the shape of quotation marks and the kind of space make no difference. */
const words = text => text.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replaceAll('…', '...').replace(/\s+/g, ' ').trim();
/** What an entry says; the code, where that is more than one sentence with values in it. */
const says = ({ text, source }) => text ?? source;

/** All English of a version by key. The descriptions of some slash commands are not among its interface strings. */
const sentences = ({ english, commands }) => ({
  ...Object.fromEntries(commands.map(([name, text]) => [`composer.commandDescs./${name}`, { text }])),
  ...english
});
/** Whether a version has English for a key, or for the entries of a list under it. */
const hasEnglish = ({ english }, key) => key in english || Object.keys(english).some(other => other.startsWith(`${key}.`));

/**
 * The strings of a Hermes version that need work:
 *
 *   new      stays in English: not in the pack, and not left so on purpose
 *   changed  is in the pack, but none of the `matched` versions says the same under this key: its Korean was written for
 *            other English, or for a key that had gone meanwhile
 *   lost     is in the pack, but this version does not show it
 */
export function findStrings(version, matched, { korean, leaves, left }) {
  const inPack = key => korean.has(key) || overlaps(key, leaves);
  const english = sentences(version);
  const earlier = matched.map(sentences);
  const found = [];
  for (const [key, entry] of Object.entries(english)) {
    const text = says(entry);
    if (inPack(key)) {
      const before = earlier.map(other => other[key]).filter(Boolean).map(says);
      if (!before.some(other => words(other) === words(text))) {
        found.push({ kind: 'changed', key, before: before.at(-1) ?? null, english: text, korean: korean.get(key) ?? 'desktop/plugin.js' });
      }
    } else if (words(left.get(key) ?? '') !== words(text) && /\p{L}/u.test(text.replace(/\{\d\}/g, ''))) {
      found.push({ kind: 'new', key, english: text });
    }
  }
  // Keys a pack may translate although their English is kept elsewhere, as that of the built-in plugins would be.
  for (const key of version.exported) {
    if (!hasEnglish(version, key) && !inPack(key) && !left.has(key)) found.push({ kind: 'new', key, english: null });
  }
  for (const key of version.result.wrong) found.push({ kind: 'lost', key, english: english[key] ? says(english[key]) : null, korean: korean.get(key) });
  return found.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
}

/** Fails rather than report from a source that was not read properly: "nothing new" would then be wrong. */
function complain(name, version, matched) {
  const count = Object.keys(version.english).length;
  const least = 0.9 * Math.min(...matched.map(other => Object.keys(other.english).length));
  if (count < least) throw new Error(`${name}: only ${count} strings were read`);
  if (!version.commands) throw new Error(`${name}: hermes_cli/commands.py could not be read`);
  const cut = Object.entries(version.english).find(([, entry]) => says(entry).includes(NOT_INSTALLED));
  if (cut) throw new Error(`${name}: ${cut[0]} takes a word from a package that has to be installed next to esbuild`);
  const gone = [...version.exported].filter(key => !hasEnglish(version, key) && matched.some(other => hasEnglish(other, key)));
  if (gone.length) throw new Error(`${name}: the English of ${gone.length} keys was not found any more, such as ${gone[0]}`);
}

async function compare(folder) {
  const { release, versions } = JSON.parse(readFileSync(join(folder, 'versions.json'), 'utf8'));
  const { entries, text } = readCatalog();
  // Read again, so that a pack that has just been matched to the `main` of this folder can be checked too.
  const matched = matchedTo(text);
  const { calls, dispose } = await readCompanion();
  dispose();
  const pack = { korean: new Map(entries), leaves: leafKeys(calls[0].options.translations), left: new Map(Object.entries(readLeftInEnglish())) };
  const read = Object.fromEntries(await Promise.all(Object.keys(versions).map(async name => [name, await readHermes(join(folder, name), join(folder, 'packages'), entries)])));
  const bases = matched.map(wanted => {
    const name = Object.keys(versions).find(name => name === wanted || versions[name].startsWith(wanted));
    if (!name) throw new Error(`${wanted}, named at the top of locales/ko.desktop.yaml, is not in ${folder}. Run fetch with a new folder.`);
    return read[name];
  });
  for (const [name, version] of Object.entries(read)) complain(name, version, bases);

  const out = findStrings(read[release], bases, pack);
  const same = new Set(out.map(nameOf));
  const next = findStrings(read.main, bases, pack).filter(string => !same.has(nameOf(string)));
  const report = {
    pack: readFileSync(join(root, 'plugin.yaml'), 'utf8').match(/^version: (\S+)$/m)[1],
    matched,
    release,
    main: versions.main.slice(0, 7),
    strings: { release: out, next }
  };
  writeFileSync(join(folder, 'report.json'), JSON.stringify(report, null, 1) + '\n');
  return report;
}

/**
 * A short name that stays the same from week to week: also when only a capital or a mark in the English changes, and when
 * a new string has been translated and is only there to be looked at.
 */
const nameOf = ({ kind, key, english }) => createHash('sha256').update([kind === 'lost' ? kind : '', key, words(english ?? '')].join('\n')).digest('hex').slice(0, 10);
/** The names of all strings in a report. Those that the newest release has begin with an r. */
export const names = ({ strings }) => [...strings.release.map(string => `r${nameOf(string)}`), ...strings.next.map(nameOf)];

const NAMES = /<!-- hermes-new-strings:([0-9a-fr ]*)-->/g;
const hold = names => `<!-- hermes-new-strings:${names.join(' ')} -->`;
/** The names an issue holds in a comment that GitHub does not show, or null: not an issue of this tool. */
export const namesIn = body => [...(body ?? '').matchAll(NAMES)].at(-1)?.[1].split(' ').filter(Boolean) ?? null;
const bare = name => name.replace('r', '');
/** The text of an issue without the names of what has been handled: a string that comes back later is news again. */
export function forget(body, report) {
  const now = new Set(names(report).map(bare));
  return body.replace(NAMES, hold(namesIn(body).filter(name => now.has(bare(name)))));
}

/** Text from Hermes as Markdown code: no link, no mention of a person and no formatting can come out of it. */
export function code(text) {
  const line = text.replace(/\s+/g, ' ').trim();
  if (!line) return '(빈 문구)';
  const longest = Math.max(0, ...[...line.matchAll(/`+/g)].map(([ticks]) => ticks.length));
  const space = /^`|`$/.test(line) ? ' ' : '';
  return '`'.repeat(longest + 1) + space + line + space + '`'.repeat(longest + 1);
}

const count = (found, ...kinds) => found.filter(({ kind }) => kinds.includes(kind)).length;
const number = (found, ...kinds) => (count(found, ...kinds) ? `${count(found, ...kinds)}개` : '없음');
/** What was compared, and the day in Korea. */
const versionLine = ({ pack, matched, release, main }) =>
  `${new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)}에 확인한 버전: 정식 버전 ${code(release)} · 개발 중인 코드 ${code(main)} · 언어 팩 ${code(pack)}(${matched.map(code).join(', ')} 기준)`;

function item({ kind, key, before, english, korean }) {
  if (kind === 'new') return `- ${english == null ? '(영어 원문은 Hermes 코드에서 확인)' : code(english)}<br>${code(key)}\n`;
  const lines = kind === 'lost'
    ? [`영어: ${english == null ? '-' : code(english)}`]
    : [`전: ${before == null ? '없던 문구' : code(before)}`, `후: ${code(english)}`];
  lines.push(`지금 한국어: ${korean === 'desktop/plugin.js' ? '`desktop/plugin.js`에 있음' : code(korean)}`);
  return `- ${code(key)}\n${lines.map(line => `  - ${line}\n`).join('')}`;
}

/** The versions in a report are shown outside of code too, and a job that has run code of Hermes wrote it. */
function checkVersions({ pack, matched, release, main }) {
  for (const version of [pack, release, main, ...matched]) {
    if (!/^(v?\d+(\.\d+)+|[0-9a-f]{7,40})$/.test(version)) throw new Error(`not a version: ${JSON.stringify(version)}`);
  }
}

/** Title and text of the issue. `link` leads to the run that made it. */
export function issueText(report, link) {
  checkVersions(report);
  const { release, strings } = report;
  const all = [...strings.release, ...strings.next];
  const title = 'Hermes 새 문구: ' + [
    [count(all, 'new', 'lost'), '번역할 것'],
    [count(all, 'changed'), '다시 볼 것']
  ].filter(([many]) => many).map(([many, what]) => `${what} ${many}개`).join(', ');
  const seen = count(strings.release, 'new', 'lost');
  const start = `Hermes에 새로 생겼거나 영어 원문이 바뀐 문구입니다. 매주 월요일에 자동으로 확인해 이 글을 고칩니다.

| 들어 있는 곳 | 번역할 새 문구 | 한국어가 맞는지 다시 볼 문구 |
| --- | --- | --- |
| 지금 나와 있는 정식 버전(${code(release)}) | ${number(strings.release, 'new', 'lost')} | ${number(strings.release, 'changed')} |
| 다음 버전(개발 중) | ${number(strings.next, 'new', 'lost')} | ${number(strings.next, 'changed')} |

${seen ? `**지금 나와 있는 정식 버전에서 새 문구 ${seen}개가 영어로 보입니다.** 이것부터 처리하는 것이 좋습니다.`
    : strings.release.length ? '**지금 나와 있는 정식 버전에 영어로 남은 새 문구는 없습니다.** 다만 영어 원문이 바뀐 문구가 있으니 한국어가 여전히 맞는지 확인합니다.'
      : '**지금 나와 있는 정식 버전에는 영향이 없습니다.** 다음 정식 버전이 나오기 전에 처리하면 됩니다.'}

- 처리하는 순서는 [docs/UPDATING.md](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/main/docs/UPDATING.md)에 있습니다.
- 모두 처리한 새 버전이 \`main\`에 올라오면 다음 확인 때 이 이슈가 저절로 닫힙니다.
- 이 이슈를 직접 닫으면, 새 문구가 더 생기거나 여기 적힌 문구가 정식 버전에 들어갈 때까지 알리지 않습니다. 그때는 남은 문구를 모두 적은 새 이슈를 엽니다.
`;
  const end = `
${versionLine(report)}${link ? ` · [실행 기록](${link})` : ''}

${hold(names(report).slice(0, MOST_NAMES))}
`;
  let room = LONGEST - start.length - end.length;
  let lists = '';
  for (const [where, found] of [['정식 버전', strings.release], ['다음 버전', strings.next]]) {
    for (const [kind, what] of [['new', '번역할 새 문구'], ['lost', '번역이 화면에 나오지 않는 문구'], ['changed', '다시 볼 문구']]) {
      const items = found.filter(entry => entry.kind === kind).map(item);
      if (!items.length) continue;
      let list = `\n<details>\n<summary>${where}: ${what} ${items.length}개</summary>\n\n`;
      const close = '\n</details>\n';
      const rest = left => `- 그 밖에 ${left}개. 전체 목록은 실행 기록의 \`report\` 파일에 있습니다.\n`;
      let shown = 0;
      while (shown < items.length && list.length + items[shown].length + rest(items.length).length + close.length <= room) list += items[shown++];
      if (shown < items.length) list += rest(items.length - shown);
      list += close;
      room -= list.length;
      lists += list;
    }
  }
  return { title, body: start + lists + end };
}

/**
 * What to do with the issues of this tool, given as { number, state, body }, newest first: `open` a new one, `update` the
 * open one, `close` what is open, let the last one `forget` what has been handled since it was closed, or nothing (null).
 * `found` counts the strings that were not told about yet, `released` those that the newest release has and that were not
 * told about as such.
 */
export function decide(report, issues) {
  const open = issues.filter(({ state }) => state === 'open').map(({ number }) => number);
  // The open issue or else the last one: each lists all there was to do.
  const last = issues.find(({ state }) => state === 'open') ?? issues[0];
  const told = namesIn(last?.body) ?? [];
  const known = new Set(told.map(bare));
  const now = names(report);
  const found = now.filter(name => !known.has(bare(name))).length;
  const released = now.filter(name => name.startsWith('r') && !told.includes(name)).length;
  let action = null;
  if (open.length) action = now.length ? 'update' : 'close';
  else if (found || released) action = 'open';
  else if (last && forget(last.body, report) !== last.body) action = 'forget';
  return { action, open, found, released };
}

function keepIssue(folder) {
  const { GITHUB_ACTIONS, GITHUB_REPOSITORY, GITHUB_REPOSITORY_OWNER, GITHUB_SERVER_URL, GITHUB_RUN_ID } = process.env;
  if (GITHUB_ACTIONS !== 'true') throw new Error('only GitHub writes the issue: gh workflow run new-strings.yml');
  const api = (method, path, body) =>
    JSON.parse(github(`repos/${GITHUB_REPOSITORY}/${path}`, ['--method', method, ...(body ? ['--input', '-'] : [])], JSON.stringify(body)));
  const report = JSON.parse(readFileSync(join(folder, 'report.json'), 'utf8'));
  const issues = api('GET', 'issues?creator=github-actions%5Bbot%5D&state=all&per_page=100').filter(({ body }) => namesIn(body));
  const { action, open, found, released } = decide(report, issues);
  const { title, body } = issueText(report, `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`);

  if (action === 'open') {
    const { number } = api('POST', 'issues', { title, body, labels: [LABEL], assignees: [GITHUB_REPOSITORY_OWNER] });
    return `새 이슈: #${number}`;
  }
  if (action === 'update') {
    api('PATCH', `issues/${open[0]}`, { title, body });
    // An edit notifies nobody, a comment does.
    const news = [
      found && `새로 찾은 문구 ${found}개를 위의 글에 더했습니다.`,
      released && `정식 버전 ${code(report.release)}에 새로 들어간 문구가 ${released}개 있습니다. 이것부터 처리하는 것이 좋습니다.`
    ].filter(Boolean);
    if (news.length) api('POST', `issues/${open[0]}/comments`, { body: news.join('\n\n') });
    return `이슈 #${open[0]}의 글을 고쳤습니다. 새로 찾은 문구 ${found}개, 정식 버전에 새로 들어간 문구 ${released}개`;
  }
  if (action === 'close') {
    for (const number of open) {
      api('PATCH', `issues/${number}`, { state: 'closed', body: forget(issues.find(issue => issue.number === number).body, report) });
      api('POST', `issues/${number}/comments`, { body: `처리할 문구가 남지 않아 이슈를 닫았습니다.\n\n${versionLine(report)}` });
    }
    return `처리할 문구가 남지 않아 이슈를 닫았습니다: ${open.map(number => `#${number}`).join(', ')}`;
  }
  if (action === 'forget') api('PATCH', `issues/${issues[0].number}`, { body: forget(issues[0].body, report) });
  return names(report).length ? '모두 전에 알린 문구라 이슈를 새로 열지 않았습니다.' : '새로 처리할 문구가 없습니다.';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, folder] = process.argv.slice(2);
  if (!folder || !['fetch', 'compare', 'issue'].includes(command)) {
    console.error('Usage: node tools/new-strings.mjs fetch|compare|issue <folder>. See the top of this file.');
    process.exit(2);
  }
  const at = resolve(folder);
  if (command === 'fetch') await fetchSources(at);
  if (command === 'compare') {
    const report = await compare(at);
    const { title, body } = issueText(report);
    console.log(names(report).length ? `# ${title}\n\n${body}` : `# 새로 처리할 문구가 없습니다\n\n${versionLine(report)}`);
  }
  if (command === 'issue') console.log(keepIssue(at));
}
