# Changelog

Changes to hermes-lang-ko-plus by version, newest first. Installation and usage are in the [README](README.en.md).

한국어: [CHANGELOG.md](CHANGELOG.md)

## 0.4.27 (2026-12-29)

Closed the space in `statusStack.goalBlocked` and `docs/TRANSLATING.md` (`목표 진행 불가` → `목표 진행불가`).

**Changed**

- `statusStack.goalBlocked`: `목표 진행 불가` → `목표 진행불가`
- `docs/TRANSLATING.md`: updated `목표 진행 불가` → `목표 진행불가` in the tone table.

**Checked**

- All checks passed: `node --test` (58/58), `node tools/check.mjs` (0 missing against `v1.1.2` and `0ed9bc2`), `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left), `node tools/upstream.mjs` (`Other values` 0/0, slash commands 0/55, `wrong` 0/0), and `hermes plugins validate .` (`safe`).

**Not checked**

- This edited string was verified against the English source, the language registry, and automated tests rather than re-rendered on screen.
- Not tested on macOS or Linux.

## 0.4.26 (2026-12-29)

Attached byte/capacity units to numbers and placeholders across 7 strings, updated `statusStack.goalBlocked` to `목표 진행 불가` to match the Goal judge's semantics, and documented both rules in `docs/TRANSLATING.md`.

**Changed**

- **Byte/capacity unit spacing (7)**: attached units in `16KiB` (`agents.transcriptTruncated`), `16MB` (`commandCenter.generatePet.referenceImageTooLarge`), `512KB` (`commandCenter.maintenance.debugShareConfirmDesc`, `sendDiagnostics.privacyNotice`), `{1}MB` (`redesign.lightTools.offer`), `256MB` (`settings.config.attachmentSizeDesc`), and `32KB` (`settings.mcp.deepLinkErrorTooLarge`). This matches Korean orthography (allowing units directly after Arabic numerals), Korean UI conventions (Microsoft, Naver, Kakao, Toss), `docs/UPDATING.md` (`130MB`), and the other numeric symbol units in the pack (`%`, `ms`, `×`, `일`, `분`, `초`, `시간`, `턴`, `회`). Korean quantifier phrasing (`수백 MB`) and loanword noun units (`{0} 토큰`) remain spaced.
- **Goal status label (1)**: changed `statusStack.goalBlocked` from `목표 차단됨` to `목표 진행 불가`. In Hermes (`hermes_cli/goals/manager.py`, `goal-display-state.ts`), `blocked` means the auxiliary judge ruled the goal unachievable as stated (`judged unachievable`), not blocked by an external policy or firewall. The wording pairs with `목표 진행 중` (`statusStack.goalActive`) and `미리보기 불가`.
- **Translation rules (`docs/TRANSLATING.md`)**: added rules for numeric unit symbols and `목표 진행 불가`.

**Checked**

- Verified upstream Goal judge and badge logic (`hermes_cli/goals/manager.py`, `goal-display-state.ts`, `session-control-goal.tsx`) and English source strings.
- All checks passed: `node --test` (58/58), `node tools/check.mjs` (0 missing against `v1.1.2` and `0ed9bc2`), `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left), `node tools/upstream.mjs` (`Other values` 0/0, slash commands 0/55, `wrong` 0/0), and `hermes plugins validate .` (`safe`).

**Not checked**

- These edited strings were verified against upstream code, English source, the language registry, and automated tests rather than re-rendered on screen.
- Not tested on macOS or Linux.

## 0.4.25 (2026-12-29)

Korean LQA polish across line breaking, particles, terminology, punctuation, and natural Korean phrasing: updated 41 strings and 3 rules in `tools/nbsp.mjs`. Review and edits were done with AI (Gemini Neon High).

**Changed**

- **Line breaking (`tools/nbsp.mjs`) and byte-unit spacing**:
  - Added no-break-space rules for `{0} 전`, quantity + `더` (e.g. `에이전트 {0}개 더`), and `약` before a number or placeholder (`약 5분`, `약 {0} 토큰`).
  - Unified 6 tight byte units (`16MB`, `512KB`, `256MB`, `32KB`, `{1}MB`) to spaced form (`16 MB`, `512 KB`, `256 MB`, `32 KB`, `{1} MB`) to match `agents.transcriptTruncated` (`16 KiB`) and `tools/nbsp.mjs`.
- **Particle fix (1)**: changed `` `hermes config edit`로 `` to `` `hermes config edit`으로 `` in `promptNotices.desktopCommands.configFooter`.
- **Terminology, tone, punctuation & accuracy (11)**:
  - `settings.model.moaEnabled`: `사용` → `켜짐`.
  - `assistant.mcpSetup.reloadFailed`: `다음 대화에 적용됩니다.` → `새 대화부터 적용됩니다.`
  - `statusStack.goalBlocked`: `목표 진행 불가` → `목표 차단됨` to match sibling `statusStack.goal*` status labels.
  - Removed trailing periods from 5 single-sentence toasts/errors (`settings.appearance.pet.turnOffFailed`, `turnOnFailed`, `commandCenter.pets.adoptFailed`, `commandCenter.gatewayRestartFailed`, `redesign.routines.deleted`).
  - Tightened `settings.backup.undoneHelp` to match the English meaning accurately; clarified `settings.billing.state.autoRefill.distinctCardCaption`; unified `/btw` wording (`곁가지 질문` → `보조 질문`).
- **Long-sentence splitting & natural phrasing (25, incl. 2 byte-unit keys)**:
  - Split 5 overly long run-on sentences (120–148 chars) in diagnostics, voice-mode, and relay-link descriptions and simplified `음성 계층에` → `음성에`.
  - Replaced stiff translationese (`~하기 위해`, `~에 대해`, `~을 통해`) across 17 strings and tightened 4 recently added strings (`assistant.approval.alreadyAnswered`, `permanentUnconfirmed`, `assistant.clarify.alreadyClosed`, `settings.gateway.webAccess.lanMoved`).

**Checked**

- All checks passed: `node --test` (58/58, including new line-break tests), `node tools/check.mjs` (0 missing against `v1.1.2` and `0ed9bc2`), `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left), `node tools/upstream.mjs` (`Other values` 0/0, slash commands 0/55, `wrong` 0/0), and `hermes plugins validate .` (`safe`).

**Not checked**

- These edited conditional and next-version (`0ed9bc2`) strings were verified against English source, UI code, the language registry, and automated tests rather than re-rendered on screen.
- Not tested on macOS or Linux.

## 0.4.24 (2026-12-29)

Matched to Hermes 1.1.2: translated 34 new strings from v1.1.2 and 55 new strings from the next Hermes version (`0ed9bc2`; 54 in YAML, 1 in `desktop/plugin.js`), and reviewed 5 strings whose English changed (updating 3). Translation and review were done with AI (Gemini Neon High).

**Changed**

- **Hermes 1.1.2 new strings (34) and reworded strings reviewed (2)**:
  - File version history dialog (`preview.versionHistory.*`, 32): compare, restore, conflict, unsaved, sandbox, unsupported, and checkpoints-off notices. `disabledBody` gives the real navigation path: `에이전트 설정 → 실행 전에 묻기 → 체크포인트(기존 인터페이스: 설정 → 안전 → 체크포인트)`.
  - Remote gateway sign-in switch buttons (2): `settings.gateway.signInInstead` (`대신 로그인하기`) and `settings.gateway.useTokenInstead` (`대신 세션 토큰 사용`).
  - Reviewed `fileMenu.revealExplorer` and `fileMenu.revealFinder` (`Reveal in …` → `Show in …`); existing Korean (`파일 탐색기에서 보기`, `Finder에서 보기`) already matches and stays as-is.
- **Next Hermes version (`0ed9bc2`) new strings (55: 54 YAML, 1 script)**:
  - `desktop/plugin.js` (1): added `statusStack.coding.revertAllCount` as a function to branch properly when `newFolders > 0`.
  - YAML (54): subagent steer/stop/unconfirmed notices (`agents.*`), approval/clarify closed notices (`assistant.approval.*`, `assistant.clarify.*`), missing AI provider error (`assistant.thread.errorProviderMissing.*`), blocked tool action (`assistant.tool.actions.blocked`), remote machine signed-out/updating (`boot.errors.*`, `redesign.machineVersions.*`, `settings.connections.updateSkippedRunningWork`), preparing plugins placeholder & unsaved queue warning (`composer.*`), remote machine onboarding (`onboarding.runOnMachine`), preview draft discard dialog (`previewDraft.*`), hidden rare settings note (`redesign.rareFields.*`), routine failure dismiss (`redesign.routines.actions.*`), live voice engine & billing descriptions (`redesign.voiceKinds.*`), web-access LAN address moved warning (`settings.gateway.webAccess.lanMoved*`), MCP keep sign-in / signed-out (`settings.mcp.*`), sign-in check failed (`settings.providers.signInCheckFailed`), chat pin/unpin failed (`sidebar.row.*`), review list truncation / turn diff / repo switcher / new-folder revert confirm (`statusStack.coding.*`), subagent roster delay (`statusStack.rosterDelayed`), and update-wait work kinds / Windows app update notice (`updates.wait.*`).
- **Next Hermes version (`0ed9bc2`) reworded strings updated (3)**:
  - `commandCenter.sectionEntries.usage.detail`: `토큰, 비용 및 스킬 활동` → `토큰 및 스킬 활동`
  - `connectorsPage.card.reason.serverError`: `서버가 연결을 거부했습니다.` → `Hermes가 이 서버에 연결하지 못했습니다.`
  - `inbox.emptyDesc`: removed `이 에이전트의` to match `routines` instead of `this agent's routines`.

**Checked**

- Opened Hermes 1.1.2's web interface (`hermes webapp`) in a test `HERMES_HOME` on Windows 11: verified Korean UI load, Desktop half toggle (`한국어 언어 팩 (hermes-lang-ko-plus)`) turned on, Settings home sections, `에이전트 → Hermes → 실행 전에 묻기 → 설정 더 보기 → 안전 및 승인 → 체크포인트` / `파일 체크포인트` / `체크포인트 한도`, and 0 browser console errors.
- Checked UI source code for all new/changed keys plus the 4 recurring upstream checks (`gateway-connections-store.ts`, menu navigation files, `type.css`, built-in plugins i18n — `plugins.*` count 0, `plugin-i18n.ts` unchanged).
- All checks passed: `node --test`, `node tools/check.mjs` (0 missing against both `v1.1.2` and `0ed9bc2`), `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left), `node tools/upstream.mjs` (`Other values` 0, slash commands 0/55 missing, `wrong` 0 — 7,854 registered in `1.1.2`, 7,904 in `0ed9bc2`), and `hermes plugins validate .` (`safe`).

**Not checked**

- The file version history dialog, file-tree explorer menu, remote sign-in toggle buttons, and the 55 new / 3 changed strings of the next version (`0ed9bc2`) were verified in code and through the language registry rather than rendered on screen.
- The next Hermes version may still change before release.
- Not tested on macOS or Linux.

## 0.4.23 (2026-12-27)

Unified 6 status labels that used `~안 됨` beside `설정되지 않음` on the same screens to `~되지 않음`, and aligned spacing in 1 MCP token cost label. The review and corrections were done with AI (Gemini Neon High).

**Changed**

- **6 status labels unified (`~안 됨` → `~되지 않음`)**:
  - Agent → Voice (`composer.voiceAccessNotSignedIn`, `composer.voiceAccessKeyMissing`): `{0} 로그인: 연결되지 않음`, `{0} API 키: 추가되지 않음`
  - Routines (`redesign.routines.notRunYet`): `아직 실행되지 않음`
  - Subagent routing (`settings.model.subagents.routing.blockedPill`): `실행되지 않음`
  - Machine menu (`shell.gatewayMenu.inferenceNotReady`): `모델 준비되지 않음`
  - Plugin server state (`skills.plugins.serverStates.app_not_running`): `앱 실행되지 않음`
- **Token spacing aligned (1)**: `settings.mcp.costTokens` changed from `호출당 약 {0}토큰` to `호출당 약 {0} 토큰` to match `{0} 토큰` across the pack.
- **Automated term guard strengthened**: expanded the `RETIRED` pattern in `tests/terms.test.mjs` to guard `(?:설정|추가|연결|실행|준비) 안 됨`.

**Checked**

- Visually verified `ChatGPT 로그인: 연결되지 않음` and `OpenAI API 키: 추가되지 않음` directly beneath `GPT-Live 설정되지 않음` on Agent → Voice in Hermes 1.1.1 `hermes webapp` (Microsoft Edge on Windows 11, isolated `HERMES_HOME`), with 0 console errors.
- `node --test` (all 58 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left to handle) and `hermes plugins validate .` (security scan `safe`) all pass.

**Not checked**

- The other 5 conditional strings outside Agent → Voice were verified in code and via automated checks rather than visually on screen.
- Nothing was run on a Mac or on Linux.

## 0.4.22 (2026-12-27)

Matched to Hermes 1.1.1 and audited the entire catalog (7,827 strings) and `desktop/plugin.js` (118 entries): 56 existing strings are corrected (53 in the YAML, 3 in `desktop/plugin.js`) for literal wording, context mismatches and terminology consistency. 42 new strings and 2 changed strings of the next Hermes version are also translated ahead of its release. The audit and translations were done with AI (Gemini Neon High).

**Changed**

- **Background artwork heading in Settings and first-run setup (1)**: `redesign.firstTime.splash.theme.artwork.title` ("Make it beautiful") changed from "아름답게 꾸미기" to "배경 그림" to match the pack's existing wording for background artwork.
- **8 strings that did not match the real UI context or behavior**:
  - `boot.failure.webappDescription` now names the computer running Hermes instead of "이 컴퓨터" (this computer), which is wrong when opened from a phone or another device.
  - `settings.gateway.userDevice.description` removes the singular demonstrative "이" to match the plural "remote and Cloud agents".
  - `connectorsPage.tools.offTitle` and `offBody` say "연결" (connection) instead of "서버" (server), as they appear for hosted apps as well as MCP servers.
  - `connectorsPage.accounts.removeTitle` now formats the app and account label as `{0}({1}) 계정을 제거할까요?`.
  - `redesign.cloudMachines.disconnectConfirmDesc` and `disconnectHandSavedDesc` now match the page's label `'현재 컴퓨터'` instead of "로컬 컴퓨터".
  - `assistant.thread.work.checking` changed from "진행 중" to "확인 중".
- **9 strings aligned with the glossary, tone and retired-word rules**:
  - `cron.promptPlaceholder` changed from casual speech ("보내줘…") to polite form ("보내 주세요…").
  - `notifications.native.inputBody` changed from "응답" (AI reply) to "답변" (user answer).
  - `desktop.steerAttachmentsIgnoredBody` removes the English parenthetical "(steer)" and replaces "턴" with "현재 응답".
  - `redesign.agentSettingsEditor.generalPage.deleteDescription` uses "삭제합니다" (Delete) instead of "제거합니다" (Remove).
  - Three remaining inflections of the retired verb "마치-" (`settings.toolsets.terminalBackend.needsSetupConfirmDescription*`, `updates.applyingBodyAppInstaller`) changed to "완료할"/"완료합니다", and `tests/terms.test.mjs` now guards those forms too.
  - `redesign.lightSetup.returnHelp` uses "Nous Portal" to match its sibling string, and `settings.appearance.themeProfileNote` adds the noun "에이전트" after `{0}`.
- **38 strings polished for natural Korean wording and punctuation (35 in YAML, 3 in `desktop/plugin.js`)**:
  - Unified four step-failure labels (`assistant.tool.failed*`, `recovered*`) to the pack's `단계 {0}개` word order, and refined `redesign.lightSetup.gateway` ("Hermes 연결 URL"), `redesign.firstTime.held.title`, `redesign.agentOverview.whoItIs`, `settings.notifications.kinds.approval.description`, and `settings.billing.plan.cannotChange`/`notScheduleable`.
  - Updated `desktop/plugin.js`: `connectorsPage.tools.conflictBody` ("다른 사람이"), `settings.backup.pitchPoints[1]`, and removed the trailing full stop from `commandCenter.pets.toggleFailed`.
  - Polished 25 additional strings (`assistant.tool.memoryWriteNoted`, `delegateDone`, diff wording `변경 내용`, `첨부 항목`, `설치 정보`, `전달할`, `비상`, trailing full stops on three single-sentence toasts, and consistent quoting).
- **42 new strings and 2 changed strings of the next Hermes version (`03425d7`)**:
  - Translated the pending memory review dialog (34), file edit approval (2), incompatible saved-state boot recovery (3), image attachment limit (1), non-UTF-8 file preview notice (1), and desktop plugin half update failure (1).
  - Updated the two usage statistics disclosures (`redesign.usageStats.dialog.sending`, `sharedMetrics.collectedNames`) with the feature-tests notice added on `main`.

**Checked**

- Verified every changed string and all 42 new / 2 changed next-version strings against the actual UI code (`.tsx`/`.ts`) of Hermes 1.1.1 and development `main` (`03425d7`).
- Visually verified key updated screens in Hermes 1.1.1 `hermes webapp` (Microsoft Edge on Windows 11, isolated `HERMES_HOME`, with the Desktop half switch turned on): Settings → Appearance (`배경 그림`, artwork name `비상`), Agent overview (`에이전트 기본 정보`), Settings → Notifications (`승인이나 거부를 기다리는 명령이 있습니다.`), Settings → Backup & Migrate (`모바일 앱에서도 그대로: 휴대폰에서도 같은 에이전트로 지난 대화를 이어갈 수 있습니다.` from `desktop/plugin.js`), `word-break: keep-all`, Malgun Gothic small labels (`--portal-font-signal`), and 0 console errors.
- `node --test` (all tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check`, `node tools/new-strings.mjs compare` (nothing left to handle) and `hermes plugins validate .` (security scan `safe`) all pass.
- Loaded through the language registration code of Hermes 1.1.1 and `main` (`03425d7`) with 0 wrong entries (7,778 shown in Korean in 1.1.1; 7,820 in `main`).

