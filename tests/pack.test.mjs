// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { leafKeys, overlaps, readCatalog, readCompanion, root } from '../tools/pack.mjs';

const { entries, bad, text } = readCatalog();
const { plugin, calls } = await readCompanion();
const translations = calls[0].options.translations;
const leaves = leafKeys(translations);
const at = path => path.split('.').reduce((node, key) => node[key], translations);

test('catalog: every line is one JSON-quoted pair, sorted, LF only', () => {
  assert.deepEqual(bad, []);
  assert.ok(!text.includes('\r'));
  assert.ok(entries.length > 7400);
  assert.ok(entries.filter(([key]) => key.startsWith('redesign.')).length > 1200);
  entries.forEach(([key], i) => {
    if (i > 0) assert.ok(entries[i - 1][0] < key, `order at ${key}`);
  });
});

test('catalog: values are Korean text with sane placeholders', () => {
  for (const [key, value] of entries) {
    assert.ok(!value.includes('undefined'), key);
    assert.ok(!/\{[^}\d]*\d+[^}\d]+\}|\{\s+\d+\s*\}/.test(value), `malformed placeholder in ${key}`);
    assert.ok(!/ {2}/.test(value), `double space in ${key}`);
  }
});

test('manifest and Desktop half agree on the plugin id and the locale', () => {
  const manifest = readFileSync(join(root, 'plugin.yaml'), 'utf8');
  assert.match(manifest, /^name: hermes-lang-ko-plus$/m);
  assert.equal(plugin.id, 'hermes-lang-ko-plus');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].id, 'ko');
  assert.equal(calls[0].options.endonym, '한국어');
  assert.equal(calls[0].options.rtl, false);
});

test('the two halves never define the same key', () => {
  assert.deepEqual(entries.map(([key]) => key).filter(key => overlaps(key, leaves)), []);
});

test('Desktop half: only the SDK call, no imports, network or DOM', () => {
  const source = readFileSync(join(root, 'desktop', 'plugin.js'), 'utf8');
  for (const banned of ['import ', 'import(', 'require(', 'fetch(', 'document.', 'window.', 'eval(', 'localStorage', 'XMLHttpRequest']) {
    assert.ok(!source.includes(banned), banned);
  }
});

