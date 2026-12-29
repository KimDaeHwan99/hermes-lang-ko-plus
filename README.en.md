# hermes-lang-ko-plus

[![Latest version](https://img.shields.io/github/v/release/KimDaeHwan99/hermes-lang-ko-plus?label=latest%20version)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/latest)
[![Checks](https://img.shields.io/github/actions/workflow/status/KimDaeHwan99/hermes-lang-ko-plus/check.yml?branch=main&label=checks)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/actions/workflows/check.yml)
[![Hermes Market: listed](https://img.shields.io/badge/Hermes%20Market-listed-2ea44f)](https://hermesagent.com/marketplace/hermes-lang-ko-plus)
[![Hermes 0.21.6 or later](https://img.shields.io/badge/Hermes-%E2%89%A5%200.21.6-6f42c1)](#at-a-glance)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Korean (한국어) language pack for [Hermes Desktop](https://github.com/NousResearch/hermes-agent). It translates more than 7,900 strings of the interface: menus, settings, chats and notifications.

한국어 안내: [README.md](README.md)

![Settings in Korean](docs/screenshots/settings-home.jpg)

**Contents**: [What this plugin does and does not do](#what-this-plugin-does-and-does-not-do) · [Install](#install) · [Choose Korean](#choose-korean) · [Verify](#verify) · [Update and remove](#update-and-remove) · [Coverage](#coverage) · [How it was made and reviewed](#how-it-was-made-and-reviewed) · [Recent changes](#recent-changes) · [For contributors](#for-contributors)

## At a glance

- **Requirements**: Hermes Agent 0.21.6 or later (1.0.3 or later recommended).
- **Matched to**: Hermes 1.1.2 and the new strings of the next version. Older Hermes versions work as well because unknown keys are ignored.
- **Easier to read**: Korean lines break between words instead of in the middle of one. On Windows, the small labels that Hermes shows in the old GulimChe font appear in Malgun Gothic.
- **Safety**: text plus two style rules. No network requests, nothing stored, no access to chats or files.
- **Translation workflow**: AI (Claude, Gemini) assists with translation and full-catalog reviews; the native Korean maintainer directs terminology, quality standards, and final releases.
- **Catalog**: listed in the Hermes plugin catalog since 2026-12-11 ([NousResearch/hermes-agent#167827](https://github.com/NousResearch/hermes-agent/pull/167827)), so it installs by name or from Hermes Market.
- **Origin**: derived from [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4 (MIT).

## What this plugin does and does not do

Hermes loads `plugin.yaml`, `__init__.py`, `locales/` and `desktop/plugin.js`. The other folders (`tools/`, `tests/`, `docs/`, `.github/`) are for maintaining the pack; nothing in the plugin runs them.

- `locales/ko.desktop.yaml` is text only: 7,957 plain-text strings, 1,318 of them `redesign.*` keys for the redesigned interface's own screens.
- `desktop/plugin.js` holds 103 entries that a YAML pack cannot express (sentences with optional parts, on/off wording, wording that depends on a count, rotating placeholders, the particle after a name, times and words that arrive in English) and the chat intro lines for all 15 personalities.
  - It makes one SDK call, `ctx.i18n.registerAppLocale('ko', …)`, and adds one `<style>` element that holds the two rules described under [Line breaking](#line-breaking) and [Font of small labels](#font-of-small-labels); `ctx.onDispose` removes it.
  - That is all it does to the page: it reads and changes no element of the app. It has no imports, makes no network requests, stores nothing and patches nothing.
- `__init__.py` holds only a `register()` that returns immediately. It exists because the *Install from Git* check of Hermes 0.22.5 and earlier expects it beside `plugin.yaml`.
- No key is defined in both halves, so the two never compete. `tools/check.mjs` and the tests enforce this.
- Registering the pack never changes `display.language`. You opt in by choosing 한국어.
- `hermes plugins validate .` passes with the security scan reporting `safe` and the Desktop half staying inside the plugin SDK surface.

## Install

> **Using `hermes-lang-ko` already?** Remove it first (`hermes plugins remove hermes-lang-ko`), and restart Desktop after installing this one. Both packs register the language id `ko`, so only one of them can be installed.

### From Hermes Desktop

1. Open **Hermes Market** (**Capabilities** in the classic interface and in older builds) and go to **Plugins**.
2. Search for `hermes-lang-ko-plus` and install the entry whose name ends in **`-plus`**. The similar `hermes-lang-ko` is the other pack.
3. Go on to [Choose Korean](#choose-korean).

Hermes Market installs the commit that the catalog pins. That changes after a maintainer review and can be behind this repository, so some of what this page describes may not be there yet.

**If it is not listed, or to get the latest commit at once**, install it from the address of this repository instead:

1. Select the **+** button (**Install from Git**) at the top right of Hermes Market. In the classic interface, **Install from Git** is a text button on the right of the search box.
2. Enter `https://github.com/KimDaeHwan99/hermes-lang-ko-plus`.
3. Select **Review repository**, check that both **Agent plugin** and **Desktop UI** are included, then select **Install**. The window says **Unverified** because this way does not go through the catalog.
4. Go on to [Choose Korean](#choose-korean).

### From the command line

The first command installs the commit the catalog pins (a reviewed one) and enables it. The second sets the display language to Korean.

```bash
hermes plugins install hermes-lang-ko-plus --enable
```

```bash
hermes config set display.language ko
```

Then do two more things:

1. If Hermes Desktop was open, quit it completely and start it again. Its window stays in English until then.
2. [Turn on the Desktop half](#turn-on-the-desktop-half).

Good to know:

- To get the latest commit of this repository instead, use `KimDaeHwan99/hermes-lang-ko-plus` in place of the name.
- One copy of the pack per computer is enough: by default one gateway serves all agents (profiles) of a computer. If several agents have a copy, keep all copies on the same version (see [Update and remove](#update-and-remove)). The display language, however, is stored per agent: see [Choose Korean](#choose-korean).

### Turn on the Desktop half

**Only after a command-line install, or in the browser version (`hermes webapp`).** An install inside Hermes Desktop turns it on in the app by itself. In the browser version the switch is stored per browser and starts switched off, so turn it on once on each phone or computer.

After a command-line install, Desktop copies `desktop/plugin.js` into place but leaves it switched off, as it does for every package's Desktop half. Until you switch it on, the strings that live there (chat intro lines, the composer placeholder, sentences with optional parts) stay English, Korean lines still break in the middle of a word, and small labels stay in GulimChe on Windows.

1. In Desktop (or in the browser, if you use the browser version), open **Agents** and select your agent.
2. Open **Plugins** (플러그인).
3. Under **Runs in the app** (앱에서 실행), turn on the switch of **한국어 언어 팩 (hermes-lang-ko-plus)**.

It takes effect at once, and the choice is remembered in that app or browser.

![The pack's switch under Runs in the app](docs/screenshots/desktop-half-switch.jpg)

### In the classic interface

This page uses the names and places of the new interface, the default. In the classic interface these differ (seen in Hermes 1.1.0):

- **Install**: search under **Capabilities** (기능) in the sidebar.
- **Once installed**: search for `hermes-lang-ko-plus` on the same page and select the installed entry (the one with a switch or a ✓). It shows the version, the switch of the Desktop half (named **Desktop**, 데스크톱) and **Uninstall** (제거).
- **Update**: **Update all** and **Auto-update** are on the right of the search box.
- **Settings**: the gear at the top right.

## Choose Korean

In Desktop, open **Settings → Appearance** and choose **한국어** under **Language**. In the new interface, Language is in the lower part of the page. 한국어 is the last entry of the list, so scroll down if you do not see it. On the command line, run `hermes config set display.language ko` and restart Desktop if it is open.

In Korean the setting is at 설정 → 화면 → 언어.

![Settings, Display page in Korean](docs/screenshots/settings-display.jpg)

- If the setting already says 한국어 but the interface is in English, quit Desktop completely and start it again. Desktop loads the texts of a language pack when it starts or when the language is changed, not when the pack is installed.
- If 한국어 is not at the end of the list either, quit Desktop completely and start it again.
- Right after the start the interface is in English until the pack is loaded, which can take some 20 seconds.

**The whole interface turns English when you select another agent or computer?** That is not a fault: Hermes stores the display language per agent, and one that has no language set shows English.

- **Another agent on the same computer**: while it is selected, choose 한국어 under Settings → Appearance → Language, or run `hermes -p <agent name> config set display.language ko` (`hermes profile list` shows the names) and restart Desktop if it is open. The pack does not have to be installed again.
- **Another computer you are connected to**: it needs the pack as well. Run the two commands [above](#from-the-command-line) in a terminal on that computer, then `hermes gateway restart`.

In the new interface the language changes when you choose that agent beside **새 대화** (new chat), start a chat with it, open one of its earlier chats, or select **에이전트 보기 및 관리** (view and manage) in its sidebar menu. Opening it from the **에이전트** (Agents) page or clicking its name in the sidebar keeps Korean. In the classic interface selecting the agent is enough (seen in Hermes 1.1.0).

## Verify

- The sidebar reads 대화 / 에이전트 / 연결 / 라이브러리 / 루틴 / 설정 (Hermes Market keeps its name), in the classic interface 새 대화 / 기능 / 메시징 / 수신함 / 라이브러리 / 루틴.
- A new chat's composer shows a Korean placeholder. If it is English, or a line breaks inside a word, check that the [Desktop half](#turn-on-the-desktop-half) is switched on. In the classic interface the chat that is open when the app starts can show an English placeholder even so, whatever the language: Hermes picks it before the language is loaded. It turns Korean once you open another chat or the settings and come back.
- Long descriptions wrap between words.

![Composer placeholder in Korean](docs/screenshots/composer-placeholder.jpg)

The version of the installed pack is shown in **Hermes Market** under **Installed** (설치됨). On the command line:

```bash
hermes plugins list                  # hermes-lang-ko-plus, enabled
hermes config get display.language   # ko
```

The two settings pages were taken on Hermes Desktop 1.0.8 (the first page with the 0.4.17 strings, the display page with those of 0.4.18), the plugin switch on 1.0.4 and the composer on 1.0.0 (all on Windows, new interface, with this pack installed).

## Update and remove

- **Update**: in Desktop open Agents → your agent → Plugins and select **Update all** at the top, or run `hermes plugins update hermes-lang-ko-plus`. While **Auto-update** is on there, Hermes does it by itself from time to time. New versions are on the [releases](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) page.
- **Remove**: use the **⋯** menu of the plugin on the same page, or run `hermes plugins remove hermes-lang-ko-plus`. Then choose English as well, as described in the next line, for every agent that is set to Korean.
- **Back to English only**: choose English under Language, or run `hermes config set display.language en`.

After an update or any of these commands, quit Desktop completely and start it again. Until then it keeps showing the texts it has already loaded.

**More than one agent?** A new agent gets a copy of the plugins of the agent it is cloned from, and an update, a reinstall or a removal changes only the copy of the selected agent. Repeat it for every agent that has the pack, for example `hermes -p <agent name> plugins update hermes-lang-ko-plus`: one old copy can bring the old texts back for all agents.

If you remove the pack without choosing English, the screen can stay Korean even after a restart of Desktop: the gateway keeps running while Desktop is closed, and it still holds the texts of the removed pack.

An install from the catalog (by name, or from Hermes Market) only ever updates to the commit the catalog pins. To use the latest commit before then, remove the plugin and install it again as `KimDaeHwan99/hermes-lang-ko-plus`, check that the Desktop half is switched on, and restart Desktop.

## Coverage

Measured against the Desktop key export of Hermes Agent 1.1.2 (8,032 text entries):

| | Entries |
| --- | --- |
| Translated in `ko.desktop.yaml` | 7,854 (1,293 of them `redesign.*`) |
| Translated in `desktop/plugin.js` | 100, plus 80 intro lines |
| Left identical to English on purpose | 77 |

- **Intro lines**: 5 for each of the 15 personalities, and 5 for custom personalities.
- **Identical on purpose**: brand names, URLs, units and format-only patterns such as `${a} · ${b}`.
- **Next version**: 55 strings that only the coming Hermes version has are in the pack already (54 in YAML, 1 in `desktop/plugin.js`). They follow Hermes main at `0ed9bc2` (2026-12-29).
- **Other Hermes versions**: the pack also keeps 41 strings for older Hermes versions (39 in the YAML, 2 in the script) and 10 runtime-read strings omitted from Hermes 1.1.2's key export: 3 `redesign.sshAgentTools.*`, the descriptions of `/autoprune`, `/backup`, `/billing`, `/config`, `/history` and `/skills`, and the name of the Browser section in Settings. About 1,800 of the 8,032 entries do not exist in Hermes 1.0.2 and earlier.
- **One wording for every version**: where the English of a key differs between Hermes versions, the Korean is worded to be true in each of them. The exceptions are in Hermes 0.22.5 and earlier: ten error texts (see [At a glance](#at-a-glance)) and the notice after changing the default project directory, which appears without text.
- **Not in this pack**: core, CLI and TUI messages. They use the Korean catalogs bundled with Hermes.

### What stays in English

- **Hermes 1.0.2 and earlier (about 1,200 strings)**: some screens of the redesigned interface could only show the nine built-in languages. Reported as [NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803) and fixed upstream in [#168631](https://github.com/NousResearch/hermes-agent/pull/168631). This pack translates them, so updating Hermes to 1.0.3 or later is all it takes.
- **Strings hardcoded in Hermes**: for example "Your agents", "AI accounts & keys", "No background", "Med" and "Used 1 tool" (still so in 1.1.2). [NousResearch/hermes-agent#139461](https://github.com/NousResearch/hermes-agent/issues/139461) collects them.
- **Hermes's built-in plugins**: Bot Mode and Kanban register their own strings with `ctx.i18n.register`, and a language pack can only fill the app catalog. So the "New agent" dialog and the "This device" label under an agent's name stay in English with any pack (seen on screen in Hermes 1.0.6, 1.1.1 and 1.1.2; the code is the same on main at `0ed9bc2`).
- **The first screen while the app starts** ("Loading the desktop app...") appears before any language pack is loaded.

### Wording follows the redesigned interface

Hermes 1.0 ships two wordings for about 590 keys: the classic one, and the one the redesigned interface (the default) shows, where Sessions are Chats, Profiles are Agents, Cron jobs are Routines and Gateways are Machines. A pack string is shown in both interfaces, so for those keys the Korean follows the redesigned wording: 대화, 에이전트, 루틴, 컴퓨터, 라이브러리.

## Line breaking

Hermes has no line-breaking rule for Korean, so the browser ends a line at any syllable ("공개하지 마 / 세요"). Since 0.4.0 the pack corrects this in two ways:

- **One style rule**, added by `desktop/plugin.js` and removed again when the plugin is turned off: `:root:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }`. Hermes writes the interface language to `<html lang>`, so the rule applies to the Korean interface only. It sets two inherited properties on the root element and selects no element of the app.
- **No-break spaces (U+00A0)** in almost 1,800 places where the second word should not start a line on its own ("실행할 수", "실행 중", "한 번"). `tools/nbsp.mjs` puts them in. This part works without the Desktop half.

The rule covers the whole Korean interface, chat text included: Korean answers wrap between words, and Chinese or Japanese text wraps at punctuation and spaces. Text copied from the interface carries the no-break spaces with it. What was measured is in the [changelog](CHANGELOG.en.md) under 0.4.0.

## Font of small labels

The new interface draws its small labels (the status bar, tags, captions) in a monospace font without Korean letters. On Windows the browser then takes its own monospace font for Korean, GulimChe (굴림체), which looks jagged at small sizes. Since 0.4.14 the pack puts Malgun Gothic (맑은 고딕) into the font list of these labels:

- **One style rule**, added and removed together with the one above. It sets a single variable on the root element, `--portal-font-signal`, which Hermes keeps for these labels, and only in the Korean interface. It names no element of the app and has no effect in the classic interface.
- **Two font faces** (regular and bold) point to the Malgun Gothic of the computer with `local()`, for Korean letters and spaces only. Nothing is downloaded. Their height is set to that of JetBrains Mono, the font Hermes uses there, so no line gets taller and no text moves up or down.

Where Malgun Gothic is missing (a Mac, Linux) the labels look as before, and a font chosen in Settings still comes first. What was measured is in the [changelog](CHANGELOG.en.md) under 0.4.14.

## How it was made and reviewed

- **Origin**: derived from [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4 by Dante Labs (MIT), which targets Hermes 0.22.5. Compared with it, 0.4.11 has 2,369 strings added, 1,493 revised and 195 removed (keys Hermes no longer has, or entries that moved into the Desktop half), counted in the YAML.
- **Why a separate plugin**: greetings and sentences that a text file cannot express were offered there as pull request [#1](https://github.com/dandacompany/hermes-lang-ko/pull/1) (2026-10-25), and the strings of Hermes 1.0.0 as [#2](https://github.com/dandacompany/hermes-lang-ko/pull/2) (2026-12-11, the day this pack was published). Neither has had a maintainer response. The original has since released an update of its own, 0.3.0 (2026-12-14). Everything here may be merged back into the original under the same license.
- **Review**: every string was compared with the English in two full passes before the first release, and the whole pack was reviewed again from the start for 0.4.0, 0.4.1, 0.4.9, 0.4.12, 0.4.13, 0.4.20 and 0.4.22. Other releases went through the glossary, stiff wording, or words that other products use differently.
- **Checks**: each release is loaded through the language registry of the Hermes versions it targets, so no string has a type Hermes does not expect. Changed strings are laid out at many widths or looked at on screen.
- **AI assistance**: AI assists with translation and full-catalog reviews while the native Korean maintainer directs terminology, quality standards, and releases. Up to 0.4.11, Claude translated the strings and compared them with the English, and Gemini Neon reviewed the glossary (0.4.8) and every string (0.4.9). For 0.4.12, Gemini Neon(High) translated the Hermes 1.0.8 strings, re-audited the full glossary and catalog, and verified strings against Hermes Desktop's UI source code. For 0.4.13 through 0.4.21, Claude reviewed the strings and made the corrections. For 0.4.22–0.4.24, Gemini Neon(High) ran a full pass over the catalog and `desktop/plugin.js`, verified findings against Hermes Desktop's UI source code, and translated the v1.1.2 and next-version strings.

What each release changed, checked and could not check is in [CHANGELOG.en.md](CHANGELOG.en.md). All reviews are listed in [docs/BACKGROUND.md](docs/BACKGROUND.md#검수와-화면-확인) (Korean).

Mistakes are still possible in 7,800 strings: please [open an issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose) with the screen and the wording you expected.

## Recent changes

The full history is on the [releases](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) page and in [CHANGELOG.en.md](CHANGELOG.en.md). To hear about new versions, choose **Watch → Custom → Releases** at the top of the repository.

- **0.4.24** (2026-12-29): matched to Hermes 1.1.2. Translated 34 new strings from v1.1.2 (file version history dialog and remote sign-in toggle) and 55 new strings of the next Hermes version (`0ed9bc2`: 54 in YAML, 1 in `desktop/plugin.js`), and updated 3 strings whose English changed.
- **0.4.23** (2026-12-27): unified 6 status labels (`연결 안 됨` → `연결되지 않음`, `추가 안 됨` → `추가되지 않음`, etc.) with `설정되지 않음` and aligned spacing in `호출당 약 {0} 토큰`.
- **0.4.22** (2026-12-27): matched to Hermes 1.1.1 after a full pass over the catalog and `desktop/plugin.js`: 56 existing strings corrected (including "아름답게 꾸미기" → "배경 그림"), plus 42 new strings and 2 changed strings of the next Hermes version translated ahead of its release.
- **0.4.21** (2026-12-25): matched to Hermes 1.1.0. Its 79 remaining new strings are translated, 15 strings are corrected that were wrong or sounded unnatural, and 55 strings of the next Hermes version are translated ahead of its release.

## For contributors

`locales/ko.desktop.yaml` is edited directly: one JSON-quoted `"key": "value"` pair per line, sorted by key. Entries that need a branch or an array are functions in `desktop/plugin.js` and must not stay in the YAML. After a change:

```bash
node tools/nbsp.mjs                  # type normal spaces; this puts in the no-break ones
node tools/check.mjs
node --test
hermes plugins validate .
```

- GitHub runs the tests and `check.mjs` on Windows and Linux for every pull request; the first one of a new contributor waits for the maintainer to approve the run. When a new version reaches `main`, the same workflow makes the release.
- Every Monday GitHub compares the newest Hermes release and the code on its `main` with the pack, and keeps one [issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues?q=label%3Auntranslated) that lists the strings that are new or whose English changed.
- No file may contain the invisible characters that Hermes's install scan reports as hidden text (U+2060 WORD JOINER, zero-width spaces, text-direction marks). The tests find them and `node tools/invisible.mjs` removes them.
- In Korean: [how to send a correction and what each file is](CONTRIBUTING.md), [terms](docs/TERMS.md), [translation rules](docs/TRANSLATING.md), [tools](tools/README.md), [the whole update procedure](docs/UPDATING.md), and the [glossary and review sheets of 0.4.23](docs/lqa/README.md).

## Attribution and license

- Korean strings: based on hermes-lang-ko 0.2.4 by Dante Labs (MIT), revised and extended in this repository.
- Key names and the English source text belong to [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) (MIT).
- Details are in [NOTICE](NOTICE). The license is [MIT](LICENSE).