**Not checked**

- Conditional modified strings outside the screens opened above (error notices, confirmation dialogs) and the 42 new / 2 changed next-version (`03425d7`) strings were verified in source code and via automated checks rather than visually on screen.
- Next-version strings and screens may still change before the next Hermes release.
- Nothing was run on a Mac or on Linux.

## 0.4.21 (2026-12-25)

Matched to Hermes 1.1.0. The 79 new strings that 1.1.0 still showed in English are translated, and 15 strings are corrected that were wrong or sounded unnatural. 55 strings of the next Hermes version are translated ahead of its release. In Hermes 1.0.8 and earlier only 18 strings look different: those 15, and 3 whose English changes in the next version. The translation and the review were done with AI (Claude).

**Changed**

- **79 new strings of Hermes 1.1.0**
  - The card that asks for approval before the agent creates or changes a routine, and its notification (19)
  - The record of routine work that stays in the chat (16): scheduled, changed, paused, resumed, deleted
  - The first screen and the sign-in of Hermes Light, and the download of the tools it needs to run commands and use apps (38): Hermes Light is a small app that only connects to a Hermes running elsewhere. It is in the source of 1.1.0 but not among the released apps yet.
  - Others (6): the mark on messages that were queued automatically, the description of the default model during setup, the notice at routines that an external scheduler runs
- **55 new strings of the next version**: they appear once Hermes is updated, without installing the pack again.
  - The prompt cache in the status bar and the explanation of cache misses that opens from it (35): the cause of the last miss, the tokens read and written, how many rebuilds were expected and how many misses were not
  - The settings for the browser, and the profile in it, from which the agent borrows sign-ins (16)
  - The progress of a task that was handed to several subagents (4)
- **3 strings whose English changes in the next version**: "기본 브라우저" (default browser) is now "브라우저" (browser) in the description of the browser profile setting, in the notice after it is switched on and in the dialog that first offers it. The next version lets you choose another browser than the default one, and the new wording is also true in 1.1.0 and earlier.
- **15 strings that were wrong or sounded unnatural**: names and numbers that Hermes fills in are examples.

| Where | Before | After |
| --- | --- | --- |
| The line under 'AI 제공업체 및 키' (AI providers & keys) on an agent's page: each agent can have its own accounts and keys | 모든 에이전트가 함께 사용 | 이 에이전트가 사용하는 계정과 키 |
| Messaging, the allowed Telegram user IDs: without them strangers only get a pairing code | 권장 사항입니다. @userinfobot에서 확인한 숫자 ID를 한 칸에 하나씩 입력하세요. 설정하지 않으면 누구나 봇에 DM을 보낼 수 있습니다. | 권장 사항입니다. @userinfobot에서 확인한 숫자 ID를 한 칸에 하나씩 입력하세요. 설정하지 않으면 모르는 사람이 보낸 메시지에도 봇이 페어링 코드로 답합니다. 승인하기 전에는 그 사람이 봇과 대화할 수 없습니다. |
| The record of a change to the memory (3), which also appears when something is removed | 메모리에 저장함 / 메모리에 저장 중 / 저장 중 | 메모리 업데이트함 / 메모리 업데이트 중 / 업데이트 중 |
| The answer of the `/undo` command: the number counts the replies as well | 메시지 4개를 되돌렸습니다. | 메시지 4개(응답 포함)를 되돌렸습니다. |
| The number on the front notification when there are several | · 이전 알림 2개 | · 다른 알림 2개 |
| The notice after changing the model during a reply | Demo Model 선택은 다음 메시지부터 적용됩니다 | 다음 메시지부터 적용됩니다: Demo Model |
| Settings, keyboard shortcuts: the button of an action without keys | 설정 | 키 지정 |
| The chat timer in the status bar of the classic interface | 포커스 유지 시간 | 이 대화를 연 지 |
| Its tooltip | 이 대화에 포커스가 머문 시간이며, 응답 실행 시간이 아닙니다 | 이 대화를 연 뒤 지난 시간이며, 응답 실행 시간이 아닙니다 |
| The prompt cache in the status bar: it also turns cold when the context is compacted or the model changes, not only when the cache expires | 캐시 만료 | 캐시 없음 |
| Its tooltip | 프롬프트 캐시가 만료되었습니다 — 다음 메시지는 전체 프롬프트를 정상 가격으로 다시 처리합니다 | 재사용할 수 있는 프롬프트 캐시가 없습니다 — 다음 메시지는 전체 프롬프트를 정상 가격으로 다시 처리합니다 |
| The tooltip while the cache is live | 프롬프트 캐시가 오후 3:20까지 유효합니다 — 다음 메시지는 캐시를 재사용하므로 비용이 줄고 더 빨리 시작됩니다 | 프롬프트 캐시가 오후 3:20까지 유효합니다 — 다음 메시지는 캐시를 재사용하므로 비용이 줄고 응답도 더 빨리 시작됩니다 |
| The notice after a local model is deleted (no full stop, like the other notices) | gemma-3-12b를 삭제했습니다. | gemma-3-12b를 삭제했습니다 |

**Checked**

- 73 of the 79 new strings and 13 of the 15 corrected ones were seen on the screens of Hermes 1.1.0. The 73 new ones and 9 of the corrected ones were seen in the browser version (`hermes webapp`) built from the official source (`v1.1.0`, `064c0c9`), in the new and in the classic interface, and 7 of the corrected ones in the app window built from the same source (3 of them in both). The approval card and the records of routines were shown in chats with a test model that gives fixed answers. What the app does not show by itself, such as the screens of Hermes Light, was shown by the interface code that draws it, with test data.
- All 55 new strings of the next version and the 3 whose English changed were seen in the app window built from the code in development (`ce69b19`). The cache figures, the lists of browsers and profiles and a cancelled subagent were test data.
- The way to install by the address of the repository was followed in the app window of 1.1.0 up to the page that reviews the repository. After the pack had been put into its folder by hand, the language was changed to Korean and the Desktop half was switched on.
- What the README says was checked in Hermes 1.0.8 (the menus that differ in the classic interface, when the language changes with the agent, the English hint in the message box right after the start) was looked at again in 1.1.0. All of it still holds.
- `node --test` (all 57 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.1.0, security scan `safe`) all pass.
- No string has a wrong format or placeholder in the language registration code of Hermes 1.0.8, of 1.1.0 and of the code in development (`ce69b19`). The number of strings registered in Korean from the YAML grew from 7,649 to 7,728 in 1.1.0 and is the same as with 0.4.20 in 1.0.8 (7,541). In the code in development it is 7,778.

**Not checked**

- 6 new strings (the 2 notices after the time to approve a routine has run out, the 4 Windows notifications about a routine that waits for approval) and 2 corrected ones ("업데이트 중" in the memory record, the notice after a local model is deleted) were not seen on screen, only checked in the code.
- The strings shown with test data were not seen during a real sign-in or download. Hermes Light itself was not run.
- The install button was not pressed in the app window of 1.1.0, because a test app built from source downloads its own runtime when it installs a plugin.
- Strings and screens can change again before the next version is released.
- The corrected strings were not looked at again in Hermes 1.0.8.
- Nothing was run on a Mac or on Linux.

## 0.4.20 (2026-12-23)

60 strings are corrected, 48 of them because they sent people to a menu or button that is gone or somewhere else, and 1 new string of the next Hermes version is translated ahead of its release. The instructions in the README were compared with what Hermes really does and corrected as well. The review and the corrections were done with AI (Claude).

**Changed**

- **39 strings that named a menu that is gone or somewhere else**: many menus moved with the new interface, but these strings, translated from the English, still named the old places. They now give the place in the new interface first and, where it differs, the place in the classic interface in brackets. Names that Hermes fills in are examples.

