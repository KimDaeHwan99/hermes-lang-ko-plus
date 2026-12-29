# Hermes Desktop 한국어 언어 팩 (hermes-lang-ko-plus)

[![최신 버전](https://img.shields.io/github/v/release/KimDaeHwan99/hermes-lang-ko-plus?label=%EC%B5%9C%EC%8B%A0%20%EB%B2%84%EC%A0%84)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/latest)
[![자동 검사](https://img.shields.io/github/actions/workflow/status/KimDaeHwan99/hermes-lang-ko-plus/check.yml?branch=main&label=%EC%9E%90%EB%8F%99%20%EA%B2%80%EC%82%AC)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/actions/workflows/check.yml)
[![Hermes Market 공식 등록](https://img.shields.io/badge/Hermes%20Market-%EA%B3%B5%EC%8B%9D%20%EB%93%B1%EB%A1%9D-2ea44f)](https://hermesagent.com/marketplace/hermes-lang-ko-plus)
[![Hermes 0.21.6 이상](https://img.shields.io/badge/Hermes-0.21.6%20%EC%9D%B4%EC%83%81-6f42c1)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#한눈에-보기)
[![라이선스 MIT](https://img.shields.io/badge/%EB%9D%BC%EC%9D%B4%EC%84%A0%EC%8A%A4-MIT-blue)](LICENSE)

[Hermes Desktop](https://github.com/NousResearch/hermes-agent)의 화면을 한국어로 바꿔 주는 무료 언어 팩입니다. 메뉴, 설정, 대화 화면, 알림에 나오는 영어 문구 7,900여 개를 번역했습니다.

English: [README.en.md](README.en.md)

![한국어로 표시된 설정 첫 화면](docs/screenshots/settings-home.jpg)

**바로 가기**: [설치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#설치) · [한국어로 바꾸기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#한국어로-바꾸기) · [설치 확인](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#잘-설치됐는지-확인) · [자주 묻는 질문](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#자주-묻는-질문) · [오역 알리기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#오역과-빠진-번역-알리기) · [주요 용어](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#주요-용어) · [바뀐 점](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#바뀐-점)

## 한눈에 보기

- **하는 일**: Hermes Desktop의 글자를 한국어로 보여 줍니다. 같은 기능은 어느 화면에서나 같은 낱말로 옮겼고, 앱이 영어로 넣는 시간도 "12초 동안 생각함"처럼 한국어로 나옵니다.
- **읽기 편한 화면**: 한국어 문장의 줄이 단어 중간이 아니라 띄어쓰기 자리에서 바뀝니다. Windows에서 굴림체로 나오던 작은 글씨는 맑은 고딕으로 보여 줍니다.
- **필요한 버전**: Hermes 0.21.6 이상(1.0.3 이상 권장).
- **맞춘 버전**: Hermes 1.1.2에 맞췄고, 다음 버전에 들어갈 새 문구도 미리 번역해 두었습니다. 이전 버전(1.0.8 이하)에서도 그대로 쓸 수 있습니다.
- **영어로 남는 것**: 이름·주소처럼 일부러 그대로 둔 것과, Hermes가 언어 팩에 열어 두지 않은 일부 문구(**에이전트 만들기** 창 등)입니다. ([자세히](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#영어가-남아-있는-화면이-있어요))
- **안전성**: 인터넷에 접속하지 않고, 아무것도 저장하지 않으며, 대화 내용이나 파일을 읽지 않습니다. ([자세히](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#안전한가요))
- **번역 방식**: 번역과 전수 검수에 AI(Claude, Gemini)를 활용하며, 한국어 원어민 유지 관리자가 용어 기준·품질 방향·최종 반영을 관리합니다. ([자세히](docs/BACKGROUND.md#ai-사용-고지))
- **공식 목록**: Hermes 관리자의 검토를 거쳐 2026-12-11에 Hermes 공식 플러그인 목록에 올랐습니다([NousResearch/hermes-agent#167827](https://github.com/NousResearch/hermes-agent/pull/167827)). Hermes Market에서 바로 설치할 수 있습니다.

## 설치

아래 두 방법 중 하나만 하면 됩니다. 처음이라면 **방법 1**이 쉽습니다. 왼쪽 메뉴에 **Hermes Market**이 없고 **Capabilities**(기능)가 있다면 [기존 인터페이스를 쓴다면](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#기존-인터페이스를-쓴다면)을 함께 보세요.

> **이미 `hermes-lang-ko`를 쓰고 있다면** 먼저 지워 주세요. 두 팩이 같은 언어 이름(`ko`)을 써서 하나만 설치할 수 있습니다. 지우는 방법은 자주 묻는 질문의 [기존 hermes-lang-ko를 쓰고 있어요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#기존-hermes-lang-ko를-쓰고-있어요)에 있습니다.

### 방법 1: Hermes Desktop 화면에서 설치

1. 왼쪽 메뉴에서 **Hermes Market**을 엽니다.
2. 플러그인 검색 칸에 `한국어` 또는 `hermes-lang-ko-plus`를 입력합니다.
3. 목록에서 이름 끝에 **`-plus`가 붙은 항목**을 골라 설치합니다. 이름이 비슷한 `hermes-lang-ko`는 다른 팩입니다.
4. [한국어로 바꾸기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#한국어로-바꾸기)로 넘어갑니다.

**Hermes Market의 버전은 이 저장소의 최신 버전보다 늦을 수 있습니다.** Hermes 관리자의 검토를 거쳐 바뀌기 때문입니다. 그동안에는 이 문서의 설명과 다르게 보이는 곳이 있을 수 있습니다.

**목록에 보이지 않거나 최신 버전을 바로 쓰고 싶다면** 저장소 주소로 설치합니다.

1. Hermes Market 오른쪽 위의 **+** 버튼을 누릅니다. 마우스를 올리면 **Install from Git**(한국어 화면에서는 **Git에서 설치**)이라고 나옵니다.
2. 저장소 주소 칸에 아래 주소를 붙여 넣습니다.

   ```text
   https://github.com/KimDaeHwan99/hermes-lang-ko-plus
   ```

3. **Review repository**(저장소 검토)를 누릅니다. **Agent plugin**(에이전트 플러그인)과 **Desktop UI**(데스크톱 UI)가 모두 들어 있는지 확인한 뒤 **Install**(설치)을 누릅니다. 공식 목록을 거치지 않는 설치라서 **Unverified**(검증되지 않음)라고 표시됩니다.
4. [한국어로 바꾸기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#한국어로-바꾸기)로 넘어갑니다.

### 방법 2: 명령어로 설치

터미널(Windows는 PowerShell)을 열고 아래 두 줄을 차례로 실행합니다. 첫 줄은 Hermes 공식 목록에 등록된(검토를 마친) 버전을 다운로드해 켜고, 둘째 줄은 Hermes의 표시 언어를 한국어(`ko`)로 정합니다.

```bash
hermes plugins install hermes-lang-ko-plus --enable
```

```bash
hermes config set display.language ko
```

그다음 두 가지를 더 합니다.

1. Hermes Desktop이 켜져 있었다면 완전히 껐다 켭니다. 그래야 한국어로 바뀝니다.
2. 바로 아래의 **화면용 스위치 켜기**를 따라 합니다.

명령어가 뜻대로 되지 않으면 아래를 보세요.

- 공식 목록의 버전 대신 이 저장소의 최신 버전을 받으려면 첫 줄의 `hermes-lang-ko-plus` 자리에 `KimDaeHwan99/hermes-lang-ko-plus`를 씁니다.
- Windows에서 `hermes` 명령을 찾을 수 없다고 나오면 `hermes` 대신 아래 경로를 씁니다(기본 설치 위치 기준).
  - Hermes Desktop 앱을 설치했다면: `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\hermes.exe"`
  - 설치 스크립트(`install.ps1`)로 설치했다면: `& "$env:LOCALAPPDATA\hermes\bin\hermes.exe"`

### 화면용 스위치 켜기

**명령어로 설치했거나, 브라우저에서 여는 웹 화면(`hermes webapp`)을 쓸 때만** 합니다. Hermes Desktop에서 방법 1로 설치했다면 앱에서는 저절로 켜집니다. 웹 화면의 스위치는 브라우저마다 따로 저장되고 처음에는 꺼져 있으니, 휴대폰이나 다른 컴퓨터의 브라우저에서도 한 번씩 켜 주세요.

Hermes Desktop은 명령어로 설치한 플러그인의 화면용 부분(데스크톱 구성 요소)을 꺼 둔 채로 가져옵니다. 켜지 않으면 입력창 안내 문구와 인사말 같은 일부 문장이 영어로 남고, 줄이 단어 중간에서 바뀌며, Windows에서는 작은 글씨가 굴림체로 보입니다.

1. Hermes Desktop(웹 화면을 쓴다면 그 브라우저)에서 **에이전트**를 열고, 사용하는 에이전트를 누릅니다.
2. **플러그인**(영어 화면에서는 **Plugins**)을 누릅니다.
3. 아래쪽 **앱에서 실행**(영어 화면에서는 **Runs in the app**) 목록에서 **한국어 언어 팩 (hermes-lang-ko-plus)** 의 스위치를 켭니다.

켜는 즉시 적용되고, 한 번 켜면 그 앱이나 브라우저에서는 계속 유지됩니다.

![앱에서 실행 목록에 있는 한국어 언어 팩 스위치](docs/screenshots/desktop-half-switch.jpg)

### 기존 인터페이스를 쓴다면

이 문서의 메뉴 이름과 자리는 새 인터페이스(기본값)를 기준으로 적었습니다. 기존 인터페이스에서는 아래가 다릅니다. (Hermes 1.1.0에서 확인)

- **설치**: 왼쪽 메뉴의 **Capabilities**(기능)에서 검색해 설치합니다. 저장소 주소로 설치할 때는 **+** 버튼 대신 검색 칸 오른쪽의 **Install from Git**(Git에서 설치)을 누릅니다.
- **설치한 뒤**: 같은 화면에서 `hermes-lang-ko-plus`를 검색해 설치된 항목을 누르면 버전, 화면용 스위치, **제거**가 함께 나옵니다. 화면용 스위치의 이름은 **데스크톱**입니다. 검색 결과에 둘이 보이면 스위치나 ✓가 있는 쪽이 설치된 것입니다.
- **업데이트**: 검색 칸 오른쪽에 **모두 업데이트**와 **자동 업데이트**가 있습니다.
- **Settings**(설정): 오른쪽 위의 톱니바퀴로 엽니다.

## 한국어로 바꾸기

**Settings → Appearance**를 열고 **Language** 항목에서 **한국어**를 고릅니다. 새 인터페이스에서는 이 항목이 페이지 아래쪽에 있습니다. 한국어는 언어 목록의 맨 끝에 있으니, 보이지 않으면 목록을 내려 보세요.

한국어로 바뀐 뒤에는 이 항목이 **설정 → 화면 → 언어**로 보입니다. 방법 2의 둘째 줄을 실행했다면 이미 정해져 있으니 건너뛰세요.

![설정의 화면 페이지에 있는 언어 항목](docs/screenshots/settings-display.jpg)

- 이미 **한국어**로 되어 있는데 화면이 영어라면 Hermes Desktop을 완전히 껐다 켜세요. 언어 팩의 문구는 설치할 때가 아니라 앱을 켤 때나 언어를 바꿀 때 불러옵니다.
- 언어 목록의 끝에도 한국어가 없으면 Hermes Desktop을 완전히 끈 뒤 다시 켜 보세요.
- 앱을 켠 직후에는 언어 팩을 불러오기 전이라 영어로 보입니다. 길게는 20초쯤 기다리면 한국어로 바뀝니다.
- 언어는 에이전트마다 따로 저장됩니다. 다른 에이전트나 컴퓨터를 골랐더니 영어로 나온다면 자주 묻는 질문의 [에이전트나 컴퓨터를 바꾸면 화면이 영어로 나와요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#에이전트나-컴퓨터를-바꾸면-화면이-영어로-나와요)를 보세요.

## 잘 설치됐는지 확인

아래처럼 보이면 제대로 설치된 것입니다.

- 왼쪽 메뉴가 **대화 / 에이전트 / 연결 / 라이브러리 / 루틴 / 설정**으로 보입니다. (Hermes Market은 이름이라 그대로 둡니다.) 기존 인터페이스에서는 **새 대화 / 기능 / 메시징 / 수신함 / 라이브러리 / 루틴**입니다.
- 새 대화의 입력창에 **"Hermes에게 무엇이든 물어보세요"** 같은 한국어 안내 문구가 보입니다.
- 설명문처럼 긴 문장의 줄이 띄어쓰기 자리에서 바뀝니다.

![한국어로 표시된 입력창 안내 문구](docs/screenshots/composer-placeholder.jpg)

입력창 안내 문구가 영어이거나 "공개하지 마/세요"처럼 단어 중간에서 줄이 바뀌면, [화면용 스위치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#화면용-스위치-켜기)가 꺼져 있는지 확인하세요. 스위치가 켜져 있는데 입력창 안내만 영어라면 자주 묻는 질문의 [입력창 안내 문구나 인사말만 영어예요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#입력창-안내-문구나-인사말만-영어예요)를 보세요.

**설치된 언어 팩의 버전**은 **Hermes Market → 설치됨**에서 볼 수 있습니다. 명령어로 확인하려면 아래를 실행합니다. 목록에 `hermes-lang-ko-plus`가 `enabled`로 나오면 설치된 것입니다.

```bash
hermes plugins list
```

## 자주 묻는 질문

메뉴 이름은 새 인터페이스 기준입니다. [기존 인터페이스를 쓴다면](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#기존-인터페이스를-쓴다면) 이름과 자리가 조금 다릅니다.

- [영어가 남아 있는 화면이 있어요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#영어가-남아-있는-화면이-있어요)
- [에이전트나 컴퓨터를 바꾸면 화면이 영어로 나와요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#에이전트나-컴퓨터를-바꾸면-화면이-영어로-나와요)
- [입력창 안내 문구나 인사말만 영어예요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#입력창-안내-문구나-인사말만-영어예요)
- [줄이 단어 중간에서 바뀌어요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#줄이-단어-중간에서-바뀌어요)
- [작은 글씨만 굴림체로 보여요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#작은-글씨만-굴림체로-보여요)
- [기존 hermes-lang-ko를 쓰고 있어요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#기존-hermes-lang-ko를-쓰고-있어요)
- [업데이트는 어떻게 하나요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#업데이트는-어떻게-하나요)
- [지우거나 영어로 되돌리려면?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#지우거나-영어로-되돌리려면)
- [안전한가요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#안전한가요)
- [터미널(CLI)에서 쓰는 Hermes도 한국어가 되나요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#터미널cli에서-쓰는-hermes도-한국어가-되나요)
- [왜 "세션"이 아니라 "대화"인가요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#왜-세션이-아니라-대화인가요)

### 영어가 남아 있는 화면이 있어요

대부분 정상입니다. 다른 에이전트나 컴퓨터를 골랐을 때 화면 전체가 영어로 바뀐다면 바로 다음 질문을 보세요. 일부 문구만 영어라면 원인은 여섯 가지입니다.

- **앱을 켠 직후**: "Loading the desktop app..." 같은 문구는 언어 팩을 불러오기 전에 나옵니다. 잠시 기다리면 한국어로 바뀝니다.
- **Hermes 1.0.2 이하를 쓰는 경우 (약 1,200개)**: 설정 첫 화면의 설명, 라이브러리의 표 머리글, 왼쪽 메뉴의 Connections·Notifications 등이 영어로 나옵니다. **Hermes를 1.0.3 이상으로 업데이트하면** 한국어로 바뀝니다.
- **언어 팩이 Hermes보다 오래된 경우**: Hermes에 새로 생긴 문구는 언어 팩도 업데이트해야 한국어로 나옵니다. Hermes Market으로 설치했다면 최신 버전이 아닐 수 있으니 [업데이트는 어떻게 하나요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#업데이트는-어떻게-하나요)를 보세요.
- **Hermes 코드에 직접 적힌 문구**: 에이전트 목록의 "Your agents", "AI accounts & keys", 화면 설정의 "No background", 추론 수준 표시의 "Med", 대화에 남는 작업 기록의 "Used 1 tool" 등은 언어 팩이 바꿀 수 없는 곳에 있습니다(Hermes 1.1.2 기준).
- **Hermes에 내장된 플러그인의 문구**: **에이전트 만들기** 창("New agent", "Create agent" 등), 에이전트 이름 아래의 "This device", 칸반 보드는 어떤 언어 팩을 써도 영어로 나옵니다.
- **일부러 영어로 둔 77개**: Hermes, GitHub 같은 이름, 주소(URL), 단위처럼 번역할 내용이 없는 항목입니다.

위 경우가 아닌데 영어가 보이면 번역이 빠진 것일 수 있으니 [알려 주세요](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#오역과-빠진-번역-알리기). 언어 팩이 바꿀 수 없는 문구는 [번역 범위와 만든 과정](docs/BACKGROUND.md#영어로-남는-문구)에 더 자세히 적었습니다.

### 에이전트나 컴퓨터를 바꾸면 화면이 영어로 나와요

고장이 아닙니다. Hermes는 표시 언어를 에이전트마다 따로 저장합니다. 그래서 언어를 한국어로 정하지 않은 에이전트나 컴퓨터를 고르면 화면 전체가 영어로 바뀌고, 원래 쓰던 에이전트를 고르면 다시 한국어로 나옵니다. 영어로 나오는 에이전트도 언어를 한 번만 한국어로 정해 두면 그 뒤로는 계속 한국어로 나옵니다.

- **같은 컴퓨터의 다른 에이전트**: 그 에이전트를 고른 채로 **Settings → Appearance → Language**에서 **한국어**를 고르세요. 언어 팩은 다시 설치하지 않아도 됩니다. 명령어로 하려면 아래를 실행하고, 켜져 있던 Hermes Desktop을 완전히 껐다 켭니다. 에이전트 이름은 `hermes profile list`로 볼 수 있습니다.

  ```bash
  hermes -p <에이전트 이름> config set display.language ko
  ```

- **연결해 둔 다른 컴퓨터**: 그 컴퓨터에도 이 언어 팩이 있어야 합니다. 그 컴퓨터의 터미널에서 [방법 2](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#방법-2-명령어로-설치)의 두 줄을 실행하고, `hermes gateway restart`로 게이트웨이를 다시 시작하세요.

새 인터페이스에서는 **새 대화** 옆에서 그 에이전트를 고르거나, 그 에이전트와 새 대화를 시작하거나, 그 에이전트의 예전 대화를 열면 바뀝니다. 사이드바의 에이전트 메뉴에서 **에이전트 보기 및 관리**를 눌러도 바뀝니다. **에이전트** 페이지에서 다른 에이전트를 열거나 사이드바에서 이름을 누르는 것만으로는 바뀌지 않습니다. 기존 인터페이스에서는 에이전트를 고르면 바로 바뀝니다. (Hermes 1.1.0에서 확인)

### 입력창 안내 문구나 인사말만 영어예요

명령어로 설치했거나 웹 화면을 새 브라우저에서 연 뒤에 화면용 스위치를 켜지 않은 경우가 많습니다. 설치의 [화면용 스위치 켜기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#화면용-스위치-켜기)를 따라 하세요.

**스위치가 켜져 있는데 앱을 켠 직후의 입력창 안내만 영어라면** 고장이 아닙니다. 기존 인터페이스에서는 Hermes가 언어를 불러오기 전에 이 안내를 골라 두기 때문에, 처음 열린 대화에서는 어떤 언어를 쓰든 영어로 보일 수 있습니다. 다른 대화나 설정을 열었다가 돌아오면 한국어로 바뀝니다. (Hermes 1.1.0에서 확인)

### 줄이 단어 중간에서 바뀌어요

0.4.0부터 고쳐져 있습니다. 그래도 "공개하지 마/세요"처럼 단어 중간에서 줄이 바뀐다면 두 가지를 확인하세요.

1. 언어 팩이 0.4.0 이상인지. 버전은 **Hermes Market → 설치됨**에서 볼 수 있습니다.
2. [화면용 스위치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#화면용-스위치-켜기)가 켜져 있는지

화면의 글자를 복사하면 줄이 바뀌지 않게 하는 공백(U+00A0)도 함께 복사됩니다. 눈으로는 보통 공백과 구별되지 않습니다. 어떻게 고쳤는지는 [줄바꿈과 한글 글꼴](docs/BACKGROUND.md#줄바꿈과-한글-글꼴)에 적었습니다.

### 작은 글씨만 굴림체로 보여요

0.4.14부터 고쳐져 있습니다. 그래도 그렇게 보인다면 두 가지를 확인하세요.

1. 언어 팩이 0.4.14 이상인지. 버전은 **Hermes Market → 설치됨**에서 볼 수 있습니다. 더 낮다면 [업데이트는 어떻게 하나요?](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#업데이트는-어떻게-하나요)를 보세요.
2. [화면용 스위치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#화면용-스위치-켜기)가 켜져 있는지

컴퓨터에 이미 있는 맑은 고딕을 쓰므로 새로 다운로드하는 것은 없습니다. 맑은 고딕이 없는 컴퓨터(Mac, Linux 등)에서는 원래대로 보이고, 설정에서 글꼴을 직접 골랐다면 그 글꼴이 먼저 쓰입니다.

### 기존 `hermes-lang-ko`를 쓰고 있어요

먼저 기존 팩을 지운 다음 이 팩을 [설치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#설치)하고, Hermes Desktop을 완전히 껐다 켜세요. 그 전까지는 기존 팩의 문구가 보일 수 있습니다. 언어 설정(`ko`)은 그대로 두어도 됩니다.

- **화면에서**: **에이전트 → 사용하는 에이전트 → 플러그인**을 열고, `hermes-lang-ko` 오른쪽의 **⋯** 메뉴에서 제거합니다.
- **명령어로**:

  ```bash
  hermes plugins remove hermes-lang-ko
  ```

### 업데이트는 어떻게 하나요?

- **화면에서**: **에이전트 → 사용하는 에이전트 → 플러그인**을 열고 위쪽의 **모두 업데이트**를 누릅니다. 같은 자리의 **자동 업데이트**가 켜져 있으면 Hermes가 주기적으로 확인해 적용합니다.
- **명령어로**:

  ```bash
  hermes plugins update hermes-lang-ko-plus
  ```

업데이트하거나 다시 설치한 뒤에는 Hermes Desktop을 완전히 껐다 켜세요. 그 전까지는 예전 문구가 보일 수 있습니다. 새 버전이 나왔는지, 무엇이 바뀌었는지는 [릴리스](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) 페이지에서 볼 수 있습니다.

**에이전트가 여러 개라면** 언어 팩이 설치된 에이전트마다 업데이트해야 합니다. 새 에이전트를 만들 때 원본으로 고른 에이전트의 플러그인도 함께 복사되는데, 한 곳에라도 예전 버전이 남아 있으면 모든 에이전트의 화면에 예전 문구가 나올 수 있습니다. 화면에서는 에이전트마다 위의 순서를 되풀이하고, 명령어에는 `hermes -p <에이전트 이름> plugins update hermes-lang-ko-plus`처럼 에이전트 이름을 넣습니다. 아래의 다시 설치도 마찬가지입니다.

**Hermes Market이나 이름(`hermes-lang-ko-plus`)으로 설치했다면** 공식 목록에 등록된 버전까지만 올라갑니다. 공식 목록은 Hermes 관리자의 검토를 거쳐 바뀌므로 이 저장소의 최신 버전보다 늦을 수 있습니다. 기다리지 않고 최신 버전을 쓰려면 지운 뒤 저장소 주소로 다시 설치하세요. 언어 설정은 그대로 남습니다.

- **화면에서**: 플러그인 목록의 **⋯** 메뉴에서 제거한 다음, [방법 1](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#방법-1-hermes-desktop-화면에서-설치)의 **Git에서 설치**를 따라 합니다.
- **명령어로**: 아래 두 줄을 차례로 실행한 다음, [화면용 스위치](https://github.com/KimDaeHwan99/hermes-lang-ko-plus#화면용-스위치-켜기)가 켜져 있는지 확인합니다.

  ```bash
  hermes plugins remove hermes-lang-ko-plus
  ```

  ```bash
  hermes plugins install KimDaeHwan99/hermes-lang-ko-plus --enable
  ```

### 지우거나 영어로 되돌리려면?

- **영어로만 되돌리기**: **설정 → 화면 → 언어**에서 English를 고르거나 아래 명령을 실행합니다.

  ```bash
  hermes config set display.language en
  ```

- **플러그인까지 지우기**: **에이전트 → 사용하는 에이전트 → 플러그인**에서 `hermes-lang-ko-plus` 오른쪽의 **⋯** 메뉴를 열어 제거하거나 아래 명령을 실행합니다. 에이전트가 여러 개라면 언어 팩이 설치된 에이전트마다 지웁니다. 그다음 위의 방법으로 언어도 English로 바꿉니다. 언어는 한국어로 정해 둔 에이전트마다 바꿔야 합니다.

  ```bash
  hermes plugins remove hermes-lang-ko-plus
  ```

명령어로 언어를 바꿨다면 켜져 있던 Hermes Desktop을 완전히 껐다 켜세요. 그 전까지는 화면이 한국어로 남아 있습니다.

언어를 바꾸지 않고 플러그인만 지우면 앱을 껐다 켜도 한국어로 보일 수 있습니다. 앱을 꺼도 뒤에서 계속 실행되는 Hermes 게이트웨이가 지운 언어 팩의 문구를 갖고 있기 때문입니다.

### 안전한가요?

네. 이 플러그인이 하는 일은 두 가지뿐입니다. 한국어 문구를 Hermes에 등록하고, 한국어 화면의 줄바꿈과 한글 글꼴을 맞추는 스타일 규칙 두 개를 더합니다. 인터넷에 접속하지 않고, 아무것도 저장하지 않으며, 대화 내용이나 파일을 읽지 않습니다. 화면 구성이나 앱 코드도 건드리지 않습니다.

- `locales/` 폴더에는 글자(번역문)만 들어 있습니다.
- `desktop/plugin.js`는 Hermes가 제공하는 언어 등록 기능을 한 번 호출하고, 스타일 규칙 두 개를 화면에 더합니다. 두 규칙은 화면 언어가 한국어일 때만 적용되고, 앱의 특정 요소를 지목하지 않으며, 플러그인을 끄면 함께 사라집니다.
  - 줄바꿈: `:root:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }`
  - 한글 글꼴: Hermes가 작은 글씨에 쓰는 글꼴 목록(`--portal-font-signal`)에 컴퓨터에 있는 맑은 고딕을 넣습니다. 한글과 띄어쓰기에만 쓰이고, 글꼴을 인터넷에서 받아 오지 않습니다.
- `__init__.py`에는 아무 일도 하지 않는 함수 하나만 들어 있습니다. Hermes 0.22.5 이하의 'Git에서 설치' 검사가 이 파일을 요구해서 둡니다.
- 그 밖의 폴더(`tools/`, `tests/`, `docs/`, `.github/`)는 이 팩을 관리할 때만 씁니다. 플러그인은 이 폴더의 파일을 실행하지 않습니다.
- 설치만으로는 언어가 바뀌지 않습니다. 사용자가 한국어를 직접 골라야 적용됩니다.
- Hermes의 공식 검사 명령(`hermes plugins validate`)을 통과했고, 보안 검사 결과는 `safe`입니다.

### 터미널(CLI)에서 쓰는 Hermes도 한국어가 되나요?

이 팩은 Desktop 화면만 다룹니다. 터미널 화면의 한국어는 Hermes에 원래 들어 있는 번역을 그대로 씁니다.

### 왜 "세션"이 아니라 "대화"인가요?

Hermes 1.0의 새 인터페이스(기본값)가 용어를 바꿨기 때문입니다. Sessions는 Chats로, Profiles는 Agents로, Cron jobs는 Routines로, Gateways는 Machines로 바뀌었고, 이 팩은 새 용어에 맞췄습니다. 언어 팩의 문구는 기존 인터페이스에도 똑같이 나오므로, 기존 인터페이스를 쓰더라도 새 용어로 보입니다.

## 오역과 빠진 번역 알리기

7,800개가 넘는 문구라 어색하거나 틀린 번역이 남아 있을 수 있습니다. 발견하면 [이슈](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose)로 알려 주세요. 한국어로 쓰시면 됩니다. 아래 세 가지를 적어 주시면 가장 빨리 고칠 수 있습니다.

1. 어느 화면의 어떤 문구인지(가능하면 스크린샷)
2. 지금 보이는 표현
3. 더 나은 표현

직접 고쳐서 보내 주셔도 좋습니다. 방법은 [기여 안내](CONTRIBUTING.md)에 있습니다.

## 주요 용어

영어로 된 설명이나 영상과 맞춰 볼 때 쓰는 표입니다. 화면에서 자주 보는 용어만 적었고, 전체는 [주요 용어](docs/TERMS.md)에 있습니다.

| 영어 | 한국어 |
| --- | --- |
| Chat | **대화** (기존 인터페이스의 Session) |
| Agent | **에이전트** (기존 인터페이스의 Profile) |
| Routine | **루틴** (기존 인터페이스의 Cron job) |
| Machine | **컴퓨터** (기존 인터페이스의 Gateway) |
| Inbox | **수신함** (루틴의 결과가 도착하는 곳) |
| Library | **라이브러리** |
| Workspace | **작업 공간** |
| Provider | **제공업체** (모델을 제공하는 곳) |
| Plugin / Skill | **플러그인 / 스킬** |
| Toolset | **도구 모음** (함께 켜고 끄는 도구를 묶은 것) |

## 바뀐 점

최근 버전만 적었습니다. 모든 버전의 자세한 기록은 [릴리스](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) 페이지와 [CHANGELOG.md](CHANGELOG.md)에 있습니다. 새 버전이 나올 때 알림을 받으려면 GitHub에 로그인하고 저장소 위쪽의 **Watch → Custom → Releases**를 고르세요.

- **0.4.24** (2026-12-29): Hermes 1.1.2에 맞춰 정식 버전의 새 문구 34개(파일 버전 기록 창 32개, 원격 로그인 전환 2개)와 다음 버전(`0ed9bc2`)의 새 문구 55개(번역 파일 54개, 스크립트 1개)를 번역하고, 원문이 바뀐 문구 3개를 고쳤습니다.
- **0.4.23** (2026-12-27): 상태 표시 문구 6개(`연결 안 됨` → `연결되지 않음`, `추가 안 됨` → `추가되지 않음` 등)를 `~되지 않음`으로 통일하고, MCP 토큰 비용 표기(`호출당 약 {0} 토큰`)의 띄어쓰기를 맞췄습니다.
- **0.4.22** (2026-12-27): Hermes 1.1.1에 맞추고 번역문 전체를 다시 검수해 '아름답게 꾸미기' → '배경 그림' 등 문구 56개(번역 파일 53개, 스크립트 3개)를 고쳤습니다. 다음 Hermes 버전에 들어갈 새 문구 42개와 원문이 바뀐 문구 2개도 미리 반영했습니다.
- **0.4.21** (2026-12-25): Hermes 1.1.0에 맞췄습니다. 1.1.0의 새 문구 79개를 번역하고, 뜻이 틀리거나 어색하던 문구 15개를 고쳤습니다. 다음 Hermes 버전에 들어갈 새 문구 55개도 미리 번역했습니다.

## 더 알아보기

사용만 한다면 읽지 않아도 됩니다.

| 문서 | 내용 |
| --- | --- |
| [기여 안내](CONTRIBUTING.md) | 번역을 고쳐서 보내는 방법, 저장소의 파일 구성 |
| [번역 범위와 만든 과정](docs/BACKGROUND.md) | 번역한 문구의 개수, 바탕이 된 팩, 버전마다 검수하고 확인한 것 |
| [주요 용어](docs/TERMS.md) · [번역 규칙](docs/TRANSLATING.md) | 영어를 어떤 한국어로 옮기는지, 말투와 표기 |
| [새 Hermes 버전에 맞추는 순서](docs/UPDATING.md) · [도구](tools/README.md) | 이 팩을 관리하는 사람이 보는 안내서와 도구 설명 |
| [용어집·문장 검수 시트](docs/lqa/README.md) | 0.4.23 전체 용어집과 문장 Excel(0.4.12 CSV 기록 포함) |

## 출처와 라이선스

- 한국어 문구: Dante Labs의 [hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4(MIT)를 바탕으로 이 저장소에서 고치고 추가했습니다. 따로 공개한 이유는 [바탕이 된 팩](docs/BACKGROUND.md#바탕이-된-팩)에 적었습니다.
- 키 이름과 영어 원문: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)(MIT).
- 자세한 내용은 [NOTICE](NOTICE)를 참고하세요. 라이선스는 [MIT](LICENSE)입니다.
