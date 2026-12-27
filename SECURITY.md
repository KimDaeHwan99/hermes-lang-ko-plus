# 보안 정책 (Security Policy)

이 저장소는 [Hermes Desktop](https://github.com/NousResearch/hermes-agent)의 한국어 언어 팩(`hermes-lang-ko-plus`)입니다.

## 지원 버전

최신 릴리스 버전(`main` 브랜치 기준)만 보안 및 버그 수정 대상으로 지원합니다.

| 버전 | 지원 여부 |
| --- | --- |
| 최신 릴리스 (`latest`) | 지원 |
| 이전 버전 | 미지원(최신 버전으로 업데이트 권장) |

## 이 플러그인의 보안 범위

Hermes가 실제로 불러오는 파일은 `plugin.yaml`, `__init__.py`, `locales/ko.desktop.yaml`, `locales/ko.yaml`, `desktop/plugin.js` 다섯 개입니다.

- `locales/ko.desktop.yaml`: 순수 번역 텍스트만 들어 있으며 코드를 실행하지 않습니다.
- `desktop/plugin.js`: 외부 import, 네트워크 요청, 저장소(localStorage·파일) 접근, 앱 DOM 조회·변조를 하지 않습니다. Hermes 공식 SDK(`ctx.i18n.registerAppLocale`) 호출과 한국어 줄바꿈·작은 글씨 글꼴을 위한 `<style>` 요소 하나만 추가하며, 플러그인 해제 시 `ctx.onDispose`로 제거합니다.
- `__init__.py`: 호환성 검사를 통과하기 위한 빈 `register()` 함수만 있습니다.
- 모든 릴리스는 `node --test`, `node tools/check.mjs`, `node tools/invisible.mjs --check`, `hermes plugins validate .`(보안 스캔 `safe`)를 통과해야 반영됩니다.

## 취약점 제보 방법

이 언어 팩 자체(예: `desktop/plugin.js` 동작, 숨겨진 문자 삽입, GitHub Actions 워크플로 공급망 문제 등)에서 보안 문제를 발견하셨다면 공개 이슈 대신 아래 비공개 제보 경로를 이용해 주세요.

- **GitHub 비공개 취약점 제보**: [Security Advisory 작성](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/security/advisories/new)

제보하실 때 문제 위치, 재현 방법, 예상 영향 범위를 함께 적어 주시면 빠르게 확인하고 수정하겠습니다.

> 언어 팩이 아닌 **Hermes Desktop / Hermes Agent 본체**의 보안 취약점은 [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent/security)에 제보해 주세요.

---

## Security Policy (English)

Only the latest release on `main` is actively maintained.

- **Runtime footprint**: Hermes loads only `plugin.yaml`, `__init__.py` (no-op `register()`), `locales/` (plain YAML text), and `desktop/plugin.js` (no imports, no network requests, no storage access, no DOM reads/mutations beyond one scoped `<style>` element removed on `ctx.onDispose`).
- **Automated checks**: Every release passes `node --test`, `node tools/check.mjs`, hidden-character checks (`node tools/invisible.mjs --check`), and `hermes plugins validate .` (`safe`).
- **Reporting a vulnerability**: Please report security concerns privately through [GitHub Private Vulnerability Reporting](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/security/advisories/new) rather than opening a public issue. Vulnerabilities in Hermes Desktop or Hermes Agent itself should be reported to [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent/security).