| Where | Before | After |
| --- | --- | --- |
| The line in a chat when the time to approve a command has run out | 승인 시간이 초과되어 명령을 실행하지 않았습니다. 에이전트에게 다시 시도하도록 요청하거나 설정 → 안전 → 승인 시간 제한에서 한도를 늘리세요. | 승인 시간이 초과되어 명령을 실행하지 않았습니다. 에이전트에게 다시 시도하도록 요청하거나, 설정에서 “승인 시간 제한”을 검색해 한도를 늘리세요. |
| The card that asks whether an agent may use the computer | 허용하면 이 에이전트가 이 컴퓨터에서 명령을 실행하고, 파일을 편집하며, 앱을 사용할 수 있습니다. 명령 승인은 평소와 똑같이 적용됩니다. '허용 안 함'을 누르면 이 에이전트의 원격 실행이 꺼지며, 에이전트 페이지에서 다시 켤 수 있습니다. | 허용하면 이 에이전트가 이 컴퓨터에서 명령을 실행하고, 파일을 편집하며, 앱을 사용할 수 있습니다. 명령 승인은 평소와 똑같이 적용됩니다. '허용 안 함'을 누르면 이 에이전트의 원격 실행이 꺼지며, 에이전트 페이지(기존 인터페이스: 설정 → 컴퓨터)에서 다시 켤 수 있습니다. |
| What to do when a local model cannot be reached | Hermes Desktop 앱의 로컬 모델 설정에서 런타임이 없으면 '런타임 설치'를, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다. | Hermes Desktop 앱의 설정 → 제공업체 및 키 → 로컬에서 모델 실행(기존 인터페이스: 설정 → 제공업체 → 로컬 모델)에서 런타임이 없으면 설치하고, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다. |
| The answer of the `/profile` command | 에이전트: default. 다른 에이전트로 대화를 시작하려면 /profile &lt;name&gt; 또는 '새 대화' 선택기를 사용하세요. | 에이전트: default. 다른 에이전트와 대화하려면 /profile &lt;name&gt; 명령을 사용하거나 사이드바에서 에이전트를 선택해 새 대화를 시작하세요. |
| When `/handoff` could not pass a chat on | Hermes가 메시징 연결에 접속하지 못했습니다. 설정 → 메시징에서 시작한 다음 전달을 다시 시도하세요. | Hermes가 메시징 연결에 접속하지 못했습니다. 메시징을 시작한 다음 전달을 다시 시도하세요. |
| The tour of the app, at the model picker | 이 컴퓨터에서 로컬 모델을 실행할 수 있습니다(설정 &gt; 제공업체 &gt; 로컬 모델). | 이 컴퓨터에서 로컬 모델을 실행할 수 있습니다. 모델 선택기를 열고 맨 위의 '로컬 실행'을 선택하세요. |
| The window that asks to share usage statistics | 기본값인 경우에도 데스크톱 레이아웃, 사이드바 스타일, 간격 설정이 포함됩니다. 하루에 한 번 임의의 ID와 함께 전송됩니다. 설정에서 언제든 끌 수 있습니다. | 기본값인 경우에도 데스크톱 레이아웃이 포함되며, Hermes 1.0.8보다 새 버전에서는 사이드바 스타일과 간격 설정도 포함됩니다. 하루에 한 번 임의의 ID와 함께 전송됩니다. 설정에서 “안전”을 검색하면 나오는 페이지에서 언제든 끌 수 있습니다. |
| The line below the title of the 연결 (connections) page | 이미 쓰고 있는 앱을 연결하세요. 연결은 계정에 저장되며, 어떤 에이전트가 사용할지는 에이전트 설정에서 선택합니다. | 이미 쓰고 있는 앱을 연결하세요. 연결은 계정에 저장되며, 어떤 에이전트가 사용할지는 앱을 열어 에이전트별로 정합니다. |
| The notice after an MCP server is switched off | Notes MCP를 껐습니다. 기능 → MCP에서 언제든 다시 켤 수 있습니다. | Notes MCP를 껐습니다. '연결' 페이지(기존 인터페이스: 기능 → 커넥터)에서 언제든 다시 켤 수 있습니다. |
| Messaging, when a change needs a restart | 변경 사항을 적용하려면 상태 표시줄에서 Hermes를 다시 시작하세요. | 변경 사항을 적용하려면 설정 → 시스템(기존 인터페이스: 상태 표시줄)에서 Hermes를 다시 시작하세요. |
| Messaging, when it is on but Hermes is stopped | 연결하려면 상태 표시줄에서 Hermes를 시작하세요. | 연결하려면 설정 → 시스템(기존 인터페이스: 상태 표시줄)에서 'Hermes 다시 시작'을 누르세요. |
| The 루틴 (routines) page while it is opening | 에이전트가 일정에 따라 실행하는 작업입니다. 루틴이 하는 일은 해당 에이전트의 설정에서 바꿉니다. | 에이전트가 일정에 따라 실행하는 작업입니다. 루틴은 이 페이지에서 만들고 변경합니다. |
| The notice when speech input cannot be used | 이 에이전트에 사용할 수 있는 음성 인식 제공업체가 없습니다. 설정 → 음성에서 선택하세요. | 이 에이전트에 사용할 수 있는 음성 인식 제공업체가 없습니다. 에이전트 설정 → 음성(기존 인터페이스: 설정 → 음성)에서 선택하세요. |
| When reading an answer aloud failed | ElevenLabs에서 오류가 발생해 응답을 읽어 줄 수 없습니다. 응답은 대화에 그대로 표시됩니다. 설정 &gt; 음성을 확인하세요. | ElevenLabs에서 오류가 발생해 응답을 읽어 줄 수 없습니다. 응답은 대화에 그대로 표시됩니다. 에이전트 설정 → 음성(기존 인터페이스: 설정 → 음성)을 확인하세요. |
| When the provider of the voice refused the key | ElevenLabs에서 키를 거부해 응답을 읽어 줄 수 없습니다. 설정 &gt; 음성에서 수정하세요. | ElevenLabs에서 키를 거부해 응답을 읽어 줄 수 없습니다. 키를 업데이트하거나 에이전트 설정 → 음성(기존 인터페이스: 설정 → 음성)에서 다른 제공업체를 선택하세요. |
| The notice when OpenAI refused the API key | OpenAI에서 API 키를 거부했습니다. 설정 → 도구 및 키에서 키를 업데이트한 후 다시 시도하세요. | OpenAI에서 API 키를 거부했습니다. 설정 → 도구 및 키 또는 제공업체 설정에서 키를 업데이트한 후 다시 시도하세요. |
| The notice when Hermes could not save to its data folder | Hermes가 데이터 폴더에 저장하지 못했습니다. 유지 관리를 열어 확인하고 복구하세요. | Hermes가 데이터 폴더에 저장하지 못했습니다. 설정 → 시스템 → 문제 해결(기존 인터페이스: 명령 센터 → 유지 관리)에서 확인하고 복구하세요. |
| The button of the notices about a failed save or a problem in config.yaml | 유지 관리 열기 | 문제 해결 열기 |
| When the backend is too old to create a project | 프로젝트를 만들려면 Hermes 백엔드를 업데이트하세요(설정 → 업데이트 → 백엔드). 현재 백엔드가 데스크톱 앱보다 오래된 버전입니다. | 프로젝트를 만들려면 설정 → 정보 및 업데이트(기존 인터페이스: 설정 → 정보)에서 Hermes 백엔드를 업데이트하세요. 현재 백엔드가 데스크톱 앱보다 오래된 버전입니다. |
| The window that saves a website login | 저장된 로그인 정보는 설정 → 비밀번호 및 로그인에서 관리하세요. | 저장된 로그인 정보는 에이전트 설정 → 웹사이트 로그인 정보(기존 인터페이스: 설정 → 비밀번호 및 로그인)에서 관리하세요. |
| The window that asks for a verification code | 팁: 설정 → 비밀번호 및 로그인에서 이 로그인 정보에 인증 앱 키를 함께 저장하면 에이전트가 코드를 자동으로 입력합니다. | 팁: 에이전트 설정 → 웹사이트 로그인 정보(기존 인터페이스: 설정 → 비밀번호 및 로그인)에서 이 로그인 정보에 인증 앱 키를 함께 저장하면 에이전트가 코드를 자동으로 입력합니다. |
| Settings → 시스템 (system), memory data, the built-in memory | MEMORY.md와 USER.md는 외부 제공업체와 별개인 에이전트 자체 메모리입니다. 기본적으로 두 파일 모두 대화에 불러오며, 설정 › 메모리 및 컨텍스트에서 메모리와 사용자 프로필 스위치로 각각 끌 수 있습니다. 제공업체는 이 계층에 더해질 뿐, 대체하지는 않습니다. | MEMORY.md와 USER.md는 외부 제공업체와 별개인 에이전트 자체 메모리입니다. 기본적으로 두 파일 모두 대화에 불러오며, 에이전트 설정 → 메모리(기존 인터페이스: 설정 → 메모리 및 컨텍스트)에서 각각 끌 수 있습니다. 제공업체는 이 계층에 더해질 뿐, 대체하지는 않습니다. |
| The same screen when there is no memory provider | 에이전트는 아래의 내장 계층만 사용합니다. 외부 제공업체를 추가하려면 설정 › 메모리 및 컨텍스트에서 선택하세요. | 에이전트는 아래의 내장 계층만 사용합니다. 외부 제공업체를 추가하려면 에이전트 설정 → 메모리 → 설정 더 보기(기존 인터페이스: 설정 → 메모리 및 컨텍스트)에서 선택하세요. |
| Settings → 백업 및 이전 (backup and move), 'Hermes Cloud에 로그인' (sign in) | 설정 ▸ 제공업체에서 Nous Portal에 로그인한 뒤 여기로 돌아오세요. | 제공업체 설정에서 Nous Portal에 로그인한 뒤 여기로 돌아오세요. |
| Before an agent is copied to Hermes Cloud | 메시징 봇(Telegram, Discord 등)은 꺼진 상태로, 루틴은 일시 중지된 상태로 My Cloud에 복사되므로 지금 쓰는 봇이 계속 응답합니다. 준비되면 메시징 페이지에서 전환하세요. 로그인은 해당 환경에서 다시 해야 할 수 있습니다. | 메시징 봇(Telegram, Discord 등)은 꺼진 상태로, 루틴은 일시 중지된 상태로 My Cloud에 복사되므로 지금 쓰는 봇이 계속 응답합니다. 준비되면 연결 → 메시징(기존 인터페이스: 메시징)에서 전환하세요. 로그인 정보는 함께 복사되지 않으므로 해당 환경에서 다시 로그인하세요. |
| After an agent was copied to Hermes Cloud | Telegram 봇은 My Cloud에 꺼진 상태로 복사되었습니다. 준비되면 메시징 페이지에서 전환하세요. 여기서는 끄고 해당 환경에서 켜면 됩니다. | Telegram 봇은 My Cloud에 꺼진 상태로 복사되었습니다. 준비되면 연결 → 메시징(기존 인터페이스: 메시징)에서 전환하세요. 여기서는 끄고 해당 환경에서 켜면 됩니다. |
| The Hermes Cloud notice while adding a computer | Hermes Cloud 컴퓨터는 자동으로 저장되며 이 페이지의 Hermes Cloud 아래에 표시됩니다. | Hermes Cloud 컴퓨터는 자동으로 저장되며 이 페이지의 컴퓨터 목록에 표시됩니다. |
| The account menu above the Hermes Cloud computers | Hermes가 모델에 사용하는 계정입니다. 로그아웃은 모델 설정에서 하세요. | Hermes가 모델에 사용하는 계정입니다. 로그아웃은 제공업체 설정에서 하세요. |
| The page of managed updates without an SSH connection | 여기서 업데이트를 관리하려면 저장된 연결에 SSH 연결을 추가하세요. | 여기서 업데이트를 관리하려면 설정 → 컴퓨터(기존 인터페이스: 설정 → 컴퓨터 → 저장된 연결)에서 SSH 연결을 추가하세요. |
| Billing, when the session was signed out | 세션이 로그아웃되었습니다. 설정 → 컴퓨터에서 다시 로그인하세요. | 세션이 로그아웃되었습니다. 제공업체 설정에서 Nous 계정에 다시 로그인하세요. |
| Billing, when remote spending was stopped | 관리자가 이 터미널의 원격 지출을 중지했습니다. 설정 → 컴퓨터에서 다시 연결하여 이 기기의 권한을 다시 허용하세요. | 관리자가 이 터미널의 원격 지출을 중지했습니다. 다시 허용하려면 제공업체 설정에서 Nous 계정에 다시 로그인하세요. |
| The settings of subagents, when Advanced Delegation cannot be installed | Advanced Delegation이 아직 플러그인 카탈로그에 없습니다. 기능 › 플러그인에서 설치하세요. | Advanced Delegation이 아직 플러그인 카탈로그에 없습니다. Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 'Git에서 설치'로 설치하세요. |
| The settings of subagents, when there is no other agent to run them as | 아직 다른 에이전트가 없습니다. 에이전트 바에서 만들어 보세요. | 아직 다른 에이전트가 없습니다. '에이전트' 페이지(기존 인터페이스: 에이전트 바)에서 만들어 보세요. |
| When Hermes cannot tell whether a plugin was installed | Hermes가 설치 결과 대기를 중단했지만 플러그인은 아직 설치 중일 수 있습니다. 설치를 다시 시도하기 전에 이 창을 닫고 플러그인에서 '다시 검색'을 실행하세요. | Hermes가 설치 결과 대기를 중단했지만 플러그인은 아직 설치 중일 수 있습니다. 설치를 다시 시도하기 전에 이 창을 닫고, Hermes Market → 플러그인의 '플러그인 옵션'에서 '로컬 플러그인 다시 불러오기'(기존 인터페이스: 기능 → 플러그인에서 '다시 검색')를 실행하세요. |
| The tip of a plugin whose desktop part is not copied yet | 이 패키지의 데스크톱 구성 요소가 아직 앱에 복사되지 않았습니다. '다시 검색'을 누르거나 앱을 다시 시작하세요. | 이 패키지의 데스크톱 구성 요소가 아직 앱에 복사되지 않았습니다. '플러그인 옵션' 메뉴의 '로컬 플러그인 다시 불러오기'(기존 인터페이스: '다시 검색' 버튼)를 누르거나 앱을 다시 시작하세요. |
| The window that asks whether a plugin may run a script in a page | 이 사이트에만 적용됩니다. 기능 ▸ 플러그인에서 권한을 취소할 수 있습니다. | 이 사이트에만 적용됩니다. Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 권한을 취소할 수 있습니다. |
| The notice when closing a panel has also turned its plugin off | 기능 → 플러그인에서 다시 켜면 패널을 복원할 수 있습니다. | Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 다시 켜면 패널을 복원할 수 있습니다. |
| The settings of a tool, the menu of a stored API key | API 키에서 관리 | 키 설정에서 관리 |
| The settings of the screenshot shortcut (a Mac without the permission) | 화면 기록 권한이 있어야 이 단축키를 사용할 때 Hermes가 맨 앞 앱 창을 캡처할 수 있습니다. 시스템 설정 → 개인정보 보호 및 보안 → 화면 기록에서 Hermes를 허용한 뒤 여기로 돌아와 다시 시도하세요. macOS에서 요청하면 Hermes를 다시 시작하세요. | 화면 기록 권한이 있어야 이 단축키를 사용할 때 Hermes가 맨 앞 앱 창을 캡처할 수 있습니다. 시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹음(macOS 13: 화면 기록)에서 Hermes를 허용한 뒤 여기로 돌아와 다시 시도하세요. macOS에서 요청하면 Hermes를 다시 시작하세요. |

- **9 strings that pointed to the wrong button, switch or setting**: there is no button of that name, or the button or setting is not where the string said.

| Where | Before | After |
| --- | --- | --- |
| When the app cannot start because installed files are missing | Hermes 설치 파일 일부가 없습니다. '설치 복구'를 선택해 복원하세요. | Hermes 설치 파일 일부가 없습니다. 아래에서 '설치 복구' 또는 '앱 다시 설치'를 선택해 복원하세요. |
| First setup, when the Nous service has a problem | Nous 서비스에 일시적인 문제가 생겼습니다. 잠시 후 '다시 시도'를 누르거나, 우선 다른 제공업체를 연결하세요. | Nous 서비스에 일시적인 문제가 생겼습니다. 잠시 후 다시 시도하거나, 우선 다른 제공업체를 연결하세요. |
| First setup, when the Nous service cannot be reached | Hermes가 Nous 서비스에 연결하지 못했습니다. 인터넷 연결을 확인한 뒤 '다시 시도'를 누르세요. 또는 우선 다른 제공업체를 연결하세요. | Hermes가 Nous 서비스에 연결하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도하거나, 우선 다른 제공업체를 연결하세요. |
| Billing, when remote spending has to be allowed | 원격 지출 허용이 필요합니다. 충전을 시작해 허용한 뒤 다시 시도하세요. | 원격 지출 허용이 필요합니다. '인증하고 계속하기'를 눌러 허용한 뒤 다시 시도하세요. |
| The list of tools of an MCP server that is off | 제공되는 도구를 보려면 위의 스위치로 켜세요. | 제공되는 도구를 보려면 서버를 켜세요. |
| The settings of a messaging platform that needs no token | 이 플랫폼은 여기서 토큰을 입력할 필요가 없습니다. 위 설정 가이드를 따른 후 아래에서 켜세요. | 이 플랫폼은 여기서 토큰을 입력할 필요가 없습니다. 위 설정 가이드를 따른 후 플랫폼을 켜세요. |
| The settings of WhatsApp, 'WhatsApp 브리지 켜기' (enable the bridge) | 아래 스위치에서 자동으로 설정됩니다. 필요한 경우에만 변경하세요. | 이 플랫폼을 켜거나 끄면 자동으로 설정됩니다. 필요한 경우에만 변경하세요. |
| Voice settings, the kinds of voice chat (the changed sentence only) | '음성 대화(실시간 아님)' 방식은 말을 텍스트로 바꿔 Hermes에 전달한 뒤 아래 제공업체로 응답을 읽어 줍니다. | '음성 대화(실시간 아님)' 방식은 말을 텍스트로 바꿔 Hermes에 전달한 뒤 음성 합성 제공업체로 응답을 읽어 줍니다. |
| The tip of a plugin whose desktop part this app cannot read | 이 패키지의 데스크톱 구성 요소는 원격 백엔드의 디스크에 있어 이 앱에서 읽을 수 없습니다. 여기서 사용하려면 패키지의 저장소 URL로 'Git에서 설치'를 실행하고 '데스크톱' 대상을 선택하세요. 그러면 데스크톱 구성 요소가 이 컴퓨터에 클론됩니다. | 이 패키지의 데스크톱 구성 요소는 원격 백엔드의 디스크에 있어 이 앱에서 읽을 수 없습니다. 여기서 사용하려면 Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 패키지의 저장소 URL로 'Git에서 설치'를 실행하세요. 그러면 데스크톱 구성 요소가 이 컴퓨터에 클론됩니다. |

- **11 strings that were wrong or not exact**: the English answer of `/undo` also says that the removed message is in the composer, but in Hermes 1.0.8 the composer stays empty, so that sentence is left out.

| Where | Before | After |
| --- | --- | --- |
| Settings → 백업 및 이전, a title and the same entry in the search (2) | 이 에이전트 백업 | Hermes 전체 백업 |
| The window about usage statistics, what is counted (classic interface) | 기능: 사용한 내장 도구·명령·앱 영역, 변경하거나 끈 설정. 일별 레이아웃: 기존 또는 새 인터페이스, 저장된 사이드바 스타일, 인터페이스 밀도, 대화 목록 밀도(기본값 포함) | 기능: 사용한 내장 도구·명령·앱 영역, 변경하거나 끈 설정. 일별 레이아웃(기본값 포함): 기존 또는 새 인터페이스. Hermes 1.0.8보다 새 버전에서는 저장된 사이드바 스타일, 인터페이스 밀도, 대화 목록 밀도도 포함합니다 |
| Where the backup was saved | 에이전트의 ~/.hermes/backups/hermes-backup.zip에 보관됨 | Hermes를 실행 중인 컴퓨터에 보관됨: ~/.hermes/backups/hermes-backup.zip |
| The answer of the `/undo` command (2) | 메시지 4개를 되돌렸습니다. 제거한 메시지는 입력창에 있습니다. | 메시지 4개를 되돌렸습니다. |
| The notice after `/handoff` without a platform | 대상 선택 | 대화를 전달할 메시징 플랫폼을 선택하세요 |
| Settings → 고급 (advanced), the output limits | 파일 페이지 한도 | 파일 읽기 줄 수 한도 |
| Settings → 알림 (notifications), '입력 필요' (input needed) | 에이전트가 질문했거나 비밀번호 또는 비밀 정보가 필요합니다. | 에이전트가 질문했거나 비밀번호 또는 비밀 값이 필요합니다. |
| The voice settings of an agent, the kinds of voice chat (the changed sentence only) | ChatGPT 또는 xAI 로그인이나 OpenAI, xAI, Gemini 중 한 곳의 API 키가 필요합니다(OpenAI API 키를 쓰면 음성 계층에 분당 $0.05가 청구됩니다). | 유료 이용 권한이 있는 Nous 계정, ChatGPT 또는 xAI 로그인, OpenAI·xAI·Gemini API 키 중 하나가 필요합니다(OpenAI API 키를 쓰면 음성 계층에 분당 $0.05가 청구되고, Nous 계정을 쓰면 크레딧이 초 단위로 차감됩니다). |
| Why a plugin that was copied by hand cannot be installed | 이 에이전트에는 에이전트 구성 요소가 설치되어 있지 않습니다. 이 패키지는 수동으로 복사된 것이라(카탈로그 항목이나 git 원격 저장소 없음) 여기서 설치할 수 없습니다. 폴더를 에이전트 디렉터리에 복사하거나 Git에서 다시 설치하세요. | 이 에이전트에는 에이전트 구성 요소가 설치되어 있지 않습니다. 이 패키지는 수동으로 복사된 것이라(카탈로그 항목이나 git 원격 저장소 없음) 여기서 설치할 수 없습니다. 패키지 폴더를 에이전트 폴더 안의 plugins 폴더에 복사하거나 Git에서 다시 설치하세요. |

- **1 string about a place in the Windows settings**, now with arrows like the others
  - "Windows 설정 &gt; 앱 &gt; 고급 앱 설정 &gt; 앱 실행 별칭에서 Hermes 앱 실행 별칭을 켠 뒤 다시 시도하세요." → "Windows 설정 → 앱 → 고급 앱 설정 → 앱 실행 별칭에서 Hermes 앱 실행 별칭을 켠 뒤 다시 시도하세요."
- **1 new string**: the next Hermes version shows it when an error message is too long.
  - "오류 메시지가 너무 커서 표시할 수 없습니다."
- **The instructions in the [README](README.en.md)**: they were compared with what Hermes really does, and what was wrong or missing is corrected.
  - In the new interface too, the screen turns English when an agent without a language of its own is chosen beside **새 대화** (new chat) or one of its earlier chats is opened. The README said only that Korean stays.
  - In the browser version, the switch of the Desktop half has to be turned on once in each browser.
  - If several agents have the pack, it has to be updated or removed for each of them.
  - When the pack is removed, the language has to be set to English as well, for every agent that is set to Korean. Otherwise the screen can stay Korean even after a restart of the app.
  - In Hermes 0.22.5 and earlier, some error cards show `{0}` instead of the name of the provider.
