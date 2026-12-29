// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { textFiles } from '../tools/invisible.mjs';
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

/** What may stand without any Korean: names, file formats, and an example that has to be typed in English. */
const IN_LATIN = new Set([
  'Hermes', 'Hermes Agent', 'Hermes Cloud', 'Hermes Cloud · {0}', 'Google', 'Google Workspace', 'ElevenLabs', 'Karborn',
  'Word(.docx)', 'Markdown(.md)', 'PDF(.pdf)', 'URL', 'RAM {0}', 'v{0}', 'every 2 hours'
]);
/** Pieces of a sentence that stay empty, because in Korean nothing comes before the name. */
const EMPTY = new Set(['composer.themeTryPre', 'profiles.deleteDescPrefix', 'webhooks.deleteDescPrefix']);

test('catalog: no string is empty or left in English', () => {
  for (const [key, value] of entries) {
    assert.equal(value.trim() === '', EMPTY.has(key), `${key} is empty, or no longer needs its exception`);
    if (/[A-Za-z]/.test(value) && !/[가-힣]/.test(value)) assert.ok(IN_LATIN.has(value), `${key} has no Korean: ${value}`);
  }
});

/** Whole words that only end like a particle ("더 나은", "이름 지을 때"). */
const NOT_A_PARTICLE = new Set(['경로', '통로', '진로', '나은', '지은', '지을', '이은', '이을', '마을', '가을']);

