// Keeps Korean words that cannot start a line together with the word before them.
//
//   node tools/nbsp.mjs           fix locales/ko.desktop.yaml and desktop/plugin.js
//   node tools/nbsp.mjs --check   only list the lines that need it (tools/check.mjs and the tests check this too)
//
// "실행할 수 | 있습니다" reads well, "실행할 | 수 있습니다" does not: 수, 것, 때, 중, 후, 번 … lean on the word
// before them. The space between the two is U+00A0, which looks the same but never ends a line. Write normal
// spaces and run this; do not type U+00A0 by hand. Breaks inside a word are prevented by the style in
// desktop/plugin.js.
//
// The names of keyboard shortcuts (keybinds.*) keep normal spaces: the search box of the shortcut list looks
// for the typed phrase as a whole, so "진행 중" would no longer find a name that has U+00A0 there. The command
// palette and the settings search look for each typed word on its own, so they find these strings either way.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './pack.mjs';

const NBSP = '\u00a0';

/** Character class of the Hangul syllables with one of these final consonants (4 = ㄴ, 8 = ㄹ). */
function endingIn(...finals) {
  let syllables = '';
  for (let code = 0xac00; code <= 0xd7a3; code++) {
    if (finals.includes((code - 0xac00) % 28)) syllables += String.fromCharCode(code);
  }
  return `[${syllables}]`;
}

/** The word ends here, or goes on with one of these particles. */
const end = particles => `(?=$|[\\s.,!?:;…·)\\]”’"'\`]${particles ? `|${particles}` : ''})`;

const N = endingIn(4);
const L = endingIn(8);
const N_OR_L = endingIn(4, 8);
const HANGUL = '[가-힣]';
const WORD = '[가-힣A-Za-z0-9)}\\]]';
const START = '(?:^|[\\s(“‘"\'`])';

// [before the space, after the space]
const RULES = [
  // After a verb: 할 수, 하는 것, 할 때, 한 적, 하는 만큼, 할 뿐, 할 줄 알다, 하는 데, 한 채, 하는 동안, 할 일
  [L, `수${end('[는도가만밖]')}`],
  [N_OR_L, '것'],
  [L, '때(?!문)'],
  [N, `적${end('[이은도]')}`],
  [N_OR_L, `(?:만큼|대로)${end('[만은도의]')}`],
  [L, `뿐${end('[만이]')}`],
  [L, '줄 (?:아|알|모)'],
  [N, `데${end('[에도]')}`],
  [N, `채${end('로')}`],
  [N, '동안'],
  [L, `일${end('[을이은도과에]')}`],
  // After a noun: 실행 중, 잠시 후, 설치 전, 로그인 시, 파일 등, 기기 간, 메시지 수, 오류 때문
  [WORD, `중${end('[입이인에일임의]')}`],
  [WORD, `[후뒤]${end('에|로|의|부터')}`],
  ['[가-힣}]', `전${end('에|까|의|부터')}`],
  [HANGUL, `시${end('에')}`],
  [HANGUL, `등${end('[의을이은에]')}`],
  [HANGUL, `간${end('[에의]')}`],
  [WORD, `수${end('[는를가와로도의]')}`],
  [WORD, '때문'],
  // Counters and units: 한 번, 여러 개, 몇 분, 512 KB, {0}개 더, 약 5분
  [`${START}(?:한|두|세|네|몇|여러|첫|다섯|열)`, '(?:번(?![역호])|개(?![발인요선별])|분(?![석기류])|초(?!기)|시간|줄|달|명|가지|곳|건|장|쪽|주)'],
  ['[0-9}한두세네몇여러](?:개|건|명|줄|곳|가지|번|회|대)', `더${end('')}`],
  [`${START}약`, '(?:\\d|\\{\\d\\}|\\$\\{)'],
  ['[0-9}]', '[KMGT]i?B'],
  // 안 됨, 못 함, 더 이상
  [`${START}[안못]`, HANGUL],
  [`${START}더`, '이상']
].map(([before, after]) => new RegExp(`(?<=${before}) (?=${after})`, 'g'));

/** `text` with U+00A0 exactly where the rules want it. */
export const bind = text => RULES.reduce((out, rule) => out.replace(rule, NBSP), text.replaceAll(NBSP, ' '));

/** YAML lines that keep normal spaces (see the note at the top). */
const PLAIN = /^"keybinds\./;

/** A whole file: every line through `bind`, the PLAIN lines with normal spaces only. */
export const bindFile = text =>
  text
    .split('\n')
    .map(line => (PLAIN.test(line) ? line.replaceAll(NBSP, ' ') : bind(line)))
    .join('\n');

/** The two files of the pack with the line numbers that differ from what `bindFile` makes of them. */
export function unbound() {
  return ['locales/ko.desktop.yaml', 'desktop/plugin.js'].map(name => {
    const path = join(root, name);
    const text = readFileSync(path, 'utf8');
    const fixed = bindFile(text);
    const after = fixed.split('\n');
    const lines = text.split('\n').flatMap((line, index) => (line === after[index] ? [] : [index + 1]));
    return { name, path, fixed, lines };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  for (const { name, path, fixed, lines } of unbound()) {
    if (!check && lines.length) writeFileSync(path, fixed);
    console.log(`${name}: ${lines.length} lines ${check ? 'to fix' : 'fixed'}${check && lines.length ? ` (${lines.slice(0, 20).join(', ')})` : ''}`);
    if (check && lines.length) process.exitCode = 1;
  }
}
