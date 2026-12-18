// Run with: node --test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { WJ, joinReport, joinText, unjoin, unjoined } from '../tools/wordjoin.mjs';

/** The expectation with a word joiner wherever it shows "^". */
const J = text => text.replaceAll('^', WJ);

test('docs: the Korean documents keep words whole at line ends on GitHub (run "node tools/wordjoin.mjs")', () => {
  for (const { name, lines, alone } of unjoined()) {
    assert.deepEqual(lines, [], `${name} lines ${lines.slice(0, 10).join(', ')}`);
    assert.deepEqual(alone, [], `${name}: a code span or link target does not close on lines ${alone.join(', ')}`);
  }
});

test('docs: joiners go between the letters of a word and nowhere else', () => {
  const cases = [
    ['한국어로 바꾸기', '한^국^어^로 바^꾸^기'],
    ['**바뀐 것**과 끝', '**바^뀐 것**^과 끝'],
    ['`hermes-lang-ko`를 지웁니다', '`hermes-lang-ko`^를 지^웁^니^다'],
    ['`a`를 `b`와', '`a`^를 `b`^와'],
    ['예시 `{0}에서` 그대로', '예^시 `{0}에서` 그^대^로'],
    ['[설치](#설치-확인)를 봅니다', '[설^치](#설치-확인)^를 봅^니^다'],
    ['[`CHANGELOG.md`](CHANGELOG.md)에서', '[`CHANGELOG.md`](CHANGELOG.md)^에^서'],
    ['Hermes가 1.0.7과 74개', 'Hermes^가 1.0.7^과 74^개'],
    ['(Plugins)을 “대화”를', '(Plugins)^을 “대^화”^를'],
    ['2026-12-18 기준', '2026-^12-^18 기^준'],
    ['hermes-lang-ko 이름', 'hermes-lang-ko 이^름'],
    ['"공개하지 마/세요"처럼', '"공^개^하^지 마/세^요"처^럼'],
    ['| 대화 | 에이전트 |', '| 대^화 | 에^이^전^트 |'],
    ['> [!NOTE]', '> [!NOTE]'],
    ['![설정 화면](docs/설정.png)', '![설정 화면](docs/설정.png)'],
    ['주소 https://example.com/가나 끝', '주^소 https://example.com/가나 끝'],
    ['\\*별표 강조', '\\*별^표 강^조'],
    ['English only, 1.0.7', 'English only, 1.0.7']
  ];
  for (const [plain, joined] of cases) assert.equal(joinText(plain), J(joined), plain);
});

test('docs: code blocks, also inside quotes and lists, never get joiners', () => {
  const text = ['설명', '```bash', 'hermes 설치', '```', '> ```bash', '> 한국어', '> ```', '   ~~~', '   목록 안', '   ~~~', '끝말'].join('\n');
  const expected = ['설^명', '```bash', 'hermes 설치', '```', '> ```bash', '> 한국어', '> ```', '   ~~~', '   목록 안', '   ~~~', '끝^말'];
  assert.equal(joinText(text), J(expected.join('\n')));
});

test('docs: joining only adds joiners, and running it again changes nothing', () => {
  for (const { text } of unjoined()) {
    const joined = joinText(text);
    assert.equal(unjoin(joined), unjoin(text));
    assert.equal(joinText(joined), joined);
    assert.equal(joinText(unjoin(joined)), joined);
  }
});

test('docs: a line whose code span does not close is left alone and reported', () => {
  const { text, alone } = joinReport('첫 줄\n`열린 코드\n셋째 줄');
  assert.equal(text, J('첫 줄\n`열린 코드\n셋^째 줄'));
  assert.deepEqual(alone, [2]);
});
