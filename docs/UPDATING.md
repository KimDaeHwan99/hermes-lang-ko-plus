# 새 Hermes 버전에 맞추는 순서

이 팩을 관리하는 사람(또는 AI 도우미)을 위한 문서입니다. 사용만 한다면 읽지 않아도 됩니다. 이 저장소와 공개된 Hermes 소스만 있으면 어느 컴퓨터에서든 처음부터 할 수 있습니다.

**순서**: [주기](#주기) · [준비물](#준비물) · [1. 소스 받기](#1-소스-받기) · [2. 달라진 문구 찾기](#2-달라진-문구-찾기) · [3. 번역 규칙](#3-번역-규칙) · [4. 검사](#4-검사) · [5. 이 저장소에 올리기](#5-이-저장소에-올리기) · [6. 공식 목록에 반영하기](#6-공식-목록에-반영하기)

## 주기

- **일주일에 한 번** 새 문구가 있는지 확인합니다. Hermes 정식 버전은 며칠에 한 번꼴로 나옵니다.
- 새 문구나 뜻이 바뀐 문구가 **있을 때만** 새 버전을 올립니다. 없으면 아무것도 하지 않습니다.
- 공식 목록 PR이 열려 있는 동안에는 **그 PR을 고치지 않습니다.** 그 사이의 새 버전은 이 저장소에만 올립니다.
  - 고칠 때마다 Hermes 관리자가 자동 검사를 다시 승인하고, 늘어난 변경을 다시 읽어야 하기 때문입니다.
  - 관리자가 수정을 요청했거나 PR에 올린 버전에 문제가 있을 때만 고칩니다.
- **새 PR은 병합 직후에 올리지 않고, Hermes 정식 버전이 새로 나왔을 때 필요하면 올립니다.**
  - 새 정식 버전에서 공식 목록에 올라간 버전으로는 영어로 남거나 뜻이 맞지 않는 문구가 생기면, 그때까지 쌓인 변경을 모아 **새 PR 하나**로 올립니다(Hermes 목록 규칙 4: 버전 갱신은 새 PR로 합니다). 확인 방법은 [6번](#6-공식-목록에-반영하기)의 2단계에 있습니다.
  - 다음 버전용 문구만 더한 버전(예: 0.4.3)은 지금 나와 있는 Hermes의 화면을 바꾸지 않습니다. 그래서 기다려도 사용자에게 손해가 없고, PR을 올리는 횟수와 기다리는 시간이 줄어듭니다.
  - 공식 목록의 버전에 사용자 눈에 띄는 문제(틀린 번역, 깨진 화면 등)가 있으면 기다리지 않고 올립니다.
- 같은 때에, Hermes가 **내장 플러그인(Bot Mode, 칸반)의 문구**를 언어 팩에 열었는지도 봅니다.
  - `locales/_keys.desktop.json`에 `plugins.`로 시작하는 키가 생겼거나 `apps/desktop/src/i18n/plugin-i18n.ts`가 언어 팩의 문구를 읽기 시작했다면 열린 것입니다. 그때 그 문구(수백 개)를 번역합니다.
  - 1.0.8과 2026-12-20의 개발 코드(`02b8f33`)에도 아직 길이 없어서 **에이전트 만들기** 창 등이 영어로 남습니다(배경: NousResearch/hermes-agent 이슈 139461, 병합되지 않고 닫힌 PR 135571).

## 준비물

- git, GitHub CLI(`gh`, 로그인된 상태), Node.js
- 비교 도구(`tools/upstream.mjs`)가 쓸 패키지 폴더. [1번 아래](#비교-도구용-패키지-폴더)에서 준비합니다.
- 아래 명령은 Git Bash 기준입니다.

## 1. 소스 받기

`locales/ko.desktop.yaml` 맨 위에 이 팩이 마지막으로 맞춘 Hermes 버전과 커밋이 적혀 있습니다. 그 버전을 `old`로, 맞출 버전(보통 `main`)을 `new`로 받습니다.

```bash
export MSYS_NO_PATHCONV=1
git clone https://github.com/KimDaeHwan99/hermes-lang-ko-plus.git
for v in v1.0.7 main; do
  git clone -c core.longpaths=true --depth 1 --filter=blob:none --sparse --branch $v https://github.com/NousResearch/hermes-agent.git hermes-$v
  git -C hermes-$v sparse-checkout set --no-cone /apps/desktop/src/ /apps/desktop/electron/ /apps/desktop/package.json /apps/shared/ /packages/ /locales/ /scripts/validate_plugin_catalog.py
done
```

`main`까지 미리 번역해 두면, 사용자가 Hermes를 업데이트했을 때 팩을 새로 받지 않아도 한국어로 나옵니다. 설치된 Hermes에 없는 키는 무시되므로 미리 넣어도 문제가 없습니다.

Windows에서 "Filename too long" 오류가 나지 않게 `core.longpaths`를 켜고 받습니다. 정식 버전 태그를 받을 때 `is not a commit!` 경고가 나올 수 있지만, 소스는 그대로 받아집니다.

### 비교 도구용 패키지 폴더

비교 도구는 esbuild와, Hermes 화면 코드가 불러오는 패키지가 필요합니다. 읽기만 합니다.

설치된 Hermes에 `node_modules`가 있으면(`%LOCALAPPDATA%\hermes\hermes-agent\apps\desktop\node_modules`) 그 `hermes-agent` 폴더를 그대로 씁니다.

```bash
MODS="$(cygpath -m "$LOCALAPPDATA")/hermes/hermes-agent"
```

없으면 필요한 패키지만 따로 받습니다. Windows용 묶음 설치판(`C:\Program Files\WindowsApps` 아래에 설치되는 Hermes)에는 없습니다.

```bash
mkdir -p mods/apps/desktop && cd mods/apps/desktop
npm init -y
npm install esbuild react react-dom nanostores @nanostores/react @assistant-ui/core @assistant-ui/react @assistant-ui/react-streamdown @tanstack/react-query react-router clsx tailwind-merge dompurify lucide-react @tabler/icons-react @icons-pack/react-simple-icons pixelarticons
mkdir -p node_modules/@hermes && cp -r ../../../hermes-main/apps/shared node_modules/@hermes/shared
cd ../../.. && MODS="$(cygpath -m "$PWD")/mods"
```

`@hermes/shared`는 npm에 없는 Hermes 내부 패키지라 소스에서 복사합니다. `npm install`을 다시 실행하면 지워지므로 그때는 다시 복사합니다. 도구가 "Could not resolve"라며 다른 패키지 이름을 대면 그 패키지를 `npm install`로 추가합니다.

## 2. 달라진 문구 찾기

```bash
cd hermes-lang-ko-plus
node tools/upstream.mjs --old ../hermes-v1.0.7 --new ../hermes-main --modules "$MODS" > ../report.txt
```

결과는 다음 순서로 나옵니다.

| 항목 | 할 일 |
| --- | --- |
| `New` | 번역합니다. `[in the pack]`이 붙은 것은 이미 번역되어 있습니다. |
| `English changed under the same key` | 지금 한국어(`KO`)가 새 뜻에도 맞는지 확인합니다. |
| `Only the code around the sentence changed` | 대부분 영어 단수·복수 처리라 고칠 것이 없습니다. `[desktop/plugin.js]`가 붙은 것은 분기가 달라졌는지 봅니다. |
| `Removed` | 지우지 않습니다. 이전 버전 사용자를 위해 남겨 둡니다. |
| `The pack in each version` | `wrong`은 두 버전 모두 0이어야 합니다. |

`(not plain text, read the source)`로 나오는 항목은 Hermes 소스에서 직접 확인합니다.

## 3. 번역 규칙

- 용어는 [README의 주요 용어](../README.md#주요-용어)를 따르고, 같은 화면의 기존 번역을 먼저 찾아 맞춥니다.
- **같은 기능을 가리키는 영어는 늘 같은 한국어로 옮깁니다.** 문장에 따라 형태는 바뀌어도 낱말은 바꾸지 않습니다. 영어 낱말 하나가 다른 것을 가리킬 때만 다르게 옮기고, README의 표와 `tests/terms.test.mjs`에 함께 적습니다. 낱말을 바꾸면 바꾸기 전의 낱말을 이 테스트의 `RETIRED`에 넣어 다시 쓰이지 않게 합니다.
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
- 문구만 보고 옮기지 말고, 그 키가 쓰이는 화면 코드를 찾아 무엇이 `{0}`에 들어가는지, 토스트·버튼·본문·결합 문구 중 어디에 쓰이는지 확인합니다.
- **같은 키의 뜻이 버전마다 다르면 두 버전에서 모두 맞는 문장으로 씁니다.** 팩은 Hermes 버전을 구분할 수 없습니다. 개인정보, 삭제, 결제 안내는 어느 버전에서도 틀린 말이 되면 안 됩니다.
- `{0}` 같은 자리 표시자는 빠뜨리지 않습니다.
- **실행 중에 들어오는 이름 뒤에 `을(를)`, `(으)로`처럼 조사를 둘씩 적지 않습니다.** 이름은 대부분 영문이라 번역 파일에서는 조사를 고를 수 없습니다. 아래 셋 가운데 문장에 맞는 것을 씁니다. 번역 파일이나 스크립트 함수의 결과에 이런 표기가 있으면 테스트가 실패합니다.
  1. 이름 뒤에 그 이름이 가리키는 것을 적습니다: `{0} 모델을`, `{0} 계정으로`, `“{0}” 스킬을`. 화면 코드에서 그 자리에 무엇이 들어오는지 확인하고, 들어올 수 있는 모든 값에 맞는 말을 고릅니다. 같은 화면의 다른 문구가 그것을 무엇이라고 부르는지도 맞춥니다.
  2. 형태가 하나뿐인 말을 씁니다: `{0}에서`, `{0}의`, `{0}에`, `{0}만`, `{0}입니다`.
  3. 에이전트 이름이 주어인 문장처럼 1과 2로는 어색한 문장은 `desktop/plugin.js`의 함수로 옮기고 `agentIs`, `toAgent`, `quoted`를 씁니다. 그 밖의 이름은 `named(이름, '를', '모델')`처럼 씁니다("gemma-3-12b를 삭제했습니다"). 이 함수들은 이름을 한국어로 읽었을 때의 끝소리로 조사를 고릅니다("Hermes가", "코딩봇이", "Sam으로"). 괄호로 끝나는 이름은 괄호 앞의 말을 봅니다. 읽는 법이 여럿인 이름은 가장 흔한 읽기를 따르고("Bob이", "New York이"), 이모지나 한자처럼 읽는 법을 정할 수 없는 글자로 끝나는 이름에만 명사를 붙입니다("🤖 에이전트가"). `redesign.*` 키는 함수를 쓸 수 없으므로 1이나 2로 씁니다.
- 발음 규칙(`desktop/plugin.js`의 `wordSound`, `lastSound`)을 고칠 때는 같은 기능에서 이름마다 문장 모양이 달라지지 않도록, 읽는 법이 갈리는 이름도 가장 흔한 읽기 하나로 정합니다. 끝 철자 규칙과 다르게 읽히는 단어는 `WORD_SOUNDS`에 넣습니다. 숫자는 한국어로 읽습니다(일, 이, 삼). 고친 뒤에는 테스트에 예시를 더합니다.
- **Hermes가 시간이나 낱말을 영어로 만들어 넣는 문장도 `desktop/plugin.js`의 함수로 옮깁니다.** 화면 코드에서 `{0}`에 무엇이 들어오는지 확인합니다. "12s", "1:05", "2d 3h" 같은 시간은 `koreanTime`, "about 5 minutes"는 `koreanWait`으로 바꾸고, "tools", "search" 같은 낱말은 `WORDS`에 더해 `koreanWord`로 바꿉니다. 음성 대화에서 승인을 묻는 내용은 `koreanRequest`가 바꿉니다. 처음 보는 값은 들어온 그대로 보여 줍니다. 새 모양이 생기면 테스트에 예시를 더합니다.
- "could not"은 "하지 못했습니다", "cannot"은 "할 수 없습니다"로 구분합니다.
- 괄호는 앞말에 붙여 씁니다: `전환(무료)`.
- 번역문에는 보통 공백만 입력합니다. 다 고친 뒤 `node tools/nbsp.mjs`를 실행하면 "할 수", "실행 중", "한 번", "메시지 수"처럼 뒷말만 다음 줄로 넘어가면 어색한 자리의 공백이 줄이 바뀌지 않는 공백(U+00A0)으로 바뀝니다. 직접 입력하지 않습니다. 단축키 이름(`keybinds.*`)은 도구가 건너뜁니다. 단축키 목록의 검색이 입력한 문구를 통째로 찾기 때문입니다.
- 분기나 배열이 필요한 항목은 `desktop/plugin.js`에 넣고 YAML에는 넣지 않습니다. 스크립트의 문장도 위의 조사 규칙을 따릅니다(`${model} 모델을`). 함수가 새로운 모양의 인수를 받으면 `tests/terms.test.mjs`의 `SAMPLES`에 그 모양을 더합니다. 그래야 인수에 따라 갈리는 문장을 빠짐없이 검사합니다.
- `redesign.<영역>.*` 키는 새 인터페이스 화면이 자체적으로 가진 문구입니다(Hermes 1.0.3부터, 영어 원문은 각 화면의 `*-copy.ts`). 문자열만 받으므로 영어가 함수인 항목도 YAML의 `{0}`, `{1}` 문장으로만 바꿀 수 있고 `desktop/plugin.js`의 함수는 쓰이지 않습니다. 인수에 따라 갈리는 문장은 어느 경우에도 맞는 한 문장으로 적습니다.
- 새 인터페이스가 다르게 표기하는 키(약 590개)는 새 인터페이스의 영어(`apps/desktop/src/i18n/redesign/en.ts`)를 기준으로 번역합니다.
- 디버그 정보 공유 문구(`commandCenter.maintenance.debugShare*`)는 Hermes 1.0.3부터의 동작(Nous에 전체 로그를 비공개 전송)을 기준으로 적었습니다. 1.0.2 이하는 공개 붙여넣기 서비스에 요약을 올리므로, 보내기 전 확인 창에만 그 안내를 한 줄 남겨 두었습니다. 1.0.2 이하를 쓰는 사람이 드물어지면 그 줄도 지우세요.
- YAML은 키 순서로 정렬하고, 맨 위의 기준 버전·커밋과 항목 수를 고칩니다.

## 4. 검사

```bash
node tools/nbsp.mjs
node --test
node tools/check.mjs --keys ../hermes-main/locales/_keys.desktop.json --missing ../missing.txt
node tools/upstream.mjs --old ../hermes-v1.0.7 --new ../hermes-main --modules "$MODS" | tail -4
hermes plugins validate .
```

- `missing.txt`에는 일부러 영어로 둔 77개만 남아야 합니다.
- `hermes plugins validate`가 "key(s) not in the English desktop catalog"라고 경고하는 것은 이전·다음 버전용 문구 때문이며 정상입니다.
- `hermes plugins validate`의 보안 검사(security scan) 결과는 `safe`여야 합니다. `caution`이면 Hermes Desktop의 'Git에서 설치'가 막히고, 명령어 설치는 `--force`를 요구합니다.
- 가능하면 이 팩을 설치한 Hermes Desktop에서 바뀐 화면을 직접 엽니다. 파일을 손으로 바꿨다면 `hermes gateway restart`를 하고 앱을 다시 켜야 보입니다.
- `desktop/plugin.js`가 화면에 더하는 것은 줄바꿈 스타일 규칙 하나(`LINE_BREAKS`)뿐이어야 합니다. 앱의 요소를 지목하는 선택자를 쓰거나 화면의 요소를 읽고 바꾸면 공식 목록의 규칙(8번, SDK 범위)에 어긋납니다. 테스트가 이 규칙 하나만 있는지 확인합니다.

## 5. 이 저장소에 올리기

1. `plugin.yaml`의 `version`을 올립니다.
2. `CHANGELOG.md`와 `CHANGELOG.en.md` 맨 위에 새 버전을 적습니다. 한 줄 요약 다음에 **바뀐 것**, **확인한 것**, **확인하지 못한 것**으로 나눕니다. 확인하지 않은 것은 확인했다고 쓰지 않습니다.
3. `README.md`와 `README.en.md`의 개수와 기준 버전을 고치고, "바뀐 점"(최근 네 버전의 한 줄 요약)에 새 버전을 더합니다.
4. 화면이 달라졌으면 `docs/`의 이미지를 새로 찍습니다. 대화 내용이나 계정 정보가 보이지 않게 합니다. 대표 이미지는 1200x600입니다.
5. 보이지 않는 문자(U+2060 단어 연결 문자, U+200B 폭 없는 공백, 글자 방향 기호 등)가 들어가지 않았는지 봅니다. `node --test`가 찾아 주고, `node tools/invisible.mjs`가 빼 줍니다.
   - 0.4.4~0.4.6은 GitHub 화면에서 한국어 낱말이 줄 끝에서 나뉘지 않도록 문서의 낱말 글자 사이에 U+2060을 넣었습니다. 그런데 Hermes의 설치 보안 검사가 이 문자가 있는 줄을 숨은 명령일 수 있다며 '높음'으로 보고해 'Git에서 설치'가 막혔습니다. 그래서 0.4.7에서 뺐고, GitHub에서는 낱말이 줄 끝에서 나뉘어 보일 수 있습니다.
6. `main`에 올립니다.

## 6. 공식 목록에 반영하기

Hermes Market은 `NousResearch/hermes-agent`의 `plugin-catalog/hermes-lang-ko-plus.yaml`에 적힌 커밋을 설치합니다. 이 저장소에 올린 것만으로는 사용자에게 가지 않습니다.

1. 열려 있는 PR이 있는지 봅니다.
   ```bash
   gh pr list --repo NousResearch/hermes-agent --author KimDaeHwan99 --state open
   ```
   있으면 [주기](#주기)의 규칙대로 그 PR은 두고 병합을 기다립니다. 관리자가 수정을 요청했거나 PR에 올린 버전에 문제가 있을 때만 그 PR의 브랜치를 고칩니다.
2. 열린 PR이 없으면 새 PR을 올릴 때인지 확인합니다. 최신 Hermes 정식 버전의 소스를 받고([1번](#1-소스-받기)), 공식 목록에 올라간 버전(항목 파일의 `sha`)과 이 저장소의 최신 버전을 그 정식 버전의 키 목록으로 각각 검사합니다.
   ```bash
   git worktree add ../catalog-pin <항목 파일의 sha>
   node ../catalog-pin/tools/check.mjs --keys ../hermes-<정식 버전>/locales/_keys.desktop.json
   node tools/check.mjs --keys ../hermes-<정식 버전>/locales/_keys.desktop.json
   git worktree remove ../catalog-pin
   ```
   - 공식 목록 버전 쪽의 `left to English` 수가 더 많으면, 그 정식 버전의 문구 일부가 공식 목록 버전으로는 영어로 남는 것이므로 새 PR을 올릴 때입니다. 예를 들어 1.0.7에서는 0.2.0이 295개, 0.4.3이 78개를 영어로 남깁니다.
   - 수가 같아도, [CHANGELOG.md](../CHANGELOG.md)에 적힌 다음 버전용으로 고쳐 둔 문구(영어가 바뀐 문구)가 그 정식 버전에 들어갔다면 새 PR을 올릴 때입니다.
   - 둘 다 아니면 아직 올리지 않습니다. 사용자 눈에 띄는 문제를 고친 버전은 [주기](#주기)대로 기다리지 않고 올립니다.

   올릴 때가 되면 최신 `main`에서 새 브랜치를 만들어 새 PR을 엽니다.
3. 항목 파일에서 `sha`, `version`, `image`와 `screenshots` 주소 속 커밋을 모두 새 커밋으로 바꿉니다. `description`에 적힌 Hermes 버전도 확인합니다. 표지(`docs/catalog-cover.jpg`)와 스크린샷에 예전 문구가 남아 있으면 먼저 새로 찍어 이 저장소에 올리고, 그 커밋을 적습니다. 플러그인이 하는 일이 달라졌으면 `description`과 PR 본문에 그대로 적습니다(0.4.0부터 화면에 스타일 규칙 하나를 더합니다).
4. 검사합니다. 첫 번째 명령에는 `ruamel.yaml`이 설치된 Python이 필요합니다.
   ```bash
   python scripts/validate_plugin_catalog.py plugin-catalog/hermes-lang-ko-plus.yaml
   hermes plugins validate <이 저장소 폴더> --catalog-entry plugin-catalog/hermes-lang-ko-plus.yaml
   ```
5. PR 본문에는 이전 커밋과 새 커밋의 비교 주소, 바뀐 파일 통계, 실제로 실행한 검사와 결과를 적습니다.
6. 승인은 Hermes 관리자가 합니다. 병합된 뒤 목록에 게시되기까지 시간이 걸리고, 앱은 목록을 최대 6시간 보관합니다.
