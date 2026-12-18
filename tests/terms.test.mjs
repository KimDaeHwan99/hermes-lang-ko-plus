// Run with: node --test
//
// One English term keeps one Korean word wherever it names the same thing (README, "주요 용어"). The grammar may
// change the form of the word, never the word. The English is not in this repo, so these checks read the
// Korean: a word that was replaced must not come back, and a key whose name fixes the feature must use that
// feature's word. Where another word is right, the key is listed with the reason.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leafKeys, readCatalog, readCompanion } from '../tools/pack.mjs';

const { entries } = readCatalog();
const { calls, dispose } = await readCompanion();
dispose();
const translations = calls[0].options.translations;
const at = path => path.split('.').reduce((node, key) => node[key], translations);

/** Every string of the pack by key, with normal spaces. A function is called with a few sets of arguments. */
const strings = new Map(entries.map(([key, value]) => [key, value.replaceAll(' ', ' ')]));
for (const key of leafKeys(translations)) {
  const texts = [];
  const add = value => {
    if (typeof value === 'string') texts.push(value);
    else if (Array.isArray(value)) value.forEach(add);
    else if (typeof value === 'function') {
      for (const args of [['{0}', '{1}', '{2}', '{3}'], ['모델', '', 0], [2, 5, 1], [['a', 'b']]]) {
        try {
          add(value(...args));
        } catch {
          // pack.test.mjs checks the arguments each function takes.
        }
      }
    } else if (value && typeof value === 'object') Object.values(value).forEach(add);
  };
  add(at(key));
  strings.set(key, texts.join('\n').replaceAll(' ', ' '));
}

/** Words that were replaced, the word that replaced each, and the keys that keep the old word on purpose. */
const RETIRED = [
  { word: /조종/, use: '원격 (Remote)' },
  { word: /시크릿/, use: '비밀 값, 비밀 정보 (secret)' },
  { word: /원격 결제/, use: '원격 지출 (Remote Spending, as Hermes words it in the terminal)' },
  { word: /재시작/, use: '다시 시작 (Restart)' },
  { word: /텍스트 변환/, use: '전사 (transcription)' },
  { word: /직접 설정/, use: '사용자 지정 (Custom)' },
  { word: /MCP 새로고침/, use: 'MCP 다시 불러오기 (reloading MCP, as Hermes words /reload-mcp)' },
  { word: /(?:창|미리보기|페이지)[을를] 다시 불러/, use: '새로고침 (reloading a window, page or preview)' },
  { word: /원시/, use: '원본 (raw data, a raw response; 원시 reads as "primitive")' },
  { word: /대화형 세션/, use: '데스크톱 세션 (an interactive OS session; 대화 is a chat in this pack)' },
  { word: /Chained/, use: "'음성 대화(실시간 아님)' (the call type the picker shows for chained voice)" },
  // Stiff wording replaced in 0.4.5: the meaning came through, but Korean screens do not say it this way.
  { word: /점유/, use: '사용 중 (a process that holds Hermes files)' },
  { word: /팝오버/, use: '제안 목록 (the list that opens when you type @ or /)' },
  { word: /온보딩/, use: '첫 설정 (onboarding, the first-run setup chat)' },
  { word: /존재하지 않/, use: '없습니다, 찾을 수 없습니다 (does not exist)' },
  { word: /(?:^|\s)이 [가-힣]+들(?:이|은|을|의)\s/, use: '이 작업이, 이 폴더의, 이 창이 (no English plural 들 after 이)' },
  // Found in 0.4.7 by reading every string: Korean screens do not call the user 당신, and "look and feel" is not 느낌.
  { word: /당신/, use: '(leave it out: Korean screens do not call the user 당신)' },
  { word: /모양과 느낌/, use: '모양 및 동작 (Look and feel, the settings section)' },
  {
    word: /(?<!Hermes |Nous )Cloud (?:컴퓨터|에이전트|연결)/,
    use: '클라우드 컴퓨터, 클라우드 에이전트 (only the names Hermes Cloud and Nous Cloud stay in English)'
  },
  {
    word: /게이트웨이/,
    use: '컴퓨터 (Machine, which the classic interface called Gateway)',
    keep: { 'redesign.discovery.classicNames.gateways': 'shows the classic name on purpose' }
  },
  {
    word: /크론/,
    use: '루틴 (Routine, which the classic interface called Cron job)',
    keep: { 'redesign.discovery.classicNames.cron': 'shows the classic name on purpose' }
  }
];

test('terms: a replaced word does not come back', () => {
  assert.ok(strings.size > 7500);
  for (const { word, use, keep = {} } of RETIRED) {
    const found = [...strings].filter(([key, value]) => word.test(value) && !(key in keep)).map(([key]) => key);
    assert.deepEqual(found, [], `${word} is now ${use}`);
    for (const key of Object.keys(keep)) assert.match(strings.get(key) ?? '', word, `${key} no longer needs its exception`);
  }
});

/**
 * Keys whose names fix the feature, and the word of that feature. A key set "aside" belongs to the feature but
 * does not name the thing (a button such as "open"), so only the other feature's word is ruled out there.
 */
