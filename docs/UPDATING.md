# 새 Hermes 버전에 맞추는 순서

이 팩을 관리하는 사람(또는 AI 도우미)을 위한 문서입니다. 사용만 한다면 읽지 않아도 됩니다. 이 저장소와 공개된 Hermes 소스만 있으면 어느 컴퓨터에서든 처음부터 할 수 있습니다.

**순서**: [주기](#주기) · [준비물](#준비물) · [1. 소스 받기](#1-소스-받기) · [2. 달라진 문구 찾기](#2-달라진-문구-찾기) · [3. 번역 규칙](#3-번역-규칙) · [4. 검사](#4-검사) · [5. 이 저장소에 올리기](#5-이-저장소에-올리기) · [6. 공식 목록에 반영하기](#6-공식-목록에-반영하기)

## 주기

- **일주일에 한 번** 새 문구가 있는지 확인합니다. Hermes 정식 버전은 며칠에 한 번꼴로 나옵니다. 확인은 GitHub이 [자동으로](#매주-하는-자동-확인) 하고, 있으면 이슈로 알립니다.
- 새 문구나 뜻이 바뀐 문구가 **있을 때만** 새 버전을 올립니다. 없으면 아무것도 하지 않습니다.
- 공식 목록 PR이 이미 열려 있으면 **새 PR을 만들지 않습니다.** 그 PR을 고칠지는 관리자의 검토가 시작됐는지에 따라 정합니다.
  - **검토가 시작되기 전**이면 그 PR을 최신 버전으로 고칩니다. 오래된 버전이 먼저 검토되는 것을 막고, 사용자도 새 버전을 더 일찍 받습니다. 여러 버전을 이어서 낼 때는 마지막 버전까지 이 저장소에 올린 뒤 한 번만 고칩니다.
  - **검토가 시작된 뒤**에는 고치지 않고 병합을 기다립니다. 고칠 때마다 관리자가 자동 검사를 다시 승인하고 늘어난 변경을 다시 읽어야 하기 때문입니다. 관리자가 수정을 요청했거나 PR에 올린 버전에 문제가 있을 때만 고칩니다.
- **새 PR은 병합 직후에 올리지 않고, Hermes 정식 버전이 새로 나왔을 때 필요하면 올립니다.**
  - 새 정식 버전에서 공식 목록에 올라간 버전으로는 영어로 남거나 뜻이 맞지 않는 문구가 생기면, 그때까지 쌓인 변경을 모아 **새 PR 하나**로 올립니다(Hermes 목록 규칙 4: 버전 갱신은 새 PR로 합니다). 확인 방법은 [6번](#6-공식-목록에-반영하기)의 2단계에 있습니다.
  - 다음 버전용 문구만 더한 버전(예: 0.4.3)은 지금 나와 있는 Hermes의 화면을 바꾸지 않습니다. 그래서 기다려도 사용자에게 손해가 없고, PR을 올리는 횟수와 기다리는 시간이 줄어듭니다.
  - 공식 목록의 버전에 사용자 눈에 띄는 문제(틀린 번역, 깨진 화면 등)가 있으면 기다리지 않고 올립니다.
- 같은 때에, Hermes가 **내장 플러그인(Bot Mode, 칸반)의 문구**를 언어 팩에 열었는지도 봅니다.
  - `locales/_keys.desktop.json`에 `plugins.`로 시작하는 키가 생겼거나 `apps/desktop/src/i18n/plugin-i18n.ts`가 언어 팩의 문구를 읽기 시작했다면 열린 것입니다. 그때 그 문구(수백 개)를 번역합니다.
  - 1.0.8과 2026-12-22의 개발 코드(`9d3cb1c`)에도 아직 길이 없어서 **에이전트 만들기** 창 등이 영어로 남습니다(배경: NousResearch/hermes-agent 이슈 139461, 병합되지 않고 닫힌 PR 135571).

### 매주 하는 자동 확인

`.github/workflows/new-strings.yml`이 매주 월요일 오전 9시 17분(한국 시간)에 지금 나와 있는 Hermes 정식 버전과 개발 중인 코드(`main`)를 이 팩과 비교합니다. GitHub이 바쁘면 늦게 시작하고, 드물게는 그 주의 확인을 건너뛰기도 합니다. 처리할 문구가 있으면 [`untranslated` 라벨이 붙은 이슈](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues?q=label%3Auntranslated) 하나에 모아 저장소 관리자에게 알립니다.

- **번역할 새 문구**는 팩에도 없고, 일부러 영어로 둔 목록(`tools/left-in-english.json`)에도 없는 문구입니다.
- **다시 볼 문구**는 팩에 번역이 있지만, 지금 영어가 `locales/ko.desktop.yaml` 맨 위에 적힌 버전과 커밋의 영어와 다른 문구입니다. 한국어가 여전히 맞는지 모두 본 다음에 맨 위의 두 줄을 고칩니다. 고치지 않으면 이미 본 문구가 계속 나오고, 보지 않고 고치면 그 문구는 다시 나오지 않습니다.
- 이미 열린 이슈가 있으면 새로 만들지 않고 그 글을 고칩니다. 새로 찾은 문구나 정식 버전에 새로 들어간 문구가 있을 때만 댓글을 답니다.
- 모두 처리한 새 버전이 `main`에 올라오면 다음 확인 때 이슈가 저절로 닫힙니다. 이슈를 직접 닫으면, 새 문구가 더 생기거나 적힌 문구가 정식 버전에 들어갈 때까지 다시 알리지 않습니다.
- 바로 확인하려면 저장소의 **Actions → Hermes 새 문구 확인 → Run workflow**를 누르거나 `gh workflow run new-strings.yml`을 실행합니다. `main`이 아닌 브랜치를 고르면 결과만 보여 주고 이슈는 건드리지 않습니다.
- 실패하면 GitHub이 알려 줍니다. `gh run list --workflow new-strings.yml`에서 실패한 실행을 찾아 이유를 봅니다. Hermes가 파일의 자리나 모양을 바꿔서 읽지 못한 것이면 [1번](#1-소스-받기)과 [2번](#2-달라진-문구-찾기)을 직접 해도 같은 오류가 나옵니다. 그때는 `tools/hermes.mjs`나 `tools/new-strings.mjs`를 고칩니다.
- **저장소에 60일 동안 활동이 없으면 GitHub이 자동 확인을 끕니다.** **Actions → Hermes 새 문구 확인**에서 다시 켤 수 있습니다.

## 준비물

- git, GitHub CLI(`gh`, 로그인된 상태), Node.js
- 아래 명령은 Git Bash 기준입니다.

## 1. 소스 받기

`locales/ko.desktop.yaml` 맨 위에 이 팩이 마지막으로 맞춘 Hermes 버전과 커밋이 적혀 있습니다. 아래의 `fetch`는 그 두 버전과 지금 나와 있는 정식 버전, 개발 중인 코드(`main`)에서 필요한 폴더만 골라 `../hermes`에 풀어 놓습니다. 약 130MB를 내려받고 1분쯤 걸립니다.

```bash
git clone https://github.com/KimDaeHwan99/hermes-lang-ko-plus.git
cd hermes-lang-ko-plus
node tools/new-strings.mjs fetch ../hermes
npm install --prefix ../hermes/packages --ignore-scripts esbuild@0.28.2 nanostores@1.4.2
```

이어서 세 이름을 정합니다. 2번부터 6번까지의 명령은 따로 적지 않았으면 이 저장소 폴더에서 실행하고 이 이름들을 씁니다.

```bash
version() { node -p "require('../hermes/versions.json').$1"; }
OLD=../hermes/$(version 'matched.at(-1)') # 마지막으로 맞춘 버전. 예: ../hermes/9d3cb1c
NOW=../hermes/$(version release)          # 지금 나와 있는 정식 버전. 예: ../hermes/v1.0.8
NEW=../hermes/main                        # 맞출 버전
```

- `main`까지 미리 번역해 두면, 사용자가 Hermes를 업데이트했을 때 팩을 새로 받지 않아도 한국어로 나옵니다. 설치된 Hermes에 없는 키는 무시되므로 미리 넣어도 문제가 없습니다.
- `fetch`는 이미 받은 폴더에 덮어쓰지 않습니다. 다시 받을 때는 `../hermes`를 지우고 실행합니다.
- 비교 도구에는 esbuild와 nanostores만 있으면 됩니다. Hermes의 화면 코드가 불러오는 다른 패키지(React 등)는 문구에 쓰이지 않아서 도구가 빈 것으로 바꿔 읽습니다. 결과에 `(package not installed)`가 나오거나 도구가 설치할 패키지가 있다고 하면, 그 문구의 코드가 불러오는 패키지를 `npm install`에 더합니다. `.github/workflows/new-strings.yml`에도 똑같이 더합니다.

## 2. 달라진 문구 찾기

```bash
node tools/new-strings.mjs compare ../hermes > ../new-strings.md
node tools/upstream.mjs --old $OLD --new $NEW --modules ../hermes/packages > ../report.txt
```

`new-strings.md`는 자동 확인이 이슈에 적는 글과 같습니다. 번역할 문구와 다시 볼 문구가 정식 버전과 다음 버전으로 나뉘어 있습니다. `report.txt`에는 마지막으로 맞춘 버전에서 `main`까지 달라진 것이 모두 다음 순서로 나옵니다. 대문자나 따옴표 모양만 바뀐 문구는 여기에만 나옵니다.

| 항목 | 할 일 |
| --- | --- |
| `New` | 번역합니다. `[in the pack]`이 붙은 것은 이미 번역되어 있습니다. |
| `English changed under the same key` | 지금 한국어(`KO`)가 새 뜻에도 맞는지 확인합니다. |
| `Only the code around the sentence changed` | 대부분 영어 단수·복수 처리라 고칠 것이 없습니다. `[desktop/plugin.js]`가 붙은 것은 분기가 달라졌는지 봅니다. |
| `Removed` | 지우지 않습니다. 이전 버전 사용자를 위해 남겨 둡니다. |
| `Other values than the English` | `{0}`, `{1}` 같은 자리 표시자가 영어와 다른 문구입니다. 두 버전 모두 0이어야 합니다. 일부러 뺀 문구는 도구의 `VALUE_LEFT_OUT`에 이유와 함께 적습니다. |
| `Slash commands without a Korean description` | 입력창에 `/`를 치면 나오는 명령 가운데 설명이 영어로 남는 것입니다. `composer.commandDescs./<명령>` 키로 번역을 더합니다. |
| `Slash commands whose description names a part that only works in the terminal` | 터미널에서만 되는 하위 명령이 한국어 설명에 적힌 것입니다. 앱에서는 쓸 수 없으므로 설명에서 뺍니다. 0이어야 합니다. |
| `The pack in each version` | `wrong`은 두 버전 모두 0이어야 합니다. |

`(not plain text, read the source)`로 나오는 항목은 Hermes 소스에서 직접 확인합니다.

**슬래시 명령의 설명 가운데 일부는 Hermes의 문구 목록에 없습니다.** `hermes_cli/commands.py`나 `apps/desktop/src/lib/desktop-slash-commands.ts`에만 있어서 새 명령이 생겨도 `New`에 나오지 않습니다. 0.4.13까지 `/autoprune`, `/backup`, `/billing`의 설명이 영어로 남은 이유입니다. 그래서 도구가 두 파일을 따로 읽어 확인합니다. 설명을 옮길 때는 그 명령이 데스크톱에서 실제로 무엇을 하는지도 봅니다(`apps/desktop/src/lib/desktop-slash-commands.ts`). 영어 설명은 터미널에서 쓰는 사람도 함께 보는 것이라, 터미널에서만 되는 기능이 섞여 있을 수 있습니다. 0.4.14와 0.4.15의 `/backup` 설명에 앱에서 되지 않는 `snapshot`이 들어간 이유입니다. 하위 명령의 영어 이름은 도구가 찾아 주지만, 한국어로 풀어 쓴 기능은 직접 확인합니다.

## 3. 번역 규칙

- 용어는 [README의 주요 용어](../README.md#주요-용어)를 따르고, 같은 화면의 기존 번역을 먼저 찾아 맞춥니다.
- **같은 기능을 가리키는 영어는 늘 같은 한국어로 옮깁니다.** 문장에 따라 형태는 바뀌어도 낱말은 바꾸지 않습니다. 영어 낱말 하나가 다른 것을 가리킬 때만 다르게 옮기고, README의 표와 `tests/terms.test.mjs`에 함께 적습니다. 낱말을 바꾸면 바꾸기 전의 낱말을 이 테스트의 `RETIRED`에 넣어 다시 쓰이지 않게 합니다.
- **한국어 사용자가 다른 프로그램에서 늘 보는 말을 고릅니다.** Bug는 '오류'가 아니라 '버그', Download는 '내려받기'가 아니라 '다운로드'입니다. 순화한 말이나 사전의 첫 번째 뜻보다 널리 쓰이는 말이 먼저입니다. 다른 프로그램에서 이미 다른 것을 가리키는 말도 되도록 피합니다. 다만 Toolset은 '도구 모음'입니다. 툴바(toolbar)와 같은 말이지만 Hermes의 문구에는 툴바가 나오지 않고, '도구 집합'(0.4.15~0.4.18)보다 익숙한 말이라 0.4.19에서 되돌렸습니다. 다시 바꾸지 않습니다. 어느 쪽이 더 쓰이는지 확실하지 않으면 많이 쓰는 앱의 한국어 화면이나, VS Code와 Firefox처럼 번역을 공개한 제품의 번역 파일에서 같은 영어를 무엇이라고 하는지 확인합니다. 번역된 외국 프로그램만 보지 말고 한국에서 만든 앱도 함께 봅니다. Appearance는 VS Code와 Firefox에서 '모양'이지만, 토스의 설정에서는 '화면 설정', 카카오톡 PC 버전의 설정에서는 '화면'입니다. 이 팩도 설정 페이지를 '화면'이라고 합니다.
- **직역이어도 뜻이 통하면 괜찮지만, 그 화면이 실제로 하는 일과 맞는 뜻으로 옮깁니다.** 예를 들어 작업 트리를 만들 때 고르는 기준 브랜치 목록의 "branch off"는 대화의 '분기'가 아니라 git의 '새 브랜치'입니다.
- **뜻이 통해도 한국어 화면에서 쓰지 않는 번역투는 피합니다.** 예를 들어 프로그램이 파일을 붙잡고 있는 것은 '점유'가 아니라 '사용 중'이고, "does not exist"는 '존재하지 않습니다'가 아니라 '없습니다'나 '찾을 수 없습니다'입니다. "these tasks"를 '이 작업들'로 옮기지 않고, '팝오버', '온보딩'처럼 일반 사용자에게 낯선 개발자 용어는 쉬운 말로 옮깁니다. 이런 표현도 `RETIRED`에 있어 다시 쓰면 테스트가 실패합니다. 자연스럽게 고쳐 쓸 때도 "~할 수 있다"(can, may)처럼 원문에 있는 뜻은 빼지 않습니다.
- **고친 뒤에는 한 문장씩 읽어 흐름을 봅니다.** 영어 어순을 따라 길게 이어진 문장은 한국어 어순으로 고치고, 이유와 결과가 한 문장에 이어지면 나눠 씁니다(예: "이 대화는 저장된 기록이라 Hermes가 보여 줄 수는 있지만 이어갈 수는 없습니다. 그래서 메시지가 처리되지 않았습니다."). 사용자를 '당신'이라고 부르지 않습니다.
- **0.4.8의 용어 검수에서 정한 말투를 따릅니다.** 용어집 전체를 AI(Gemini Neon)로 검수하면서 정한 것입니다.
  - 개발자만 쓰는 말 대신 무엇을 하는지 적습니다: 전사 → 텍스트 변환, 유휴 → 대기 중, 재정의 → 직접 지정, 파괴적 → 되돌릴 수 없는 작업.
  - 상태 표시는 짧게 맺습니다: "대기 중", "시작 중", "설정되지 않음", "사용할 수 없음"("사용 불가"가 아님), "업데이트 있음". 미리보기가 안 될 때만 "미리보기 불가"라고 적습니다. 설명 문장에서는 "기다리는 중입니다"처럼 풀어 써도 됩니다.
  - Create는 '만들기', Generate는 '생성', Recommended는 '권장', Featured는 '추천', 고르는 동작은 모두 '선택'입니다.
  - 검색 결과가 없을 때는 "“{0}” 검색어와 일치하는 대화가 없습니다."처럼 적습니다.
  - 제품 이름과 형식 이름은 원래 표기를 씁니다: Hermes Desktop, Hermes Agent, Markdown, cron.
- **0.4.9의 문장 검수에서 정한 말투를 따릅니다.** 문구 전체를 AI(Gemini Neon)로 검수하면서 정한 것입니다.
  - 하지 못했다는 알림은 "…하지 못했습니다"로 맺습니다("로그인하지 못했습니다"). "설치 실패"처럼 영어도 짧은 제목(… failed)일 때만 "… 실패"이고, 대화에 남는 도구 기록 줄은 "…하지 못함"입니다.
  - 끝났다는 알림은 "…했습니다"로 맺습니다("루틴을 삭제했습니다"). 상태를 보여 주는 짧은 말과, 누른 버튼이 잠깐 바뀌어 보이는 말은 "…됨"입니다("복사됨").
  - This cannot be undone은 "이 작업은 되돌릴 수 없습니다.", applies to new chats는 "새 대화부터 적용됩니다", 비워 둔 칸의 … is required는 "…을 입력하세요"입니다.
  - enable·disable은 '켜기·끄기'(상태는 '켜짐·꺼짐')입니다. 영어가 Active·Inactive일 때만 '활성·비활성'입니다.
  - '숨기기'와 짝인 버튼은 '표시', 무엇을 여는 버튼은 '보기'입니다.
  - bug는 '버그', error는 '오류'입니다.
  - 같은 안내는 어느 화면에서나 같은 문장으로 적습니다(예: "대화와 설정은 그대로 유지됩니다.").
- **0.4.12의 용어·문구 전수 검수와 실제 앱 화면 코드 대조(Gemini Neon(High))에서 정한 기준을 따릅니다.**
  - `turn`은 도구 루프 횟수·한도 등 기술 단위('최대 턴 수', '턴 한도', '턴 {0}/{1}', 'Gemini Live 턴 감지')만 '턴'으로 두고, 일반 대화 진행·대기열('현재 작업', '진행 중인 응답', '대기 중인 메시지', '응답 타이머')은 문맥에 맞게 '응답'·'작업'·'메시지'로 옮깁니다.
  - `directory`는 일반 사용자 화면에서 '폴더'('홈 폴더', '에이전트 폴더', '기본 프로젝트 폴더')로 통일하고, 터미널·CLI 기준 경로(cwd)만 '작업 디렉터리'로 둡니다.
  - 화면의 켜기·끄기 스위치는 '스위치'('토글' 금지, 실제 아이콘 버튼이면 '버튼'), 안내·확인 팝업은 '창'('대화상자' 금지), 실행 백엔드는 '실행 백엔드'('터미널 백엔드' 금지), 웹훅 `payload`는 '데이터'('페이로드' 금지), 펫 설정의 `mascot`은 '펫'('마스코트' 금지), `nightly` 미리보기 빌드는 '일일 미리보기 빌드'('야간 미리보기 빌드' 금지)로 통일합니다.
  - `session`은 대화(Chat)에는 쓰지 않되 로그인·원격 연결·보관함 잠금 단위는 '세션'으로 두고, `profile`은 에이전트에는 쓰지 않되 브라우저·사용자 프로필은 '프로필'로 둡니다.
  - 말줄임표는 유니코드 `…`(U+2026)로 통일합니다(CLI 명령 구문 `[name...]` 제외). UI 버튼·메뉴·옵션 이름 인용은 `'작은따옴표'`, 검색어·입력값·대화 문장 인용은 `“둥근 큰따옴표”`를 씁니다.
  - 단어 뒤 괄호는 붙여 쓰고(`전환(무료)`), 문장 끝(`?`, `.`) 뒤 보충 괄호(`…인가요? (선택 사항)`)는 한 칸 띄울 수 있습니다.
  - 행동 지시 어미는 `~하세요`로 통일하고(대기·부탁·예시 프롬프트만 `~해 주세요` 허용), 한 문장 토스트 알림·짧은 1줄 툴팁은 마침표를 생략하고 2문장 이상 안내와 설명 본문은 마침표를 포함합니다.
  - `Authorize` / `Revoke`는 '권한 허용' / '권한 취소'로 통일합니다(OAuth `authorization code`만 '인증 코드' 유지).
- **'이 컴퓨터'는 앱을 연 컴퓨터를 가리킬 때만 씁니다.** Hermes는 다른 컴퓨터에 연결해서도 쓰므로, 그때 '이 컴퓨터'라고 하면 비밀번호가 저장되는 곳이나 다시 시작되는 컴퓨터를 잘못 알리게 됩니다. 영어에 this machine, host, gateway, backend가 나오면 화면 코드에서 어느 컴퓨터인지 확인하고, Hermes가 실행되는 쪽이면 '해당 컴퓨터', '연결된 컴퓨터', 'Hermes를 실행 중인 컴퓨터' 가운데 맞는 말을 씁니다. 제목이나 배지처럼 어느 컴퓨터인지 말하지 않아도 되는 자리에서는 빼고, 어디에 저장되거나 어디서 실행되는지 알아야 하는 안내에서는 밝힙니다. 웹앱에도 나오는 문구는 휴대폰이나 다른 컴퓨터에서 웹앱을 열었을 때도 맞아야 합니다. 0.4.13에서 이런 문구 38개, 0.4.19에서 41개를 고쳤습니다. 그 화면들에 '이 컴퓨터'가 다시 들어가면 테스트가 실패합니다. 0.4.19에서 고친 화면은 '이 기기'도 막습니다.
- 문구만 보고 옮기지 말고, 그 키가 쓰이는 화면 코드를 찾아 무엇이 `{0}`에 들어가는지, 토스트·버튼·본문·결합 문구 중 어디에 쓰이는지 확인합니다.
- **같은 키의 뜻이 버전마다 다르면 두 버전에서 모두 맞는 문장으로 씁니다.** 팩은 Hermes 버전을 구분할 수 없습니다. 개인정보, 삭제, 결제 안내는 어느 버전에서도 틀린 말이 되면 안 됩니다.
- **개인정보, 삭제, 결제 안내는 영어가 틀렸더라도 실제 동작에 맞춥니다.** 지금은 암호화 안내 2개가 그렇습니다. 영어 `settings.connections.headersDesc`는 헤더 값을 암호화해 저장한다고 하고, `settings.gateway.keychainEncryptionDesc`는 설정을 켜면 토큰과 로그인 인증 정보가 모두 암호화된다고 합니다. 그러나 1.0.4부터 다음 버전까지는 설정을 켜도 등록한 컴퓨터의 토큰과 헤더, 로그인 인증 정보가 암호화되지 않습니다(`electron/gateway-connections-store.ts`의 `plainSecrets`). 영어가 그대로여도 이 코드는 달라질 수 있으므로 새 버전에 맞출 때마다 아래 명령으로 두 버전을 비교합니다. 아무것도 나오지 않으면 그대로입니다. 달라진 줄이 있으면 설정을 켰을 때 이 정보들도 암호화하게 되었는지 코드에서 확인합니다. 암호화하게 되었으면 두 문구를 이전 버전과 새 버전에서 모두 맞는 말로 바꾸고, `tests/terms.test.mjs`의 규칙도 고칩니다.
  ```bash
  diff $OLD/apps/desktop/electron/gateway-connections-store.ts $NEW/apps/desktop/electron/gateway-connections-store.ts
  ```
- `{0}` 같은 자리 표시자는 빠뜨리지 않습니다. [2번](#2-달라진-문구-찾기)의 비교 도구가 영어와 다른 문구를 알려 줍니다.
- 한국어 낱말 뒤의 조사(은, 을·를, 와, 으로·로)가 그 낱말의 끝소리와 맞지 않으면 테스트가 실패합니다. 낱말을 바꿀 때 뒤의 조사를 그대로 두는 실수를 잡기 위해서입니다. '더 나은'의 '나은'처럼 조사가 아닌데 걸리는 낱말은 `tests/pack.test.mjs`의 `NOT_A_PARTICLE`에 더합니다.
- 빈 문구나 한글이 하나도 없는 문구가 새로 생겨도 테스트가 실패합니다. 이름이나 파일 형식처럼 일부러 그렇게 두는 것은 `tests/pack.test.mjs`의 `IN_LATIN`이나 `EMPTY`에 더합니다.
- **실행 중에 들어오는 이름 뒤에 `을(를)`, `(으)로`처럼 조사를 둘씩 적지 않습니다.** 이름은 대부분 영문이라 번역 파일에서는 조사를 고를 수 없습니다. 아래 셋 가운데 문장에 맞는 것을 씁니다. 번역 파일이나 스크립트 함수의 결과에 이런 표기가 있으면 테스트가 실패합니다.
  1. 이름 뒤에 그 이름이 가리키는 것을 적습니다: `{0} 모델을`, `{0} 계정으로`, `“{0}” 스킬을`. 화면 코드에서 그 자리에 무엇이 들어오는지 확인하고, 들어올 수 있는 모든 값에 맞는 말을 고릅니다. 같은 화면의 다른 문구가 그것을 무엇이라고 부르는지도 맞춥니다.
  2. 형태가 하나뿐인 말을 씁니다: `{0}에서`, `{0}의`, `{0}에`, `{0}만`, `{0}입니다`.
  3. 에이전트 이름이 주어인 문장처럼 1과 2로는 어색한 문장은 `desktop/plugin.js`의 함수로 옮기고 `agentIs`, `toAgent`, `quoted`를 씁니다. 그 밖의 이름은 `named(이름, '를', '모델')`처럼 씁니다("gemma-3-12b를 삭제했습니다"). 이 함수들은 이름을 한국어로 읽었을 때의 끝소리로 조사를 고릅니다("Hermes가", "코딩봇이", "Sam으로"). 괄호로 끝나는 이름은 괄호 앞의 말을 봅니다. 읽는 법이 여럿인 이름은 가장 흔한 읽기를 따르고("Bob이", "New York이"), 이모지나 한자처럼 읽는 법을 정할 수 없는 글자로 끝나는 이름에만 명사를 붙입니다("🤖 에이전트가"). `redesign.*` 키는 함수를 쓸 수 없으므로 1이나 2로 씁니다.
- 발음 규칙(`desktop/plugin.js`의 `wordSound`, `lastSound`)을 고칠 때는 같은 기능에서 이름마다 문장 모양이 달라지지 않도록, 읽는 법이 갈리는 이름도 가장 흔한 읽기 하나로 정합니다. 끝 철자 규칙과 다르게 읽히는 단어는 `WORD_SOUNDS`에 넣습니다. 숫자는 한국어로 읽습니다(일, 이, 삼). 고친 뒤에는 테스트에 예시를 더합니다.
- **Hermes가 시간이나 낱말을 영어로 만들어 넣는 문장도 `desktop/plugin.js`의 함수로 옮깁니다.** 화면 코드에서 `{0}`에 무엇이 들어오는지 확인합니다. "12s", "1:05", "2d 3h" 같은 시간은 `koreanTime`, "about 5 minutes"는 `koreanWait`으로 바꾸고, "tools", "search" 같은 낱말은 `WORDS`에 더해 `koreanWord`로 바꿉니다. 음성 대화에서 승인을 묻는 내용은 `koreanRequest`가 바꿉니다. 처음 보는 값은 들어온 그대로 보여 줍니다. 새 모양이 생기면 테스트에 예시를 더합니다.
- "could not"은 "하지 못했습니다", "cannot"은 "할 수 없습니다"로 구분합니다.
- 번역문에는 보통 공백만 입력합니다. 다 고친 뒤 `node tools/nbsp.mjs`를 실행하면 "할 수", "실행 중", "한 번", "메시지 수"처럼 뒷말만 다음 줄로 넘어가면 어색한 자리의 공백이 줄이 바뀌지 않는 공백(U+00A0)으로 바뀝니다. 직접 입력하지 않습니다. 단축키 이름(`keybinds.*`)은 도구가 건너뜁니다. 단축키 목록의 검색이 입력한 문구를 통째로 찾기 때문입니다.
- 분기나 배열이 필요한 항목은 `desktop/plugin.js`에 넣고 YAML에는 넣지 않습니다. 스크립트의 문장도 위의 조사 규칙을 따릅니다(`${model} 모델을`). 함수가 새로운 모양의 인수를 받으면 `tests/terms.test.mjs`의 `SAMPLES`에 그 모양을 더합니다. 그래야 인수에 따라 갈리는 문장을 빠짐없이 검사합니다.
- `redesign.<영역>.*` 키는 새 인터페이스 화면이 자체적으로 가진 문구입니다(Hermes 1.0.3부터, 영어 원문은 각 화면의 `*-copy.ts`). 문자열만 받으므로 영어가 함수인 항목도 YAML의 `{0}`, `{1}` 문장으로만 바꿀 수 있고 `desktop/plugin.js`의 함수는 쓰이지 않습니다. 인수에 따라 갈리는 문장은 어느 경우에도 맞는 한 문장으로 적습니다.
- 새 인터페이스가 다르게 표기하는 키(약 590개)는 새 인터페이스의 영어(`apps/desktop/src/i18n/redesign/en.ts`)를 기준으로 번역합니다.
- 디버그 정보 공유 문구(`commandCenter.maintenance.debugShare*`)는 Hermes 1.0.3부터의 동작(Nous에 전체 로그를 비공개 전송)을 기준으로 적었습니다. 1.0.2 이하는 공개 붙여넣기 서비스에 요약을 올리므로, 보내기 전 확인 창에만 그 안내를 한 줄 남겨 두었습니다. 1.0.2 이하를 쓰는 사람이 드물어지면 그 줄도 지우세요.
- Hermes 1.0.8과 다음 버전의 화면이 서로 다른 곳은 두 버전에서 모두 맞게 적었습니다. 1.0.8을 쓰는 사람이 드물어지면 다음 버전에 맞춰 고치세요.
  - 휴대폰 앱 안내(`redesign.discovery.mobileApp.description`): 다음 버전의 영어는 QR 코드를 스캔하라고 하지만 1.0.8의 카드에는 QR 코드가 없습니다. 그래서 앱을 설치하라고만 적었습니다.
  - '고급' 묶음의 설명(`redesign.agentSettingsLayout.summaries.*`, `redesign.settingsPages.gateway.advancedDesc`): 1.0.8의 묶음에는 다음 버전에서 밖으로 나온 설정이 더 들어 있습니다. 그래서 두 버전에 모두 있는 것만 적고 '등'을 붙였습니다.
- 이름, 주소, 기호처럼 영어 그대로 둘 문구는 번역하지 않고 `tools/left-in-english.json`에 키와 영어를 더합니다. Hermes가 그 영어를 바꾸면 다시 새 문구로 나옵니다.
- YAML은 키 순서로 정렬하고, 맨 위의 항목 수를 고칩니다. 맨 위의 기준 버전과 커밋은 [4번](#4-검사)에서 고칩니다.

## 4. 검사

먼저 빠뜨린 문구가 없는지 봅니다. YAML 맨 위의 기준 버전과 커밋을 **고치기 전에** 실행합니다.

```bash
node tools/new-strings.mjs compare ../hermes > ../new-strings.md
```

- **번역할 새 문구**는 하나도 남지 않아야 합니다.
- **다시 볼 문구**에는 영어가 바뀐 문구와 이번에 번역한 문구가 지금의 한국어와 나란히 나옵니다. 하나씩 읽고 맞는지 확인합니다.
- 다 확인했으면 맨 위의 기준 버전과 커밋을 고칩니다. `../hermes/versions.json`에 적힌 정식 버전(`release`)과, `main` 커밋의 앞 일곱 자리를 적습니다. 도구가 이 두 줄을 읽으므로 문장은 그대로 두고 버전, 커밋, 날짜만 바꿉니다. 고친 뒤에는 다시 볼 문구가 더 나오지 않습니다.

그다음 나머지를 검사합니다.

```bash
node tools/nbsp.mjs
node --test
node tools/check.mjs --keys $NEW/locales/_keys.desktop.json --missing ../missing.txt
node tools/upstream.mjs --old $NOW --new $NEW --modules ../hermes/packages | sed -n '/^## Other values/,$p'
node tools/new-strings.mjs compare ../hermes
hermes plugins validate .
```

- PR을 올리면 GitHub이 `node --test`와 `node tools/check.mjs`를 Windows와 Linux에서 다시 실행합니다(`.github/workflows/check.yml`). 나머지 명령은 자동으로 돌지 않으므로 직접 실행합니다.
- `missing.txt`는 비어 있어야 합니다. 번역하지도 않고 `tools/left-in-english.json`에 넣지도 않은 키가 여기에 적힙니다.
- `new-strings.mjs compare`의 결과는 이번에는 "새로 처리할 문구가 없습니다"여야 합니다. 그래야 다음 자동 확인 때 이슈가 닫힙니다.
- `hermes plugins validate`가 "key(s) not in the English desktop catalog"라고 경고하는 것은 이전·다음 버전용 문구 때문이며 정상입니다.
- `hermes plugins validate`의 보안 검사(security scan) 결과는 `safe`여야 합니다. `caution`이면 Hermes Desktop의 'Git에서 설치'가 막히고, 명령어 설치는 `--force`를 요구합니다.
- 바뀐 문구는 화면에 띄워 봅니다. 방법은 [아래](#화면에서-확인하기)에 있습니다.
- 번역하는 동안에도 Hermes에 새 문구가 생깁니다. 이 저장소에 올리기 직전에 소스를 새로 받아([1번](#1-소스-받기)) 한 번 더 비교합니다. 몇 개뿐이면 이번 버전에 함께 넣습니다.
- **`desktop/plugin.js`가 화면에 더하는 스타일 규칙은 줄바꿈(`LINE_BREAKS`)과 작은 글씨의 한글 글꼴(`LABEL_FONT`) 둘뿐입니다.** 테스트가 이 둘만 있는지 확인합니다. 규칙을 더하거나 바꿀 때는 다음을 지킵니다.
  - 문구를 고쳐서는 풀 수 없는 문제일 때만 더하고, 한국어 화면(`:root:lang(ko)`)에만 적용합니다.
  - 앱의 요소를 지목하는 선택자를 쓰거나 화면의 요소를 읽고 바꾸지 않습니다. 공식 목록의 규칙(8번, SDK 범위)에 어긋납니다. 글꼴이나 이미지를 인터넷에서 받아 오지도 않습니다.
  - README의 "안전한가요?"에 무엇을 더하는지 적고, 다음 공식 목록 PR에도 적습니다.
  - `LABEL_FONT`는 Hermes의 `--portal-font-signal` 값(`apps/desktop/src/app/redesign/tokens/type.css`)에 한글 글꼴을 끼워 넣은 것입니다. 새 버전에서 이 값이 달라졌으면 맞춰 고치고, Hermes가 한글 글꼴을 직접 넣으면 규칙을 지웁니다. 아래 명령으로 달라진 곳을 봅니다.
    ```bash
    git diff --no-index $OLD/apps/desktop/src/app/redesign/tokens/type.css $NEW/apps/desktop/src/app/redesign/tokens/type.css
    ```
  - 이 규칙의 글꼴 높이(`ascent-override` 102%, `descent-override` 30%)는 Hermes가 작은 글씨에 쓰는 JetBrains Mono의 값입니다. 그래서 한글이 들어가도 줄이 높아지거나 글자가 위아래로 움직이지 않습니다. Hermes가 작은 글씨의 글꼴을 바꾸면 이 값도 새 글꼴에 맞춥니다.
  - 이 규칙의 마지막 값은 `--dt-font-mono`가 아니라 `--portal-font-mono`입니다. 두 값은 같지만 `--portal-font-mono`는 새 인터페이스에만 있습니다. 그래서 기존 인터페이스에서는 규칙 전체가 무시되고 글꼴이 원래대로 남습니다. `--dt-font-mono`로 줄여 쓰면 기존 인터페이스의 음성 설정에 있는 글씨까지 바뀝니다.

### 화면에서 확인하기

코드만 보고 고친 문구는 화면에서 어색하거나 자리에 들어가지 않을 수 있으므로, 바뀐 문구는 실제 화면에 띄워 봅니다. 평소 쓰는 Hermes를 건드리지 않게 설정 폴더(`HERMES_HOME`)를 따로 만들어 시험합니다. 아래는 Windows의 Hermes 1.0.8에서 확인한 방법이고, 이 저장소 폴더에서 실행합니다.

```bash
export HERMES_HOME="$(cygpath -m "$PWD/..")/hermes-test"
mkdir -p "$HERMES_HOME/plugins/hermes-lang-ko-plus"
cp -r plugin.yaml __init__.py locales desktop "$HERMES_HOME/plugins/hermes-lang-ko-plus/"
hermes plugins enable hermes-lang-ko-plus
hermes config set display.language ko
hermes config set webapp.enabled true
hermes config set webapp.port 9377
hermes gateway run --listen 127.0.0.1:9377
```

마지막 명령은 끝나지 않고 계속 돕니다. 다른 창에서 `HERMES_HOME`을 똑같이 정하고 `hermes webapp --no-open --skip-build`를 실행하면 60초 동안 쓸 수 있는 주소가 나옵니다. 그 주소를 브라우저에서 열면 Hermes Desktop과 같은 화면이 나옵니다.

- **앱에서 실행** 스위치는 처음에 꺼져 있습니다. **에이전트 → Hermes → 플러그인**에서 켜야 `desktop/plugin.js`의 문구와 스타일 규칙이 적용됩니다.
- 파일을 고친 뒤에는 다시 복사하고 `hermes gateway run`을 다시 시작합니다. `desktop/plugin.js`는 `$HERMES_HOME/desktop-plugins/hermes-lang-ko-plus/`에도 복사합니다.
- 주소의 `#` 앞에 `?shell=classic`을 넣으면 기존 인터페이스, `?shell=redesign`을 넣으면 새 인터페이스가 열립니다. 언어 팩의 문구는 두 인터페이스에 모두 나오므로 둘 다 봅니다.
- 글꼴, 창 모양, 앱이 켜지는 동안의 문구처럼 브라우저에서 확인할 수 없는 것은 **Hermes Desktop 창**에서 봅니다.
  - 환경 변수 `HERMES_DESKTOP_USER_DATA_DIR`에 시험용 폴더를 정하고 앱을 실행하면 평소 쓰는 설정과 분리된 창이 열립니다. 이 창은 그 폴더 아래의 `hermes-home`을 설정 폴더로 쓰므로, 위와 같은 방법으로 그곳에 팩과 언어 설정을 먼저 넣습니다.
  - 이때 `HERMES_HOME`은 비워 둡니다. `HERMES_DESKTOP_SKIP_PROTOCOL_REGISTRATION=1`도 정합니다. 정하지 않으면 `hermes://` 링크를 여는 앱이 시험용 창으로 바뀔 수 있습니다.
- **바깥으로 보내는 버튼은 시험용 Hermes에서도 실제로 보냅니다.** '디버그 정보 공유'를 누른 뒤에 나오는 'Nous에 보내기'와, '진단 정보 보내기'를 누른 뒤에 나오는 '업로드'가 그렇습니다. 누르면 대화 내용이 들어 있을 수 있는 로그가 Nous에 올라갑니다. 두 버튼은 보내는 방법이 서로 달라서(앞의 것은 웹 주소 `/api/ops/debug-share`, 뒤의 것은 게이트웨이 요청 `diagnostics.share_nous`) 하나를 막아도 다른 하나는 그대로 보냅니다. 보낸 뒤의 문구를 보려면 누를 버튼의 요청을 가짜 응답으로 바꾸고, 바뀌었는지 확인한 다음 누릅니다. 막는 방법을 모르면 누르지 말고 `CHANGELOG.md`의 **확인하지 못한 것**에 적습니다.
- 앱이 스스로 띄우지 않는 문구(오류, 권한 확인 등)는 화면 코드에서 조건을 찾아 시험 자료로 띄웁니다. 띄우지 못한 문구는 `CHANGELOG.md`의 **확인하지 못한 것**에 적습니다.
- 화면을 새로 열면 몇 초 동안 영어로 나오므로 한국어가 나온 뒤에 봅니다. 화면의 글자를 프로그램으로 찾을 때는 줄바꿈 없는 공백(U+00A0)을 보통 공백으로 바꾼 뒤 찾습니다. 그대로 찾으면 화면에 있는 문구도 없다고 나옵니다.
- 끝나면 시작한 프로그램을 모두 끄고 시험 폴더를 지웁니다.

**다음 버전에만 있는 문구**는 설치된 Hermes의 화면에 나오지 않습니다. 받아 둔 소스로 다음 버전의 화면을 만들어 시험용 Hermes에 연결하면 볼 수 있습니다. 화면을 만드는 데 처음에는 3~4분쯤 걸립니다.

```bash
mkdir ../hermes-next
git --git-dir=../hermes/hermes.git archive $(version versions.main) | tar -x -C ../hermes-next --exclude=apps/docs --exclude=website
(cd ../hermes-next/apps/desktop && npx --yes pnpm@$(node -p "require('../../pm/lock.json').packages.pnpm.version") run build:webapp)
export HERMES_WEBAPP_DIST="$(cygpath -m "$PWD/..")/hermes-next/apps/desktop/dist-webapp"
```

`hermes gateway run`과 `hermes webapp`을 실행하는 창 모두에서 마지막 줄처럼 `HERMES_WEBAPP_DIST`를 정하고, 나머지는 위와 똑같이 합니다.

- 화면만 다음 버전이고 그 뒤에서 도는 Hermes는 설치된 버전입니다. 새 Hermes가 정보를 보내 주어야 뜨는 문구는 그대로는 나오지 않습니다. 이런 문구는 `../hermes-next`의 화면 코드에 시험용 페이지를 넣고, 그 문구를 그리는 실제 부품에 시험 자료를 주어 띄웁니다.
- 화면 코드를 고친 뒤에는 `build:webapp`을 다시 실행하고 브라우저에서 새로 고칩니다.

**바뀐 문구를 빠짐없이 보았는지**는 눈으로 세지 말고 번호로 대조합니다. 한 화면에 같은 말로 된 문구가 여럿 있으면 하나만 보고 다 본 것으로 세기 쉽습니다(0.4.18에서 실제로 하나를 그렇게 잘못 셌습니다). 팩을 시험 폴더에 복사한 다음, 지난 버전의 태그를 적어 실행합니다.

```bash
node tools/on-screen.mjs v0.4.17 "$HERMES_HOME" > ../on-screen.js
```

- 그 버전 뒤로 새로 생기거나 바뀐 문구의 끝에 `⟦12⟧` 같은 번호가 붙습니다. 시험 폴더의 팩에만 붙고, 이 저장소의 파일은 그대로입니다. 평소 쓰는 Hermes의 폴더나, 팩을 복사하지 않고 이 저장소에 바로 연결한 폴더를 적으면 아무것도 쓰지 않고 멈춥니다.
- `hermes gateway run`을 다시 시작하고 화면을 연 다음, 브라우저의 개발자 도구(F12) 콘솔에 `../on-screen.js`의 내용을 붙여 넣습니다. 화면을 둘러본 뒤 콘솔에 `missing()`을 입력하면 아직 나오지 않은 문구(`missing`)와, 화면 읽기 프로그램이 읽는 이름으로만 나온 문구(`onlyInNames`)를 알려 줍니다.
- 창을 새로 고치면 처음부터 다시 세므로 다시 붙여 넣습니다. 1.0.8과 다음 버전의 화면을 따로 보았다면, 양쪽 모두에서 나오지 않은 것만 못 본 문구입니다.
- 번호 때문에 문구가 길어지므로 모양과 줄바꿈은 번호 없이 봅니다. 팩을 다시 복사하고 `hermes gateway run`을 다시 시작하면 번호가 사라집니다.

## 5. 이 저장소에 올리기

1. `plugin.yaml`의 `version`을 올립니다. Hermes가 읽는 파일(`plugin.yaml`, `__init__.py`, `locales/`, `desktop/`)을 하나라도 바꿨으면 반드시 올리고, 문서나 도구만 바꿨으면 그대로 둡니다.
2. `CHANGELOG.md`와 `CHANGELOG.en.md` 맨 위에 새 버전을 적습니다. 한 줄 요약 다음에 **바뀐 것**, **확인한 것**, **확인하지 못한 것**으로 나눕니다. 확인하지 않은 것은 확인했다고 쓰지 않습니다. 릴리스 글이 이 두 파일에서 만들어지므로 제목(`## 0.4.17 (2026-12-22)`)과 굵은 소제목의 모양을 지킵니다. `node tools/release-notes.mjs`로 미리 볼 수 있습니다.
3. `README.md`와 `README.en.md`의 개수와 기준 버전을 고치고, "바뀐 점"(최근 네 버전의 한 줄 요약)에 새 버전을 더합니다. 버전, 날짜, 전체 개수가 파일마다 다르거나 문서 안의 링크가 끊기면 테스트가 알려 줍니다. 번역 범위 표의 개수는 비교 도구와 `check.mjs`의 결과를 보고 직접 고칩니다.
4. 화면이 달라졌으면 `docs/`의 이미지를 새로 찍습니다. 대화 내용이나 계정 정보가 보이지 않게 합니다. 대표 이미지는 1200x600입니다. `README.en.md`의 사진 설명에 적힌 Hermes 버전과 팩 버전도 함께 고칩니다.
5. 보이지 않는 문자(U+2060 단어 연결 문자, U+200B 폭 없는 공백, 글자 방향 기호 등)가 들어가지 않았는지 봅니다. `node --test`가 찾아 주고, `node tools/invisible.mjs`가 빼 줍니다.
   - 0.4.4~0.4.6은 GitHub 화면에서 한국어 낱말이 줄 끝에서 나뉘지 않도록 문서의 낱말 글자 사이에 U+2060을 넣었습니다. 그런데 Hermes의 설치 보안 검사가 이 문자가 있는 줄을 숨은 명령일 수 있다며 '높음'으로 보고해 'Git에서 설치'가 막혔습니다. 그래서 0.4.7에서 뺐고, GitHub에서는 낱말이 줄 끝에서 나뉘어 보일 수 있습니다.
6. 새 브랜치에 커밋하고 이 저장소에 PR을 엽니다. 자동 확인이 연 이슈의 문구를 모두 처리했으면 커밋 메시지에 `Closes #<이슈 번호>`를 적습니다. `main`에 올라갈 때 이슈가 닫힙니다. 저장소 주소로 설치하고 자동 업데이트를 켠 사용자는 `main`에 올라간 것을 하루 안에 받으므로, `main`에 바로 커밋하지 않습니다.
   - 커밋의 이메일은 GitHub의 noreply 주소로 합니다. 저장소가 공개되어 있어 커밋에 적힌 이메일은 누구나 볼 수 있고, 한 번 올린 커밋은 나중에 바꿔도 번호로 계속 열립니다.
     - 저장소를 받은 직후, 첫 커밋 전에 이 폴더에서 쓸 주소를 정합니다: `git config --local user.email <noreply 주소>`. 주소는 GitHub의 Settings → Emails에 있습니다.
     - 올리기 전에 `git log --format='%h %ae %ce' origin/main..HEAD`로 모든 커밋의 주소를 확인합니다. 확인하는 명령과 올리는 명령은 따로 실행합니다. 한 줄에 이어 쓰면 결과를 보기 전에 올라갑니다.
   - 공개하기 전에 바뀐 내용 전체를, 고친 사람이 아닌 다른 사람이나 AI가 한 번 더 검토합니다.
   - PR의 자동 검사가 모두 통과했는지 봅니다: `gh pr checks <번호>`.
7. 검사를 마친 커밋을 그대로 `main`에 올립니다. `git push origin <커밋>:refs/heads/main`을 쓰면 PR은 저절로 병합된 것으로 바뀌고, 검사한 커밋과 `main`의 커밋이 같습니다. GitHub의 병합 버튼은 새 커밋을 만듭니다.
8. `main`을 새 폴더에 받아 `node --test`가 통과하는지 확인합니다.
9. 새 버전이면 GitHub이 자동 검사를 마친 뒤 태그(`v<버전>`)와 [릴리스](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases)를 만듭니다. `gh release view v<버전>`으로 확인합니다.
   - 만들어지지 않았으면 `gh run list --workflow check.yml`에서 이유를 봅니다. 직접 만들 때는 아래처럼 합니다.
     ```bash
     node tools/release-notes.mjs <버전> > ../notes.md
     gh release create v<버전> --target <main의 커밋> --title "한국어 언어 팩 v<버전>" --notes-file ../notes.md
     ```
   - 한 번 낸 릴리스의 태그는 옮기거나 지우지 않습니다. 번역을 고치려면 새 버전을 냅니다.
   - 글만 틀렸으면 CHANGELOG를 고쳐 올린 뒤, 위의 첫 명령으로 그 버전의 글을 다시 만들어 `gh release edit v<버전> --notes-file ../notes.md`로 바꿉니다. 0.4.12까지의 릴리스는 맨 위에 실제 공개일을 따로 적었고(0.4.12는 첨부 파일 안내도), 이 도구는 그 줄을 만들지 않으므로 옮겨 적습니다.
   - 검수 시트처럼 언어 팩이 쓰지 않는 큰 파일은 저장소에 넣지 않고 그 버전의 릴리스에 첨부합니다. 저장소에 넣으면 Git으로 설치하는 사람이 모두 함께 받습니다. 첨부할 파일의 이름은 영문으로 짓습니다(GitHub이 한글 이름을 바꿉니다).

### 다른 사람이 PR을 보냈을 때

- 이 저장소에 처음 PR을 보낸 사람의 것은 승인해야 자동 검사가 돕니다. 바뀐 파일을(특히 `.github/workflows/`) 먼저 보고 PR 페이지에서 승인합니다.
- 번역을 바꾼 PR은 바로 병합하지 않습니다. 버전이 그대로인 채 `main`에 들어가면 Git으로 설치한 사용자가 같은 버전 번호로 다른 번역을 받게 되고, `main`의 자동 검사도 실패합니다. `gh pr checkout <번호>`로 받아 새 브랜치를 만들고, 그 커밋 위에 공백 정리(`node tools/nbsp.mjs`), 버전, CHANGELOG를 더해 위의 1번부터 진행합니다. 보낸 사람의 커밋이 그대로 `main`에 들어가면 그 PR도 병합된 것으로 바뀝니다.

## 6. 공식 목록에 반영하기

Hermes Market은 `NousResearch/hermes-agent`의 `plugin-catalog/hermes-lang-ko-plus.yaml`에 적힌 커밋을 설치합니다. 이 저장소에 올린 것만으로는 사용자에게 가지 않습니다.

1. 열려 있는 PR이 있는지 봅니다.
   ```bash
   gh pr list --repo NousResearch/hermes-agent --author KimDaeHwan99 --state open
   ```
   있으면 새 PR을 만들지 않고, [주기](#주기)의 규칙에 따라 그 PR의 브랜치를 고치거나 그대로 두고 기다립니다. 관리자의 검토가 시작됐는지는 아래 명령으로 봅니다.
   ```bash
   gh pr view <번호> --repo NousResearch/hermes-agent --json mergeStateStatus,reviewDecision,reviews,comments,statusCheckRollup
   ```
   - 의견이나 검토를 남긴 사람의 `authorAssociation`이 `OWNER`, `MEMBER`, `COLLABORATOR`이거나 자동 검사 결과(`statusCheckRollup`)가 있으면 시작된 것입니다. `CONTRIBUTOR`의 의견은 관리자의 검토가 아니지만, 지적한 내용은 확인합니다.
   - PR을 고칠 때는 항목 파일뿐 아니라 PR의 제목과 본문도 새 버전에 맞추고, 무엇이 달라졌는지 본문에 적습니다. 방법은 아래 3번부터 5번까지와 같습니다.
2. 열린 PR이 없으면 새 PR을 올릴 때인지 확인합니다. 최신 Hermes 정식 버전의 소스를 받고([1번](#1-소스-받기)), 공식 목록에 올라간 버전(항목 파일의 `sha`)과 이 저장소의 최신 버전을 그 정식 버전의 키 목록으로 각각 검사합니다.
   ```bash
   git worktree add ../catalog-pin <항목 파일의 sha>
   node ../catalog-pin/tools/check.mjs --keys $NOW/locales/_keys.desktop.json
   node tools/check.mjs --keys $NOW/locales/_keys.desktop.json
   git worktree remove ../catalog-pin
   ```
   - 공식 목록 버전 쪽의 `left to English` 수가 더 많으면, 그 정식 버전의 문구 일부가 공식 목록 버전으로는 영어로 남는 것이므로 새 PR을 올릴 때입니다. 예를 들어 1.0.7에서는 0.2.0이 295개, 0.4.3이 78개를 영어로 남깁니다.
   - 수가 같아도, [CHANGELOG.md](../CHANGELOG.md)에 적힌 다음 버전용으로 고쳐 둔 문구(영어가 바뀐 문구)가 그 정식 버전에 들어갔다면 새 PR을 올릴 때입니다.
   - 둘 다 아니면 아직 올리지 않습니다. 사용자 눈에 띄는 문제를 고친 버전은 [주기](#주기)대로 기다리지 않고 올립니다.

   올릴 때가 되면 최신 `main`에서 새 브랜치를 만들어 새 PR을 엽니다.
3. 항목 파일에서 `sha`, `version`, `image`와 `screenshots` 주소 속 커밋을 모두 새 커밋으로 바꿉니다. `description`에 적힌 Hermes 버전도 확인합니다. 표지(`docs/catalog-cover.jpg`)와 스크린샷에 예전 문구가 남아 있으면 먼저 새로 찍어 이 저장소에 올리고, 그 커밋을 적습니다. 플러그인이 하는 일이 달라졌으면 `description`과 PR 본문에 그대로 적습니다(0.4.0부터 줄바꿈 스타일 규칙을, 0.4.14부터 작은 글씨의 한글 글꼴 규칙을 화면에 더합니다).
4. PR의 브랜치를 받은 hermes-agent 폴더에서 검사합니다. 첫 번째 명령에는 `ruamel.yaml`이 설치된 Python이 필요합니다.
   ```bash
   python scripts/validate_plugin_catalog.py plugin-catalog/hermes-lang-ko-plus.yaml
   hermes plugins validate <이 저장소 폴더> --catalog-entry plugin-catalog/hermes-lang-ko-plus.yaml
   ```
   - Hermes는 PR에서 `scripts/ci/catalog_validate_pinned_entries.py`도 돌립니다. 이 검사는 스크립트 파일 하나에 GitHub 다운로드 주소(`releases/latest` 등)와 파일을 쓰는 코드가 함께 있으면, 실제로 하는 일과 관계없이 스스로 업데이트하는 플러그인으로 보고 거절합니다. `tools/`의 파일도 봅니다. 0.4.18과 처음 올린 0.4.19의 `tools/new-strings.mjs`가 여기에 걸렸습니다. `node --test`가 이런 파일을 찾아 줍니다. Hermes가 찾는 낱말을 바꿨으면 `tests/pack.test.mjs`도 맞춥니다.
5. PR 본문에는 이전 커밋과 새 커밋의 비교 주소, 바뀐 파일 통계, 실제로 실행한 검사와 결과를 적습니다.
6. 승인은 Hermes 관리자가 합니다. 병합된 뒤 목록에 게시되기까지 시간이 걸리고, 앱은 목록을 최대 6시간 보관합니다.
