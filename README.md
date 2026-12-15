# Hermes Desktop 한국어 언어 팩 (hermes-lang-ko-plus)

[Hermes Desktop](https://github.com/NousResearch/hermes-agent) 화면을 한국어로 바꿔 주는 한글화 플러그인입니다. Hermes의 영어 문구 7,400여 개를 하나씩 원문과 대조해 번역하고 검수했습니다.

English: [README.en.md](README.en.md)

![한국어로 표시된 설정 첫 화면](docs/screenshots/settings-home.jpg)

## 한눈에 보기

- **무엇을 하나요?** 메뉴, 설정, 대화 화면, 알림 문구 등 Hermes Desktop의 글자를 한국어로 보여 줍니다.
- **무료인가요?** 네. MIT 라이선스의 오픈 소스입니다.
- **안전한가요?** 글자만 바꿉니다. 인터넷에 접속하지 않고, 아무것도 저장하지 않으며, 대화 내용이나 파일을 읽지 않습니다. ([자세히](#안전한가요))
- **전부 한국어가 되나요?** Hermes 1.0.3부터는 거의 모든 화면이 한국어입니다. 이름·주소처럼 일부러 영어로 둔 것과, Hermes가 언어 팩에 열어 두지 않은 일부 문구만 영어로 남습니다. Hermes 1.0.2까지는 새 인터페이스의 일부 화면(설정 일부 등, 약 1,200개 문구)이 Hermes 구조상 영어로 남으니, Hermes를 업데이트하세요. ([자세히](#영어가-남아-있는-화면이-있어요))
- **공식 목록에 등재**: Hermes 관리자의 검토를 거쳐 2026-12-11에 Hermes 공식 플러그인 목록(카탈로그)에 올랐습니다. ([NousResearch/hermes-agent#167827](https://github.com/NousResearch/hermes-agent/pull/167827))
- **필요한 버전**: Hermes Agent 0.21.6 이상. 1.0.3 이상을 권장합니다. 번역은 Hermes 1.0.4의 문구와, 다음 버전에 들어갈 예정인 새 문구(2026-12-15 개발 코드 기준 72개)까지 포함합니다. 설치된 Hermes에 없는 문구는 무시되고, Hermes를 업데이트하면 그때부터 나옵니다.

## 설치

두 가지 방법이 있습니다. 편한 쪽 하나만 하면 됩니다.

> **이미 `hermes-lang-ko`를 쓰고 있다면** 먼저 지워야 합니다. 두 팩이 같은 언어 이름(`ko`)을 쓰기 때문에 하나만 설치해야 합니다. 방법은 [아래](#기존-hermes-lang-ko를-쓰고-있어요)에 있습니다.

### 방법 1: Hermes Desktop 화면에서 설치

1. 왼쪽 메뉴에서 **Hermes Market**을 엽니다.
2. 플러그인 검색 칸에 `한국어` 또는 `hermes-lang-ko-plus`를 입력하고, 목록에 나온 항목을 골라 설치합니다. 이름이 비슷한 `hermes-lang-ko`는 다른 팩이니 끝에 `-plus`가 붙은 것을 고르세요.
3. [한국어로 바꾸기](#한국어로-바꾸기)로 넘어갑니다.

목록에 보이지 않으면(목록이 아직 새로 고쳐지지 않았을 수 있습니다) 저장소 주소로 직접 설치할 수 있습니다.

1. Hermes Market의 플러그인 목록 오른쪽 위에서 **Install from Git**(한국어 화면에서는 **Git에서 설치**)을 누릅니다.
2. 저장소 주소 칸에 아래 주소를 붙여 넣습니다.

   ```text
   https://github.com/KimDaeHwan99/hermes-lang-ko-plus
   ```

3. **Review repository**(저장소 검토)를 누르고, 포함 항목에 **Agent plugin**과 **Desktop UI**가 모두 있는지 확인한 뒤 **Install**(설치)을 누릅니다.
4. [한국어로 바꾸기](#한국어로-바꾸기)로 넘어갑니다.

### 방법 2: 명령어로 설치

터미널(Windows는 PowerShell)을 열고 아래 두 줄을 차례로 실행합니다.

```bash
hermes plugins install hermes-lang-ko-plus --enable
```

```bash
hermes config set display.language ko
```

첫 줄은 Hermes 공식 목록에 등록된(검토를 마친) 버전을 내려받아 켭니다. 둘째 줄은 Hermes의 표시 언어를 한국어(`ko`)로 정합니다.

공식 목록의 버전 대신 이 저장소의 최신 내용을 받으려면 첫 줄의 `hermes-lang-ko-plus` 자리에 `KimDaeHwan99/hermes-lang-ko-plus`를 쓰세요.

Windows에서 `hermes` 명령을 찾을 수 없다고 나오면 `hermes` 대신 `& "$env:LOCALAPPDATA\hermes\bin\hermes.exe"`를 쓰세요(기본 설치 위치 기준).

**명령어로 설치했다면 스위치를 하나 더 켜야 합니다.** Hermes Desktop은 명령어로 설치한 플러그인의 화면용 부분을 꺼 둔 채로 가져옵니다. 켜지 않으면 입력창 안내 문구와 인사말 같은 일부 문장이 영어로 남습니다.

1. Hermes Desktop에서 **에이전트**를 열고, 사용하는 에이전트를 누릅니다.
2. **플러그인**(영어 화면에서는 **Plugins**)을 누릅니다.
3. 아래쪽 **앱에서 실행**(영어 화면에서는 **Runs in the app**) 목록에서 **한국어 언어 팩 (hermes-lang-ko-plus)** 의 스위치를 켭니다. 0.3.0까지는 이름이 **Korean language pack (plus)** 입니다.

![앱에서 실행 목록에 있는 한국어 언어 팩 스위치](docs/screenshots/desktop-half-switch.jpg)

켜는 즉시 적용되고, 한 번 켜면 계속 유지됩니다.

## 한국어로 바꾸기

명령어의 둘째 줄을 실행했다면 이미 한국어입니다. 화면에서 바꾸려면 설정(Settings)을 열고 **Language** 항목에서 **한국어**를 고릅니다. 한국어로 바뀐 뒤에는 이 항목이 **설정 → 화면 → 언어**로 보입니다.

![설정의 화면 페이지에 있는 언어 항목](docs/screenshots/settings-display.jpg)

언어 목록에 한국어가 보이지 않으면 Hermes Desktop을 완전히 끈 뒤 다시 켜 보세요. 팩 파일을 직접 바꿨는데 화면이 그대로라면 `hermes gateway restart`로 게이트웨이를 다시 시작하세요.

## 잘 설치됐는지 확인

- 왼쪽 메뉴가 **대화 / 에이전트 / 연결 / 라이브러리 / 루틴 / 설정**으로 보입니다. (Hermes Market은 이름이라 그대로 둡니다.)
- 새 대화의 입력창에 **"Hermes에게 무엇이든 물어보세요"** 같은 한국어 안내 문구가 보입니다. 영어로 보이면 [위의 스위치](#방법-2-명령어로-설치)가 꺼져 있는 것입니다.

![한국어로 표시된 입력창 안내 문구](docs/screenshots/composer-placeholder.jpg)

명령어로도 확인할 수 있습니다.

```bash
hermes plugins list
```

목록에 `hermes-lang-ko-plus`가 `enabled`로 나오면 설치된 것입니다.

## 자주 묻는 질문

### 영어가 남아 있는 화면이 있어요

대부분 정상입니다. 원인은 네 가지입니다.

- **Hermes 1.0.2 이하의 한계(약 1,200개 문구).** 새 인터페이스의 일부 화면(설정 첫 화면의 설명, 라이브러리의 표 머리글, 왼쪽 메뉴의 Connections·Notifications 등)은 문구가 Hermes 내부에 따로 들어 있어, Hermes 1.0.2까지는 내장된 9개 언어만 표시할 수 있습니다. 한국어는 그 9개에 없어서 어떤 언어 팩을 써도 영어로 나옵니다. 이 팩에서 개선을 요청했고([NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803)), Hermes 관리자가 2026-12-12에 고쳤습니다([#168631](https://github.com/NousResearch/hermes-agent/pull/168631)). 이 팩에는 그 화면의 번역 1,238개가 들어 있으므로, Hermes를 1.0.3 이상으로 업데이트하면 따로 할 일 없이 한국어로 바뀝니다.
- **Hermes 코드에 직접 적힌 문구.** Hermes 1.0.4에서도 에이전트 목록의 "Your agents", "AI accounts & keys", 컴퓨터 이름 "This device" 등은 언어 팩이 바꿀 수 없는 곳에 있어 영어로 나옵니다.
- **일부러 영어로 둔 77개.** Hermes, GitHub 같은 이름, 주소(URL), 단위처럼 번역할 내용이 없는 항목입니다.
- **앱이 켜지는 동안의 첫 화면.** "Loading the desktop app..." 같은 문구는 언어 팩을 불러오기 전에 나오므로 잠깐 영어로 보입니다.

위 경우가 아닌데 영어가 보이면 번역이 빠진 것일 수 있으니 [알려 주세요](#오역과-빠진-번역-알리기).

### 입력창 안내 문구나 인사말만 영어예요

명령어로 설치한 뒤 화면용 스위치를 켜지 않은 경우입니다. [방법 2의 스위치 켜기](#방법-2-명령어로-설치)를 따라 하세요.

### 기존 `hermes-lang-ko`를 쓰고 있어요

먼저 기존 팩을 지운 다음 이 팩을 설치하세요. Hermes Desktop에서는 **에이전트 → 사용하는 에이전트 → 플러그인**을 열고, `hermes-lang-ko` 오른쪽의 **⋯** 메뉴에서 제거합니다. 명령어로는 다음과 같습니다.

```bash
hermes plugins remove hermes-lang-ko
```

지운 뒤 [설치](#설치)를 진행하면 됩니다. 언어 설정(`ko`)은 그대로 두어도 됩니다.

### 업데이트는 어떻게 하나요?

Hermes Desktop에서 **에이전트 → 사용하는 에이전트 → 플러그인**을 열고 위쪽의 **모두 업데이트**를 누릅니다. 같은 자리의 **자동 업데이트**를 켜 두면 Hermes가 주기적으로 확인해 적용합니다. 업데이트한 뒤 문구가 그대로라면 Hermes Desktop을 완전히 껐다 켜세요.

명령어로 하려면 아래를 실행합니다.

```bash
hermes plugins update hermes-lang-ko-plus
```

Hermes가 새 버전으로 올라가 문구가 늘어나면 이 저장소도 맞춰 갱신합니다. 갱신 전까지 새로 생긴 문구는 영어로 보입니다.

### 지우거나 영어로 되돌리려면?

영어로만 되돌리려면 **설정 → 화면 → 언어**에서 English를 고르거나 아래 명령을 실행합니다.

```bash
hermes config set display.language en
```

플러그인까지 지우려면 **에이전트 → 사용하는 에이전트 → 플러그인**에서 `hermes-lang-ko-plus` 오른쪽의 **⋯** 메뉴를 열어 제거하거나 아래 명령을 실행합니다.

```bash
hermes plugins remove hermes-lang-ko-plus
```

### 안전한가요?

이 플러그인이 하는 일은 "한국어 문구를 Hermes에 등록하는 것" 하나뿐입니다.

- `locales/` 폴더에는 글자(번역문)만 들어 있습니다.
- `desktop/plugin.js`는 Hermes가 제공하는 언어 등록 기능 하나만 호출합니다. 인터넷에 접속하지 않고, 아무것도 저장하지 않으며, 화면 구성이나 앱 코드를 건드리지 않습니다.
- `__init__.py`는 아무 일도 하지 않습니다. Hermes Desktop의 설치 검사가 이 파일을 요구해서 넣어 둔 빈 파일입니다.
- 설치만으로는 언어가 바뀌지 않습니다. 사용자가 한국어를 직접 골라야 적용됩니다.
- Hermes의 공식 검사 명령(`hermes plugins validate`)을 통과했고, 보안 검사 결과는 `safe`입니다.

### 터미널(CLI)에서 쓰는 Hermes도 한국어가 되나요?

이 팩은 Desktop 화면만 다룹니다. 터미널 화면의 한국어는 Hermes에 원래 들어 있는 번역을 그대로 씁니다.

### 왜 "세션"이 아니라 "대화"인가요?

Hermes 1.0의 새 인터페이스(기본값)가 용어를 바꿨기 때문입니다. Sessions는 Chats로, Profiles는 Agents로, Cron jobs는 Routines로, Gateways는 Machines로 바뀌었고, 이 팩은 새 용어에 맞췄습니다. 언어 팩의 문구는 기존 인터페이스에도 똑같이 표시되므로, 기존 인터페이스를 쓰더라도 새 용어로 보입니다.

## 주요 용어

같은 영어는 항상 같은 한국어로 옮겼습니다.

| 영어 | 한국어 | 비고 |
| --- | --- | --- |
| Chat | 대화 | 기존 인터페이스의 Session |
| Agent | 에이전트 | 기존 인터페이스의 Profile |
| Routine | 루틴 | 기존 인터페이스의 Cron job |
| Machine | 컴퓨터 | 기존 인터페이스의 Gateway |
| Library | 라이브러리 | |
| Plugin / Skill | 플러그인 / 스킬 | |
| Restart | 다시 시작 | |
| Rename | 이름 변경 | |
| Dictation / Transcription | 받아쓰기 / 전사 | 말로 입력하기 / 녹음을 글로 옮기기 |
| Voice | 목소리 | 고를 수 있는 음성 |
| Details | 세부 정보 | |
| Dismiss | 닫기 | |

## 오역과 빠진 번역 알리기

7,400개가 넘는 문구라 어색하거나 틀린 번역이 남아 있을 수 있습니다. 발견하면 [이슈](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose)로 알려 주세요. 한국어로 쓰시면 됩니다.

- 어느 화면의 어떤 문구인지(가능하면 스크린샷)
- 지금 보이는 표현
- 더 나은 표현

직접 고쳐서 풀 리퀘스트를 보내 주셔도 좋습니다. 번역문은 `locales/ko.desktop.yaml`에 한 줄에 하나씩 들어 있습니다.

## 번역 범위

기준: Hermes Agent 1.0.4의 Desktop 영어 문구 7,563개. 이 가운데 약 1,400개(새 인터페이스 화면 문구 1,239개와 새 기능 문구)는 Hermes 1.0.2 이하에 없으며, 그런 버전에서는 무시됩니다.

| 구분 | 개수 |
| --- | --- |
| 번역 파일(`locales/ko.desktop.yaml`)에서 번역 | 7,422 (이 중 새 인터페이스 화면 문구 `redesign.*` 1,238). 이전 버전용 문구 15개와 다음 버전용 문구 72개는 따로 들어 있음 |
| 화면용 스크립트(`desktop/plugin.js`)에서 번역 | 63, 그리고 인사말(성격 15가지 × 5줄, 사용자 지정 성격용 5줄) |
| 일부러 영어와 같게 둔 항목 | 77 |

화면용 스크립트에는 글자만으로는 표현할 수 없는 문장이 들어 있습니다. 예를 들어 이름의 받침에 따라 "을/를", "이/가"를 골라 붙이는 문장, 사유가 있을 때만 덧붙이는 문장, 돌아가며 바뀌는 입력창 안내 문구입니다.

## 만든 과정

- **바탕**: Dante Labs의 [hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4(MIT, Hermes 0.22.5 기준)에서 출발했습니다. 그 뒤 820개를 새로 번역하고, 752개를 고쳤으며, Hermes에서 없어졌거나 스크립트로 옮긴 176개를 뺐습니다.
- **따로 공개한 이유**: 최신 Hermes에 맞춘 갱신을 원 저장소에 풀 리퀘스트 [#1](https://github.com/dandacompany/hermes-lang-ko/pull/1)(2026-10-25)과 [#2](https://github.com/dandacompany/hermes-lang-ko/pull/2)로 제안했지만 답이 없어 별도 플러그인으로 공개했습니다. 이 저장소의 내용은 같은 라이선스로 원 저장소에 다시 합쳐도 됩니다.
- **검수**: 모든 문구를 영어 원문과 두 번 전부 대조했고(발견 사항 약 730건), 하나씩 수락·수정·기각을 판정한 뒤 용어를 통일했습니다. Hermes Desktop 1.0.0의 실제 언어 등록 코드에 넣어 형식이 맞는지도 확인했습니다.
- **0.2.0에서 추가한 문구(1,310개)**: 새 인터페이스 화면 문구 1,203개와 새 기능 문구 107개를 원문과 대조해 번역했고, 영어 원문이 바뀐 기존 문구 8개를 고쳤습니다. 새 인터페이스 문구는 해당 Hermes 코드(`778d3a03ad`)의 언어 등록 코드에 넣어 1,203개 모두 한국어로 표시되는 것을 확인했습니다.
- **0.3.0에서 바뀐 점**: Hermes 1.0.4에서 새로 생긴 문구 111개를 번역하고 영어 원문이 바뀐 문구를 고쳤습니다. 0.2.0에서 추가한 문구를 원문과 다시 한 번 대조해 다듬었고, 1.0.2 이하와 이후 버전을 함께 적었던 설명을 새 버전 기준으로 줄였습니다. 새 인터페이스 문구 1,238개가 모두 한국어로 나오는 것을 Hermes 1.0.4의 언어 등록 코드로 확인했습니다. Hermes Desktop 1.0.4의 실제 화면에서는 설정, 정보 및 업데이트, 화면, 대화, 에이전트, 연결, 라이브러리, 루틴, 받은편지함을 열어 확인했습니다. 모든 화면을 하나씩 연 것은 아닙니다.
- **0.3.1에서 바뀐 점**: 전체 문구를 영어 원문과 자동으로 다시 대조해(자리 표시자, 숫자, 주소, 부정문, 용어) 표현이 갈리거나 어색한 34개를 고쳤습니다. 앱의 플러그인 목록에 나오는 이름과 설명을 한국어로 바꾸고, 스크린샷을 Hermes Desktop 1.0.4 화면으로 교체했습니다.
- **0.3.2에서 바뀐 점**: 아직 출시되지 않은 다음 Hermes 버전의 새 문구 72개를 개발 코드(`1a90509`, 2026-12-15)에서 미리 번역했습니다(빠른 입력의 창 첨부, 보고서 내보내기, 요금제 제공량, 루틴을 일시 중지 상태로 저장, 연결 해제 안내 등). 같은 자리의 영어가 바뀌는 문구 4개는 1.0.4와 다음 버전에서 모두 맞는 문장으로 고쳤습니다. 두 버전의 언어 등록 코드에 각각 넣어, 1.0.4에서는 새 문구가 무시되고 다음 버전에서는 모두 한국어로 나오는 것을 확인했습니다. 출시 전에 Hermes의 영어 문구가 다시 바뀌면 일부는 맞지 않을 수 있으며, 그런 문구는 다음 업데이트에서 고칩니다.
- **AI 사용 고지**: 번역과 검수는 한국어 원어민의 지휘 아래 AI(Claude)의 도움을 받아 진행했습니다.
- **직접 확인한 환경**: Windows 11, Hermes Desktop 1.0.0과 1.0.4, 새 인터페이스, 명령어 설치. 화면에서 설치하는 방법은 Hermes 설치 창의 문구를 기준으로 적었습니다.

## 개발자·기여자용

파일 구성과 검사 방법입니다. 사용만 한다면 읽지 않아도 됩니다. 새 Hermes 버전에 맞추는 전체 순서는 [docs/UPDATING.md](docs/UPDATING.md)에 있습니다.

| 파일 | 내용 |
| --- | --- |
| `plugin.yaml` | 플러그인 정보. 언어 `ko`를 제공한다고 선언합니다. |
| `locales/ko.desktop.yaml` | 번역문 7,509개. 한 줄에 `"키": "값"` 한 쌍, 키 순서로 정렬. |
| `locales/ko.yaml` | 빈 파일. Hermes가 요구해서 둡니다. |
| `desktop/plugin.js` | 함수·배열 형태의 63개 항목과 인사말, 조사 처리 함수. |
| `tools/check.mjs`, `tests/` | 형식 검사와 테스트. |
| `tools/upstream.mjs` | 두 Hermes 버전의 영어 문구를 비교하고, 이 팩이 각 버전에서 제대로 나오는지 확인합니다. |

```bash
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
node --test
hermes plugins validate .
```

- `check.mjs`는 파일 형식을 검사하고, 해당 Hermes 버전에서 없어진 키와 이 팩이 영어로 남겨 둔 키(`missing.txt`, 의도적으로 남긴 77개와 영어 원문이 빈 문자열인 1개가 항상 포함됨)를 알려 줍니다.
- 분기나 배열이 필요한 항목은 `desktop/plugin.js`에 넣고 YAML에는 남기지 않습니다. 두 파일이 같은 키를 정의하면 검사가 실패합니다.
- 키 이름은 그대로인데 영어 뜻이 바뀌는 경우도 있으므로, `tools/upstream.mjs`로 YAML 머리말에 적힌 버전과 새 버전을 비교해 보세요.
- 새 인터페이스가 다르게 표기하는 키(약 590개)는 새 인터페이스의 영어(`apps/desktop/src/i18n/redesign/en.ts`)를 기준으로 번역합니다.
- `redesign.<영역>.*` 키는 새 인터페이스 화면이 자체적으로 가진 문구입니다(Hermes 1.0.3부터, 영어 원문은 각 화면의 `*-copy.ts`). 여기서는 영어가 함수인 항목도 YAML의 `{0}`, `{1}` 문장으로만 바꿀 수 있고 `desktop/plugin.js`의 함수는 쓰이지 않으므로, 인수에 따라 갈리는 문장은 어느 경우에도 맞는 한 문장으로 적습니다.
- 디버그 정보 공유 문구(`commandCenter.maintenance.debugShare*`)는 Hermes 1.0.3부터의 동작(Nous에 전체 로그를 비공개 전송)을 기준으로 적었습니다. 1.0.2 이하는 공개 붙여넣기 서비스에 요약을 올리므로, 보내기 전 확인 창에만 그 안내를 한 줄 남겨 두었습니다. 1.0.2 이하를 쓰는 사람이 드물어지면 그 줄도 지우세요.

## 출처와 라이선스

- 한국어 문구: Dante Labs의 hermes-lang-ko 0.2.4(MIT)를 바탕으로 이 저장소에서 고치고 추가했습니다.
- 키 이름과 영어 원문: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)(MIT).
- 자세한 내용은 [NOTICE](NOTICE)를 참고하세요. 라이선스는 [MIT](LICENSE)입니다.