- **Rules and checks for those who edit the translation** (the documents are in Korean)
  - [docs/TRANSLATING.md](docs/TRANSLATING.md) says how to point to a menu or a button, and [docs/UPDATING.md](docs/UPDATING.md) how to find out whether a new Hermes version has moved a menu.
  - A test fails if the first step of a path written with `→` names a page that does not exist, or if only one place is given where the two interfaces differ. It also fails if a name in single quotes is not a string of the pack.

**Checked**

- All 61 strings were seen on screen. 19 were seen in 1.0.8, the current release (17 in the Hermes Desktop window, 2 in the browser version, `hermes webapp`), and 46 in the screens of the next version, built from Hermes's code in development (`dda97aa`). 4 were seen in both. Most of the 46 are errors and notices that rarely appear, so all but 1 were shown by the interface code that draws them, with test data.
- The menus and buttons that the strings name were checked in the interface code of 1.0.8 and of the next version. The places of the menus were also looked up on screen in both interfaces of 1.0.8, and the instructions to search the settings for “안전” (safety) or “승인 시간 제한” (approval timeout) were followed there.
- `node --test` (all 57 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and of the code in development (`dda97aa`), 0 strings are of a wrong type and 0 have other placeholders. One more string than in 0.4.19 shows in Korean in the code in development, and as many as before in the other versions.

**Not checked**

- The strings shown with test data were not seen while something really failed or an agent was really copied to Hermes Cloud. Those about billing and Hermes Cloud were not seen in a signed-in account either.
- The name and place of the Mac setting that allows capturing the screen were checked only against Apple's help pages.
- Apart from the 17 strings above, the other 44 were not seen in the Hermes Desktop window.
- Strings and screens can change again before the next version is released.
- Nothing was run on a Mac or on Linux.

## 0.4.19 (2026-12-23)

72 strings are corrected. "이 컴퓨터" (this computer) and "이 기기" (this device) were wrong when the app is connected to Hermes on another computer or the web app is open on a phone, and two notices about encryption did not match what Hermes does. A toolset, "도구 집합" since 0.4.15, is "도구 모음" again. The review and the corrections were done with AI (Claude).

**Changed**

- **Two notices about encryption that did not match what Hermes does**: the tokens, HTTP headers and sign-ins that are saved when another computer is added are not encrypted, even with '운영체제 키체인으로 비밀 정보 암호화' (encrypt secrets with the OS keychain) on. The English says that they are, and so did this pack. 0.4.13 had corrected the notice about headers to say that they are encrypted only when this setting is on, which was wrong as well.

| Where | Before | After |
| --- | --- | --- |
| Settings → 컴퓨터 (machines), below '추가 연결 헤더' (extra headers) while adding a computer | 해당 컴퓨터에 보내는 모든 HTTP 및 WebSocket 요청에 포함됩니다. Cloudflare Access(CF-Access-Client-Id / CF-Access-Client-Secret) 같은 접근 프록시에 사용합니다. 값은 '운영체제 키체인으로 비밀 정보 암호화'를 켠 경우에만 암호화하여 저장합니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host 등)는 무시됩니다. | 해당 컴퓨터에 보내는 모든 HTTP 및 WebSocket 요청에 포함됩니다. Cloudflare Access(CF-Access-Client-Id / CF-Access-Client-Secret) 같은 접근 프록시에 사용합니다. 값은 암호화하지 않고 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host 등)는 무시됩니다. |
| Settings → 컴퓨터 → 고급 (advanced), below '운영체제 키체인으로 비밀 정보 암호화' | 기본값은 꺼짐입니다. 켜면 액세스 토큰과 로그인 인증 정보를 시스템 키체인(키체인 접근, GNOME Keyring 또는 Windows DPAPI)으로 암호화하며, 시스템이 권한이나 비밀번호를 요청할 수 있습니다. 끄면 현재 사용자 계정만 읽을 수 있는 일반 파일로 저장합니다. | 기본값은 꺼짐입니다. 켜면 앱의 연결 설정 파일에 저장된 액세스 토큰을 시스템 키체인(키체인 접근, GNOME Keyring 또는 Windows DPAPI)으로 암호화하며, 시스템이 권한이나 비밀번호를 요청할 수 있습니다. 등록한 컴퓨터의 토큰과 로그인 인증 정보는 이 설정과 관계없이 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다. |

- **41 strings that said "이 컴퓨터" or "이 기기" where that can be wrong**: Hermes Desktop can be connected to Hermes on another computer, and the web app can be opened on a phone. The computer that runs the model or keeps the sign-in is then not the device in front of the user, so the strings are worded to be true in every case. One example for each screen:

| Where | Before | After |
| --- | --- | --- |
| The settings of local models (10) | 이 컴퓨터에 너무 큼 | 실행하기에 너무 큼 |
| The connections page (9) | 로그인 정보는 이 컴퓨터에만 남으며 외부로 나가지 않습니다. | 로그인 정보는 Hermes를 실행 중인 컴퓨터에만 남으며 외부로 나가지 않습니다. |
| Settings → 백업 및 이전 (backup and move) (5) | 에이전트를 Hermes Cloud로 복사합니다. 이 컴퓨터에서는 아무것도 바뀌지 않습니다. | 에이전트를 Hermes Cloud로 복사합니다. 지금 쓰는 에이전트는 바뀌지 않습니다. |
| Settings → 컴퓨터 (4) | 이 컴퓨터에서 실행되는 Hermes입니다. | 컴퓨터에 설치해서 쓰는 Hermes입니다. |
| Cloud machines (3) | 이 기기 | 현재 컴퓨터 |
| The accounts of providers (3) | 이 기기에서 로그아웃 | 이 Hermes에서 로그아웃 |
| Other screens (7) | 이 컴퓨터에서 Hermes가 잘 실행되는지 확인 및 문제 해결 | Hermes가 잘 실행되는지 확인 및 문제 해결 |

- **Toolset: "도구 집합" → "도구 모음" (16)**: this takes back a change of 0.4.15. Other programs use "도구 모음" for a toolbar too, but no string of Hermes is about a toolbar, and it is the more familiar word. A switch, for example, is now named "Browser Automation 도구 모음 켜기" instead of "Browser Automation 도구 집합 켜기".
- **2 strings without the loanword "마운트" (mount)**: they are in the approval card of the next Hermes version.
  - "마운트된 폴더 없음" → "실행 환경에 연결된 폴더 없음"
  - "마운트된 파일에 영향을 줄 수 있습니다." → "이 환경에서 접근할 수 있는 폴더와 파일에 영향을 줄 수 있습니다."
- **11 strings that were not exact or were spelled in two ways**

| Where | Before | After |
| --- | --- | --- |
| The window that asks for the sudo password | sudo 비밀번호를 입력하기 전에 명령을 검토하세요. 비밀번호는 모델이 아니라 sudo에 전달되며, 이 대화 동안 메모리에 보관됩니다. 명령의 출력은 모델에 전달됩니다. | sudo 비밀번호를 입력하기 전에 명령을 검토하세요. 비밀번호는 모델이 아니라 sudo에 전달되며, 이 대화에서 나중에 실행하는 sudo 명령에도 쓰이도록 임시로 보관됩니다. 명령의 출력은 모델에 전달됩니다. |
| What to do when a local model cannot be reached | Hermes Desktop 앱에서 런타임이 없으면 '런타임 설치'를, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다. | Hermes Desktop 앱의 로컬 모델 설정에서 런타임이 없으면 '런타임 설치'를, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다. |
| Settings → 모델 (model), a button of the auxiliary models | 메인 모델로 지정 | 메인 모델로 변경 |
| The description of the `/skills` command | 승인 대기 중인 스킬 변경 검토 및 승인 모드 설정 | 승인 대기 중인 스킬 변경 검토 / 승인 단계 켜기/끄기 |
| Voice settings, below the GPT-Live model (next version) | OpenAI 실시간 음성 모델입니다. 비워 두면 Nous 크레딧을 쓸 때는 gpt-live-1.2를, OpenAI API 키를 쓸 때는 gpt-live-1.1을 사용합니다. ChatGPT 로그인을 쓸 때는 항상 ChatGPT의 자체 모델을 사용합니다. gpt-live-1은 지원이 중단된 모델입니다. | OpenAI 실시간 음성 모델입니다. 비워 두면 Nous 크레딧을 쓸 때는 gpt-live-1.2를, OpenAI API 키를 쓸 때는 gpt-live-1.1을 사용합니다. ChatGPT 로그인을 쓸 때는 항상 ChatGPT의 자체 모델을 사용합니다. gpt-live-1은 지원 종료가 예정된 모델입니다. |
| The notice that an added instruction went out as a message of its own (next version) | 진행 중이던 작업에 지시를 추가하기 전에 연결이 끊겨, 대기열에서 별도 메시지로 실행했습니다. 이미 전달되었으므로 다시 보내지 않습니다. 응답은 대화에 있습니다. | 진행 중이던 작업에 지시를 추가하기 전에 연결이 끊겨, 대기열에서 별도 메시지로 보냈습니다. 이미 전달되었으므로 다시 보내지 않습니다. 응답은 대화에 있습니다. |
| The same notice when that message failed (next version) | 진행 중이던 작업에 지시를 추가하기 전에 연결이 끊겨, 대기열에서 별도 메시지로 실행했지만 오류가 발생했습니다. 이미 전달되었으므로 다시 보내지 않습니다. 오류는 대화에서 확인하세요. | 진행 중이던 작업에 지시를 추가하기 전에 연결이 끊겨, 대기열에서 별도 메시지로 보냈지만 처리 중 오류가 발생했습니다. 이미 전달되었으므로 다시 보내지 않습니다. 오류는 대화에서 확인하세요. |
| The review before a skill is installed (next version) | 검토가 완료되지 않았거나 이 출처의 정책에서 허용하지 않아 진행할 수 없습니다. | 검토 내용이 완전하지 않거나 이 출처의 정책에서 허용하지 않아 진행할 수 없습니다. |
| The card and the notification that ask how Hermes is going (2) | 잘 맞는 방식을 이어 가거나 새로운 것을 시도해 보세요. | 잘 맞는 방식을 이어가거나 새로운 것을 시도해 보세요. |
| The window that sends diagnostics to Nous, the size of the logs | 각 최대 512 KB | 각 최대 512KB |

- **Rules and checks for those who edit the translation**
  - [docs/UPDATING.md](docs/UPDATING.md) (Korean) has a new rule: a notice about privacy, deletion or payment follows what Hermes really does, even where the English is wrong. The rule about "이 컴퓨터" now covers the web app on a phone as well.
  - A test fails if "이 컴퓨터" or "이 기기" comes back to one of these screens, if "도구 집합" or "마운트" is used again, or if the sentences that say what is not encrypted are missing from the two notices about encryption or have changed.

**Checked**

- Of the 72 strings, 59 were checked on screen. 3 of them are read only by screen readers and cannot be seen, so their text was read from the page itself.
  - 58 were seen in the screens of the next version, built from Hermes's code in development (`5cb1d70`). Those that the app does not show by itself were shown by the interface code that draws them, with test data. 15 of the 58 were seen in the browser version of 1.0.8 (`hermes webapp`), the current release, as well.
  - The other one ("켜진 도구 모음", on the tools page of an agent) was seen in the browser version of 1.0.8.
