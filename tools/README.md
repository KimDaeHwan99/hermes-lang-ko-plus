# 도구

이 팩을 고치고 관리할 때 쓰는 스크립트입니다. **Hermes와 플러그인은 이 폴더의 파일을 실행하지 않습니다.** 사용만 한다면 볼 필요가 없습니다.

[Node.js](https://nodejs.org) LTS 버전이 필요하고, 명령은 저장소의 맨 위 폴더에서 실행합니다. 도구마다 파일 맨 위에 더 자세한 설명이 있습니다(영어).

## 번역을 고친 뒤

```bash
node tools/nbsp.mjs
node tools/check.mjs
node --test
```

| 도구 | 하는 일 |
| --- | --- |
| `nbsp.mjs` | 뒷말만 다음 줄로 넘어가면 어색한 자리의 공백을 줄이 바뀌지 않는 공백(U+00A0)으로 바꿉니다. `--check`를 붙이면 바꾸지 않고 고칠 줄만 알려 줍니다. |
| `check.mjs` | 번역 파일의 형식과 키 순서, 공백을 검사하고, 번역 파일과 `desktop/plugin.js`가 같은 키를 정의하지 않는지 봅니다. |
| `invisible.mjs` | Hermes의 설치 보안 검사가 숨은 글자로 보는 보이지 않는 문자(U+2060 단어 연결 문자, U+200B 폭 없는 공백 등)를 찾아 뺍니다. 테스트가 이런 문자를 찾았을 때 실행합니다. `--check`를 붙이면 빼지 않고 알려 주기만 합니다. |

`check.mjs`에 Hermes의 키 목록을 주면, 그 버전에서 영어로 남는 문구가 몇 개인지도 알려 줍니다.

```bash
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
```

그 가운데 일부러 영어로 둔 목록(`left-in-english.json`)에 없는 것은 `missing.txt`에 적습니다. 모두 번역했으면 이 파일은 비어 있습니다.

## 새 Hermes 버전에 맞출 때

순서와 명령은 [새 Hermes 버전에 맞추는 순서](../docs/UPDATING.md)에 있습니다.

| 도구 | 하는 일 |
| --- | --- |
| `new-strings.mjs` | Hermes에 새로 생겼거나 영어가 바뀐 문구를 찾습니다. GitHub이 매주 월요일에 실행해 이 저장소의 이슈 하나로 알립니다. |
| `upstream.mjs` | 두 Hermes 버전의 영어 문구를 비교하고, 이 팩이 각 버전에서 제대로 나오는지 확인합니다. |
| `on-screen.mjs` | 새 문구와 바뀐 문구가 시험용 Hermes의 화면에 모두 나왔는지 번호를 붙여 대조합니다. |

## 새 버전을 낼 때

| 도구 | 하는 일 |
| --- | --- |
| `release-notes.mjs` | 두 CHANGELOG에서 릴리스 글을 만듭니다. 새 버전이 `main`에 올라오면 GitHub이 실행합니다. |

## 도구들이 함께 쓰는 파일

| 파일 | 내용 |
| --- | --- |
| `pack.mjs` | 번역 파일과 `desktop/plugin.js`를 읽는 함수. 다른 도구와 테스트가 씁니다. |
| `hermes.mjs`, `upstream-entry.ts` | Hermes 소스에서 문구를 읽는 함수. `new-strings.mjs`와 `upstream.mjs`가 씁니다. |
| `left-in-english.json` | 이름, 주소, 기호처럼 일부러 영어로 둔 문구의 목록. |
