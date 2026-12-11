# hermes-lang-ko-plus

[Hermes Desktop](https://github.com/NousResearch/hermes-agent)용 한국어 언어 팩입니다. Hermes 1.0의 영어 원문과 전체 문자열을 하나씩 대조해 검수했습니다.

English: [README.md](README.md)

플러그인 하나에 두 부분이 들어 있습니다.

- `locales/ko.desktop.yaml`: 일반 문자열 6,017개
- `desktop/plugin.js`: YAML 팩으로는 표현할 수 없는 59개 항목(선택 요소가 있는 문장, 켜짐/꺼짐 표현, 돌아가며 표시되는 입력창 안내 문구, 이름 뒤에 맞는 조사)과 15가지 성격별 대화 시작 인사말

## hermes-lang-ko와의 관계

이 팩은 Dante Labs의 [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4(MIT, Hermes 0.22.5 기준)를 바탕으로 만들었습니다. 최신 Hermes에 맞춘 업데이트를 원 저장소에 풀 리퀘스트 [#1](https://github.com/dandacompany/hermes-lang-ko/pull/1)(2026-10-25)과 [#2](https://github.com/dandacompany/hermes-lang-ko/pull/2)로 제안했지만 관리자 응답이 없어 별도 플러그인으로 공개합니다. 이 저장소의 내용은 같은 라이선스로 원 저장소에 다시 합쳐도 됩니다.

hermes-lang-ko 0.2.4와 비교하면 820개를 새로 번역했고, 752개를 고쳤으며, 176개를 뺐습니다(Hermes에서 없어진 키이거나 Desktop 부분으로 옮긴 항목).

두 팩 모두 언어 ID `ko`를 등록합니다. 하나만 설치하세요. 이 팩을 설치하기 전에 `hermes-lang-ko`를 제거해야 합니다.

## 요구 사항

- Hermes Agent 0.21.6 이상(언어 팩을 처음 지원한 버전). 문자열은 Hermes 1.0 기준이며, 이전 버전에서는 해당 버전에 없는 키가 무시됩니다.

## 설치

### Hermes Desktop에서

기능 → 플러그인 → **Git에서 설치**를 열고 `https://github.com/KimDaeHwan99/hermes-lang-ko-plus`를 입력합니다. 에이전트와 데스크톱 대상을 모두 선택한 상태로 **저장소 검토** 후 **설치**를 누르세요. 그다음 언어 선택에서 **한국어**를 고르고(또는 아래 마지막 명령 실행) Desktop을 다시 시작합니다.

### 명령줄에서

```bash
hermes plugins install KimDaeHwan99/hermes-lang-ko-plus
hermes config set display.language ko
```

언어 목록을 다시 읽도록 Desktop(과 실행 중인 게이트웨이)을 다시 시작하세요. 플러그인은 프로필별로 설치됩니다. Desktop 백엔드가 사용하는 프로필에 설치하거나 `-p <프로필>`을 붙이세요.

**그다음 Desktop 쪽 절반을 켜세요.** 명령줄로 설치하면 Desktop이 `desktop/plugin.js`를 제자리에 복사하지만 꺼진 상태로 둡니다(모든 패키지의 Desktop 쪽 절반이 이렇게 동작합니다). 켜기 전까지는 그 안에 든 문자열(대화 인사말, 입력창 안내 문구, 선택적 부분이 있는 문장)이 영어로 남습니다. Desktop에서 에이전트 → 사용하는 에이전트 → Plugins를 열고, *Runs in the app* 아래의 **Korean language pack (plus)** 스위치를 켜세요. 바로 적용되며 선택은 기억됩니다. (Hermes Desktop 1.0.0, 새 인터페이스에서 확인)

### 확인

```bash
hermes plugins list                  # hermes-lang-ko-plus, enabled
hermes config get display.language   # ko
```

### 스크린샷

이 팩을 설치한 Hermes Desktop 1.0.0(Windows, 새 인터페이스)에서 찍었습니다.

설정 → 화면. 여기에 남은 영어는 아래 [알려진 한계](#알려진-한계)에 해당합니다.

![한국어로 표시된 설정의 화면 페이지](docs/screenshots/settings-display.jpg)

입력창 안내 문구는 Desktop 쪽 절반에서 나옵니다.

![한국어로 표시된 입력창 안내 문구](docs/screenshots/composer-placeholder.jpg)

Desktop 쪽 절반의 스위치(에이전트 → 사용하는 에이전트 → Plugins).

![Runs in the app 아래의 Korean language pack (plus) 스위치](docs/screenshots/desktop-half-switch.jpg)

## 번역 범위

hermes-agent `7847a8e6cc`의 `apps/desktop/src/i18n/en.ts`(문자열 항목 6,146개) 기준입니다.

| | 항목 수 |
| --- | --- |
| `ko.desktop.yaml`에서 번역 | 6,017 |
| `desktop/plugin.js`에서 번역 | 59, 그리고 인사말(성격 15가지 × 5줄, 사용자 지정 성격용 5줄) |
| 일부러 영어와 같게 둔 항목 | 75 (브랜드 이름, URL, 단위, `${a} · ${b}` 같은 형식 전용 항목) |

코어·CLI·TUI 메시지는 이 팩에 포함되지 않으며, Hermes에 내장된 한국어 번역을 그대로 사용합니다.

### 새 인터페이스의 용어를 따릅니다

Hermes 1.0에는 약 590개 키에 두 가지 표현이 있습니다. 기존 표현과, 기본값인 새 인터페이스가 보여 주는 표현입니다. 새 인터페이스에서는 Sessions가 Chats, Profiles가 Agents, Cron jobs가 Routines, Gateways가 Machines로 바뀝니다. 언어 팩의 문자열은 두 인터페이스에 똑같이 표시되므로, 이런 키의 한국어는 새 인터페이스 표현에 맞췄습니다: 대화, 에이전트, 루틴, 컴퓨터, 라이브러리.

### 알려진 한계

새 인터페이스의 일부 화면(예: 설정의 일부)은 문구를 모듈별 표에 따로 두고 있으며, 이 표는 내장 언어 9개만 채울 수 있습니다(약 850개 문자열). Hermes가 이 구조를 바꾸기 전에는 어떤 언어 팩으로도 번역할 수 없어 영어로 남습니다. [NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803)에서 다루고 있습니다.

## 이 플러그인이 하는 일과 하지 않는 일

- `locales/`에는 텍스트만 있습니다.
- `__init__.py`에는 바로 반환하는 `register()`만 있습니다. Desktop의 *Git에서 설치* 검사가 `plugin.yaml` 옆에 이 파일을 요구하기 때문에 둔 것입니다.
- `desktop/plugin.js`는 SDK 호출 하나(`ctx.i18n.registerAppLocale('ko', …)`)만 하며, 인자를 받아 한국어 문장을 만드는 함수들을 등록합니다. import가 없고, 네트워크 요청을 하지 않으며, 아무것도 저장하지 않고, 화면(DOM)을 건드리거나 앱 코드를 고치지 않습니다.
- 두 부분이 같은 키를 정의하지 않으므로 서로 충돌하지 않습니다. `tools/check.mjs`와 테스트가 이를 검사합니다.
- 팩을 등록해도 `display.language`는 바뀌지 않습니다. 사용자가 한국어를 직접 선택해야 적용됩니다.
- `hermes plugins validate .` 검증을 통과합니다. 보안 검사 결과는 `safe`이며, Desktop 부분은 플러그인 SDK 범위 안에서만 동작합니다.

## 검수 방법

모든 항목을 영어 원문과 두 차례 전수 대조했고(36개 검수 묶음, 발견 사항 약 730건), 발견 사항은 하나씩 수락·수정·기각을 판정했습니다. 그 뒤 용어를 전체적으로 통일했습니다. 또한 두 부분을 Hermes Desktop 1.0.0의 실제 언어 등록 코드에 넣어, 모든 항목의 형식이 Hermes가 기대하는 형식과 일치하고 어느 쪽이 먼저 로드되어도 결과가 같다는 것을 확인했습니다. 번역과 검수는 한국어 원어민의 지휘 아래 AI(Claude)의 도움을 받아 진행했습니다. 6,000개가 넘는 문자열이라 오류가 남아 있을 수 있습니다. 어색하거나 틀린 번역을 발견하면 화면 위치와 기대한 표현을 적어 이슈로 알려 주세요.

## 새 Hermes 버전에 맞추기

```bash
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
node --test
hermes plugins validate .
```

`check.mjs`는 파일 형식을 검사하고, 해당 Hermes 버전에서 없어진 키와 이 팩이 영어로 남겨 둔 키(`missing.txt`, 의도적으로 남긴 75개가 항상 포함됨)를 알려 줍니다. `locales/ko.desktop.yaml`은 직접 편집합니다. 한 줄에 JSON 따옴표로 감싼 `"키": "값"` 한 쌍을 키 순서대로 적습니다. 분기나 배열이 필요한 항목은 `desktop/plugin.js`에 넣고 YAML에는 남기지 않습니다. 키 이름은 그대로인데 영어 뜻이 바뀌는 경우도 있으므로, YAML 머리말에 적힌 리비전과 영어 값을 비교해 보세요.

## 번역과 출처

- 한국어 문자열: Dante Labs의 hermes-lang-ko 0.2.4(MIT)를 바탕으로 이 저장소에서 고치고 추가했습니다.
- 키 이름과 영어 원문은 [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)(MIT)의 것입니다.

자세한 내용은 [NOTICE](NOTICE)를 참고하세요.

## 라이선스

[MIT](LICENSE)
