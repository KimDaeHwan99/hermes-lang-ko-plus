# 기여 안내

어색하거나 틀린 번역을 알려 주셔도 되고, 직접 고쳐서 보내 주셔도 됩니다. 한국어로 쓰시면 됩니다. ([English](#english))

## 알려 주기

[이슈 쓰기](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose)에서 맞는 양식을 고르세요. 어느 화면의 어떤 문구인지 보이는 스크린샷이 있으면 가장 빨리 고칠 수 있습니다.

## 직접 고치기

번역문은 [locales/ko.desktop.yaml](locales/ko.desktop.yaml)에 한 줄에 하나씩 들어 있습니다. 저장소를 받아 고친 뒤 풀 리퀘스트(PR)를 보내도 되고, GitHub 웹 화면의 편집 기능으로 고쳐 보내도 됩니다. 파일이 커서 웹 화면에서 편집하기 어려우면 이슈로 알려 주세요.

1. 화면에 보이는 문구를 파일에서 찾습니다.
   - 문장 전체를 검색해도 나오지 않으면 낱말 하나로 검색해 보세요. 일부 띄어쓰기는 그 자리에서 줄이 바뀌지 않게 하는 특별한 공백이라, 보통 공백으로 검색하면 나오지 않을 수 있습니다.
   - 이름이나 숫자가 들어가는 자리는 파일에 `{0}`, `{1}`로 적혀 있습니다.
   - 파일에 없는 문구는 [desktop/plugin.js](desktop/plugin.js)에 있을 수 있습니다.
2. 콜론 뒤의 큰따옴표 안에 있는 한국어만 고칩니다. `{0}`, `{1}`은 지우지 않습니다.
3. 용어는 [주요 용어](docs/TERMS.md)를, 말투와 표기는 [번역 규칙](docs/TRANSLATING.md)을 따릅니다. 한두 문장만 고친다면 번역 규칙 맨 앞의 [처음 고친다면 이것만](docs/TRANSLATING.md#처음-고친다면-이것만) 부분만 보셔도 됩니다.
4. PR에 무엇을 왜 바꿨는지 적습니다. 버전 번호와 CHANGELOG는 새 버전을 낼 때 관리자가 고치므로 그대로 두세요.

PR을 올리면 GitHub이 자동으로 검사합니다. 이 저장소에 처음 보내는 PR은 관리자가 승인한 뒤에 검사가 시작됩니다. 저장소를 받아 고쳤다면 올리기 전에 아래 명령을 먼저 실행하세요. [Node.js](https://nodejs.org) LTS 버전이 필요합니다.

```bash
node tools/nbsp.mjs
node tools/check.mjs
node --test
```

웹 화면에서 고쳐 이 명령을 실행할 수 없었다면 자동 검사가 실패해도 괜찮습니다. 공백 같은 형식은 관리자가 맞춥니다.

고친 문구를 Hermes 화면에서 보려고 설치된 팩의 파일을 직접 바꿨다면 `hermes gateway restart`로 게이트웨이를 다시 시작하세요. 평소 쓰는 Hermes를 건드리지 않고 시험하는 방법은 [화면에서 확인하기](docs/UPDATING.md#화면에서-확인하기)에 있습니다.

## 파일 구성

Hermes가 쓰는 것은 맨 위 다섯 파일입니다. 나머지는 팩을 설명하고 관리할 때만 씁니다.

- [`locales/ko.desktop.yaml`](locales/ko.desktop.yaml): 번역문 7,869개. 한 줄에 `"키": "값"` 한 쌍, 키 순서로 정렬.
- [`desktop/plugin.js`](desktop/plugin.js): 함수·배열 형태의 102개 항목과 인사말, 이름의 발음에 맞춰 조사를 고르는 함수, 앱이 영어로 넣는 시간과 낱말을 한국어로 바꾸는 함수, 줄바꿈과 한글 글꼴을 맞추는 스타일 규칙 두 개.
- `plugin.yaml`: 플러그인 정보. 언어 `ko`를 제공한다고 선언합니다.
- `locales/ko.yaml`: 빈 파일. Hermes가 요구해서 둡니다.
- `__init__.py`: 아무 일도 하지 않는 함수 하나. Hermes 0.22.5 이하의 'Git에서 설치' 검사가 요구해서 둡니다.
- [`docs/`](docs/README.md): 용어, 번역 규칙, 만든 과정, 관리 안내서와 README에 쓰는 그림.
- [`tools/`](tools/README.md): 번역을 검사하고 새 Hermes 버전과 비교하는 도구.
- `tests/`: 형식, 용어, 문서를 확인하는 테스트. `node --test`로 실행합니다.
- `.github/`: 이슈와 PR의 양식, `CODEOWNERS`, `dependabot.yml`. PR을 검사하고 새 버전의 릴리스를 만드는 `check.yml`, 매주 월요일에 새 문구를 찾는 `new-strings.yml`.
- `CHANGELOG.md`, `CHANGELOG.en.md`: 버전마다 바뀐 것. 릴리스 글이 이 두 파일에서 만들어집니다.
- [`SECURITY.md`](SECURITY.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md): 보안 정책·비공개 제보 안내와 커뮤니티 행동 강령.

## English

Corrections are welcome in English or Korean. Open an [issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose), or send a pull request that changes `locales/ko.desktop.yaml`. The checks to run are under [For contributors](README.en.md#for-contributors). Please leave the version number and the changelogs as they are: the maintainer changes them for each release.
