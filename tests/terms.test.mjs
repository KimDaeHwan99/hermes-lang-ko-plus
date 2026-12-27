// Run with: node --test
//
// One English term keeps one Korean word wherever it names the same thing (docs/TERMS.md). The grammar may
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

/** Arguments for the functions of desktop/plugin.js. Present, empty, zero and on/off values reach every branch. */
const SAMPLES = [
  ['{0}', '{1}', '{2}', '{3}'],
  ['모델', '', 0],
  [2, 5, 1],
  [['a', 'b']],
  ['', '', '', ''],
  [0, 0, 0, 0],
  [null, null, null, null],
  [true, false, true, false],
  [false, true, false, true],
  // Times and words that Hermes writes in English.
  ['1:05', '2d 3h'],
  ['about an hour', 'extract'],
  ['use the folder {0}'],
  ['reach {0}'],
  ['run {0}']
];

/** Every string of the pack by key, with normal spaces. A function is called with each set of arguments. */
const strings = new Map(entries.map(([key, value]) => [key, value.replaceAll(' ', ' ')]));
for (const key of leafKeys(translations)) {
  const texts = [];
  const add = value => {
    if (typeof value === 'string') texts.push(value);
    else if (Array.isArray(value)) value.forEach(add);
    else if (typeof value === 'function') {
      for (const args of SAMPLES) {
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
  { word: /직접 설정/, use: '사용자 지정 (Custom)' },
  { word: /MCP 새로고침/, use: 'MCP 다시 불러오기 (reloading MCP, as Hermes words /reload-mcp)' },
  { word: /(?:창|미리보기|페이지)[을를] 다시 불러/, use: '새로고침 (reloading a window, page or preview)' },
  { word: /원시/, use: '원본 (raw data, a raw response; 원시 reads as "primitive")' },
  { word: /대화형 세션/, use: '데스크톱 세션 (an interactive OS session; 대화 is a chat in this pack)' },
  { word: /Chained/, use: "'음성 대화(실시간 아님)' (the call type the picker shows for chained voice)" },
  // Stiff wording replaced in 0.4.5: the meaning came through, but Korean screens do not say it this way.
  { word: /점유/, use: '사용 중 (a process that holds Hermes files)' },
  { word: /팝오버/, use: '제안 목록 (the list that opens when you type @ or /)' },
  { word: /온보딩|첫 설정/, use: '초기 설정 (onboarding, the first-run setup chat)' },
  { word: /존재하지 않/, use: '없습니다, 찾을 수 없습니다 (does not exist)' },
  { word: /(?:^|\s)이 [가-힣]+들(?:이|은|을|의)\s/, use: '이 작업이, 이 폴더의, 이 창이 (no English plural 들 after 이)' },
  // Found in 0.4.7 by reading every string: Korean screens do not call the user 당신, and "look and feel" is not 느낌.
  { word: /당신/, use: '(leave it out: Korean screens do not call the user 당신)' },
  { word: /모양과 느낌/, use: '화면 및 알림 (Look and feel, the settings section)' },
  // Replaced in 0.4.8, after the review of the glossary.
  // Words that only people who build software use:
  { word: /전사/, use: '텍스트 변환 (transcription)' },
  { word: /유휴/, use: '대기 중 (idle)' },
  { word: /언로드/, use: '해제 (unload)' },
  { word: /(?<![가-힣])로드(?![맵가-힣]*맵)/, use: '불러오기 (load)' },
  { word: /재정의/, use: '직접 지정 (override)' },
  { word: /상태 스택/, use: '상태 패널 (the status panel above the composer)' },
  { word: /에이전트 레일/, use: '에이전트 바 (the agent rail)' },
  { word: /(?:데스크톱|에이전트) 부분/, use: '데스크톱 구성 요소, 에이전트 구성 요소 (the two halves of a plugin)' },
  { word: /파괴적/, use: '되돌릴 수 없는 작업 (destructive)' },
  { word: /소리 내어/, use: '읽어 주기 (read aloud)' },
  { word: /턴 실패/, use: '응답 처리 실패 (Turn failed)' },
  // One thing that had two names:
  { word: /줄바꿈/, use: '줄 바꿈 (newline)' },
  { word: /제한 시간/, use: '시간 제한 (timeout)' },
  { word: /(?:사용|확인|제어|조작|업데이트) 불가/, use: '사용할 수 없음, 확인할 수 없음 (unavailable)' },
  { word: /업데이트 가능/, use: '업데이트 있음 (Update available)' },
  { word: /업데이트 준비됨/, use: '업데이트 준비 완료 (Update ready)' },
  { word: /최신 상태(?:입니다|$)/m, use: '최신 버전 (up to date)' },
  { word: /마치(?:기|면|려|지)|마칩니다|마쳤|마쳐|마친|마칠/, use: '완료, 마무리 (finish)' },
  { word: /수 없었습니다/, use: '하지 못했습니다 (could not)' },
  { word: /기다리는 중(?:…|\.{3}|$)/m, use: '대기 중 (a status label; a full sentence may say 기다리는 중입니다)' },
  { word: /시작하는 중(?:…|\.{3}|입니다|일 수|$)/m, use: '시작 중, 다시 시작 중 (Starting, Restarting)' },
  { word: /설정 안 됨/, use: '설정되지 않음 (Not set)' },
  { word: /설정하기$/m, use: '설정 (the Set up button)' },
  { word: /새롭게 시작/, use: '새로 시작 (Start fresh)' },
  { word: /키 발급$/m, use: '키 발급받기 (Get a key)' },
  { word: /살펴보기/, use: '둘러보기 (Browse)' },
  { word: /범주/, use: '카테고리 (category)' },
  { word: /언제든지/, use: '언제든 (anytime)' },
  { word: /업스트림/, use: '상위 제공업체 (upstream)' },
  { word: /잠자기/, use: '절전 (sleep)' },
  { word: /요구 사항/, use: '필수 조건 (requirements)' },
  { word: /작성자/, use: '제작자 (the author of a skill, a plugin or a model)' },
  { word: /전송 대상/, use: '전달 대상 (where a routine or a webhook delivers to)' },
  { word: /민감 정보 제거/, use: '민감 정보 가리기 (redact)' },
  { word: /밝은\/어두운|(?:밝은|어두운) (?:모드|색)/, use: '라이트, 다크 (the color modes)' },
  { word: /텍스트 크기/, use: '글자 크기 (text size)' },
  { word: /UI 크기/, use: '인터페이스 크기 (interface scale)' },
  { word: /본문 미리보기/, use: '링크 미리보기 (link previews, inline embeds)' },
  { word: /내장 브라우저/, use: '앱 내 브라우저 (the in-app browser)' },
  { word: /기본 제공(?:됩니다| 도구)/, use: '내장 (built-in; 기본 제공 is what comes bundled or included in a plan)' },
  { word: /자동 발견/, use: '자동 탐색 (discover repositories)' },
  {
    word: /변경 내용[은을] .*(?:적용|되돌)/,
    use: '변경 사항 (changes you made; 변경 내용 is a diff)',
    keep: { 'intro.stock.technical': 'diffs, shown before they are applied' }
  },
  { word: /맞는 [가-힣]+[이가] 없/, use: '“…” 검색어와 일치하는 …이 없습니다 (no match)' },
  {
    word: /고르[거게고기는면세지]|고른|고릅|골라|골랐/,
    use: '선택 (choose, select, pick)',
    keep: { 'intro.stock.none': 'a greeting in a talking voice' }
  },
  {
    word: /거절/,
    use: '거부 (deny, reject, decline)',
    keep: { 'settings.billing.charge.declined': 'what a bank does with a card payment' }
  },
  {
    word: /잘못된/,
    use: '올바르지 않은 (invalid)',
    keep: {
      'preview.web.moduleMimeDescription': 'the wrong MIME type',
      'sharedMetrics.collectedUsage': 'broken tool calls'
    }
  },
  // Names and file formats that stay in English:
  { word: /Hermes 데스크톱/, use: 'Hermes Desktop (the name of the app)' },
  { word: /Hermes 에이전트/, use: 'Hermes Agent (the name of the program behind the app)' },
  { word: /(?<!에이전트 혼합\()Mixture of Agents/, use: '에이전트 혼합(Mixture of Agents), 에이전트 혼합' },
  { word: /마크다운/, use: 'Markdown' },
  { word: /Cron/, use: 'cron, in lower case (a cron expression)' },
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
  },
  // Replaced in 0.4.9, after the review of every sentence of the pack.
  { word: /활성화/, use: '켜기, 끄기, 켜짐, 꺼짐 (enable, disable; 활성 is Active)' },
  { word: /받은편지함/, use: '수신함 (Inbox)' },
  { word: /철회/, use: '권한 취소 (revoke)' },
  { word: /권한[을를]? 부여/, use: '권한 허용 (authorize)' },
  {
    word: /폐기/,
    use: '삭제 (a key that was revoked)',
    keep: { 'settings.vault.sources.unlockDescription': 'a password that is dropped after use' }
  },
  { word: /적재/, use: '메모리에 올리기 (loading a model into memory)' },
  { word: /승인 안 함/, use: '묻지 않음 (approvals set to Off)' },
  { word: /유효 기간/, use: '만료 (expired)' },
  { word: /거의 완료/, use: '거의 다 됐습니다 (Almost there)' },
  { word: /경과/, use: '지남 (elapsed)' },
  { word: /새 대화에 적용/, use: '새 대화부터 적용됩니다 (applies to new chats)' },
  { word: /(?:^|[.?!] )되돌릴 수 없습니다/m, use: '이 작업은 되돌릴 수 없습니다 (This cannot be undone)' },
  { word: /^(?:이름|프롬프트|일정|프롬프트와 일정)[이가] 필요합니다/m, use: '이름을 입력하세요 (an empty field that is required)' },
  // Replaced in 0.4.12, after the full glossary, string and real-code context audit.
  { word: /토글/, use: '스위치, 버튼 (a UI toggle control)' },
  { word: /대화 ?상자/, use: '창 (a dialog window)' },
  { word: /터미널 백엔드/, use: '실행 백엔드 (execution/terminal backend)' },
  { word: /페이로드/, use: '데이터 (webhook payload)' },
  { word: /마스코트/, use: '펫 (petdex mascot/pet)' },
  { word: /야간 (?:Canary )?미리보기 빌드/, use: '일일 미리보기 빌드 (nightly preview build)' },
  // Replaced in 0.4.15: words that mean something else in other programs, that people do not meet there, or that
  // were a second name for one thing.
  { word: /전이중/, use: '동시에 듣고 말하기 (full-duplex voice)' },
  { word: /묶음/, use: '디버그 정보, 진단 정보 (a debug bundle)' },
  {
    word: /디버그 보고서/,
    use: '디버그 정보 (what is sent to the Nous team)',
    keep: { 'composer.commandDescs./debug': 'the report of that command, which holds no log text' }
  },
  { word: /블루프린트/, use: '템플릿 (a blueprint)' },
  { word: /(?<![가-힣])키링/, use: '키체인 (the keychain or keyring of the operating system)' },
  // Replaced in 0.4.17. Appearance is 화면 (the settings page), 색상 모드 (light or dark) or 꾸미기 (a chat, a project).
  {
    word: /모양/,
    use: '화면, 색상 모드, 꾸미기 (appearance, look)',
    keep: { 'redesign.designSystem.families.shape': 'a real shape: the corners and edges of the interface' }
  },
  // Decided in 0.4.19, after the review of the 0.4.18 glossary. 도구 집합 was the word from 0.4.15 to 0.4.18.
  { word: /도구 ?집합/, use: '도구 모음 (a toolset)' },
  { word: /마운트/, use: '실행 환경에 연결된 폴더 (folders mounted into a container)' },
  // Replaced in 0.4.20: names of places and controls that no interface of Hermes has (docs/TRANSLATING.md).
  { word: /이 에이전트 백업/, use: 'Hermes 전체 백업 (the backup holds every agent, not one)' },
  { word: /에이전트 디렉터리/, use: '에이전트 폴더 (the folder of an agent)' },
  // Replaced in 0.4.22, after the full LQA audit of the catalog and desktop/plugin.js.
  { word: /아름답게 꾸미기/, use: '배경 그림 (Background artwork, shared between onboarding and Settings → Appearance)' },
  { word: /설치 명세/, use: '설치 정보 (installer manifest)' },
  { word: /이 변경을/, use: '요금제를 이렇게 변경, 이 변경 사항은 (avoid literal "this change")' },
  { word: /(?:\{0\}|1)개 (?:단계|파일|도구|항목|메시지|에이전트|루틴|서버|플러그인|스킬|모델)/, use: '단계 {0}개, 파일 {0}개 (noun before counter)' },
  // Never used here, and not to be: other programs say 다운로드.
  { word: /내려 ?받/, use: '다운로드 (download)' }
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
 * An entry without `must` only rules a word out.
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
    name: 'Dismiss is 닫기 for a notice, a card or an error',
    keys: /(^|\.)(dismiss|dismissError|dismissGoal|dismissLoop|importDismiss)$/,
    must: /닫기$/,
    aside: {
      'redesign.discovery.tray.dismiss': 'takes a notification out of the list, see the next rule',
      'redesign.settingsHome.banner.dismiss': 'the button says "Got it"'
    }
  },
  {
    name: 'dismissing an entry of the notification list takes it out for good: 지우기',
    keys: /^redesign\.discovery\.tray\.dismiss(Named|Notification)?$/,
    must: /^알림 지우기/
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
    name: 'the transcription that speech to text makes is 텍스트 변환',
    keys: /^(composer\.transcribing\w*|notifications\.voice\.transcription\w+|settings\.fieldLabels\.stt\.(local\.(language|model)|openai\.streamingModel|streaming|gemini\.mode|echoTranscripts)|settings\.fieldDescriptions\.stt\.(enabled|language|echoTranscripts)|redesign\.agentSettingsLayout\.rows\.stt\.provider\.1|redesign\.agentSettingsEditor\.voiceAdvancedDescription)$/,
    must: /텍스트 변환|텍스트로 변환|변환된 텍스트/,
    never: /음성 인식/
  },
  {
    name: 'reading a reply aloud is 읽어 주기',
    keys: /^(assistant\.thread\.readAloud(Failed|FullResponseHint)?|composer\.(readingAloud|speakReplies|speakingResponse|stopSpeakingReplies)|settings\.config\.desktopReadAloud(Title|Desc)|settings\.field(Labels|Descriptions)\.voice\.autoTts|redesign\.agentSettingsLayout\.rows\.voice\.auto_tts\.\d)$/,
    must: /읽어 [주줍]/
  },
  {
    // Found in 0.4.18. The keys left out here ask the user something, or greet in a talking voice (intro).
    name: 'a reply of the agent is 응답, and only what the user answers is 답변',
    keys: /^(?!assistant\.(approval|catalogInstall|clarify|mcpSetup)\.|firstRun\.|intro\.|notifications\.native\.inputBody$|profiles\.status\.needsInput$|sidebar\.row\.waitingForAnswer$|statusStack\.goalNeedsYou$|updates\.wait\.)/,
    never: /답변/
  },
  {
    name: 'Create is 만들기 (Generate is 생성)',
    keys: /(^|\.)(create|createAction|creating|createFailed|created|createdTitle|failedCreate|createProject|createPr|lowDiskCreating)$/,
    must: /만[드들든]/,
    never: /생성(?!일)/,
    aside: {
      'assistant.tool.cronRow.done.create': 'the row says Set up, 예약함',
      'assistant.tool.cronRow.unnamed.create': 'the row says Set up, 예약함',
      'redesign.library.meta.created': 'a date, 생성일',
      'sidebar.filter.created': 'a date, 생성일'
    }
  },
  {
    name: 'Recommended is 권장 (Featured and Suggested are 추천)',
    keys: /(^|\.)(recommended|sectionRecommended|noRecommendationTitle)$/,
    must: /권장/,
    never: /추천/
  },
  {
    name: 'the last run of a routine is 마지막 실행',
    keys: /^(cron\.(last|lastRunFailed|states\.error|control\.lastCancelled)|redesign\.routines\.(lastRan|banner\.(failed|notDelivered)\.last)|redesign\.agentOverview\.attentionRoutine)$/,
    must: /마지막 실행/
  },
  {
    name: 'where a routine or a webhook delivers to is 전달, not 전송',
    keys: /^(cron\.(deliverLabel|editDesc)|webhooks\.(deliverOnly|disabledBody|fieldDeliver|fieldDeliverOnly))$/,
    must: /전달/,
    never: /전송/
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
  },
  {
    name: 'a subagent route is 라우트',
    keys: /^settings\.model\.subagents\.(directClear|routing\.((add|create|save)Route|saveFailed|deleteConfirm\w+|dialog\w+|modelRoutes\w+|modes\.(model_map|profile_routes)\.label|errors\.duplicate|nameHint|contextHint|daybreak(Hint|NeedsPlugin)|inactive(ModelMap|Profiles)\w*|pluginMissing))$/,
    must: /라우트/,
    never: /경로/
  },
  {
    name: 'inference, where the app tells whether a model answers, is 모델',
    keys: /^(freeTier\.(completedBody|settingUp|stripTitle)|shell\.(gatewayMenu\.(checkingInference|inference\w+)|statusbar\.gatewayUnavailable))$/,
    must: /모델/,
    never: /추론/
  },
  {
    name: 'the to-do list of a chat is 할 일',
    keys: /^(assistant\.tool\.titles\.todo\.(done|pending)|sidebar\.row\.todoProgress|statusStack\.(previousTodos|todos))$/,
    must: /할 일/
  },
  {
    // Found in the code of these screens for 0.4.13: it is the computer that runs Hermes, not the one with the app.
    name: 'a computer that can be another, connected one is not 이 컴퓨터',
    keys: /^(redesign\.(cloudMachines\.errors|machineVersions|overviewActions|routines\.banner)\.\w+|redesign\.(connections\.provider\.disconnectBody|newSession\.blankHint|sshAgentTools\.toggleDesc)|settings\.(vault\.(\w+\.)*\w+|connections\.\w+|gateway\.(auth\w+|probing)|toolsets\.postSetupHint)|shell\.gatewayMenu\.\w+|prompts\.vault\w+|sessionImport\.emptyHelp|firstRun\.guide\.upgradeRequired|profiles\.fleet\.allOnGateway|promptNotices\.desktopCommands\.saveLegacyRefused)$/,
    never: /(?<![가-힣])이 컴퓨터/
  },
  {
    // Found in the code of these screens for 0.4.19 (and boot.failure.webappDescription in 0.4.22): they also describe a connected computer, or the one that serves the web app.
    name: 'a screen that can describe a connected computer says neither 이 컴퓨터 nor 이 기기',
    keys: /^(boot\.failure\.webappDescription$|settings\.localModels\..+|connectorsPage\..+|onboarding\.(localModelsPitch|cliSignIn\.\w+)|settings\.providers\.(signOutLocal|disconnectConfirm)|settings\.backup\..+|settings\.gateway\.(localDesc|webapp\w+)|settings\.connections\.intro|skills\.plugins\.uninstallDesktopConfirmBody|commandCenter\.sharedGatewayRestart\w+|pageDescriptions\.\w+|preview\.reportExport\..+|redesign\.(settingsHome\.rows\.system|settingsPages\.gateway\.thisHost|pageFrame\.agentsDescription|cloudMachines\.(page\.thisDevice|disconnect\w+)))$/,
    never: /(?<![가-힣])이 (컴퓨터|기기)/
  },
  {
    // Found in the code of Hermes 1.0.4 to 1.0.8 for 0.4.19 (docs/UPDATING.md, section 2): the English says it is encrypted.
    name: 'the extra headers of a saved machine are not encrypted',
    keys: /^settings\.connections\.headersDesc$/,
    must: /값은 암호화하지 않고 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다\./,
    least: 1
  },
  {
    // The same check as above. Both sentences are needed: what the setting encrypts, and what it leaves as it is.
    name: 'the encryption setting leaves out the tokens and sign-ins of saved machines',
    keys: /^settings\.gateway\.keychainEncryptionDesc$/,
    must: /켜면 앱의 연결 설정 파일에 저장된 액세스 토큰을 시스템 키체인.+암호화하며.+등록한 컴퓨터의 토큰과 로그인 인증 정보는 이 설정과 관계없이 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다\./,
    least: 1
  },
  {
    name: 'a toolset is 도구 모음',
    keys: /^(catalog\.toolsets\.mostUsed(Blurb)?|redesign\.agentCapability\.tools\.(bannerTitle|onDesc|summary)|redesign\.agentSettingsLayout\.summaries\.tools|settings\.(config\.toolsetsWipeConfirm|fieldLabels\.toolsets|toolsets\.noProvider(s|Options))|skills\.(noToolsetsTitle|toggleToolset|toolset(Disabled|Enabled|sEnabled|sRefreshFailed)))$/,
    must: /도구 모음/
  },
  {
    name: 'the settings page Appearance is 화면',
    keys: /^(settings\.(sections\.appearance|appearance\.title)|commandCenter\.appearance)$/,
    must: /^화면$/
  },
  {
    name: 'the choice of light or dark is 색상 모드',
    keys: /^(assistant\.themePicker\.mode|commandCenter\.changeColorMode|firstRun\.guide\.appearance|redesign\.appearanceTheme\.colorMode\.0|settings\.appearance\.colorMode)$/,
    must: /색상 모드/
  },
  {
    name: 'the menu for the color of a chat, or the color and icon of a project, is 꾸미기',
    keys: /^sidebar\.projects\.menuAppearance$/,
    must: /^꾸미기$/,
    least: 1
  },
  {
    name: 'background artwork is 배경 그림',
    keys: /^(redesign\.appearanceOverview\.artwork(DisabledNote)?$|redesign\.firstTime\.splash\.(style\.line|theme\.artwork\.title)$)/,
    must: /배경 그림/
  },
  {
    name: 'the Disabled state is 꺼짐',
    keys: /(^|\.)(disabled|platformDisabled|pluginDisabled|curatorDisabled|disabledTitle)$/,
    must: /꺼짐|껐|꺼져/,
    aside: { 'connectors.disabled': 'the app words it "Unavailable"' }
  }
];

test('terms: each feature keeps its own word', () => {
  for (const { name, keys, must, never, aside = {}, least = 2 } of FEATURES) {
    const matched = [...strings].filter(([key]) => keys.test(key));
    assert.ok(matched.length >= least, `${name}: the keys were renamed, update the pattern`);
    for (const [key, value] of matched) {
      if (must && !(key in aside)) assert.match(value, must, `${name}: ${key}`);
      if (never) assert.doesNotMatch(value, never, `${name}: ${key}`);
    }
    for (const key of Object.keys(aside)) assert.ok(strings.has(key), `${name}: ${key} is gone, drop it from the list`);
  }
});

const under = (parent, ...keys) => keys.map(key => `${parent}.${key}`);

/**
 * The places a text may send people to, as keys of their names, by the first step of the path: in the new
 * interface, which Hermes shows by default, and in the classic one. docs/TRANSLATING.md has the rule.
 */
const PLACES = {
  new: {
    // The home page of the settings. 모델 is the title of the page behind 모델 및 대체 모델, 도구 및 키 is below 고급.
    설정: [
      ...under('redesign.settingsNavigation', 'about', 'accountPlan', 'gateways', 'models', 'sessions'),
      ...under('settings.nav', 'apiKeys', 'backup', 'keybinds', 'notifications', 'plugins', 'system', 'usage'),
      ...under('settings.sections', 'advanced', 'appearance'),
      'redesign.settingsHome.modelsRowLabel',
      'redesign.agentSettingsEditor.providers'
    ],
    '에이전트 설정': under('redesign.agentOverview', 'actions', 'aiModel', 'askBeforeActing', 'chatApps', 'connectedApps', 'conversationStyle', 'instructions', 'memory', 'nameColor', 'plugins', 'providers', 'routines', 'runtimeLimits', 'skills', 'usage', 'voice', 'websiteLogins', 'workspace').concat('settings.gateway.userDevice.section'),
    'Hermes Market': ['skills.tabPlugins', 'skills.tabSkills'],
    연결: ['redesign.connections.page.appsTab', 'sidebar.nav.messaging']
  },
  classic: {
    설정: [
      ...under('settings.sections', 'advanced', 'appearance', 'browser', 'chat', 'memory', 'model', 'safety', 'voice', 'workspace'),
      ...under('settings.nav', 'about', 'apiKeys', 'backup', 'billing', 'gateway', 'keybinds', 'notifications', 'plugins', 'providers', 'sessions', 'vault'),
      'settings.gateway.webAccess.title'
    ],
    기능: ['connectorsPage.title', ...under('skills', 'tabPlugins', 'tabSkills', 'tabToolsets')],
    '명령 센터': under('commandCenter.sections', 'maintenance', 'sessions', 'system', 'usage')
  }
};
const PLACE_NAMES = Object.values(PLACES).flatMap(starts => Object.values(starts).flat()).map(key => strings.get(key));
/** Every name that a page, a button or a switch could have. */
const NAMES = [...strings.values()].filter(value => value.length > 1);
/** What may follow a name in a sentence. 화면 표시에서 does not name the page 화면. */
const NAME_ENDS = /^(?:$|[^ 가-힣]| → | 또는 |(?:에서|에|의|으로|로|을|를|이|가|은|는|와|과)(?:는|도|만)?(?![가-힣]))/;
/** The longest of the `names` that `text` starts with, so that 정보 및 업데이트 does not count as 정보. */
const nameAt = (text, names) =>
  names.filter(name => text.startsWith(name) && NAME_ENDS.test(text.slice(name.length))).sort((a, b) => b.length - a.length)[0];

/** Texts with an arrow that is no path: the order in which a piece of work is done. */
const NO_PATHS = new Set(['intro.stock.technical']);

/** What is wrong with the paths in `text` (설정 → 시스템), if anything. */
function wrongPlaces(text) {
  const wrong = /\S [›▸>] \S/.test(text) ? ['a path is written with →'] : [];
  const paths = (part, places) => {
    let arrows = part.split('→').length - 1;
    for (const { 0: match, 1: start, index } of part.matchAll(/(?<![가-힣]|저장된 )((?:에이전트 )?설정|기능|연결|명령 센터|Hermes Market) → /g)) {
      let rest = part.slice(index + match.length);
      const page = nameAt(rest, PLACE_NAMES);
      const has = where => (PLACES[where][start] ?? []).some(key => strings.get(key) === page);
      if (!has(places)) wrong.push(`the ${places} interface has no ${start} → ${rest}`);
      arrows -= 1;
      // The steps after the page: only whether something has that name, not where it is.
      let step = page;
      while (step && rest.slice(step.length).startsWith(' → ')) {
        rest = rest.slice(step.length + 3);
        step = nameAt(rest, NAMES);
        arrows -= 1;
        if (!step) wrong.push(`nothing is called ${rest}`);
      }
      // Where the classic interface has another place, it stands in brackets behind this one, before the next path or sentence.
      if (places === 'new' && step && !has('classic') && !/^[^.→]*\(…\)/.test(rest.slice(step.length))) {
        wrong.push(`the classic interface has ${start} → ${page} elsewhere: (기존 인터페이스: …)`);
      }
    }
    if (arrows > 0) wrong.push(`→ behind something that is no page: ${part}`);
  };
  const classic = [];
  const rest = text
    // The settings of the operating system and of a browser are not looked at.
    .replace(/(시스템|Windows|macOS|브라우저) 설정 → [^.]*/g, '')
    // Not a path: from one value to another (v{0} → v{1}), and the arrow at the end of a link.
    .replace(/\{\d\} → v?\{\d\}| →$/g, '')
    .replace(/\(기존 인터페이스: ([^()]*)\)/g, (_, place) => (classic.push(place), '(…)'));
  paths(rest, 'new');
  classic.forEach(place => paths(place, 'classic'));
  return wrong;
}

test('terms: a text that sends people to a page names one that exists', () => {
  assert.ok(PLACE_NAMES.every(Boolean), 'a page was renamed, update PLACES');
  let texts = 0;
  const wrong = [];
  for (const [key, value] of strings) {
    if (NO_PATHS.has(key)) continue;
    if (/[가-힣] → [가-힣]/.test(value)) texts += 1;
    // Most texts of redesign.… are seen in the new interface only. Those of the machines and of the voice settings are drawn in both.
    const newOnly = /^redesign\.(?!cloudMachines\.|sshAgentTools\.|voiceKinds\.|agentSettingsEditor\.stt)/.test(key);
    const found = wrongPlaces(value).filter(what => !newOnly || !what.includes('기존 인터페이스'));
    wrong.push(...found.map(what => `${key}: ${what}`));
  }
  assert.deepEqual(wrong, []);
  assert.ok(texts >= 25, `only ${texts} texts with a path found`);
  // Texts that 0.4.20 corrected, and places that do not exist.
  for (const old of ['기능 → MCP에서 다시 켤 수 있습니다.', '설정 → 메시징에서 시작하세요.', '설정 → 음성에서 선택하세요.', '설정 → 안전 → 승인 시간 제한에서 늘리세요.', '설정 > 음성을 확인하세요.', '기능 → 플러그인에서 다시 켜세요.', '설정 → 화면 표시에서 바꾸세요.', '설정 → 시스템 → 없는 곳(기존 인터페이스: 설정 → 컴퓨터)에서 바꾸세요.', '프로필 → 메시징에서 시작하세요.', '설정→시스템에서 바꾸세요.', '설정 → 시스템(기존 인터페이스: 명령 센터 → 시스템) 또는 설정 → 사용량에서 확인하세요.']) {
    assert.notDeepEqual(wrongPlaces(old), [], old);
  }
  for (const right of ["'연결' 페이지(기존 인터페이스: 기능 → 커넥터)에서 켜세요.", '에이전트 설정 → 음성(기존 인터페이스: 설정 → 음성)에서 선택하세요.', '설정 → 컴퓨터에서 다시 로그인하세요.', '시스템 설정 → 개인정보 보호 및 보안에서 허용하세요.', '브라우저 설정 → 사이트 권한에서 허용하세요.', '설정 → 컴퓨터(기존 인터페이스: 설정 → 컴퓨터 → 저장된 연결 → 컴퓨터 추가)에서 추가하세요.', 'Hermes Market → 플러그인의 메뉴에서 불러오세요(기존 인터페이스: 기능 → 플러그인에서 다시 검색).', '업데이트 있음(v{0} → v{1})', '모든 로그 보기 →']) {
    assert.deepEqual(wrongPlaces(right), [], right);
  }
});

/** Names in quotes that are not in the pack: pages of the operating system. */
const NAMES_ELSEWHERE = new Set(['개인정보 보호 및 보안']);

test('terms: a button or page named in quotes has that name in the pack', () => {
  let names = 0;
  const wrong = [];
  for (const [key, value] of strings) {
    for (const [, name] of value.matchAll(/'([^']*)'/g)) {
      if (!/[가-힣]/.test(name) || name.includes('{') || NAMES_ELSEWHERE.has(name)) continue;
      names += 1;
      // '로컬 실행' stands for the row 로컬 실행 · 무료, 비공개, and '구독 먼저…' for a longer choice.
      const start = name.replace(/…$/, '');
      if (!NAMES.some(label => label === name || (label.startsWith(start) && /^[ ,·…(]/.test(label.slice(start.length))))) wrong.push(`${key}: '${name}'`);
    }
  }
  assert.deepEqual(wrong, []);
  assert.ok(names >= 50, `only ${names} names in quotes found`);
});

/** The show button of each pair whose names do not say so ("show" and "hide" in the same place do). */
const SHOW_OF = {
  'assistant.thread.errorHideDetails': 'assistant.thread.errorDetails',
  'boot.failure.hideRecentLogs': 'boot.failure.showRecentLogs',
  'redesign.settingsPages.archiveChats.hide': 'redesign.settingsPages.archiveChats.view'
};
/** Pairs that keep 보기: the button opens something, and the other one only closes the notice about it. */
const OPENS = new Set(['notifications.hide']);

test('terms: the button that shows what 숨기기 hides says 표시', () => {
  let pairs = 0;
  for (const [hide, value] of strings) {
    const show = SHOW_OF[hide] ?? hide.replace(/(^|\.)hide(?=[A-Z]|$)/, '$1show');
    if (show === hide || !strings.has(show) || OPENS.has(hide)) continue;
    pairs += 1;
    assert.match(value, /숨기기/, hide);
    assert.match(strings.get(show), /표시/, show);
  }
  assert.ok(pairs >= 20, `only ${pairs} pairs: the keys were renamed, update the pattern`);
  for (const key of Object.keys(SHOW_OF)) assert.ok(strings.has(key), `${key} is gone, drop it from the list`);
});