test('catalog: a particle after a Korean word fits the sound before it', () => {
  // 은, 을 and 으로 follow a consonant, 를, 와 and 로 a vowel, and after ㄹ it is 로. The other particles are left
  // out, because many words end in the same letters.
  const misfits = value =>
    [...value.matchAll(/[가-힣]*?([가-힣])(으로|로|은|을|를|와)(?![가-힣])/g)]
      .filter(([word, before, particle]) => {
        if (NOT_A_PARTICLE.has(word)) return false;
        const final = (before.charCodeAt(0) - 0xac00) % 28; // 0 is no final consonant, 8 is ㄹ
        if (particle === '으로') return final === 0 || final === 8;
        if (particle === '로') return final !== 0 && final !== 8;
        return ['은', '을'].includes(particle) === (final === 0);
      })
      .map(([word]) => word);
  for (const [key, value] of entries) assert.deepEqual(misfits(value), [], `${key}: ${value}`);
  const wrong = ['설정를', '도구은', '메시지은', '모델와', '폴더으로', '파일으로', '화면로', '환경로'];
  assert.deepEqual(misfits(wrong.join(' ')), wrong);
  assert.deepEqual(misfits('설정을 파일로 도구는 모델과 폴더로 화면으로 앞으로 더 나은 경로 이름 지을 때'), []);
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

test("files: Hermes's catalog check takes no script for one that updates the plugin by itself", () => {
  // scripts/ci/catalog_validate_pinned_entries.py of Hermes refuses a plugin with a script, tools included, that has
  // one of the first words and one of the second. What the script does with them makes no difference.
  const fetches = /releases\/latest|releases\/download|raw\.githubusercontent\.com|codeload\.github\.com/;
  const writes = /writeTextFile|renamePath|writeFile\(|writeFileSync|renameSync|copyFileSync|cpSync|createWriteStream/;
  const scripts = textFiles().filter(path => /\.(?:[cm]?[jt]s|[jt]sx)$/.test(path)).map(path => ({ name: relative(root, path), text: readFileSync(path, 'utf8') }));
  assert.ok(scripts.length > 10);
  assert.deepEqual(scripts.filter(({ text }) => fetches.test(text) && writes.test(text)).map(({ name }) => name), []);
});

test('style: line breaks and the font of small labels, in the Korean interface only, gone with the plugin', () => {
  assert.deepEqual(styles.map(style => style.tag), ['style']);
  const rules = [...styles[0].textContent.replace(/\s+/g, ' ').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, name, body]) => [name.trim(), body.trim()]);
  // Two rules on the root element, for Korean only: they name no element of the app (docs/UPDATING.md, section 4).
  // The two font faces use fonts of the computer, for Korean letters and spaces only, at the height of Hermes's own font.
  const face = (weight, font) =>
    `font-family: 'hermes-lang-ko-plus'; font-weight: ${weight}; src: local('${font}'); ascent-override: 102%; descent-override: 30%; line-gap-override: 0%; unicode-range: U+0020, U+00A0, U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF;`;
  assert.deepEqual(rules, [
    [':root:lang(ko)', 'word-break: keep-all; overflow-wrap: break-word;'],
    ['@font-face', face('100 500', 'Malgun Gothic')],
    ['@font-face', face('600 900', 'Malgun Gothic Bold')],
    [':root:root:lang(ko)', "--portal-font-signal: var(--dt-font-chosen, 'hermes-lang-ko-plus'), 'hermes-lang-ko-plus', var(--portal-font-mono);"]
  ]);
  dispose();
  assert.equal(styles.length, 0);
});

test('style: a page that cannot take it still gets the translations', () => {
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
    '최대 512 KB': '최대 512_KB',
    '최근 메시지 수를 셉니다': '최근 메시지_수를 셉니다',
    '마지막 입력: {0} 전.': '마지막 입력: {0}_전.',
    '에이전트 {0}개 더': '에이전트 {0}개_더',
    '호출당 약 {0} 토큰(약 5분)': '호출당 약_{0} 토큰(약_5분)'
  };
  for (const [before, after] of Object.entries(tied)) assert.equal(bind(before).replaceAll('\u00a0', '_'), after);
  // Words that only begin like one of them.
  for (const free of ['계산할 수식', '새 중단점', 'GPU에서 전부 실행', '다음 시도', '두 번호', '오류 등록', '직접 수정', '모두 수락', '계약 1건', '요약 3줄', '설명 더']) assert.equal(bind(free), free);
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
  // A finished step that connected apps: their names, or nothing when the call named none.
  for (const [step, words] of [['connected', '연결됨'], ['couldNotConnect', '연결 실패'], ['skipped', '건너뜀']]) {
    assert.equal(said(`assistant.thread.work.${step}`)('Gmail, Slack'), `Gmail, Slack ${words}`);
    assert.equal(said(`assistant.thread.work.${step}`)(''), words);
  }
  assert.equal(said('composer.voiceAccessNous')(true), 'Nous 크레딧: 사용 가능(유료 Nous 계정)');
  assert.equal(said('composer.voiceAccessNous')(false), 'Nous 크레딧: 사용할 수 없음(유료 Nous 계정 필요)');
  assert.ok(said('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', true).startsWith('OpenAI API 키로 GPT-Live'));
  assert.ok(said('notifications.voice.authFallbackToNous')('GPT-Live', 'ChatGPT', 'OpenAI', false).startsWith('ChatGPT 요금제로 GPT-Live'));
  assert.ok(said('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', true).endsWith('OpenAI API 키로 바꾸세요.'));
  assert.ok(said('notifications.voice.subscriptionRefused')('GPT-Live', 'ChatGPT', 'OpenAI', false).endsWith('OpenAI API 키를 추가하세요.'));
  assert.equal(said('assistant.thread.errorSwitchToModel')('m', '무료'), 'm 모델로 전환(무료)');
  assert.equal(said('settings.localModels.downloadEtaHours')(3, 0), '3시간');
  assert.equal(said('settings.localModels.downloadEtaHours')(3, 20), '3시간 20분');
  assert.equal(said('settings.mcp.capabilitySummary')(4, 0, 0), '도구 4개 켜짐');
  assert.equal(said('settings.mcp.capabilitySummary')(4, 2, 1), '도구 4개, 프롬프트 2개, 리소스 1개 켜짐');
  assert.equal(said('shell.modelMenu.signInExpired')('Anthropic'), 'Anthropic 로그인이 만료되었습니다');
  assert.equal(said('shell.modelMenu.signInExpired')(''), '로그인이 만료되었습니다');
  assert.equal(said('settings.model.moaReferenceToggle')(true, 2), '참조 2 끄기');
  assert.equal(said('settings.model.moaReferenceToggle')(false, 2), '참조 2 켜기');
  assert.equal(said('cron.control.lastCancelled')(''), '마지막 실행이 중지됨');
  assert.equal(said('install.testSucceeded')('http://h', '1.0.6'), 'http://h에 연결했습니다(1.0.6).');
  assert.equal(said('install.testSucceeded')('http://h', ''), 'http://h에 연결했습니다.');
  const updated = said('skills.plugins.updateAllDone');
  assert.equal(updated(2, 0, 0), '플러그인 2개를 업데이트했습니다');
  assert.equal(updated(2, 1, 3), '플러그인 2개를 업데이트했습니다. 1개는 검토가 필요합니다. 3개는 업데이트하지 못했습니다.');
  assert.equal(updated(0, 1, 0), '플러그인 1개는 검토가 필요합니다');
  assert.equal(updated(0, 0, 0), '업데이트한 플러그인이 없습니다');
  const tools = said('connectorsPage.tools.footerDirty');
  assert.equal(tools(2, 5), '도구 2개 끔, 5개 다시 켬');
  assert.equal(tools(2, 0), '도구 2개 끔');
  assert.equal(tools(0, 5), '도구 5개 다시 켬');
  assert.equal(said('desktop.machineUnreachable')('home-server'), 'home-server에 연결할 수 없습니다');
  assert.equal(said('desktop.machineUnreachable')(''), '컴퓨터에 연결할 수 없습니다');
  assert.equal(said('promptNotices.sessionCommands.titleSet')('보고서', false), '대화 제목을 설정했습니다: 보고서');
  assert.equal(said('messaging.waitingSince')(0), '방금');
  assert.equal(said('messaging.waitingSince')(7), '7분 전');
  assert.equal(said('statusStack.control.gateLastExit')(null), '대기 중');
  assert.equal(said('statusStack.control.gateLastExit')(0), '종료 코드: 0');
  assert.equal(said('skills.hub.resultCount')(3, null), '결과 3개');
  assert.equal(said('skills.hub.resultCount')(3, 12), '결과 3개(12ms)');
  assert.equal(said('settings.sessions.defaultDirUpdated')(''), '기본 프로젝트 폴더를 변경했습니다. 새 대화를 시작하면 적용됩니다.');
  assert.ok(said('settings.sessions.defaultDirUpdated')('Ctrl+N').includes('새 대화(Ctrl+N)를'));
  assert.equal(said('webhooks.createFailed')(''), '웹훅을 만들지 못했습니다');
  assert.equal(said('webhooks.createFailed')('중복 이름'), '만들지 못했습니다: 중복 이름');
  assert.ok(said('connectorsPage.tools.conflictBody')(0, 0).startsWith('내 편집 내용'));
  assert.ok(said('connectorsPage.tools.conflictBody')(2, 0).includes('도구 2개를 껐습니다'));
  assert.ok(said('settings.plugins.installModal.serverNotConnected')('s', '').endsWith('않았습니다.'));
  assert.ok(said('settings.plugins.installModal.serverNotConnected')('s', 'x').endsWith('않았습니다: x'));
  assert.equal(said('statusStack.coding.revertAllCount')(3, 0), '변경 사항 3개를 버립니다.');
  assert.equal(
    said('statusStack.coding.revertAllCount')(5, 2),
    '새 폴더 2개와 그 안의 모든 내용을 포함해 변경 사항 5개를 버립니다.'
  );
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

test('Desktop half: 을 or 를 goes by the last word that is read, not by a note in brackets', () => {
  const deleted = said('settings.localModels.deleted');
  assert.equal(deleted('unsloth/Qwen3-4B-GGUF:Q4_K_M'), 'unsloth/Qwen3-4B-GGUF:Q4_K_M을 삭제했습니다');
  assert.equal(deleted('gemma-3-12b'), 'gemma-3-12b를 삭제했습니다');
  assert.equal(deleted('🤖'), '🤖 모델을 삭제했습니다');
  const removes = said('settings.uninstallSection.confirmBody');
  // What each choice removes is a text of this pack too, so it must read well here.
  const choices = entries.filter(([key]) => /^settings\.uninstallSection\.options\.\w+\.consequence$/.test(key));
  assert.equal(choices.length, 3);
  for (const [key, value] of choices) {
    const what = value.replaceAll('\u00a0', ' ');
    assert.equal(removes(what), `${what}를 제거합니다. 이 작업은 되돌릴 수 없습니다.`, key);
  }
  const listening = said('composer.hermesListening');
  for (const [name, text] of [['코딩봇 (테스트)', '코딩봇 (테스트)이'], ['코딩봇 ()', '코딩봇 ()이'], ['(beta)', '(beta)가'], ['Bob (밥', 'Bob (밥이']]) {
    assert.equal(listening(name), `${text} 듣는 중…`);
  }
});

test('Desktop half: turning a messaging platform on or off reads well with the name of each one', () => {
  const on = said('messaging.platformEnabled');
  const off = said('messaging.platformDisabled');
  // 텔레그램, 슬랙, 왓츠앱, 시그널, 이메일, 구글 챗, 라인, 딩톡, 위컴, 큐큐 봇.
  for (const name of ['Telegram', 'Slack', 'WhatsApp', 'Signal', 'Email', 'Google Chat', 'LINE', 'DingTalk', 'WeCom', 'QQ Bot']) {
    assert.equal(on(name), `${name}을 켰습니다`);
    assert.equal(off(name), `${name}을 껐습니다`);
  }
  // 디스코드, 매터모스트, 매트릭스, 팀즈, 홈 어시스턴트, 아이알씨; a note in brackets is not read: 블루버블스, 에스엠에스.
  for (const name of ['Discord', 'Mattermost', 'Matrix', 'Microsoft Teams', 'Home Assistant', 'IRC', 'BlueBubbles (iMessage)', 'SMS (Twilio)', 'Feishu / Lark']) {
    assert.equal(on(name), `${name}를 켰습니다`);
    assert.equal(off(name), `${name}를 껐습니다`);
  }
  assert.equal(on('微信'), '微信 플랫폼을 켰습니다');
});

test('Desktop half: a length of time that Hermes writes in English is shown in Korean', () => {
  const thought = said('assistant.thread.thoughtFor');
  for (const [time, text] of [['0s', '0초'], ['12s', '12초'], ['1:05', '1분 5초'], ['10:00', '10분'], ['75:12', '1시간 15분 12초'], ['120:00', '2시간']]) {
    assert.equal(thought(time), `${text} 동안 생각함`);
  }
  assert.equal(said('assistant.thread.workedFor')('9m 54s'), '9분 54초 동안 작업함');
  assert.equal(said('assistant.thread.turnDuration')('1h 2m'), '이번 응답에 1시간 2분 걸림');
  assert.equal(said('assistant.thread.errorRetryScheduled')('오후 3:20', '0m 09s'), '오후 3:20에 다시 시도 — 9초 남음');
  assert.equal(said('assistant.thread.errorRetryScheduled')('오후 3:20', '1h 05m 03s'), '오후 3:20에 다시 시도 — 1시간 5분 3초 남음');
  for (const key of ['modelPicker.resetsIn', 'shell.statusbar.contextUsagePanel.allowance.resetsIn', 'settings.billing.state.usage.window.captionResetsIn']) {
    assert.equal(said(key)('12m'), '12분 후 초기화', key);
    assert.equal(said(key)('2d 3h'), '2일 3시간 후 초기화', key);
  }
  assert.equal(said('shell.statusbar.planUsageTitle')('42%', '2h'), '요금제 사용량 중 42% 사용 · 2시간 후 초기화 · 결제 열기');
  assert.equal(said('shell.statusbar.planUsageTitle')('42%', ''), '요금제 사용량 중 42% 사용 · 결제 열기');
  assert.equal(said('settings.gateway.webAccess.startElapsed')('0:07'), '7초 지남');
  assert.equal(said('updates.wait.waitingCountdown')('1h 15m'), '대기 시간: 1시간 15분 남음');
  assert.equal(said('messaging.telegramQr.expiresIn')('9:59'), '9분 59초 후 만료');
  // A countdown keeps its clock; only the days before it are a word.
  for (const key of ['statusStack.control.heartbeatNext', 'statusStack.control.loopNext']) {
    assert.equal(said(key)('00:04:59'), '다음 실행까지 00:04:59', key);
    assert.equal(said(key)('2d 03:04:05'), '다음 실행까지 2일 03:04:05', key);
  }
  // Anything else is shown as it came.
  for (const other of ['soon', '5 minutes', '3d ago', '오후 3:20']) assert.equal(thought(other), `${other} 동안 생각함`);
});

test('Desktop half: the English words that Hermes puts into a sentence are shown in Korean', () => {
  const busy = said('freeTier.busyBody');
  const waits = { 'a few seconds': '몇 초', 'about a minute': '약 1분', 'about 5 minutes': '약 5분', 'about an hour': '약 1시간', 'about 3 hours': '약 3시간', 'a while': 'a while' };
  for (const [wait, text] of Object.entries(waits)) {
    assert.ok(busy(wait).includes(` ${text} 후에 다시 시도하세요.`), wait);
    assert.ok(said('freeTier.setupFailed.rateLimited')(wait).includes(` ${text} 후에 다시 시도합니다.`), wait);
  }
  assert.equal(said('skills.emptyNoneFound')('tools'), '도구: 찾을 수 없습니다');
  assert.equal(said('skills.emptyNoneAvailable')('tools'), '도구: 아직 사용할 수 있는 항목이 없습니다.');
  const web = said('settings.toolsets.webCapabilitySelectedMessage');
  assert.equal(web('Tavily', 'search'), '이제 웹 검색 작업은 Tavily에서 처리합니다.');
  assert.equal(web('Tavily', 'extract'), '이제 웹 추출 작업은 Tavily에서 처리합니다.');
  const asks = said('notifications.voice.promptApproval');
  assert.ok(asks('use the folder C:\\work\\my docs').includes(': C:\\work\\my docs 폴더 사용. 진행할까요?'));
  assert.ok(asks('reach example.com').includes(': example.com에 연결. 진행할까요?'));
  assert.ok(asks('run git push').includes(': git push 실행. 진행할까요?'));
  // Other descriptions come from Hermes as they are, and a word of the language itself is not a word of the list.
  assert.ok(asks('recursive delete').includes(': recursive delete. 진행할까요?'));
  assert.equal(said('skills.emptyNoneFound')('constructor'), 'constructor: 찾을 수 없습니다');
});

test('Desktop half: a phrase to say aloud takes 라고 or 이라고 by its sound', () => {
  const wake = said('composer.wakeWordHint');
  const stop = said('notifications.voice.sayStopToEnd');
  assert.equal(wake('Hey Hermes'), '“Hey Hermes”라고 말하면 시작합니다');
  assert.equal(wake('헤이 헤르메스'), '“헤이 헤르메스”라고 말하면 시작합니다');
  assert.equal(wake('안녕'), '“안녕”이라고 말하면 시작합니다');
  assert.equal(stop('stop'), '음성 대화를 끝내려면 “stop”이라고 말하세요.');
  assert.equal(stop('그만'), '음성 대화를 끝내려면 “그만”이라고 말하세요.');
  assert.equal(stop('종료'), '음성 대화를 끝내려면 “종료”라고 말하세요.');
  assert.equal(stop('that is all'), '음성 대화를 끝내려면 “that is all”이라고 말하세요.');
  assert.equal(wake('hey bob'), '“hey bob”이라고 말하면 시작합니다');
  assert.equal(stop('end chat'), '음성 대화를 끝내려면 “end chat”이라고 말하세요.');
  // Nothing to read by: 하고 follows any phrase.
  assert.equal(wake('🤖'), '“🤖” 하고 말하면 시작합니다');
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
  listening('('.repeat(200000) + ')');
  listening(' '.repeat(200000) + ')');
  said('assistant.thread.thoughtFor')('1'.repeat(200000));
  said('notifications.voice.promptApproval')('run ' + ' '.repeat(200000));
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
