// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { bind, unbound } from '../tools/nbsp.mjs';
import { leafKeys, overlaps, readCatalog, readCompanion, root } from '../tools/pack.mjs';

const { entries, bad, text } = readCatalog();
const { plugin, calls, styles, dispose } = await readCompanion();
const translations = calls[0].options.translations;
const leaves = leafKeys(translations);
const at = path => path.split('.').reduce((node, key) => node[key], translations);
/** Calls the function at `path`; its text comes back with normal spaces, so that expectations can be typed. */
const said = path => (...args) => at(path)(...args).replaceAll('\u00a0', ' ');
/** Both forms of a particle at once, as in "gpt-5을(를)": the reader is left to choose. */
const DOUBLE_PARTICLE = /\((?:을|를|이|가|은|는|와|과|으|으로|로|이라|라)\)/;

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

test('catalog: no string offers both forms of a particle', () => {
  // A string in the catalog puts a noun after the name ("{0} 모델을") or uses a particle that has one form
  // ("{0}에서"). A sentence that needs the particle right after the name is a function in desktop/plugin.js.
  for (const [key, value] of entries) assert.ok(!DOUBLE_PARTICLE.test(value), `${key}: ${value}`);
  for (const both of ['{0}을(를)', '{0}이(가)', '{0}은(는)', '{0}와(과)', '{0}과(와)', '{0}(으)로', '“{0}”(이)라고']) {
    assert.ok(DOUBLE_PARTICLE.test(both), both);
  }
  // Brackets around a word are not particles.
  for (const fine of ['릴리스({0})를', '(로컬)', '(이전)', '(가져오기)', '새 대화(Ctrl+N)를']) assert.ok(!DOUBLE_PARTICLE.test(fine), fine);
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

test('Desktop half: no imports, network or storage, and one style is all it adds to the page', () => {
  const source = readFileSync(join(root, 'desktop', 'plugin.js'), 'utf8');
  for (const banned of ['import ', 'import(', 'require(', 'fetch(', 'window.', 'globalThis', 'eval(', 'localStorage', 'XMLHttpRequest', 'innerHTML', '@import', 'url(']) {
    assert.ok(!source.includes(banned), banned);
  }
  assert.deepEqual(source.match(/document\..*/g), ["document.createElement('style')", 'document.head.append(style)']);
});

test('line breaks: the style keeps words whole in the Korean interface only and goes away with the plugin', () => {
  assert.deepEqual(styles.map(style => style.tag), ['style']);
  const css = styles[0].textContent;
  // One rule on the root element, for Korean only: it names no element of the app.
  assert.equal(css.replace(/\s+/g, ' ').trim(), ':root:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }');
  dispose();
  assert.equal(styles.length, 0);
});

test('line breaks: a page that cannot take the style still gets the translations', () => {
  // Hermes unloads a plugin whose register() throws, and that would take the translations with it.
  // There is no `document` here (the stand-in exists only inside readCompanion), so adding the style fails.
  assert.equal(typeof document, 'undefined');
  const registered = [];
  const warned = [];
  const warn = console.warn;
  console.warn = (...args) => warned.push(args);
  try {
    plugin.register({ i18n: { registerAppLocale: id => registered.push(id) } });
  } finally {
    console.warn = warn;
  }
  assert.deepEqual(registered, ['ko']);
  assert.equal(warned.length, 1);
});

test('line breaks: words that cannot start a line are tied to the word before them', () => {
  for (const { name, lines } of unbound()) assert.deepEqual(lines, [], `run "node tools/nbsp.mjs" (${name})`);
  const tied = {
    '명령을 실행할 수 있습니다.': '명령을 실행할_수 있습니다.',
    '잠시 후 한 번 더 시도하세요': '잠시_후 한_번 더 시도하세요',
    '"두 번 누를 때만"': '"두_번 누를_때만"',
    '지원하는 것은 {0} 사용 중일 때와 같습니다': '지원하는_것은 {0} 사용_중일_때와 같습니다',
    '로그인 시 시작 안 함': '로그인_시 시작 안_함',
    '최대 512 KB': '최대 512_KB'
  };
  for (const [before, after] of Object.entries(tied)) assert.equal(bind(before).replaceAll('\u00a0', '_'), after);
  // Words that only begin like one of them.
  for (const free of ['계산할 수식', '새 중단점', 'GPU에서 전부 실행', '다음 시도', '두 번호', '오류 등록', '사용자 수']) assert.equal(bind(free), free);
});

test('line breaks: shortcut names keep normal spaces, because their search box matches the typed phrase as a whole', () => {
  const names = entries.filter(([key]) => key.startsWith('keybinds.'));
  assert.ok(names.length > 100);
  names.forEach(([key, value]) => assert.ok(!value.includes('\u00a0'), key));
  assert.ok(names.some(([, value]) => bind(value) !== value));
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
    // A name in Latin letters must not bring out two particles at once ("gpt-5을(를)").
    assert.ok(!DOUBLE_PARTICLE.test(value), `${key}: ${value}`);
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
  assert.equal(said('assistant.thread.errorSwitchToModel')('m', ''), 'm 모델로 전환');
  assert.equal(said('composer.voiceAccessNous')(true), 'Nous 크레딧: 사용 가능(유료 Nous 계정)');
  assert.equal(said('composer.voiceAccessNous')(false), 'Nous 크레딧: 사용할 수 없음(유료 Nous 계정 필요)');
  assert.ok(said('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', true).startsWith('OpenAI API 키로 GPT-Live'));
  assert.ok(said('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', false).startsWith('ChatGPT 요금제로 GPT-Live'));
  assert.ok(said('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', true).endsWith('OpenAI API 키로 바꾸세요.'));
  assert.ok(said('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', false).endsWith('OpenAI API 키를 추가하세요.'));
  assert.equal(said('assistant.thread.errorSwitchToModel')('m', '무료'), 'm 모델로 전환(무료)');
  assert.equal(said('settings.localModels.downloadEtaHours')(3, 0), '3시간');
  assert.equal(said('settings.localModels.downloadEtaHours')(3, 20), '3시간 20분');
  assert.equal(said('settings.mcp.capabilitySummary')(4, 0, 0), '도구 4개 활성화됨');
  assert.equal(said('settings.mcp.capabilitySummary')(4, 2, 1), '도구 4개, 프롬프트 2개, 리소스 1개 활성화됨');
  assert.equal(said('shell.modelMenu.signInExpired')('Anthropic'), 'Anthropic 로그인이 만료되었습니다');
  assert.equal(said('shell.modelMenu.signInExpired')(''), '로그인이 만료되었습니다');
  assert.equal(said('settings.model.moaReferenceToggle')(true, 2), '참조 2 끄기');
  assert.equal(said('settings.model.moaReferenceToggle')(false, 2), '참조 2 켜기');
  assert.equal(said('cron.control.lastCancelled')(''), '마지막 실행이 중지됨');
  assert.equal(said('install.testSucceeded')('http://h', '1.0.6'), 'http://h에 연결했습니다(1.0.6).');
  assert.equal(said('install.testSucceeded')('http://h', ''), 'http://h에 연결했습니다.');
  assert.equal(said('skills.plugins.updateAllDone')(2, 0, 0), '2개 업데이트됨');
  assert.equal(said('skills.plugins.updateAllDone')(2, 1, 3), '2개 업데이트됨, 1개 검토 필요, 3개 실패');
  assert.equal(said('messaging.waitingSince')(0), '방금');
  assert.equal(said('messaging.waitingSince')(7), '7분 전');
  assert.equal(said('statusStack.control.gateLastExit')(null), '대기 중');
  assert.equal(said('statusStack.control.gateLastExit')(0), '종료 코드: 0');
  assert.equal(said('skills.hub.resultCount')(3, null), '결과 3개');
  assert.equal(said('skills.hub.resultCount')(3, 12), '결과 3개(12ms)');
  assert.equal(said('settings.sessions.defaultDirUpdated')(''), '기본 프로젝트 디렉터리를 변경했습니다. 새 대화를 시작하면 적용됩니다');
  assert.ok(said('settings.sessions.defaultDirUpdated')('Ctrl+N').includes('새 대화(Ctrl+N)를'));
  assert.ok(said('connectorsPage.tools.conflictBody')(0, 0).startsWith('내 편집 내용'));
  assert.ok(said('connectorsPage.tools.conflictBody')(2, 0).includes('도구 2개를 껐습니다'));
  assert.ok(said('settings.plugins.installModal.serverNotConnected')('s', '').endsWith('않았습니다.'));
  assert.ok(said('settings.plugins.installModal.serverNotConnected')('s', 'x').endsWith('않았습니다: x'));
});

test('Desktop half: a name that arrives at run time needs no particle choice', () => {
  // Model, plan, agent and server names are usually written in Latin letters, where 을/를 cannot be
  // chosen ("gpt-5을(를)"). Each sentence puts a noun after the name, and the noun takes the particle.
  const title = said('assistant.thread.errorCodes.model_not_found.title');
  assert.equal(title('p', ''), '이 모델을 사용할 수 없습니다');
  assert.equal(title('p', '하이쿠'), '하이쿠 모델을 사용할 수 없습니다');
  assert.equal(title('p', 'gpt-5'), 'gpt-5 모델을 사용할 수 없습니다');
  const stopped = said('assistant.thread.errorCodes.truncated.body');
  assert.ok(stopped('p', '').startsWith('모델이 응답을'));
  assert.ok(stopped('p', 'gpt-5').startsWith('gpt-5 모델이 응답을'));
  assert.ok(said('assistant.thread.errorCodes.provider_policy_blocked.title')('OpenRouter', 'gpt-5').endsWith('gpt-5 모델이 차단되었습니다'));
  assert.ok(said('assistant.thread.errorCodes.upstream_rate_limit.body')('OpenRouter', '').startsWith('이 모델이 OpenRouter의 상위 제공업체에서'));
  assert.ok(said('assistant.thread.errorCodes.upstream_rate_limit.body')('OpenRouter', 'gpt-5').includes('내 계정의 한도에 걸린 것은 아닙니다'));
  assert.ok(said('preview.noInlineBody')('').startsWith('이 파일 형식은'));
  assert.ok(said('preview.noInlineBody')('application/zip').startsWith('application/zip 형식은'));
  assert.ok(said('assistant.catalogInstall.serverNotConnected')('github', '').startsWith('github MCP 서버가'));
  const plan = said('settings.billing.plan.effectScheduled');
  assert.ok(plan('Plus', '내일', '+10').startsWith('Plus 요금제로 변경 — 내일에 적용됩니다.'));
  for (const name of ['Hermes', '헤르메스', '도우미']) {
    assert.equal(said('composer.portalPlaceholders.2')(name), `${name}에게 맡길 루틴 만들기`);
  }
});

test('Desktop half: the particle after an agent name follows how the name sounds in Korean', () => {
  const listening = said('composer.hermesListening');
  const switchTo = said('profiles.switchToProfile');
  // A vowel at the end: 가, 로. Hermes is read 헤르메스, José 호세, gpt 지피티, Mr 미스터, さくら 사쿠라.
  for (const name of ['Hermes', '헤르메스', '도우미', 'Jarvis', 'Claude', 'Athena', 'coder', 'default', 'ChatGPT', 'OpenAI', 'NASA', 'Hermes 2', 'Hermes (beta)', 'Agent X', 'Craig',
    'Kate', 'Selene', 'check', 'talk', 'York', 'IT', 'gpt', 'Mr', 'José', 'Hermès', 'Müller', 'Philipp', 'Agent 15', 'PlanB', 'さくら']) {
    assert.equal(listening(name), `${name}가 듣는 중…`);
    assert.equal(switchTo(name), `${name}로 전환`);
  }
  // A consonant at the end: 이, 으로. Where a name can be read more than one way, its usual reading decides: Bob 밥,
  // Greg 그렉, Joseph 조셉, New York 뉴욕, Park 박, LaTeX 레이텍. Digits are read in Korean: 3 삼, 0 영.
  for (const name of ['코딩봇', '연구원', 'Sam', 'John', 'main', 'MacBook', 'LLM', 'coding', 'Singh', 'Minh', 'Outlook',
    'Bob', 'Greg', 'Joseph', 'New York', 'Park', 'bot', 'home', 'Matt', 'STOP', 'LaTeX', 'JPEG', 'Brooke', 'Laurent', 'Blanc', 'Luc',
    'Frédéric', 'Đức', 'Việt', 'Cannes', 'Tongue', 'Hermes 3', 'Bot 0', 'けん']) {
    assert.equal(listening(name), `${name}이 듣는 중…`);
    assert.equal(switchTo(name), `${name}으로 전환`);
  }
  // ㄹ at the end: 이, but 로. Apple is read 애플, and 1, 7 and 8 are 일, 칠 and 팔.
  for (const name of ['비서실', 'Michael', 'personal', 'HR', 'MySQL', 'Apple', 'Google', 'Gilles', '비서1', 'Agent 007', 'BB-8']) {
    assert.equal(listening(name), `${name}이 듣는 중…`);
    assert.equal(switchTo(name), `${name}로 전환`);
  }
  // Only a name whose end has nothing to read by (an emoji, Chinese characters, Cyrillic) takes a noun, and the noun the particle.
  for (const name of ['🤖', '田中', 'Иван', '★']) {
    assert.equal(listening(name), `${name} 에이전트가 듣는 중…`);
    assert.equal(switchTo(name), `${name} 에이전트로 전환`);
  }
  assert.equal(listening(''), '에이전트가 듣는 중…');
  assert.equal(switchTo(''), '에이전트로 전환');
  assert.equal(said('composer.hermesTalking')('Hermes'), 'Hermes가 말하는 중…');
  assert.equal(said('composer.hermesMuted')('코딩봇'), '코딩봇이 음소거되었습니다');
  assert.equal(said('composer.announceListening')('Hermes'), 'Hermes가 듣고 있습니다');
  assert.equal(said('composer.announceTalking')('Bob'), 'Bob이 말하고 있습니다');
  assert.equal(said('composer.switchingProfile')('work'), 'work로 전환하는 중…');
  assert.equal(said('composer.switchProfileFailed')('main'), 'main으로 전환하지 못했습니다');
});

test('Desktop half: a phrase to say aloud takes 라고 or 이라고 by its sound', () => {
  const wake = said('composer.wakeWordHint');
  const stop = said('notifications.voice.sayStopToEnd');
  assert.equal(wake('Hey Hermes'), '"Hey Hermes"라고 말하면 시작합니다');
  assert.equal(wake('헤이 헤르메스'), '"헤이 헤르메스"라고 말하면 시작합니다');
  assert.equal(wake('안녕'), '"안녕"이라고 말하면 시작합니다');
  assert.equal(stop('stop'), '음성 대화를 끝내려면 “stop”이라고 말하세요.');
  assert.equal(stop('그만'), '음성 대화를 끝내려면 “그만”이라고 말하세요.');
  assert.equal(stop('종료'), '음성 대화를 끝내려면 “종료”라고 말하세요.');
  assert.equal(stop('that is all'), '음성 대화를 끝내려면 “that is all”이라고 말하세요.');
  assert.equal(wake('hey bob'), '"hey bob"이라고 말하면 시작합니다');
  assert.equal(stop('end chat'), '음성 대화를 끝내려면 “end chat”이라고 말하세요.');
  // Nothing to read by: 하고 follows any phrase.
  assert.equal(wake('🤖'), '"🤖" 하고 말하면 시작합니다');
  assert.equal(stop('田中'), '음성 대화를 끝내려면 “田中” 하고 말하세요.');
});

test('Desktop half: the particle helper never throws and stays quick on odd input', () => {
  const listening = said('composer.hermesListening');
  for (const odd of [null, undefined, 0, 42, {}, [], Object.create(null), Symbol('x'), '   ', '🤖', 'ㅋㅋ']) {
    assert.equal(typeof listening(odd), 'string');
  }
  assert.equal(listening(' Hermes '), 'Hermes가 듣는 중…');
  assert.equal(listening('Hermes가 아닌 봇'), 'Hermes가 아닌 봇이 듣는 중…');
  const started = Date.now();
  listening('!'.repeat(200000) + 'a');
  listening('a'.repeat(200000) + '-b');
  said('composer.wakeWordHint')('hey '.repeat(50000));
  assert.ok(Date.now() - started < 1000);
});

test('intro: fifteen personalities with five lines each', () => {
  const stock = at('intro.stock');
  assert.equal(Object.keys(stock).length, 15);
  for (const [name, lines] of Object.entries(stock)) {
    assert.equal(lines.length, 5, name);
    lines.forEach(line => assert.ok(/[가-힣]/.test(line) && !line.includes('\n'), name));
  }
});