test('Desktop half: every function returns clean text for present and absent arguments', () => {
  const samples = [
    ['모델', '사유', 3],
    ['gpt-5', '', 0],
    [2, 5, 1],
    [1, '', ''],
    [0, 0, 0]
  ];
  const clean = (value, key) => {
    assert.equal(typeof value, 'string', key);
    assert.ok(value.trim().length > 0, key);
    assert.ok(!/undefined|null|NaN|\[object/.test(value), `${key}: ${value}`);
  };
  for (const key of leaves) {
    const leaf = at(key);
    if (typeof leaf === 'string') clean(leaf, key);
    else if (Array.isArray(leaf)) {
      leaf.forEach(item => clean(typeof item === 'function' ? item('에이전트') : item, key));
    } else if (key === 'settings.plugins.installModal.skillsReady') {
      clean(leaf(['a']), key);
      clean(leaf(['a', 'b']), key);
    } else if (key === 'sidebar.projects.branchOff') {
      assert.deepEqual(Object.keys(leaf()).sort(), ['after', 'before']);
    } else if (key === 'intro.custom') {
      const lines = leaf('해적');
      assert.equal(lines.length, 5);
      lines.forEach(line => clean(line, key));
      assert.ok(lines[4].includes('해적'));
    } else {
      for (const args of samples) clean(leaf(...args), key);
    }
  }
});

test('Desktop half: branches follow the English conditions', () => {
  assert.equal(at('assistant.thread.errorSwitchToModel')('m', ''), 'm 모델로 전환');
  assert.equal(at('composer.voiceAccessNous')(true), 'Nous 크레딧: 사용 가능(유료 Nous 계정)');
  assert.equal(at('composer.voiceAccessNous')(false), 'Nous 크레딧: 사용 불가(유료 Nous 계정 필요)');
  assert.ok(at('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', true).startsWith('OpenAI API 키로 GPT-Live'));
  assert.ok(at('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', false).startsWith('ChatGPT 요금제로 GPT-Live'));
  assert.ok(at('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', true).endsWith('OpenAI API 키로 바꾸세요.'));
  assert.ok(at('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', false).endsWith('OpenAI API 키를 추가하세요.'));
  assert.equal(at('assistant.thread.errorSwitchToModel')('m', '무료'), 'm 모델로 전환 (무료)');
  assert.equal(at('settings.localModels.downloadEtaHours')(3, 0), '3시간');
  assert.equal(at('settings.localModels.downloadEtaHours')(3, 20), '3시간 20분');
  assert.equal(at('settings.mcp.capabilitySummary')(4, 0, 0), '도구 4개 활성화됨');
  assert.equal(at('settings.mcp.capabilitySummary')(4, 2, 1), '도구 4개, 프롬프트 2개, 리소스 1개 활성화됨');
  assert.equal(at('skills.plugins.updateAllDone')(2, 0, 0), '2개 업데이트됨');
  assert.equal(at('skills.plugins.updateAllDone')(2, 1, 3), '2개 업데이트됨, 1개 검토 필요, 3개 실패');
  assert.equal(at('messaging.waitingSince')(0), '방금');
  assert.equal(at('messaging.waitingSince')(7), '7분 전');
  assert.equal(at('statusStack.control.gateLastExit')(null), '대기 중');
  assert.equal(at('statusStack.control.gateLastExit')(0), '종료 코드: 0');
  assert.equal(at('skills.hub.resultCount')(3, null), '결과 3개');
  assert.equal(at('skills.hub.resultCount')(3, 12), '결과 3개 (12ms)');
  assert.equal(at('settings.sessions.defaultDirUpdated')(''), '기본 프로젝트 디렉터리를 변경했습니다. 새 대화를 시작하면 적용됩니다');
  assert.ok(at('settings.sessions.defaultDirUpdated')('Ctrl+N').includes('새 대화(Ctrl+N)를'));
  assert.ok(at('connectorsPage.tools.conflictBody')(0, 0).startsWith('내 편집 내용'));
  assert.ok(at('connectorsPage.tools.conflictBody')(2, 0).includes('도구 2개를 껐습니다'));
  assert.ok(at('settings.plugins.installModal.serverNotConnected')('s', '').endsWith('않았습니다.'));
  assert.ok(at('settings.plugins.installModal.serverNotConnected')('s', 'x').endsWith('않았습니다: x'));
});

test('Desktop half: particles fit the word', () => {
  const title = at('assistant.thread.errorCodes.model_not_found.title');
  assert.equal(title('p', ''), '이 모델을 사용할 수 없습니다');
  assert.equal(title('p', '하이쿠'), '하이쿠를 사용할 수 없습니다');
  assert.equal(title('p', 'gpt-5'), 'gpt-5을(를) 사용할 수 없습니다');
  const plan = at('settings.billing.plan.effectScheduled');
  assert.ok(plan('프로', '내일', '').startsWith('프로로 변경'));
  assert.ok(plan('베이직', '내일', '').startsWith('베이직으로 변경'));
  assert.ok(plan('스페셜', '내일', '').startsWith('스페셜로 변경'));
  assert.ok(plan('Plus', '내일', '+10').startsWith('Plus(으)로 변경'));
  assert.equal(at('composer.portalPlaceholders')[2]('헤르메스'), '헤르메스와 루틴 만들기');
  assert.equal(at('composer.portalPlaceholders')[2]('에이전트'), '에이전트와 루틴 만들기');
});

test('intro: fifteen personalities with five lines each', () => {
  const stock = at('intro.stock');
  assert.equal(Object.keys(stock).length, 15);
  for (const [name, lines] of Object.entries(stock)) {
    assert.equal(lines.length, 5, name);
    lines.forEach(line => assert.ok(/[가-힣]/.test(line) && !line.includes('\n'), name));
  }
});
