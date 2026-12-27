// Writes the text of a GitHub release from the entries of one version in the two changelogs.
//
//   node tools/release-notes.mjs            the version in plugin.yaml
//   node tools/release-notes.mjs 0.4.17     that version
//
// What changed stands open. What was checked and the English text are folded. A release page is not inside the
// repository, so links to its files become full addresses, at the tag of the version: they still work after a
// file has moved. .github/workflows/check.yml runs this when a new version reaches main.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './pack.mjs';

export const REPOSITORY = 'https://github.com/KimDaeHwan99/hermes-lang-ko-plus';

/** The entries of a changelog in file order, newest first: { version, date, body }. */
export function readChangelog(name) {
  return readFileSync(join(root, name), 'utf8').split(/^(?=## )/m).slice(1).map(entry => {
    const [heading, version, date] = entry.match(/^## (\d+\.\d+\.\d+) \((\d{4}-\d\d-\d\d)\)\n/);
    return { version, date, body: entry.slice(heading.length).trim() };
  });
}

const fold = (title, text) => `<details>\n<summary>${title}</summary>\n\n${text}\n\n</details>`;

/** The text of the release of `version`, in Markdown. */
export function releaseNotes(version) {
  const korean = readChangelog('CHANGELOG.md');
  const at = korean.findIndex(entry => entry.version === version);
  const english = readChangelog('CHANGELOG.en.md').find(entry => entry.version === version);
  if (at < 0 || !english) throw new Error(`both changelogs need an entry for ${version}`);

  const fullLinks = text => text.replace(/\]\(([^)\s]+)\)/g,
    (_, target) => `](${new URL(target, `${REPOSITORY}/blob/v${version}/`)})`);
  const [changed, checked] = fullLinks(korean[at].body).split(/\n\n(?=\*\*확인한 것\*\*\n)/);
  const before = korean[at + 1]?.version;
  const checkedTitle = checked?.includes('**확인하지 못한 것**') ? '확인한 것과 확인하지 못한 것' : '확인 내역';
  return [
    changed,
    checked && fold(checkedTitle, checked),
    fold('English', `${fullLinks(english.body)}\n\nThe pack is installed and updated inside Hermes: [install](${REPOSITORY}/blob/main/README.en.md#install), [update](${REPOSITORY}/blob/main/README.en.md#update-and-remove). The "Source code" files below are not needed.`),
    `**설치와 업데이트는 Hermes 안에서 합니다.** 아래의 "Source code" 파일은 받지 않아도 됩니다. 방법: [설치](${REPOSITORY}#설치) · [업데이트](${REPOSITORY}#업데이트는-어떻게-하나요)`,
    before && `[바뀐 파일 보기(${before} → ${version})](${REPOSITORY}/compare/v${before}...v${version})`
  ].filter(Boolean).join('\n\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const current = readFileSync(join(root, 'plugin.yaml'), 'utf8').match(/^version: (\S+)$/m)[1];
  console.log(releaseNotes(process.argv[2] ?? current));
}