- What the notices about encryption say was checked in the code of Hermes 1.0.4, 1.0.7, 1.0.8 and in the code in development. In the files that a test copy of Hermes Desktop 1.0.8 saved with the encryption on, the token and the header of an added computer were not encrypted either.
- OpenAI has [announced](https://developers.openai.com/api/docs/deprecations) that `gpt-live-1` shuts down on 2027-06-01.
- `node --test` (all 51 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and of the code in development (`9d3cb1c`), as many strings show in Korean as in 0.4.18, with 0 of a wrong type and 0 with other placeholders.

**Not checked**

- 13 strings were not seen on screen. 12 of them say "도구 모음" again, word for word as they did up to 0.4.14. The other one ("로컬에서 모델 실행", in the settings of local models) is used on no screen from Hermes 1.0.4 to the code in development.
- The strings shown with test data were not seen while something really failed or an agent was really copied to another computer.
- That the sign-ins are not encrypted was checked in the code only.
- The changed strings were not seen in the Hermes Desktop window.
- Strings and screens can change again before the next version is released.
- Nothing was run on a Mac or on Linux.

## 0.4.18 (2026-12-22)

120 strings of the next Hermes version are translated ahead of its release, and 11 strings that were there already are corrected. In Hermes 1.0.8 only those 11 look different; the new ones appear once Hermes is updated, without installing the pack again. The translation and the review were done with AI (Claude).

**Changed**

- **120 new strings of the next version**
  - The card that asks for approval before the agent runs a command or sends a mail or message (42): where it runs, which files and network it can reach, who receives it, whether it can be undone
  - The review before a skill from a source that a plugin provides is installed, updated or removed, and the notices around it (31)
  - The record of the work that stays in the chat (20): the state of app connections and delegated tasks, and what to do when a connected app did not answer
  - The notices that say whether an added instruction reached the agent when the connection dropped (10)
  - The notification window (9): group titles, dismissing a notification, the QR code of the phone app
  - Others (8): the GPT-Live model setting, the notices while reconnecting and after signing out, and so on
- **10 strings whose English changed**: the screens of 1.0.8 and of the next version differ, so each sentence is worded to be true in both.

| Where | Before | After |
| --- | --- | --- |
| Agent settings → 브라우저 (browser), below "고급" (advanced) | 브라우저 프로필 및 사설 네트워크 접근 | 사설 네트워크 접근, 로컬 URL 처리 방식 등 |
| Agent settings → 대화 (chat), below "고급" | 첨부 파일 및 시간대 | 추가 대화 설정 |
| Agent settings → 모델 (model), below "고급" | 컨텍스트 창, 하위 에이전트, 다중 모델 구성 | 하위 에이전트, 다중 모델 구성 등 |
| Agent settings → 안전 (safety), below "고급" | 시간 제한, 허용 목록, 복구 | 승인 시간 제한, MCP 다시 불러오기 전 확인, 사설 URL 등 |
| The tools page of an agent, below "고급" | 일부 도구 집합이 호출하는 서비스의 API 키와 엔드포인트 | 도구 집합, 도구 사용 강제 등 추가 도구 설정 |
| Settings → 컴퓨터 (machines), below "고급" | 원격 업데이트, 시작, 진단 | 원격 업데이트, 진단 등 |
| Settings → 화면 (display), the introduction | Hermes 화면을 원하는 대로 바꿔 보세요. 기본 설정은 아래에 있고, 나머지는 '고급'에 있습니다. | Hermes 화면을 원하는 대로 바꿔 보세요. 화면 설정은 모두 이 페이지에 있습니다. |
| The notification about the phone app, its title | Hermes Mobile 앱이 출시되었습니다! | 휴대폰에서도 Hermes를 사용하세요 |
| The description below it | iOS와 Android 휴대폰에서 에이전트와 대화하세요. | 휴대폰에 iOS 또는 Android 앱을 설치하고 에이전트와 대화하세요. |
| What to do when a local model cannot be reached | 로컬 모델 서버가 꺼져 있습니다. Hermes Desktop 앱이나 터미널의 `hermes model`로 시작하거나 다른 모델로 전환하세요. | Hermes Desktop 앱에서 런타임이 없으면 '런타임 설치'를, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다. |

- **The name of the button that clears a notification**: in the notification window of 1.0.8, the × beside a notification was "닫기" (close) and is now "알림 지우기" (clear the notification). It takes the notification out of the list, and the same button of the next version has this name too.
- **A README picture**: the display page of the settings was taken again in Hermes Desktop 1.0.8.
- **The guide and the tools for those who edit the translation**
  - [docs/UPDATING.md](docs/UPDATING.md) (Korean) now says how to see the screens of the next version before it is out, lists the strings whose screens differ between the two versions, and asks to compare once more right before publishing.
  - `tools/on-screen.mjs` is new. It puts a number behind every new or changed string and lists those that have not appeared on a screen yet.
  - Dismiss has two words in the [term table](README.md#주요-용어) of the Korean README: "닫기" (close) for a notice or an error, "지우기" (clear) for a notification in the list. A test now checks this, and also that a reply of the agent is "응답" and only what the user answers is "답변".

**Checked**

- All 131 strings, new and changed, were seen on screen. Each got a number, and the numbers that appeared were collected and compared with the list, so none was left out.
  - 129 were seen in the screens of the next version, built from Hermes's code in development (`5cb1d70`). The app showed 17 of them by itself (the notification window, the descriptions and the introduction in the settings, the GPT-Live model setting); the other 112 were shown by the interface code that draws them, with test data.
  - The other 2 (the description below "고급" for 대화, and the name of the button that clears a notification) are not used in the next version and were seen in the browser version of Hermes 1.0.8 (`hermes webapp`).
- Of the 10 strings whose English changed, 9 were seen in the browser version of 1.0.8, the current release. 5 of the descriptions below "고급" (all but 안전) and the introduction of the display page were seen in the Hermes Desktop 1.0.8 window as well.
- The approval card, the work record and the review of a skill were seen in the new and in the classic interface.
- `node --test` (all 51 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and 1.0.8, as many strings show in Korean as in 0.4.17. With the code in development (`5cb1d70`) there are 7,648 instead of 7,531. In all four, 0 strings have a wrong type and 0 have other placeholders.

**Not checked**

- The strings shown with test data were not seen while a real mail was sent, a real skill was installed or a connection really dropped.
- What to do when a local model cannot be reached was not brought up in 1.0.8.
- Strings and screens can change again before the next version is released.
- Nothing was run on a Mac or on Linux.

## 0.4.17 (2026-12-22)

"모양" (shape, look) sounded unnatural in 4 strings about appearance and is replaced by words that fit each place. The 2 titles where light or dark is chosen or changed now say "색상 모드" (color mode), as the settings do. The settings page keeps its name "화면" (display). The review and the corrections were done with AI (Claude).

**Changed**

| Where | Before | After |
| --- | --- | --- |
| Settings, the title of a group on the first page | 모양 및 동작 | 화면 및 알림 (display and notifications) |
| The description below it | Hermes의 모양과 알림 방식. | Hermes의 화면과 알림 방식을 정합니다. |
| Settings → 화면, the introduction | Hermes의 모양을 선택하세요. 기본 설정은 아래에 있고, 나머지는 '고급'에 있습니다. | Hermes 화면을 원하는 대로 바꿔 보세요. 기본 설정은 아래에 있고, 나머지는 '고급'에 있습니다. |
| The first-run setup, above the choice of light or dark | 화면 | 색상 모드 (color mode) |
| The card that stays in the chat after the agent switched to light or dark | 화면 | 색상 모드 (color mode) |
| The menu for the color of a chat, or the color and icon of a project | 모양 | 꾸미기 (customize) |

- **Two README pictures**: the first settings page and the display page were taken again in Hermes Desktop 1.0.8. The caption in the English README no longer names the old version (1.0.7).
- **Rules and checks for those who edit the translation**
  - Appearance is in the [term table](README.md#주요-용어) of the Korean README. A test fails if "모양" comes back or if a name in that row changes.
  - [docs/UPDATING.md](docs/UPDATING.md) (Korean) has three more rules: look at Korean-made apps as well as translated ones when choosing a word, set the address for commits right after cloning, and correct the caption in the English README when a picture is taken again.

**Checked**

- All 6 strings were seen in the browser version of Hermes 1.0.8 (`hermes webapp`). The card in the chat and the menu of a chat or a project were seen in the new and in the classic interface; the other four places exist only in the new one.
- The two strings of the first settings page, the introduction of the display page and the title in the first-run setup were seen in the Hermes Desktop 1.0.8 window as well.
- `node --test` (all 34 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and main (`d02acbd`), as many strings show in Korean as in 0.4.16, with 0 of a wrong type and 0 with other placeholders.

**Not checked**

- Nothing was run on a Mac or on Linux.
- The card in the chat and the menu of a chat or a project were not seen in the Hermes Desktop window.

## 0.4.16 (2026-12-22)

The description of the `/backup` command now matches what works in the Desktop app. The review and the correction were done with AI (Claude).

**Changed**

- **The description of `/backup`**: "상태 스냅샷과 공유용 에이전트 아카이브 관리(snapshot, export, import)" → "공유용 에이전트 아카이브 내보내기와 가져오기(export, import)" (export and import of shareable agent archives). In the Desktop app only `export` and `import` work; `snapshot` works only in Hermes run in a terminal. 0.4.14 had translated the English description as it stands, with the part that the app does not do.
- **A check for those who edit the translation**: `tools/upstream.mjs` now lists the slash commands whose description names a subcommand that only works in the terminal. What to do with them is in [docs/UPDATING.md](docs/UPDATING.md) (Korean).

**Checked**

- The source of Hermes 1.0.4, 1.0.7, 1.0.8 and main (`d02acbd`): `/backup` in the Desktop app takes only `export` and `import`. One more command, `/skills`, has subcommands of which only some work in the app, and its description already names only those.
- The new description was seen in the browser version of Hermes 1.0.8 (`hermes webapp`), in the new and in the classic interface. The command list is narrow and cuts the end of the description with "…"; pointing at it shows all of it.
- `node --test` (all 34 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of the same four versions, as many strings show in Korean as in 0.4.15, with 0 of a wrong type and 0 with other placeholders.

**Not checked**

- The new description was not seen on a Mac, on Linux or in the Hermes Desktop window.

## 0.4.15 (2026-12-22)

30 strings change because of terms that Korean users do not meet in other programs, that mean something else there, or that were a second name for one thing. The review and the corrections were done with AI (Claude).

**Changed**

- **Toolset: "도구 모음" → "도구 집합" (16 strings)**: in other programs "도구 모음" is the name of a toolbar, so "Browser Automation 도구 모음 켜기" (turn the toolset on) could be read as showing a toolbar. The Korean translation of VS Code and GitHub's Korean help say "도구 집합" for a toolset too.
  - The name of the switch: "Browser Automation 도구 모음 켜기" → "Browser Automation 도구 집합 켜기"
  - The question before all of them are removed: "켜진 도구 모음을 모두 제거할까요? 다시 켜기 전까지 메모리, 터미널, 웹 검색, 위임 등 대부분의 도구를 사용할 수 없습니다." → "켜진 도구 집합을 모두 제거할까요? 다시 켜기 전까지 메모리, 터미널, 웹 검색, 위임 등 대부분의 도구를 사용할 수 없습니다."
- **Full-duplex: "전이중" → "동시에 듣고 말하기" (6 strings)**: "전이중" is a technical term of telecommunications that does not tell most people what it does. The new words mean "listening and speaking at the same time".
  - The menu for the kind of voice chat: "GPT-Live(전이중, 에이전트에 위임)" → "GPT-Live(동시에 듣고 말하기, 에이전트에 위임)". The same for Gemini Live, Grok Voice and ElevenLabs Realtime.
  - The voice settings: "전이중 음성 대화에 사용하는 xAI 실시간 음성 모델입니다." → "동시에 듣고 말하는 음성 대화에 사용하는 xAI 실시간 음성 모델입니다." The same for Gemini Live.
- **Debug bundle: "디버그 묶음", "디버그 보고서" → "디버그 정보", "진단 정보" (6 strings)**: now the words of the buttons on the same screens ("디버그 정보 공유", "진단 정보 보내기").
  - The title of the question before sending: "디버그 보고서를 Nous 팀에 비공개로 보낼까요?" → "디버그 정보를 Nous 팀에 비공개로 보낼까요?"
  - After sending: "묶음은 14일 후 자동 삭제됩니다." → "디버그 정보는 14일 후 자동 삭제됩니다."
  - The two notices before sending said the same thing in different words and now agree: "허용된 Discord 관리자" (administrators) → "허용 목록에 등록된 Discord 운영자" (moderators on the allowlist), "공개 게시물이 아닌" → "공개 붙여넣기 서비스가 아닌" (not a public paste service), "비밀 값은 업로드 전에 가려집니다." → "비밀 정보는 업로드 전에 가려집니다."
- **One thing with two names (2 strings)**
  - The description of `/blueprint`: "블루프린트 템플릿으로 자동화 설정" → "템플릿으로 자동화 설정"
  - The question before a token is stored without encryption: "이 컴퓨터에서 운영체제 키링 서비스를 찾지 못했습니다." → "이 컴퓨터에서 운영체제 키체인 서비스를 찾지 못했습니다."
- **Two pictures in the READMEs**: the first page of the settings and the display page were taken again in Hermes Desktop 1.0.8. The old ones still showed the earlier wording of a string that changed in 0.4.12, and the font from before 0.4.14.
- **Checks and rules for those who edit the translation**
  - The tests fail when one of the replaced terms ("도구 모음", "전이중", "묶음", "디버그 보고서", "블루프린트", "키링") comes back.
  - [docs/UPDATING.md](docs/UPDATING.md) (Korean) now says to avoid a word that already means something else in other programs, and what to watch for when testing a button that sends something out.
  - The guide to the [review sheets](docs/lqa/README.md) now says that they are a record of 0.4.12 and do not hold the terms changed since.

**Checked**

- All 846 lines of the glossary were checked again. The terms that other products have as well, and the 1,271 short strings with the same English there (identical English counted once), were compared with the published Korean translations of 18 products (Chrome, VS Code, Firefox, GitLab, Android and others). Nowhere is a bug called "오류" (error), and nowhere does a download use "내려받기", the less common word. Some terms stay although other products use another word more often: the Inbox, for example, is where the results of routines arrive and not a mailbox, so it stays "수신함" instead of "받은 편지함". The terms in use are in the [term table](README.md#주요-용어) of the Korean README.
- **22 of the 30 changed strings** were seen in the browser version of Hermes 1.0.8 (`hermes webapp`), none of them cut off or out of place: 16 shown by the app itself, 6 with faked answers. 10 of the 22 were also seen in the Hermes Desktop 1.0.8 window on Windows 11. The other 8 appear on no screen of Hermes 1.0.4, 1.0.7, 1.0.8 and main (`d02acbd`).
- `node --test` (all 34 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and main, as many strings show in Korean as in 0.4.14, with 0 of a wrong type and 0 with other placeholders.

**Not checked**

- The changed strings were not seen on a Mac or on Linux, and 12 of the 22 seen in the browser version were not looked at in the Hermes Desktop window as well.
- Some of the translations used for comparison are made by volunteers, not by the company. The Korean screens of ChatGPT, Claude and Slack need a sign-in and were not seen; their help pages were used instead.

## 0.4.14 (2026-12-22)

The descriptions of three slash commands that stayed in English are now Korean, and on Windows the small labels appear in Malgun Gothic instead of GulimChe. The README explains why the interface turns English when you select another agent or computer, and what to do. All 82 strings changed in 0.4.13 have now been seen on screen. The work was done with AI (Claude).

**Changed**

- **Three slash-command descriptions that stayed in English**: in the list that opens when you type `/`, only these three were not Korean. They are missing from Hermes's string catalog and stand only in its command code, so they had gone unnoticed.
  - `/autoprune`: "Turn automatic pruning of old sessions on or off" → "오래된 대화 자동 삭제 켜기/끄기"
  - `/backup`: "State snapshots and shareable profile archives (snapshot, export, import)" → "상태 스냅샷과 공유용 에이전트 아카이브 관리(snapshot, export, import)"
  - `/billing`: "Your Nous balance and plan; `topup` adds credits, `upgrade` changes your plan" → "Nous 잔액과 요금제 표시, `topup`으로 크레딧 충전, `upgrade`로 요금제 변경"
  - The keys that `hermes plugins validate` lists as not in the English catalog go from 31 to 34. This does not affect installing or using the pack.
- **Small labels that appeared in GulimChe on Windows**: the font of the new interface's status bar, tags and captions has no Korean letters, so Windows drew the Korean ones in GulimChe (굴림체). Korean letters and spaces there are now drawn in Malgun Gothic (맑은 고딕).
  - `desktop/plugin.js` now adds two style rules instead of one: line breaking and the Korean font. The new one takes effect only in Korean and only in the new interface, and changes a single value, the one Hermes keeps for the font of these labels (`--portal-font-signal`). It names no element of the app and downloads no font.
  - The letters have the height of the original font, so no line gets taller and nothing moves. A font chosen in Settings still comes first, and computers without Malgun Gothic (a Mac, Linux) look as before.
- **README**
  - [Choose Korean](README.en.md#choose-korean) explains why the interface turns English when you select another agent or computer: Hermes stores the display language per agent. It is not a fault.
  - Corrected: an English placeholder in the composer does not always mean that the Desktop half is switched off. In the classic interface the chat that is open when the app starts can show one even with the switch on.
  - A new section on the [font of small labels](README.en.md#font-of-small-labels), and both style rules are listed under what the plugin does.
- **Issue forms**: a field for the version of the pack, and where to look first when the whole interface has turned English.
- **Checks and rules for those who edit the translation**
  - `tools/upstream.mjs` lists slash commands without a Korean description, and strings whose placeholders such as `{0}` differ from the English.
  - Six more tests find empty strings and strings left in English, particles that do not fit the word before them, versions, dates and counts that differ between files, bold text that GitHub would not show as bold, and broken links inside the documents.
  - [docs/UPDATING.md](docs/UPDATING.md) (Korean) now says how to choose the word that people commonly use, when to write "이 컴퓨터" (this computer), how to look at strings on screen, that someone else reviews a release before it is published, and what to do with a catalog PR that is already open.

**Checked**

- `node --test` (all 34 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and main (`d02acbd`): 7,390, 7,493, 7,541 and 7,531 YAML strings show in Korean, with 0 of a wrong type and 0 with other placeholders. The three descriptions are not part of these numbers.
- **All 82 strings changed in 0.4.13** were shown in the browser version of Hermes 1.0.8 (`hermes webapp`, the same interface code as the app): 38 by the app itself, 44 with test data or faked answers.
- The slash-command list with its 55 commands was opened on screen: every description is Korean, these three included.
- **The font rule**
  - The fonts really used were measured in the Hermes Desktop 1.0.8 window: with the rule, the Korean text of small labels is all in Malgun Gothic and none in GulimChe. With the rule off, the same labels are in GulimChe again.
  - Every small label was filled with Korean letters and compared with Hermes's own value on 33 pages of the new interface (1280x800), 11 pages at 900x700 and the design-system page (403 labels): nothing got taller or wider, and nothing was cut off. On 12 pages of the classic interface every font, size and position is the same with the rule and without it.
  - In 126 combinations (7 sizes, 2 weights, 3 line heights; Latin, Korean and mixed text) the height of the line and the vertical position of the text are the same as before. With Malgun Gothic missing (simulated) the layout does not change at all, and the rule does not apply to the English or the Japanese interface.
- What the README says about the language of other agents and computers, about setting it on screen and by command, and about the placeholder at the start of the app was checked in Hermes 1.0.8, in the browser and in the app window.

**Not checked**

- Not seen on a Mac or on Linux.
- 44 of the strings changed in 0.4.13 were shown with test data, not in the situation they are meant for.

## 0.4.13 (2026-12-22)

Every string of the YAML was compared with its English source again, and doubtful ones were checked in the code of Hermes 1.0.8. 82 strings are corrected (78 changed, 4 added), among them 8 security notices that did not match what Hermes does. The review and the corrections were done with AI (Claude).

**Changed**

- **Eight security notices that did not match what Hermes does**
  - The sudo password: "비밀번호는 명령을 실행하는 에이전트에 전송되며 이 대화 동안 캐시됩니다." (sent to the agent that runs the command) → "비밀번호는 모델이 아니라 sudo에 전달되며, 이 대화 동안 메모리에 보관됩니다. 명령의 출력은 모델에 전달됩니다." (goes to sudo, not to the model, and stays in memory for the chat; the command's output goes to the model)
  - Saved logins and master passwords (5 strings): "이 컴퓨터" (this computer) → "Hermes를 실행 중인 컴퓨터" (the computer that runs Hermes). When the app is connected to Hermes on another computer, the password is stored on or handed to that computer, not the one the app is open on.
  - Allowing tools on a computer connected over SSH: "SSH를 통해 이 컴퓨터에서" (on this computer over SSH) → "SSH로 연결한 컴퓨터에서" (on the computer connected over SSH)
  - The HTTP headers of a connection: "값은 암호화하여 저장합니다." (values are stored encrypted) → "값은 '운영체제 키체인으로 비밀 정보 암호화'를 켠 경우에만 암호화하여 저장합니다." (only when "Encrypt saved secrets with the OS keychain" is on). That setting is off by default, while the English only says that values are stored encrypted.
- **31 notices that said "이 컴퓨터" (this computer) where it can be another, connected one**: they now say "해당 컴퓨터" (that computer), "연결된 컴퓨터" (the connected computer) or similar, so they are not read as the computer the app is open on.
  - The question before Hermes restarts: "이 컴퓨터에서 Hermes를 다시 시작할까요?" → "해당 컴퓨터에서 Hermes를 다시 시작할까요?"
  - Importing chats from another app: "이 컴퓨터의 Claude Code 및 Codex 대화가 여기에 표시됩니다." → "연결된 컴퓨터의 Claude Code 및 Codex 대화가 여기에 표시됩니다."
  - Also 10 cloud machine errors, 5 sign-in notices of remote connections, the question before a computer is updated, the notices on the Routines page and others
- **24 strings that did not match a name or a behaviour on screen**
  - The button that generates an answer again: "새로고침" (refresh) → "다시 생성" (generate again)
  - The buttons and the shortcut of the subagent tree, the status bar and the description of `/agents` (7 strings): "에이전트 열기" (open agents) → "하위 에이전트 트리 열기" (open the subagent tree), "하위 에이전트 3개" (3 subagents) → "3개 실행 중" (3 running) and others
  - The error notices about voice input and API keys (4 strings): "설정 → 키" → "설정 → 도구 및 키" (Settings → Tools & Keys)
  - The hint for a personality's name (2 strings): "영문자, 숫자, - 또는 _" (English letters) → "글자(한글 가능), 숫자, - 또는 _" (letters, Korean included)
  - Live voice: "'자동'에서는" (under Auto, a name the screen does not show) → "아래에서 '구독 먼저…'를 선택하면" (the option as it is shown)
  - A kind of work that an update waits for: "예약 작업" (scheduled job) → "루틴" (routine)
  - Also "상위 폴더 열기" → "파일 관리자에서 보기" (show in the file manager), "인증 정보 보관함 설정 열기" → "비밀번호 및 로그인 설정 열기" (open the Passwords & Logins settings), "메인 모델 사용" → "메인 모델로 지정" (set as the main model) and others
- **Four strings that stayed in English**: added "브라우저" (Browser) in Settings and the descriptions of `/config`, `/history` and `/skills`. The app reads them, but Hermes's key export leaves them out, so the keys that `hermes plugins validate` lists as not in the English catalog go from 27 to 31. This does not affect installing or using the pack.
- **Seven strings that read wrong once joined with a value or another string**: the range in the library "250개 중 1-100 파일" → "250개 중 1-100번째 파일", the length of a chat to import "12 메시지" → "12 개의 메시지", a sign-in error "…로그인 창이 닫혔습니다.: timeout" → "…로그인 창이 닫혔습니다: timeout" (no period before the colon) and others
- **Eight unclear or awkward strings**: "알림으로 이동" (go to notifications) → "알림으로 옮기기" (move to notifications) on the usage-stats card, where an agent runs "homelab에서 실행" → "실행 위치: homelab", "연결한 뒤에도 변경할 수 있습니다." (also after connecting) → "연결한 뒤에 변경할 수 있습니다." (after connecting) and others
- **`tools/invisible.mjs`, which could break Excel files**: this tool takes hidden characters out of the files, and it read and rewrote Excel files as text too. When a workbook happened to contain the same bytes as a hidden character, the test failed, and running the tool as the test advises broke the workbook. It now skips files that are not text, such as Excel and PDF, and one more test checks this. The workbooks in this repository were never broken.
- **Kept**: the glossary and the review sheets in `docs/lqa/` are those of 0.4.12, so they do not have the strings changed here.

**Checked**

- `node --test` (all 28 tests pass), `node tools/check.mjs`, `node tools/nbsp.mjs --check`, `node tools/invisible.mjs --check` and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7, 1.0.8 and main (`d02acbd`): 7,390, 7,493, 7,541 and 7,531 YAML strings show in Korean, with 0 wrong.
- All 82 strings come out with the new wording from the lookup code that the screens of Hermes 1.0.8 use. The English of the 77 that are in the key export is the same in all four versions above.
- 88 lines, the changed strings with names filled in, were measured at 211 widths from 160px to 1000px: no line broke inside a word and none overflowed. Other than at a space, a line breaks only next to a bracket or a quotation mark, or after the hyphen of an English name, as before.
- A workbook that the old tool breaks stays byte for byte the same with the corrected one.

**Not checked**

- The changed strings were not seen on the screens of the app, only in its source code and through its lookup code.

## 0.4.12 (2026-12-21)

Updated for Hermes Agent 1.0.8 (18 new strings, 3 runtime-read SSH agent-tools strings, and 3 changed disclosures), plus a full glossary (845 lines), full catalog, and Hermes 1.0.8 UI source-code audit done with Gemini Neon(High) (22 YAML strings added, 295 revised, 1 moved to the Desktop half, 7 script updates).

**Changed**

- **Hermes 1.0.8 (and main `02b8f33`) additions and meaning updates**
  - Added 18 new strings: detached-worker pause banner (`composer.worker*`, 9), `desktop.chatUpdatesPaused`, Hermes Mobile announcement (`redesign.discovery.mobileApp.*`, 5), and goal actions (`statusStack.control.{copyGoal,editGoal,stopGoal}`, 3).
  - Added 3 runtime-read `redesign.sshAgentTools.{toggleTitle,toggleDesc,rowBadge}` strings omitted from Hermes 1.0.8's key export so the SSH connection editor and row badge appear in Korean.
  - Updated `settings.vault.sources.unlockedDesc` for Hermes 1.0.8's unlock lifetime (stays unlocked until Lock or Hermes stops, instead of 30-minute idle timeout), and updated `redesign.usageStats.dialog.sending` and `sharedMetrics.collectedNames` for daily layout metrics disclosure.
- **Context and runtime-join bugs found by checking Hermes 1.0.8 UI source code**
  - `composer.queueSendNext`: "다음 차례로 보내기" → "중지하고 바로 보내기" (actual handler calls `session.interrupt` to cancel the active run immediately).
  - `composer.commandDescs./queue`, `/save`, `/timestamps`: aligned with Desktop's actual slash-command behavior (Desktop `/queue` does not support `list/edit/rm/move/clear`).
  - `settings.model.moaEnabled`: "켜짐" → "사용" (static label beside the switch, previously still read "on" even when switched off).
  - Runtime joins & fragments: fixed `connectorsPage.dialog.usesPerMonth` / `tokensPerCall` ("회 / 30일", "토큰 / 호출"), `updates.justNowSuffix` (" · 확인 완료", preventing "방금 · 방금"), `redesign.connections.sheet.disconnectFailed` / `removeFailed`, added missing `profiles.renameDescSuffix`, and tidied `cron.deleteDescPrefix/Suffix` and `composer.helpFooter`.
  - Context corrections: `desktop.slashCommandIgnoredTitle/Body`, `install.setupChoiceDescLocal`, `freeTier.setupFailed.locked`, `settings.gateway.userDevice.description`, concise `sendDiagnostics.uploadIdFallback` for its narrow truncated code slot, and `statusStack.coding.detached` ("HEAD 분리됨").
  - `webhooks.createFailed`: moved to `desktop/plugin.js` so calling it with `''` shows "웹훅을 만들지 못했습니다" without a trailing colon.
- **Full glossary (845 lines), terms, punctuation and style consistency**
  - Separated technical `turn` counts/limits (10 strings kept as 턴) from general chat progress/queue wording (40 strings aligned to 응답/작업/메시지); unified general UI `directory` to 폴더 (10 strings, keeping 작업 디렉터리 for CLI `cwd`).
  - Unified 토글 → 스위치 (or 버튼 where the titlebar uses an icon button), 대화상자 → 창, 터미널 백엔드 → 실행 백엔드, 페이로드 → 데이터, 마스코트 → 펫, 야간 미리보기 빌드 → 일일 미리보기 빌드, 대화 머리글 → 대화 상단, 할 일 갱신 중 → 할 일 업데이트 중, saved vault `Login` → 로그인 정보, and `Authorize / Revoke` → 권한 허용 / 권한 취소.
  - Standardized ellipsis `...` → `…` (83 strings, keeping CLI `[name...]`), ASCII `"` → curly `“”` (21 YAML + 2 script strings), imperative tone `~하세요`, and trailing periods between single-line toasts/tooltips and multi-sentence descriptions.
- **Tests and docs**: added retired-term guards to `tests/terms.test.mjs`, expanded the glossary in `README.md`, and updated `docs/UPDATING.md` and AI attribution (`Gemini Neon(High)`).

**Checked**

- `node tools/nbsp.mjs`, `node --test` (all 27 tests pass), `node tools/check.mjs` (77 intentional English keys left against Hermes 1.0.8), and `hermes plugins validate .` (Hermes 1.0.8, security scan `safe`) all pass.
- Loaded through the language registry of Hermes 1.0.7, 1.0.8 and main (`02b8f33`): 7,493, 7,541 and 7,541 YAML strings show in Korean with 0 wrong.
- **Hermes Desktop 1.0.8 screens** (Windows 11, separate test profile): verified the new Hermes Mobile tray notice (3 strings), routines empty state, Settings home descriptions, and "일일 미리보기 빌드" on Settings → About.

**Not checked**

- Conditional screens requiring an active detached worker, queue interruption, SSH connection edit, unlocked vault, webhooks, billing, errors or cloud transfer were verified against Hermes 1.0.8 UI source code and automated tests rather than triggered live on screen.

## 0.4.11 (2026-12-19)

The 267 lines that 0.4.9 had changed or added were reviewed as well, and 9 of them (11 strings) are corrected. On every Hermes out now (1.0.4 to 1.0.7); 3 of the 11 strings are for the next version.

**Changed**

- **The question before an agent is deleted**: "다음을 삭제합니다: coding-bot. 다음 디렉터리도 삭제합니다: ~/.hermes/profiles/coding-bot. 이 작업은 되돌릴 수 없습니다." → "coding-bot 에이전트와 ~/.hermes/profiles/coding-bot 디렉터리를 삭제합니다. 이 작업은 되돌릴 수 없습니다." (one sentence instead of two lists)
- **Two places that called one answer a 턴 (turn)**
  - After a goal is resumed: "현재 턴이 끝나면 계속 진행합니다" → "현재 응답이 끝나면 계속 진행합니다"
  - The context hint of a subagent route: "턴마다 요금제 사용량을 더 많이 씁니다." → "응답마다 요금제 사용량을 더 많이 씁니다."
- **A memory provider that is chosen but not saved yet**: "아직 활성 상태가 아닙니다." (not active yet) → "아직 적용되지 않았습니다." (not applied yet)
- **The tooltip of the to-do count in the chat list**: "완료한 할 일" → "완료된 할 일"
- **The note about messaging bots when copying to Hermes Cloud**: "…에 옮겨지므로" (moved) → "…에 복사되므로" (copied), and "로그인은 그쪽에서 다시 해야 할 수 있습니다." → "로그인은 해당 환경에서 다시 해야 할 수 있습니다."
- **Three Hermes Cloud strings for the next version**
  - "이 Hermes가 Hermes Cloud 컴퓨터를 열 수 있도록 한 번만 허용하면" → "Hermes가 Hermes Cloud 컴퓨터에 접근할 수 있도록 한 번만 허용하면"
  - "절전 상태이거나 꺼져 있어도 에이전트가 계속 작업하고, 응답하고, 루틴을 실행합니다." → "절전 모드이거나 꺼져 있어도 에이전트가 계속 작업하고 응답하며 루틴을 실행합니다."
  - "휴대폰에서 같은 에이전트와 지난 대화까지 이어서 대화할 수 있습니다." → "휴대폰에서도 같은 에이전트와 지난 기록을 이어서 대화할 수 있습니다."
- **Kept**: the other 258 lines and the 845 lines of the glossary are unchanged. "보관함 표시" (show archived) in the settings turns into "보관함 숨기기" (hide archived), so it keeps 표시, as the rule set in 0.4.9 says.

**Checked**

- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass, and the security scan reports `safe`.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and the development code (`f3effc8`): 7,390, 7,493 and 7,523 catalog strings show in Korean, and none has the wrong form.
- **Hermes Desktop 1.0.7 screens** (Windows 11, a separate test profile): the question before an agent is deleted, the memory provider text and the to-do tooltip were seen as corrected, in the classic interface.
- 24 lines, the changed sentences with names and folder paths filled in, were laid out at 211 widths from 160 to 1000 px: no break inside a word, and nothing overflows.

**Not checked**

- The other strings were not brought up on screen. The notice after a goal is resumed shows only in some cases and did not appear in the test window; the route hint needs the Advanced Delegation plugin, and the note about messaging bots needs a Hermes Cloud sign-in. The 3 strings for the next version are in no released app yet.

## 0.4.10 (2026-12-19)

Four notices now end the same way as the others on their screens (6 strings). On every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **Turning a messaging platform on or off**: "Telegram 켜짐" (enabled) → "Telegram을 켰습니다" and "Telegram 꺼짐" (disabled) → "Telegram을 껐습니다". The name takes the one particle that fits how it is read ("Discord를 켰습니다").
- **Settings that could not be saved**: "Telegram 설정 저장 실패" → "Telegram 설정을 저장하지 못했습니다" (failed to save). Shown on the messaging screen and when an API key is saved in the settings.
- **A switch that could not be changed**: "Telegram 설정 변경 실패" → "Telegram 설정을 변경하지 못했습니다" (failed to update). Shown on the messaging screen and for the switches of skills and toolsets.
- **How a name is read**: DingTalk is read 딩톡, so it takes 을.
- **Desktop half**: the two on/off notices need a chosen particle, so they moved from the catalog to `desktop/plugin.js`. If the pack was installed from the command line and its Desktop half was never switched on, these two show in English as well.
- **Tests**: a new test goes through the on/off notices with 20 platform names.
- **Cover image**: the cover used in the official catalog (`docs/catalog-cover.jpg`) now shows Hermes Desktop 1.0.7 with 0.4.10 installed. The old one (1.0.4) still showed wording the pack no longer uses, such as 제공업체 키를 고릅니다.
- **Correction about the reviews**: the notes for 0.4.8 and 0.4.9 said that a native Korean speaker had reviewed the strings line by line. That was not accurate and is corrected. Both reviews were done with an AI model (Gemini Neon); the maintainer, a native Korean speaker, set only the basic direction.

**Checked**

- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass, and the security scan reports `safe`.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and the development code (`f3effc8`): 7,390, 7,493 and 7,523 catalog strings show in Korean, and none has the wrong form.
- 을 or 를 was checked for the 169 platform names that Hermes bundles or Hermes Market lists.
- **Hermes Desktop 1.0.7 screens** (Windows 11, a separate test profile): all four notices were seen as corrected. The on/off ones were seen in the new and the classic interface; the two failures were brought up in the classic one by making the settings files read-only for a moment.
- 37 lines, the changed notices with names filled in, were laid out at 211 widths from 160 to 1000 px: no break inside a word, and nothing overflows.

**Not checked**

- The notice for an API key that could not be saved was not brought up on screen. Its sentence is the one seen on the messaging screen.

## 0.4.9 (2026-12-19)

Every string of the pack was reviewed with an AI model (Gemini Neon). 406 strings are changed: the corrected sentences and everything the new wording rules cover. Times and words that the app writes in English now show in Korean too. On every Hermes out now (1.0.4 to 1.0.7), and 35 new strings for the next version are in place.

**Changed**

- **The review**: 7,613 strings, with identical ones merged into 6,531 lines (2,853 sentences and 3,678 short labels such as buttons and states), were all reviewed.
  - 6,375 lines were confirmed and 156 corrected. For 14 points of tone and terms that run through many strings, a rule was set.
  - The 846 lines of the glossary were gone through again and 16 corrected, among them all 8 lines that were on hold in 0.4.8.
  - Each rule was applied to every string it covers, not only to the corrected lines.
- **Times and words that the app writes in English are now Korean**: Hermes puts some lengths of time and a few words into a sentence in English. The pack now turns them into Korean.
  - "12s 동안 생각함" → "12초 동안 생각함" (thought for 12 s), "2h 후 초기화" → "2시간 후 초기화" (resets in 2 h), "1:05 경과" → "1분 5초 지남" (elapsed), "about 5 minutes 후에" → "약 5분 후에"
  - "tools: 찾을 수 없습니다" → "도구: 찾을 수 없습니다" (none found), "이제 웹 search 작업은 …" → "이제 웹 검색 작업은 …" (web search now runs on …)
- **One ending for each kind of sentence**
  - A notice that something could not be done ends in …하지 못했습니다: "루틴 삭제 실패" → "루틴을 삭제하지 못했습니다" (failed to delete routine). Only short titles such as 설치 실패 (Install failed) keep … 실패.
  - A notice that something is done ends in …했습니다: "루틴 삭제됨" → "루틴을 삭제했습니다" (routine deleted), "링크 복사됨" → "링크를 복사했습니다" (link copied). Short state labels end in …됨.
  - "This cannot be undone" is always 이 작업은 되돌릴 수 없습니다, "applies to new chats" 새 대화부터 적용됩니다, and "a prompt is required" 프롬프트를 입력하세요 (enter a prompt).
- **Terms**
  - enable and disable 활성화·비활성화 → 켜기·끄기 (the states are 켜짐·꺼짐; Active and Inactive stay 활성·비활성)
  - Inbox 받은편지함 → 수신함, first-run setup 첫 설정 → 초기 설정, to-do 작업 → 할 일, Actions on the agent page 작업 → 액션
  - inference 추론 → 모델 (in states and notices; technical descriptions keep 추론), the routes of subagents 경로 → 라우트
  - Show, where the button pairs with Hide 숨기기, 보기 → 표시. A button that opens something stays 보기.
  - revoke 철회 → 권한 취소, authorize 권한 부여 → 권한 허용, a revoked key 폐기된 → 제공업체에서 삭제된 (deleted at the provider), load into memory 적재 → 올리기
  - The approval mode Off 승인 안 함 → 묻지 않음 ("don't ask"). The button under the composer, which read "승인 승인 안 함", is now "승인 묻지 않음".
- **을 or 를 by the name**: a sentence that used to stop after a name ("gemma-3-12b 삭제 완료.") is now a full one ("gemma-3-12b를 삭제했습니다.", deleted), with the one particle that fits how the name is read. A name that ends in brackets goes by the word before them.
- **30 greetings on the first screen**: word-for-word phrases are rewritten, and "bug" is 버그, no longer 오류 ("error" stays 오류).
- **The next Hermes version** (main at `f3effc8`, 2026-12-19)
  - 35 new strings: replying to a message, sharing a project with several agents, choosing agents to copy to Hermes Cloud, and others.
  - 12 strings whose English changed its meaning. 11 are on "Backup and transfer", which no longer replaces a cloud agent but adds copies of your agents; the Korean is worded to be true in the current version and in the next one. The other is the name of a shortcut, now 오른쪽 사이드바 표시/숨기기 (show or hide the right sidebar) instead of the file explorer.
- **Line breaks**: 수 in the sense of "number of" (메시지 수, 토큰 수) no longer starts a line on its own (7 places).
- **Desktop half**: 21 strings that need a converted time, a converted word or a chosen particle moved from the catalog to `desktop/plugin.js`. If the pack was installed from the command line and its Desktop half was never switched on, these 21 show in English.
- **Tests**: the words replaced this time fail if they come back, and new tests cover Korean times, 을 and 를, and the Show that pairs with Hide.
- **Documents**: the term table of the Korean README and the translation guide (`docs/UPDATING.md`) have the terms and rules of this review. The settings home and the Display page were retaken on Hermes Desktop 1.0.7 with these strings.

**Checked**

- Every line corrected in the review was compared with the string in the pack.
- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass, and the security scan reports `safe`.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and the development code (`f3effc8`): 7,392, 7,495 and 7,525 catalog strings show in Korean, and none has the wrong form. On 1.0.4 and 1.0.7 that is about 20 fewer than with 0.4.8, because of the strings that moved to the script.
- The 768 changed lines (388 in the catalog, 380 from scripts) were laid out at 211 widths from 160 to 1000 px: no break inside a word, no "할 / 수" break, and nothing overflows.
- **Hermes Desktop 1.0.7 screens** (Windows 11, a separate test profile): with this catalog and script in place, over 140 page addresses of the new and the classic interface were opened in turn, and chats were held with a stand-in model that runs on this computer only.
  - Nearly 50 of the changed texts were seen as corrected: the time spent thinking, working and answering, the time left until a retry after a rate limit, the to-do list, the approval modes, the inbox, webhooks, model routes, running the first setup again, and others.
  - No text is newly cut off. In the narrow settings menu of the classic interface three names are still shortened, as in 0.4.8: "에이전트 혼합(Mixture of Agents)", "개인정보 보호 및 네트워크" and "사용자 지정 엔드포인트".

**Not checked**

- The others show only on an error, or need a sign-in, a payment, a remote machine or a model download, so they were not brought up on screen; only their line breaks were measured.
- The 35 strings for the next version were added after the review. They belong to screens that are not released yet, so they were compared with the development code only.
- The files were copied into the test profile. Install from Git was not repeated on screen.

## 0.4.8 (2026-12-19)

The glossary (909 lines) was reviewed with an AI model (Gemini Neon). The terms marked for correction were looked up in the whole pack, and the 269 strings that used them are changed. On every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **The review**: of the 909 lines, 816 were confirmed, 85 corrected and 8 put on hold. A corrected term was applied to every string that uses it in the same sense, not only to the line's example.
- **Developers' words replaced with plain ones**
  - transcription 전사 → 텍스트 변환 (16 strings), read aloud 소리 내어 읽기 → 읽어 주기 (11)
  - idle 유휴 → 대기 중, load and unload 로드·언로드 → 불러오기·해제, override 재정의 → 직접 지정, destructive 파괴적 → 되돌릴 수 없는 작업, Turn failed 턴 실패 → 응답 처리 실패
  - the two halves of a plugin 데스크톱 부분·에이전트 부분 → 데스크톱 구성 요소·에이전트 구성 요소, the status stack 상태 스택 → 상태 패널, the agent rail 에이전트 레일 → 에이전트 바
- **One word where there were two**
  - choose, select, pick 고르기 → 선택 (26), finish 마치기 → 완료·마무리 (19), create 생성 → 만들기 (14; generate stays 생성), Recommended 추천 → 권장
  - no search results: "“…”에 맞는 대화가 없습니다" → "“…” 검색어와 일치하는 대화가 없습니다" (11)
  - a diff is 변경 내용, and changes you made are 변경 사항
  - deny, reject 거절 → 거부 (a declined card stays 거절), deliver to 전송 대상 → 전달 대상, author 작성자 → 제작자, category 범주 → 카테고리, browse 살펴보기 → 둘러보기, sleep 잠자기 → 절전, text size 텍스트 크기 → 글자 크기, interface scale UI 크기 → 인터페이스 크기, the in-app browser 내장 브라우저 → 앱 내 브라우저, link previews 본문 미리보기 → 링크 미리보기, and others
- **Status labels**: unavailable 사용 불가 → 사용할 수 없음, Not set 설정 안 됨 → 설정되지 않음, Update available 업데이트 가능 → 업데이트 있음, Update ready 업데이트 준비됨 → 업데이트 준비 완료, up to date 최신 상태 → 최신 버전, waiting 기다리는 중 → 대기 중, Starting 시작하는 중 → 시작 중. The approval mode Off is now 승인 안 함 ("no approval", was 꺼짐, "off").
- **Names keep their own spelling**: Hermes Desktop, Hermes Agent (the program), Markdown, cron. Mixture of Agents, which stayed in English in a command and a description, is now 에이전트 혼합 as in the settings title.
- **The philosopher's greeting on the first screen**: 0.4.7 changed it to 그 질문 ("that question"); it now says 당신의 질문 ("your question"). It is the first thing on the screen, so there is no question yet for "that" to point to. It is the only string in the pack that says 당신.
- **The 8 lines on hold are unchanged**: to-do (작업), Inbox (받은편지함), Actions (작업), inference (추론), route (경로), enable and disable (활성화·비활성화), Set up (설정), Show (보기).
- **Term test**: 50 replaced words fail if they come back. Sentences built in `desktop/plugin.js` are now checked for every set of arguments that changes their wording. Before, only one branch was read, so the test missed "Nous 크레딧: 사용 불가" in the voice settings; it was found on screen.
- **README**: the note for Windows users whose `hermes` command is not found (Korean README) now gives the path for the app install and the one for the script install, and the term table has the terms decided in this review.
- **Translation guide** (`docs/UPDATING.md`): the wording rules decided in this review are added.
- **Screenshots**: the settings home and the Display page were retaken on Hermes Desktop 1.0.7 with these strings.

**Checked**

- The English and Korean words were paired again across the whole pack, to find strings that kept a replaced word and new words that clashed with another English term. Those are corrected.
- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass, and the security scan reports `safe`.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and the development code (`e44de83`): 7,412, 7,516 and 7,522 catalog strings show in Korean, the same as 0.4.7, and none has the wrong form.
- The 278 changed lines (265 in the catalog, 13 from scripts) were laid out at 211 widths from 160 to 1000 px: no break inside a word and nothing overflows.
- **Hermes Desktop 1.0.7 screens** (Windows 11, a separate test profile): with this catalog and script in place, the new and the classic interface were opened in turn. Over 60 of the changed strings were seen as corrected, on every settings page, the agent settings, the routine editor, webhooks, messaging, the command list and the pages with no search results. None of them is cut off (the command list shortens long descriptions by design).

**Not checked**

- The other 200 or so show only on an error, or need a sign-in, a payment, a remote machine or a model download, so they were not brought up on screen; only their line breaks were measured.
- The files were copied into the test profile. Installing works as in 0.4.7, so Install from Git was not repeated on screen.

## 0.4.7 (2026-12-19)

Every string read again sentence by sentence: 54 sentences that read awkwardly are rewritten, and the invisible characters in the documents that Hermes's install scan flagged are taken out. On every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **Sentence flow** (54 strings): sentences whose meaning was right but that followed the English word order too closely.
  - The settings home section "Look and feel" is now 모양 및 동작 (was 모양과 느낌, a word-for-word "shape and feeling"). The section holds appearance, notifications and keyboard shortcuts.
  - The rate-limit error now says first what hit the limit: "이 모델이 OpenRouter의 상위 제공업체에서 요청 한도에 걸렸습니다. 내 계정의 한도에 걸린 것은 아닙니다." (this model hit a rate limit at OpenRouter's upstream provider; your account did not hit its limit).
  - Sentences that chained several points are split, e.g. the notice after sending a message to a stored chat.
  - Others: "a name is needed" is now "enter a name", "the user can still edit it" is now "you can still edit it", "paints an artwork behind the app" is now "on the app's background".
  - One greeting on the first screen said 당신 ("you"), which Korean screens avoid; it now says 그 질문 ("that question"). It was the last 당신 in the pack.
- **Term test**: 당신 and 모양과 느낌 fail if they come back, and the check for an English-style plural 들 now also catches one-syllable nouns (이 창들이).
- **Translation guide** (`docs/UPDATING.md`): after a fix, read each sentence for flow, and split a long sentence that chains a reason and its result.
- **Invisible characters removed from the documents**: the U+2060 WORD JOINER characters that 0.4.4 put between the letters of README, CHANGELOG and docs/UPDATING.md are gone.
  - Hermes 1.0.7 scans a plugin before installing it and reported the 431 lines that had them as high "invisible unicode" findings (possible hidden instructions). The verdict became caution, so Hermes Desktop refused to install the pack from Git and the CLI asked for `--force`. Without them the scan reports safe again.
  - The cost: GitHub may again end a line inside a Korean word, which is what the joiners prevented.
  - `tools/wordjoin.mjs` became `tools/invisible.mjs`, which finds and removes such characters, and the tests fail if any file has one.
- **Screenshot**: the settings home, the first picture in the READMEs and in the catalog, was retaken on Hermes Desktop 1.0.7 with 0.4.7. The old one (1.0.4) still showed 모양과 느낌 and the shortcut line from before 0.4.4.

**Checked**

- **How**: all 7,612 strings (7,537 in the catalog and those in `desktop/plugin.js`) were read with their English in 8 batches. 55 findings came back; each was compared with the screen that shows it in the Hermes 1.0.7 sources, and 54 were fixed. 복구 in the credits notification is the settled term, so it stays.
- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass, and the security scan reports `safe`.
- Loaded through the language registry of Hermes 1.0.4, 1.0.7 and the development code (`e44de83`): 7,412, 7,516 and 7,522 catalog strings show in Korean, the same as 0.4.6, and none has the wrong form.
- The 59 changed strings (52 in the catalog, 7 from scripts) were laid out at 211 widths from 160 to 1000 px: no break inside a word and nothing overflows. One line ends at "보여 / 줄 수는", where 줄 is the helper verb 주다 (show to), not the 줄 of "할 줄 안다", so the break is natural.
- **Hermes Desktop 1.0.7 screens** (Windows 11, a separate test profile): installed with Install from Git, pinned to the 0.4.7 commit. The install that the caution verdict blocked for 0.4.6 went through, and after a reload the app showed Korean. 12 of the changed strings were seen on screen as fixed.
  - New interface: the settings home's 모양 및 동작 and its System row, the Appearance page's background artwork and text direction notes, the empty Inbox, the intros of the Agents and Computers pages, the skill lock note, the plugin uninstall confirmation, the layout edit hint
  - Classic interface: the note under reading replies aloud in the app, and the voice chat hint among the auxiliary models

**Not checked**

- The other 42 show only on an error, with a remote machine connected, or in a billing or credits state, so they were not brought up on screen; they were compared with where the Hermes 1.0.7 sources use them.
- The composer's command list cuts the `/queue` description, so only its beginning was seen.

## 0.4.6 (2026-12-19)

Corrects one sentence that 0.4.5 rewrote. On every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **The dialog that asks whether to start during an update**: 0.4.5 rewrote it as "업데이트가 덜 끝난 상태로 Hermes를 불러와" (loads Hermes not fully updated), which states as certain what the English ("can load") gives as a possibility; "불러와" (loads) was also an odd word for an app starting. It now says "업데이트가 덜 끝난 상태로 실행될 수 있고" (may run not fully updated).
  - The sentence now: "지금 시작하면 업데이트가 덜 끝난 상태로 실행될 수 있고, 업데이트를 다시 실행하기 전까지 제대로 동작하지 않을 수 있습니다."
- **Translation guide** (`docs/UPDATING.md`): a rewrite for natural Korean keeps what the English says about possibility (can, may).

**Checked**

- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass.
- The changed sentence was laid out at 211 widths from 160 to 1000 px: no break inside a word, and no break such as "할 / 수".

**Not checked**

- This dialog shows only while a process left by an update holds Hermes files, so it was not brought up on a Hermes screen.

## 0.4.5 (2026-12-19)

29 strings whose meaning came through but whose Korean read as stiff, word-for-word translation now read the way Korean screens say it. On every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **The update-wait screen** (8): 점유 ("occupies"), used for a process that holds Hermes files, is now 사용 중 ("in use"), e.g. "이전 업데이트가 아직 Hermes 파일을 사용 중입니다". "절반만 업데이트된 설치본" (an install updated by half) is now "업데이트가 덜 끝난 상태" (not fully updated); 절반 means exactly half, which was also off in meaning.
- **Developer words general users do not know** (6): the composer hotkey help said 팝오버 (popover); it now says 제안 목록, the list that opens when you type @ or / (4). The setting "온보딩 다시 실행" is now "첫 설정 다시 하기" (2).
- **Lighter translationese** (15):
  - 존재하지 않습니다 ("does not exist") → 없습니다 or 찾을 수 없습니다 (4)
  - the English plural copied as 들: 이 작업들이 → 이 작업이, 이 폴더들의 → 이 폴더의 and others (5)
  - 4 sentences, e.g. the key "that lets your agents use outside tools" is now the key "needed when your agents use outside tools", and the context pill's tip now says the context window grows as the chat gets longer
  - when an approval request times out, "접근 권한이 부여되지 않았습니다" is now "접근이 허용되지 않았습니다" (2)
- **Term test**: fails when 점유, 팝오버, 온보딩, 존재하지 않 or a plural such as 이 작업들이 comes back. The README glossary adds Onboarding (첫 설정).

**Checked**

- **How they were found**: all translated strings were searched for about 40 patterns that mark translationese (성공적으로, ~에 의해, ~할 것입니다, 존재하지 않습니다 and others), about 50 English idioms, and loanwords general users do not know, and every hit was read. Each changed string was checked against the screen that shows it in the Hermes 1.0.7 source.
- The tests, `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass.
- Through the language registry of 1.0.4, 1.0.7 and `e44de83`: 7,412, 7,516 and 7,522 YAML strings shown in Korean, as with 0.4.4, none with the wrong type.
- The 29 changed strings were laid out at 211 widths from 160 to 1000 px: no break inside a word, and no break such as "할 / 수".

**Not checked**

- The changed strings were not each brought up on a Hermes screen. Stiff sentences that carry none of these patterns may have been missed.

## 0.4.4 (2026-12-18)

One feature, one Korean word: places where the same feature was named with two different words now use one, and words that did not fit what their screen does were corrected. 81 strings changed, on every Hermes out now (1.0.4 to 1.0.7).

**Changed**

- **Same feature, same word** (55 strings): where one English term named one feature but the Korean was split between two words, the pack now uses one. The grammar may change its form, never the word.
  - Remote Spending: 원격 결제 → 원격 지출 (12), the word Hermes uses in the terminal.
  - Windows and the preview: 다시 불러오기 → 새로고침 (6). MCP the other way: 새로고침 → 다시 불러오기 (3), as Hermes words `/reload-mcp`.
  - Transcribing a recording and its errors: 텍스트 변환, 음성 인식 and others → 전사 (5). 음성 인식 now names only the speech-to-text feature.
  - Custom: 직접 설정 → 사용자 지정 (5). Secret: 시크릿 → 비밀 값 (3). Cloud: Cloud → 클라우드 (4). Remove: 삭제 → 제거 (4).
  - 13 more, among them Action 작업, the queued turn 대기 중인 다음 턴, the message box 입력창, resuming a chat 이어가기, history 기록, and "when it restarts" 다시 시작할 때.
- **Words that did not fit their screen** (25):
  - The base-branch list shown when a worktree is created read "main에서 분기"; it now reads "main에서 새 브랜치". In this pack 분기 is the name of branching a chat, so the git branch read as a chat branch.
  - On the first-run screen that connects to another machine, "이 컴퓨터를 테스트하기 전에" (before testing this computer) now reads "연결을 테스트하기 전에" (before testing the connection) (3). In this pack 이 컴퓨터 is the PC in front of you, and what gets tested is the remote connection. For the same reason the Hermes Cloud list's button "이 컴퓨터 사용" now reads "이 창에서 사용" (use in this window), the pill it turns into.
  - An agent's app switch: "에이전트에서 사용 가능" → "이 에이전트에서 사용 가능", and its description gets back "other agents keep it" (2). The switch affects only that agent but read as if it turned the app off for all of them.
  - The user's own answer was worded as 응답, the pack's word for the AI's reply: the notification that waits for input now says 입력, the MCP setup card 답변 (2).
  - The Call Type description named "Chained(연쇄 방식)", which the picker never shows; it now names the option the picker shows, '음성 대화(실시간 아님)'. The English description has the same mismatch.
  - The tool view descriptions said 원시 for "raw" (3), which reads as "primitive"; they now say 원본, like the other description of the same setting and "원본 응답".
  - After a routine run is stopped with the Stop button, its note read "마지막 실행이 취소됨" (cancelled); it now reads "중지됨", like the button and the toast.
  - The subagent settings hint "변경 사항은 로컬에만 유지됩니다" read as "kept on this computer only"; it now says what it means, "'적용'을 누르기 전까지 변경 사항은 반영되지 않습니다".
  - 10 more: the plugin install dialog's 호스트 기능 → 호스트 권한 (permissions), a goal's 결과 → 기대 결과 (expected outcome), the plugin state 대화형 세션 없음 → 데스크톱 세션 없음, the voice button's "Hermes와 대화하기" → "Hermes와 음성 대화하기", a queued turn's 다음 → 다음 차례로 보내기, the notification button 컴퓨터 열기 → 컴퓨터 설정 열기, an app that left the catalog: 이 도구를 → 이 앱의 도구를, shared metrics' 놓친 편집 → 실패한 편집 (failed edits), debug share's "공개 붙여넣기 아님" → "공개 붙여넣기 서비스에 올리지 않음" (not a paste site), and the update hold's 업데이트 표시 → a marker file.
- **Rate limit upstream**: "요청이 제한되고 있습니다" → "요청 한도에 걸렸습니다", like the other rate-limit messages.
- **Term test**: `tests/terms.test.mjs` fails when one of 14 replaced words (원격 결제, 시크릿, 재시작, 원시 and others) comes back, and checks that the strings of 12 features (git branch and chat branch, resuming a chat and resuming paused work, Undo, Custom, voices, speech to text, transcription, reloading MCP, reloading a window, Remote Spending) use their word.

**Checked**

- **Context review**: all 7,612 translated strings, in eight slices, were reviewed again with AI for whether each fits the screen and the function it is on. Literal translations whose meaning comes through were left alone. Each of the 24 places found was checked against the screen code that uses it in the Hermes 1.0.7 source; all 24 held up and were changed.
- The tests (the new term test included), `tools/check.mjs` and `hermes plugins validate .` (Hermes 1.0.7) pass.
- Through the language registry of 1.0.4, 1.0.7 and `e44de83`: 7,412, 7,516 and 7,522 YAML strings shown in Korean, as with 0.4.3, none with the wrong type.
- The 81 changed strings were laid out at 211 widths from 160 to 1000 px: no break inside a word, and no break such as "할 / 수".

**Not checked**

- The changed strings were not opened one by one in Hermes; their line breaks were measured on a test page.

## 0.4.3 (2026-12-18)

Translates ahead of time a card that the next Hermes version adds. Hermes 1.0.4 to 1.0.7 use none of the 6 strings 0.4.3 changed, so their screens stay the same.

**Changed**

- **5 new strings** (Hermes main at `e44de83`, 2026-12-18): the card that a remote agent's first reach for this computer raises in its chat (title, text, the Allow button, the notice when the answer cannot be saved), and the line under the switch on the agent's page.
- **Card title**: uses 에게, a particle with one form, so it fits any name ("Home server의 Hermes에게 이 컴퓨터 사용을 허용할까요?").
- **거부 → 허용 안 함**: the new card reuses the entry of the Deny button on an older card (Hermes before 1.0.4), now worded Don't allow, and its text names that button. 허용 안 함 also reads well beside 한 번 허용 and 이 대화에서 허용 on the older card.

**Checked**

- Through the language registry of 1.0.4, 1.0.7 and `e44de83`: 7,412, 7,516 and 7,522 YAML strings shown in Korean, none with the wrong type.
- On `e44de83` the card title comes out as a sentence with the names filled in.
- The 6 changed strings were laid out at 211 widths from 160 to 1000 px: no break inside a word, and no break such as "할 / 수".

**Not checked**

- The card needs an agent on another computer and was not opened on screen.

## 0.4.2 (2026-12-18)

No more dual particles such as "{0}을(를)", and the particle after an agent's name follows how the name is read.

**Changed**

- **Dual particles removed**: 155 YAML strings showed both forms of a particle after a placeholder ("{0}을(를)", "{0}(으)로": the 154 counted for 0.4.1 and one "{0}과(와)" that count missed).
  - 145 of them now put a noun after the name that says what it is ("{0} 모델로", "{0} 계정으로") or use a particle that has one form ("{0}에 연결된"), each checked against the value the Hermes source passes in.
  - The other 10, the voice and agent-switch sentences, moved to `desktop/plugin.js`.
- **Particles that follow the name**: those 10 sentences pick the particle by how the name ends when it is read aloud in Korean ("Hermes가 듣는 중…", "코딩봇이 듣는 중…", "Sam으로 전환", '"Hey Hermes"라고 말하면 시작합니다').
  - Where a name can be read more than one way, its usual reading decides ("Bob이", read 밥; "Greg이", "Joseph이", "New York이").
  - Digits are read in Korean ("비서1로", read 일).
  - Only a name that ends in characters with no reading to go by, such as an emoji or Chinese characters, gets a noun ("🤖 에이전트가 듣는 중…").
  - `redesign.*` strings cannot do this, because Hermes takes only plain strings for them.
- **Review**: a review separate from the translation reread the 145 sentences, and its 3 findings were applied (a notice that only local servers get now says 서버, not 앱). The diagnostics upload-ID line, which is cut to one line, was shortened so that the ID stays visible.
- **Particle rule tried on 1,401 names** (English, romanized Korean, Japanese, Chinese, Vietnamese and European names, mythology, products, initialisms, digits): each gets the particle of its usual reading, and the findings of a separate review were applied.
  - Accents are read through (José 호세, Müller 뮐러).
  - A rare name from another language that looks English is read the English way and can get the wrong particle (the French name Durand, 뒤랑, is taken as 듀랜드).

**Checked**

- Through the language registry of 1.0.4, 1.0.6 and `6e1207a`: 7,412, 7,512 and 7,516 YAML strings registered, none with the wrong type. The 10 moved sentences come out with the right particle in all three.
- Every changed string was measured at 211 widths from 160 to 1000 px: no break inside a word.
- In the web app of Hermes 1.0.6, the wake-word hint and the pet search message show the new wording.

**Not checked**

- The sentences shown during a voice conversation were not seen on screen.
- This version was not opened in the installed Desktop window.

## 0.4.1 (2026-12-18)

Completes the second full review, and tidies button names and the particles after names.

**Changed**

- **Second reading completed**: the 1,665 strings that had been read once in 0.4.0 were read again, so each of the 7,509 strings of 0.3.2 has now been compared with the English twice.
  - The 63 entries of `desktop/plugin.js`, the 80 intro lines and the 31 strings added to the YAML in 0.4.0 were read again in a review separate from the translation.
  - All 41 findings were applied, 3 of them with a different wording than proposed, and the same kinds of problem were then searched for across the pack.
  - 63 strings in the YAML, and 14 sentences and 7 intro lines in `desktop/plugin.js`, changed.
- **Consistent wording**: the name of a button or menu inside a sentence is now in single quotes. An AI reply is 응답 and a person's answer 답변. Tips is 팁 (도움말 is Help).
- **Particles after names**: sentences in `desktop/plugin.js` used to attach a particle to a name supplied at run time, which showed both forms for a name in Latin letters ("gpt-5을(를)"). 11 of them now put a noun after the name ("gpt-5 모델을"). The 154 YAML strings with the same dual form were fixed in 0.4.2.
- **Next-version strings**: two strings that are new on Hermes main at `6e1207a` (2026-12-18) were added (composer autocomplete), and two whose English changed there (slash commands and the attachment notice) were reworded to be true in 1.0.6 and in the next version. That made 6 strings for the next version.
- **Safety net for the style**: Hermes unloads everything a plugin registered when its `register()` throws. `register()` now catches an error from adding the style, so the translations do not depend on it.

**Checked**

- Through the language registry of 1.0.4, 1.0.6 and `6e1207a`: 7,422, 7,522 and 7,526 YAML strings registered, none with the wrong type.
- Every changed string was measured at 211 widths from 160 to 1000 px: no break inside a word, and no break such as "실행할 / 수".
- In the web app of Hermes 1.0.6, 13 settings pages and 7 other screens (Chats, Agents, Connections, Library, Routines, Inbox, Notifications) had no line broken inside a word, and the 4 changed strings that appear there show the new wording.

**Not checked**

- This version was not opened in the installed Desktop window.

## 0.4.0 (2026-12-18)

Translates the new strings of Hermes 1.0.5 and 1.0.6, re-reviews the whole pack from the start, and stops Korean lines from breaking inside a word.

**Changed**

- **32 new strings**: 28 that are new in Hermes 1.0.5 and 1.0.6, and 4 that exist only on Hermes main at `35ee9b9` (2026-12-17) for the next version (the crash notice, the connection error notice, the completion sound volume, showing the sidebar from the window edge, and more).
- **Full re-review**: the 7,509 strings of the previous release were compared with the English again from the start: all of them once, and about three quarters a second time.
  - Of 490 findings, 6 were rejected and 8 were resolved with a different wording than proposed. 533 strings in the YAML and 27 lines in `desktop/plugin.js` changed.
  - Where the meaning was in doubt, the behaviour was read in the Hermes source. Spoken approval, for example, only recognises the English words "yes" and "no", and the notice now says so.
  - Conventions such as attaching parentheses to the word before were unified.
- **Line breaking**: the two fixes described under [Line breaking](README.en.md#line-breaking) in the README (the style rule and no-break spaces).
  - Measured in Hermes 1.0.6 on 48 screens, before and after: lines broken inside a Korean word went from 55 to 0 at a window width of 1180 px and from 96 to 0 at 800 px, and no element overflowed more than before.
  - The three reported strings (the backup notice, the context-window size description, the web access notice) were swept over 211 widths from 160 to 1000 px on a separate test page: no break inside a word and no "실행할 / 수" break at any width.
  - `text-wrap: pretty` is left out on purpose: it moves lines that are already on screen while an answer is being written.
- **Search**: the command palette and the settings search look for each typed word on its own, so they find strings with a no-break space either way. The shortcut list searches for the typed phrase as a whole, so shortcut names keep normal spaces.

**Checked**

- In the web app of Hermes 1.0.6 (`hermes webapp`, the same interface code as Desktop), running from a temporary home.
- The files of an installed Desktop 1.0.6 were read: its window carries the code that writes the language to `<html lang>` and sets no content security policy that would block the style.
- Through the language registry of 1.0.4, 1.0.6 and Hermes main: no string has the wrong type.

**Not checked**

- This version was not opened in the installed Desktop window.

## 0.3.2 (2026-12-16)

Translates ahead of time 72 new strings of the next, unreleased Hermes version.

- The strings come from Hermes main at `1a90509` (2026-12-15): attaching a window in quick input, exporting a report, plan allowances, saving a routine as paused, disconnect notices, and more.
- 4 strings whose English changes at the same keys were worded to be true in 1.0.4 and in the next version.
- Loaded through the registry of both versions: 1.0.4 ignores the new strings, and the next version shows all of them in Korean.
- If the English changes again before the release, some may no longer fit. Those are corrected in a later update.

## 0.3.1 (2026-12-16)

- The whole pack was compared with the English again automatically (placeholders, numbers, URLs, negation, terms), and 34 strings that were worded inconsistently or awkwardly were fixed.
- The plugin's name and description in the app's plugin list are now in Korean.
- The screenshots were replaced with Hermes Desktop 1.0.4 screens.

## 0.3.0 (2026-12-15)

- Translates the 111 strings that are new in Hermes 1.0.4, and fixes strings whose English changed.
- The strings added in 0.2.0 were compared with the English once more and polished.
- Notes that described both Hermes 1.0.2 and earlier and later versions were shortened to the newer versions.
- All 1,238 strings of the redesigned interface come out in Korean through the language registry of Hermes 1.0.4.
- Settings, About and updates, Display, Chats, Agents, Connections, Library, Routines and Inbox were opened in Hermes Desktop 1.0.4. Not every screen was opened.

## 0.2.0 (2026-12-12)

Translates the strings that the redesigned interface's screens keep for themselves (`redesign.*`). Hermes 1.0.3 and later read them from language packs.

- 1,310 new strings: 1,203 for the redesigned interface's screens and 107 for new features, each compared with the English.
- 8 existing strings whose English changed were fixed.
- The redesigned-interface strings were loaded through the language registry of the matching Hermes commit (`778d3a03ad`): all 1,203 show in Korean.

## 0.1.0 (2026-12-11)

First release, based on hermes-lang-ko 0.2.4 by Dante Labs and brought up to Hermes Desktop 1.0.

- Every string was compared with its English source in two full passes (36 review batches, about 730 findings), and each finding was accepted, edited or rejected individually. A consistency pass then unified terms.
- Both halves were loaded through Hermes Desktop's own language registry (v1.0.0 sources): every entry has the type Hermes expects, and the result is the same whichever half loads first.
