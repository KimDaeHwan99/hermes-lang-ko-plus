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
3. 용어는 README의 [주요 용어](README.md#주요-용어)를, 말투와 표기는 [번역 규칙](docs/UPDATING.md#3-번역-규칙)을 따릅니다.
4. PR에 무엇을 왜 바꿨는지 적습니다. 버전 번호와 CHANGELOG는 새 버전을 낼 때 관리자가 고치므로 그대로 두세요.

PR을 올리면 GitHub이 자동으로 검사합니다. 이 저장소에 처음 보내는 PR은 관리자가 승인한 뒤에 검사가 시작됩니다. 저장소를 받아 고쳤다면 올리기 전에 아래 명령을 먼저 실행하세요. [Node.js](https://nodejs.org) LTS 버전이 필요합니다.

```bash
node tools/nbsp.mjs
node --test
```

웹 화면에서 고쳐 이 명령을 실행할 수 없었다면 자동 검사가 실패해도 괜찮습니다. 공백 같은 형식은 관리자가 맞춥니다.

## English

Corrections are welcome in English or Korean. Open an [issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose), or send a pull request that changes `locales/ko.desktop.yaml`. The checks to run are under [For contributors](README.en.md#for-contributors). Please leave the version number and the changelogs as they are: the maintainer changes them for each release.
