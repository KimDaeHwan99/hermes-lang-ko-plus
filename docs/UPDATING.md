# 새 Hermes 버전에 맞추는 순서

이 팩을 관리하는 사람(또는 AI 도우미)을 위한 문서입니다. 사용만 한다면 읽지 않아도 됩니다. 이 저장소와 공개된 Hermes 소스만 있으면 어느 컴퓨터에서든 처음부터 할 수 있습니다.

## 주기

- **일주일에 한 번** 새 문구가 있는지 확인합니다. Hermes 정식 버전은 며칠에 한 번꼴로 나옵니다.
- 새 문구나 뜻이 바뀐 문구가 **있을 때만** 새 버전을 올립니다. 없으면 아무것도 하지 않습니다.
- 공식 목록의 이전 PR이 아직 열려 있으면 **새 PR을 만들지 않고 그 PR을 고칩니다.**

## 준비물

- git, GitHub CLI(`gh`, 로그인된 상태), Node.js
- 설치된 Hermes Desktop. 비교 도구가 그 안의 `node_modules`를 빌려 씁니다(읽기만 합니다).
- 아래 명령은 Git Bash 기준입니다.

## 1. 소스 받기

`locales/ko.desktop.yaml` 맨 위에 이 팩이 마지막으로 맞춘 Hermes 버전과 커밋이 적혀 있습니다. 그 버전을 `old`로, 맞출 버전(보통 `main`)을 `new`로 받습니다.

```bash
export MSYS_NO_PATHCONV=1
git clone https://github.com/KimDaeHwan99/hermes-lang-ko-plus.git
for v in v1.0.4 main; do
  git clone --depth 1 --filter=blob:none --sparse --branch $v https://github.com/NousResearch/hermes-agent.git hermes-$v
  git -C hermes-$v sparse-checkout set --no-cone /apps/desktop/src/ /apps/desktop/electron/ /apps/desktop/package.json /apps/shared/ /packages/ /locales/ /scripts/validate_plugin_catalog.py
done
```

`main`까지 미리 번역해 두면, 사용자가 Hermes를 업데이트했을 때 팩을 새로 받지 않아도 한국어로 나옵니다. 설치된 Hermes에 없는 키는 무시되므로 미리 넣어도 문제가 없습니다.

## 2. 달라진 문구 찾기

```bash
cd hermes-lang-ko-plus
node tools/upstream.mjs --old ../hermes-v1.0.4 --new ../hermes-main --modules "$(cygpath -m "$LOCALAPPDATA")/hermes/hermes-agent" > ../report.txt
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
- 문구만 보고 옮기지 말고, 그 키가 쓰이는 화면 코드를 찾아 무엇이 `{0}`에 들어가는지 확인합니다.
- **같은 키의 뜻이 버전마다 다르면 두 버전에서 모두 맞는 문장으로 씁니다.** 팩은 Hermes 버전을 구분할 수 없습니다. 개인정보, 삭제, 결제 안내는 어느 버전에서도 틀린 말이 되면 안 됩니다.
- `{0}` 같은 자리 표시자는 빠뜨리지 않습니다. 앞말의 받침을 알 수 없으면 `을(를)`처럼 쓰거나 조사가 필요 없는 문장으로 바꿉니다.
- "could not"은 "하지 못했습니다", "cannot"은 "할 수 없습니다"로 구분합니다.
- 분기, 배열, 받침 처리가 필요한 항목은 `desktop/plugin.js`에 넣고 YAML에는 넣지 않습니다. `redesign.*` 키는 문자열만 됩니다.
- YAML은 키 순서로 정렬하고, 맨 위의 기준 버전·커밋과 항목 수를 고칩니다.

## 4. 검사

```bash
node --test
node tools/check.mjs --keys ../hermes-main/locales/_keys.desktop.json --missing ../missing.txt
node tools/upstream.mjs --old ../hermes-v1.0.4 --new ../hermes-main --modules "$(cygpath -m "$LOCALAPPDATA")/hermes/hermes-agent" | tail -4
hermes plugins validate .
```

- `missing.txt`에는 일부러 영어로 둔 78개만 남아야 합니다.
- `hermes plugins validate`가 "key(s) not in the English desktop catalog"라고 경고하는 것은 이전·다음 버전용 문구 때문이며 정상입니다.
- 가능하면 이 팩을 설치한 Hermes Desktop에서 바뀐 화면을 직접 엽니다. 파일을 손으로 바꿨다면 `hermes gateway restart`를 하고 앱을 다시 켜야 보입니다.

## 5. 이 저장소에 올리기

1. `plugin.yaml`의 `version`을 올립니다.
2. `README.md`와 `README.en.md`의 개수, 기준 버전, "바뀐 점"을 고칩니다. 확인하지 않은 것은 확인했다고 쓰지 않습니다.
3. 화면이 달라졌으면 `docs/`의 이미지를 새로 찍습니다. 대화 내용이나 계정 정보가 보이지 않게 합니다. 대표 이미지는 1200x600입니다.
4. `main`에 올립니다.

## 6. 공식 목록에 반영하기

Hermes Market은 `NousResearch/hermes-agent`의 `plugin-catalog/hermes-lang-ko-plus.yaml`에 적힌 커밋을 설치합니다. 이 저장소에 올린 것만으로는 사용자에게 가지 않습니다.

1. 열려 있는 PR이 있는지 봅니다.
   ```bash
   gh pr list --repo NousResearch/hermes-agent --author KimDaeHwan99 --state open
   ```
   있으면 그 PR의 브랜치를 고치고, 없으면 최신 `main`에서 새 브랜치를 만듭니다.
2. 항목 파일에서 `sha`, `version`, `image`와 `screenshots` 주소 속 커밋을 모두 새 커밋으로 바꿉니다. `description`에 적힌 Hermes 버전도 확인합니다.
3. 검사합니다. 첫 번째 명령에는 `ruamel.yaml`이 설치된 Python이 필요합니다.
   ```bash
   python scripts/validate_plugin_catalog.py plugin-catalog/hermes-lang-ko-plus.yaml
   hermes plugins validate <이 저장소 폴더> --catalog-entry plugin-catalog/hermes-lang-ko-plus.yaml
   ```
4. PR 본문에는 이전 커밋과 새 커밋의 비교 주소, 바뀐 파일 통계, 실제로 실행한 검사와 결과를 적습니다.
5. 승인은 Hermes 관리자가 합니다. 병합된 뒤 목록에 게시되기까지 시간이 걸리고, 앱은 목록을 최대 6시간 보관합니다.