const FEATURES = [
  {
    name: 'branching a chat is 분기',
    keys: /^(desktop\.(branch|nothingToBranch)|assistant\.thread\.branch|composer\.commandDescs\.\/branch$|redesign\.portalBranch\.|sidebar\.row\.branchFrom$)/,
    must: /분기/,
    never: /브랜치/,
    aside: {
      'redesign.portalBranch.openParentChat': 'opens the chat it came from',
      'redesign.portalBranch.untitledChat': 'a chat with no title'
    }
  },
  {
    name: 'a git branch is 브랜치',
    keys: /^(sidebar\.projects\.\w*[bB]ranch|statusStack\.coding\.\w*[bB]ranch|githubPrLink\.branch$|shell\.statusbar\.branch$|settings\.about\.channel\.branch$|commandCenter\.branches$|sidebar\.row\.branchTag$)/,
    must: /브랜치/,
    never: /분기/,
    aside: {
      'sidebar.projects.branchCreateWorktree': 'the choice "new worktree"',
      'sidebar.projects.branchOpenExisting': 'the choice "open"',
      'sidebar.projects.branchPlaceholder': 'an example name',
      'sidebar.projects.branchSwitchHome': 'the choice "switch home"',
      'sidebar.projects.branchTrackRemote': 'the choice "track remote"',
      'statusStack.coding.branchInFolder': '"{0}, checked out in {1}"'
    }
  },
  {
    name: 'opening a saved chat again is 이어가기',
    keys: /^(composer\.commandDescs\.\/resume|desktop\.resumeFailed|desktop\.branchNeedsChat|desktop\.handoff\.(success|systemNote)|composer\.queueDroppedBody)$/,
    must: /이어/,
    never: /재개/
  },
  {
    name: 'going on with paused work (a routine, the queue, a download, a goal, a loop) is 재개',
    keys: /^(cron\.resume|composer\.queueResume|commandCenter\.maintenance\.resume$|settings\.localModels\.downloadResume|statusStack\.control\.resume|assistant\.thread\.resumeWhenBackgroundDone$)/,
    must: /재개/
  },
  {
    name: 'the Undo button is 실행 취소',
    keys: /(^|\.)(undo|restoredDraftUndo|undoArchive|undoHide)$/,
    must: /실행 취소$/
  },
  {
    name: 'Custom is 사용자 지정',
    keys: /(^|\.)((blueprints|scheduleLabels|frequencies|schedule|zones|personalities)\.custom|customColor|kindCustom|keysCustom|customModel|customModelUse|addCustomModel|addCustomModelAction|removeCustomModel|customScheduleLabel|customAmount|customTitle|addCustomKey|customProvider|customProviderLabel|customZoneName|sshHostCustom)$/,
    must: /사용자 지정/
  },
  {
    name: 'a voice you pick is 목소리',
    keys: /^settings\.field(Labels|Descriptions)\.(tts\.[^.]+\.voice(Id)?|voice\.[^.]+\.voice)$/,
    must: /목소리/
  },
  {
    name: 'speech to text is 음성 인식',
    keys: /^(settings\.fieldLabels\.stt\.(enabled|provider)|settings\.subpages\.voiceTranscription|redesign\.agentSettingsLayout\.rows\.stt\.(enabled|provider)\.0|desktop\.stt\w+)$/,
    must: /음성 인식/
  },
  {
    name: 'the transcription that speech to text makes is 전사',
    keys: /^(composer\.transcribing\w*|notifications\.voice\.transcription\w+|settings\.fieldLabels\.stt\.(local\.(language|model)|openai\.streamingModel|streaming|gemini\.mode|echoTranscripts)|settings\.fieldDescriptions\.stt\.(enabled|language|echoTranscripts)|redesign\.agentSettingsLayout\.rows\.stt\.provider\.1|redesign\.agentSettingsEditor\.voiceAdvancedDescription)$/,
    must: /전사/,
    never: /음성 인식/
  },
  {
    name: 'reloading MCP is 다시 불러오기, as Hermes words /reload-mcp',
    keys: /^(settings\.fieldLabels\.approvals\.mcpReloadConfirm|settings\.mcp\.(reloadFailed|savedMessage)|assistant\.mcpSetup\.reloadFailed|promptNotices\.mcpReloadDeferred)$/,
    must: /다시 불러/,
    never: /새로고침/
  },
  {
    name: 'reloading a window, a page or the preview is 새로고침',
    keys: /^(commandCenter\.reloadWindow|errors\.reloadWindow|boot\.crashNotice\.renderer(Title|Message)|preview\.web\.(reload|reloadingNow|fileChanged|filesChanged|workspaceReloading)|install\.reloadRetry|zones\.reload)$/,
    must: /새로고침/,
    never: /다시 불러/
  },
  {
    name: 'Remote Spending is 원격 지출',
    keys: /^settings\.billing\.(errors\.(remoteSpendingRevoked|cliBillingDisabled|insufficientScope)\.\w+|stepUp\.(denied|success)Body|keepGoingOnCredits\.(approveInBrowser|approvedRetry)|state\.usage\.monthlyCap\.captionSpending)$/,
    must: /원격 지출/
  }
];

test('terms: each feature keeps its own word', () => {
  for (const { name, keys, must, never, aside = {} } of FEATURES) {
    const matched = [...strings].filter(([key]) => keys.test(key));
    assert.ok(matched.length >= 2, `${name}: the keys were renamed, update the pattern`);
    for (const [key, value] of matched) {
      if (!(key in aside)) assert.match(value, must, `${name}: ${key}`);
      if (never) assert.doesNotMatch(value, never, `${name}: ${key}`);
    }
    for (const key of Object.keys(aside)) assert.ok(strings.has(key), `${name}: ${key} is gone, drop it from the list`);
  }
});
