# 0.4.12 용어집·문장 검수 시트 (LQA Sheets)

> 한국어 언어 팩 **0.4.12** (Hermes Desktop **1.0.8** 기준 · `locales/ko.desktop.yaml` 7,568개 + `desktop/plugin.js` 115개)의 전체 용어집과 문장 검수 시트입니다.  
> 유지 관리자가 번역 방향과 기준을 정하고, **Gemini Neon**(High)이 전체 용어집 845줄·문구 7,683개 전수 검수 및 실제 Hermes 1.0.8 화면 코드(`.tsx`/`.ts`) 대조 검증을 수행했습니다.  
> 그 뒤 버전에서 바뀐 용어와 문구는 이 시트에 없습니다(예: 0.4.15의 "도구 모음" → "도구 집합"). 지금 쓰는 용어는 [README의 주요 용어](../../README.md#주요-용어), 바뀐 문구는 [CHANGELOG.md](../../CHANGELOG.md)에 있습니다.  
> 시트 파일(2.4MB)은 언어 팩을 설치할 때 함께 다운로드되지 않도록 저장소에서 뺐습니다. Excel 파일은 [0.4.12 릴리스](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/tag/v0.4.12)에 첨부했고, CSV 표는 0.4.12 때의 저장소(태그 `v0.4.12`)에서 열립니다.

---

## 1. GitHub 웹에서 바로 보기 (다운로드 없이 검색·열람)

아래 CSV 표는 GitHub 브라우저에서 바로 검색·열람할 수 있습니다.

| 자료 | 내용 | 줄 수 | 바로 보기 |
| --- | --- | ---: | --- |
| **전체 용어집** | 26개 분류 전체 용어, 통일 여부, 참고 설명, 예문 | 846줄 | [glossary-0.4.12.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/glossary-0.4.12.csv) |
| **0.4.12 바뀐 용어** | 0.4.12에서 바뀐·합쳐진·새로 추가된 용어 요약 | 28줄 | [glossary-changes-0.4.12.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/glossary-changes-0.4.12.csv) |
| **0.4.12 바뀐 문구** | 0.4.9 검수본 이후 변경·추가된 모든 문구와 이유 | 329줄 (341문구) | [sentence-changes-0.4.12.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/sentence-changes-0.4.12.csv) |
| **전체 문장 (1/2)** | 정해 주신 기준 14줄 + 문장 1~1,575행 | 1,575줄 | [sentences-0.4.12-part1.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/sentences-0.4.12-part1.csv) |
| **전체 문장 (2/2)** | 문장 1,576~2,898행 | 1,323줄 | [sentences-0.4.12-part2.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/sentences-0.4.12-part2.csv) |
| **짧은 문구 (1/2)** | 버튼·메뉴·라벨 1~3,059행 | 3,059줄 | [short-labels-0.4.12-part1.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/short-labels-0.4.12-part1.csv) |
| **짧은 문구 (2/2)** | 버튼·메뉴·라벨 3,060~3,712행 | 653줄 | [short-labels-0.4.12-part2.csv](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/blob/v0.4.12/docs/lqa/short-labels-0.4.12-part2.csv) |

---

## 2. Excel 원본 시트 다운로드 (`.xlsx`)

필터, 상태 드롭다운(`미검토`·`확정`·`수정 필요`·`보류`), 조건부 서식, 자동 집계(`검토 현황` 탭), 변경 전후 비교 탭이 모두 포함된 Excel 원본입니다.

- **용어집 Excel**: [hermes-glossary-0.4.12.xlsx](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/download/v0.4.12/hermes-glossary-0.4.12.xlsx) (`용어집` · `0.4.12에서 바뀐 용어` · `검토 현황` · `사용법`)
- **문장 검수 시트 Excel**: [hermes-sentences-0.4.12.xlsx](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/download/v0.4.12/hermes-sentences-0.4.12.xlsx) (`문장` · `짧은 문구` · `0.4.12에서 바뀐 문구` · `검토 현황` · `사용법`)

---

## 3. 의견 보내기

어색한 번역이나 오역을 발견하셨다면 [이슈](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues)에 **문구 번호** 또는 **문구 이름**(키)과 함께 알려 주세요.

---

*English summary: Full glossary (`846` rows) and sentence review sheets (`2,898` sentences + `3,712` short labels) for Korean language pack **0.4.12** (Hermes Desktop **1.0.8**). Browse the UTF-8 CSV tables directly in GitHub above, or download the `.xlsx` workbooks for Excel filtering and review tracking. The sheets are a record of 0.4.12: what changed later is in [CHANGELOG.en.md](../../CHANGELOG.en.md).*
