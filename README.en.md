# hermes-lang-ko-plus

[![Latest version](https://img.shields.io/github/v/release/KimDaeHwan99/hermes-lang-ko-plus?label=latest%20version)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/latest)
[![Checks](https://img.shields.io/github/actions/workflow/status/KimDaeHwan99/hermes-lang-ko-plus/check.yml?branch=main&label=checks)](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/actions/workflows/check.yml)
[![Hermes 0.21.6 or later](https://img.shields.io/badge/Hermes-%E2%89%A5%200.21.6-6f42c1)](#at-a-glance)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Korean (한국어) language pack for [Hermes Desktop](https://github.com/NousResearch/hermes-agent).

- Every string was translated against the Hermes English text (up to 1.0.8).
- Lengths of time that Hermes writes in English show in Korean too: "12s" is "12초".
- Korean lines break between words instead of in the middle of one.
- On Windows, the small labels that Hermes shows in the old GulimChe font appear in Malgun Gothic.
- Text plus two style rules: no network requests, nothing stored, no access to chats or files. MIT licensed.

한국어 안내: [README.md](README.md)

![Settings in Korean](docs/screenshots/settings-home.jpg)

**Contents**: [Install](#install) · [Choose Korean](#choose-korean) · [Verify](#verify) · [Update and remove](#update-and-remove) · [Coverage](#coverage) · [Line breaking](#line-breaking) · [Font of small labels](#font-of-small-labels) · [LQA sheets](docs/lqa/README.md) · [How it was made and reviewed](#how-it-was-made-and-reviewed) · [Recent changes](#recent-changes) · [For contributors](#for-contributors)

## At a glance

- **Two halves, installed as one plugin**:
  - `locales/ko.desktop.yaml`: 7,692 plain-text strings, 1,273 of them `redesign.*` keys for the redesigned interface's own screens.
  - `desktop/plugin.js`: 102 entries that a YAML pack cannot express (sentences with optional parts, on/off wording, wording that depends on a count, rotating placeholders, the particle after a name, times and words that arrive in English), the chat intro lines for all 15 personalities, and two style rules: one for Korean line breaking, one for the Korean font of small labels.
- **Requirements**: Hermes Agent 0.21.6 or later (the first release with language packs); 1.0.3 or later is recommended. The strings follow Hermes 1.0; keys that the installed Hermes does not know are ignored.
- **Catalog**: listed in the Hermes plugin catalog since 2026-12-11 ([NousResearch/hermes-agent#167827](https://github.com/NousResearch/hermes-agent/pull/167827)), so it installs by name or from Hermes Market.
- **Origin**: derived from [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4. See [How it was made and reviewed](#how-it-was-made-and-reviewed).

## Install

> [!NOTE]
> **Using `hermes-lang-ko` already?** Remove it first (`hermes plugins remove hermes-lang-ko`). Both packs register the language id `ko`, so only one of them can be installed.

### From Hermes Desktop

1. Open **Hermes Market** (Capabilities in older builds) and go to **Plugins**.
2. Search for `hermes-lang-ko-plus` and install the entry whose name ends in **`-plus`**. The similar `hermes-lang-ko` is the other pack.
3. If it is not listed, use **Install from Git** instead:
   1. Enter `https://github.com/KimDaeHwan99/hermes-lang-ko-plus`.
   2. Select **Review repository**, check that both **Agent plugin** and **Desktop UI** are included, then select **Install**.
4. Go on to [Choose Korean](#choose-korean).

### From the command line

```bash
hermes plugins install hermes-lang-ko-plus --enable
```

```bash
hermes config set display.language ko
```

The first command installs the commit the catalog pins (a reviewed one) and enables it. The second sets the display language to Korean.

- To get the latest commit of this repository instead, use `KimDaeHwan99/hermes-lang-ko-plus` in place of the name.
- One copy of the pack per computer is enough: by default one gateway serves all agents (profiles) of a computer. The display language, however, is stored per agent: see [Choose Korean](#choose-korean).
- Restart Desktop (and any running gateway) so it reloads the language list.

> [!IMPORTANT]
> **After a command-line install, turn on the Desktop half.** Desktop copies `desktop/plugin.js` into place but leaves it switched off, as it does for every package's Desktop half. Until you switch it on, the strings that live there (chat intro lines, the composer placeholder, sentences with optional parts) stay English, Korean lines still break in the middle of a word, and small labels stay in GulimChe on Windows.
>
> 1. In Desktop, open **Agents** and select your agent.
> 2. Open **Plugins** (플러그인).
> 3. Under **Runs in the app** (앱에서 실행), turn on the switch of **한국어 언어 팩 (hermes-lang-ko-plus)**. Up to 0.3.0 it is called **Korean language pack (plus)**.
>
> It takes effect at once and the choice is remembered. (Seen on Hermes Desktop 1.0.0, 1.0.4 and 1.0.8, new interface.)

![The pack's switch under Runs in the app](docs/screenshots/desktop-half-switch.jpg)

## Choose Korean

In Desktop, open **Settings** and choose **한국어** under **Language**, or run `hermes config set display.language ko`. In Korean the setting is at 설정 → 화면 → 언어.

![Settings, Display page in Korean](docs/screenshots/settings-display.jpg)

If 한국어 is not in the list, quit Desktop completely and start it again.

**The whole interface turns English when you select another agent or computer?** That is not a fault: Hermes stores the display language per agent, and one that has no language set shows English.

- **Another agent on the same computer**: while it is selected, choose 한국어 under Language, or run `hermes -p <agent name> config set display.language ko` (`hermes profile list` shows the names). The pack does not have to be installed again.
- **Another computer you are connected to**: it needs the pack as well. Run the two commands [above](#from-the-command-line) in a terminal on that computer, then `hermes gateway restart`.

In the new interface, selecting another agent on the same computer keeps Korean; in the classic interface it does not (seen in Hermes 1.0.8).

## Verify

- The sidebar reads 대화 / 에이전트 / 연결 / 라이브러리 / 루틴 / 설정 (Hermes Market keeps its name).
- A new chat's composer shows a Korean placeholder. It comes from the Desktop half: if it is English, or a line breaks inside a word, check that the [Desktop half](#from-the-command-line) is switched on. In the classic interface the chat that is open when the app starts can show an English placeholder even so, whatever the language: Hermes picks it before the language is loaded. It turns Korean once you open another chat or the settings and come back.
- Long descriptions wrap between words.

![Composer placeholder in Korean](docs/screenshots/composer-placeholder.jpg)

On the command line:

```bash
hermes plugins list                  # hermes-lang-ko-plus, enabled
hermes config get display.language   # ko
```

The two settings pages were taken on Hermes Desktop 1.0.8 (the first page with the 0.4.17 strings, the display page with those of 0.4.18), the plugin switch on 1.0.4 and the composer on 1.0.0 (all on Windows, new interface, with this pack installed).

## Update and remove

- **Update**: in Desktop open Agents → your agent → Plugins and select **Update all** at the top, or run `hermes plugins update hermes-lang-ko-plus`. New versions are on the [releases](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) page.
- **Remove**: use the **⋯** menu of the plugin on the same page, or run `hermes plugins remove hermes-lang-ko-plus`.
- **Back to English only**: choose English under Language, or run `hermes config set display.language en`.

> [!NOTE]
> An install from the catalog (by name, or from Hermes Market) only ever updates to the commit the catalog pins. That changes after a maintainer review and can be behind this repository. To use the latest commit before then, remove the plugin and install it again as `KimDaeHwan99/hermes-lang-ko-plus`, then check that the Desktop half is switched on.

## Coverage

Measured against the Desktop key export of Hermes Agent 1.0.8 (7,716 text entries):

| | Entries |
| --- | --- |
| Translated in `ko.desktop.yaml` | 7,541 (1,257 of them `redesign.*`) |
| Translated in `desktop/plugin.js` | 97, plus 80 intro lines |
| Left identical to English on purpose | 77 |

- **Intro lines**: 5 for each of the 15 personalities, and 5 for custom personalities.
- **Identical on purpose**: brand names, URLs, units and format-only patterns such as `${a} · ${b}`.
- **Other Hermes versions**: the pack also keeps 26 strings for older Hermes versions (24 in the YAML, 2 in the script) and 10 runtime-read strings omitted from Hermes 1.0.8's key export: 3 `redesign.sshAgentTools.*`, the descriptions of `/autoprune`, `/backup`, `/billing`, `/config`, `/history` and `/skills`, and the name of the Browser section in Settings. About 1,500 of the 7,716 entries do not exist in Hermes 1.0.2 and earlier, where they are ignored.
- **Next version**: 120 strings that only the coming Hermes version has are in the pack already (117 in the YAML, 3 in the script). They follow Hermes main at `9d3cb1c` (2026-12-22).
- **One wording for every version**: where the English of a key differs between Hermes versions, the Korean is worded to be true in each of them. Checked by loading the pack through the language registry of 1.0.4, 1.0.7, 1.0.8 and `9d3cb1c`: no string has the wrong type in any of them.
- **Not in this pack**: core, CLI and TUI messages. They use the Korean catalogs bundled with Hermes.

### What stays in English

- **Hermes 1.0.2 and earlier (about 1,200 strings)**: some screens of the redesigned interface keep their text in per-module tables that only the nine built-in languages can fill (for example parts of Settings), so they stay in English whatever pack is installed.
  - Reported as [NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803) and fixed upstream in [#168631](https://github.com/NousResearch/hermes-agent/pull/168631): Hermes 1.0.3 and later read `redesign.<area>.*` keys from language packs.
  - This pack translates all 1,252 of them that carry text, checked through the language registry of Hermes 1.0.6. Updating Hermes is all it takes.
- **Strings hardcoded in Hermes**: "Your agents" and "AI accounts & keys" on the Agents page, "No background" on the Display page and the short reasoning-level label "Med" are still hardcoded in Hermes 1.0.8. [NousResearch/hermes-agent#139461](https://github.com/NousResearch/hermes-agent/issues/139461) collects them.
- **Hermes's built-in plugins**: Bot Mode and Kanban register their own strings with `ctx.i18n.register`, and a language pack can only fill the app catalog. So the "New agent" dialog and the "This device" label under an agent's name stay in English with any pack (seen on screen in Hermes 1.0.6; the code is the same in 1.0.8 and on main at `9d3cb1c`).
- **The first screen while the app starts** ("Loading the desktop app...") appears before any language pack is loaded.

### Wording follows the redesigned interface

Hermes 1.0 ships two wordings for about 590 keys: the classic one, and the one the redesigned interface (the default) shows, where Sessions are Chats, Profiles are Agents, Cron jobs are Routines and Gateways are Machines. A pack string is shown in both interfaces, so for those keys the Korean follows the redesigned wording: 대화, 에이전트, 루틴, 컴퓨터, 라이브러리.

## Line breaking

Hermes has no line-breaking rule for Korean, so the browser ends a line at any syllable ("공개하지 마 / 세요"). Since 0.4.0 the pack corrects this in two ways:

- **One style rule**, added by `desktop/plugin.js` and removed again when the plugin is turned off: `:root:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }`. Hermes writes the interface language to `<html lang>`, so the rule applies to the Korean interface only. It sets two inherited properties on the root element and selects no element of the app. It needs the Desktop half to be switched on.
- **No-break spaces (U+00A0)** in almost 1,800 places where the second word should not start a line on its own ("실행할 수", "실행 중", "한 번"). `tools/nbsp.mjs` puts them in, and the check and the tests fail when it has not been run. This part works without the Desktop half.

How it was measured:

- In Hermes 1.0.6 on 48 screens, before and after: lines broken in the middle of a Korean word went from 55 to 0 at a window width of 1180 px and from 96 to 0 at 800 px, and no element overflowed more than before.
- The three strings that were reported were also swept over 211 container widths (160 to 1000 px) on a separate test page: no break inside a word and no "실행할 / 수" break at any width.

Things to know:

- The rule covers the whole Korean interface, chat text included. Korean answers wrap between words, and Chinese or Japanese text in a chat wraps at punctuation and spaces; a run that does not fit on one line still breaks inside.
- `text-wrap: pretty` is left out on purpose: it moves lines that are already on screen while an answer is being written.
- The command palette and the settings search look for each typed word on its own, so they find strings with a no-break space either way. The search box of the shortcut list looks for the typed phrase as a whole, so shortcut names (`keybinds.*`) keep normal spaces.
- Text copied from the interface carries the no-break spaces with it.

## Font of small labels

The new interface draws its small labels (the status bar, tags, captions) in a monospace font without Korean letters. On Windows the browser then takes its own monospace font for Korean, GulimChe (굴림체), which looks jagged at small sizes. Since 0.4.14 the pack puts Malgun Gothic (맑은 고딕) into the font list of these labels:

- **One style rule**, added and removed together with the one above. It sets a single variable on the root element, `--portal-font-signal`, which Hermes keeps for these labels, and only in the Korean interface. It names no element of the app.
- **Two font faces** (regular and bold) point to the Malgun Gothic of the computer with `local()`, for Korean letters and spaces only. Nothing is downloaded. Their height is set to that of JetBrains Mono, the font Hermes uses there, so no line gets taller and no text moves up or down.
- Where Malgun Gothic is missing (a Mac, Linux) the labels look as before, and a font chosen in Settings still comes first.

Measured in Hermes 1.0.8, with every label filled with Korean letters, against Hermes's own value: 33 pages of the new interface at 1280x800, 11 at 900x700 and its design-system page (403 labels). No element got taller or wider, and none was cut off. The rule has no effect in the classic interface: on 12 of its pages every font, size and position is the same with it and without it. In the Hermes Desktop 1.0.8 window the Korean text of these labels is drawn in Malgun Gothic, none of it in GulimChe.

## What this plugin does and does not do

- `locales/` is text only.
- `desktop/plugin.js` makes one SDK call, `ctx.i18n.registerAppLocale('ko', …)`, with functions that build Korean sentences from their arguments, and adds one `<style>` element that holds the two rules described under [Line breaking](#line-breaking) and [Font of small labels](#font-of-small-labels); `ctx.onDispose` removes it. That is all it does to the page: it reads and changes no element of the app. It has no imports, makes no network requests, stores nothing and patches nothing.
- `__init__.py` holds only a `register()` that returns immediately. It exists because Desktop's *Install from Git* check expects it beside `plugin.yaml`.
- No key is defined in both halves, so the two never compete. `tools/check.mjs` and the tests enforce this.
- Registering the pack never changes `display.language`. You opt in by choosing 한국어.
- `hermes plugins validate .` passes with the security scan reporting `safe` and the Desktop half staying inside the plugin SDK surface.

## How it was made and reviewed

- **Origin**: derived from [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4 by Dante Labs (MIT), which targets Hermes 0.22.5. Compared with it, 0.4.11 has 2,369 strings added, 1,493 revised and 195 removed (keys Hermes no longer has, or entries that moved into the Desktop half), counted in the YAML.
- **Why a separate plugin**: updates for newer Hermes versions were offered there as pull requests [#1](https://github.com/dandacompany/hermes-lang-ko/pull/1) (2026-10-25) and [#2](https://github.com/dandacompany/hermes-lang-ko/pull/2) and have had no maintainer response. Everything here may be merged back into the original under the same license.
- **Review**: every entry was compared with its English source in two full passes (36 review batches, about 730 findings), and each finding was accepted, edited or rejected individually. A consistency pass then unified terms across the catalog. For 0.4.0 and 0.4.1 the whole pack was compared with the English twice more from the start. For 0.4.4 the whole pack was searched again for one feature named with two different words, and for words that do not fit what their screen actually does. For 0.4.5 it was searched for stiff, word-for-word Korean whose meaning came through but that Korean screens do not use. For 0.4.7 every string was read again sentence by sentence, and sentences that were right but read awkwardly were rewritten. For 0.4.8 the 909 lines of the glossary were reviewed with an AI model (Gemini Neon), and the 269 strings that used a term marked for correction were changed. For 0.4.9 every string of the pack (6,531 lines once identical ones are merged) was reviewed the same way, and 406 strings were changed: the corrected ones and those that the new wording rules cover. For 0.4.11 the 267 lines that 0.4.9 had changed or added were reviewed as well, and 9 of them were corrected. For 0.4.13 every string was compared with the English again, doubtful ones were checked in the code of Hermes 1.0.8, and 82 were corrected. For 0.4.15 the terms and short strings that other products have as well were compared with the published Korean translations of 18 products, and 30 strings were changed because of terms that are uncommon there, that mean something else there, or that were a second name for one thing. For 0.4.18 the 120 new strings of the next Hermes version and the 10 whose English changed were each compared with the English and with the code that shows them. For 0.4.19, 244 lines of strings added or changed after 0.4.12 (identical ones counted once) were compared once more, and the code of the screens was read for every string that says "이 컴퓨터" (this computer) or "이 기기" (this device), to see which computer is meant; 72 strings were changed.
- **Checks**:
  - The first release was loaded through Hermes Desktop's own language registry (v1.0.0 sources): every entry has the type Hermes expects, and the result is the same whichever half loads first.
  - Each later release is loaded through the registry of the Hermes versions it targets, and changed strings are laid out at many widths to measure line breaks.
  - 0.4.7 was installed with Install from Git on Hermes Desktop 1.0.7 (Windows 11), and its changed strings were checked on screen. For 0.4.8 over 60 of the changed strings, and for 0.4.9 nearly 50, were seen on the same version, in the new and the classic interface. The notices changed in 0.4.10 and some of the sentences changed in 0.4.11 were seen there too. All 82 strings changed in 0.4.13 were seen on screen while 0.4.14 was prepared, in the browser version of Hermes 1.0.8 (`hermes webapp`, the same interface code as the app): 38 were shown by the app itself and 44 with test data. The font rule of 0.4.14 was checked there and in the Hermes Desktop 1.0.8 window. Of the 30 strings changed in 0.4.15, the 22 that Hermes shows were all seen in the browser version, and 10 of them in the Hermes Desktop 1.0.8 window too; the other 8 appear on no screen. The `/backup` description changed in 0.4.16 was seen in the browser version. The 6 strings changed in 0.4.17 were all seen there, and 4 of them in the Hermes Desktop 1.0.8 window too. All 131 strings of 0.4.18 were seen on screen as well: 129 in the screens of the next version, built from Hermes's code in development (112 of them with test data), and 2 in the browser version of 1.0.8. Of the 72 strings changed in 0.4.19, 59 were checked on screen (3 of them are read only by screen readers): 58 in the screens of the next version and 1 in the browser version of 1.0.8.
  - What each release checked, and what it could not, is in [CHANGELOG.en.md](CHANGELOG.en.md).
- **AI assistance**: the translation and the reviews were done with AI. Up to 0.4.11, Claude translated the strings and compared them with the English, and Gemini Neon reviewed the glossary (0.4.8) and every string (0.4.9). For 0.4.12, Gemini Neon(High) translated the Hermes 1.0.8 strings, re-audited the full glossary and catalog, and verified strings against Hermes Desktop's UI source code. For 0.4.13, Claude reviewed every string again and made the corrections, and it has done the work since. The maintainer, a native Korean speaker, set the direction and rules.

Mistakes are still possible in 7,500 strings: please [open an issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues/new/choose) with the screen and the wording you expected.

## Recent changes

The full history is on the [releases](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases) page and in [CHANGELOG.en.md](CHANGELOG.en.md). To hear about new versions, choose **Watch → Custom → Releases** at the top of the repository.

- **0.4.19** (2026-12-23): 72 strings changed. 41 of them said "이 컴퓨터" (this computer) or "이 기기" (this device) where the app may be connected to another computer or the web app may be open on a phone. Two notices now say that the tokens, HTTP headers and sign-ins of added computers are not encrypted, even with the encryption setting on. A toolset is "도구 모음" again instead of "도구 집합".
- **0.4.18** (2026-12-22): 120 strings of the next Hermes version are translated ahead of its release. In 1.0.8 only the 11 corrected strings look different: the 6 descriptions below "고급" (advanced) in the settings, the introduction of the display page, the notification about the phone app, what to do when a local model cannot be reached, and the name of the button that clears a notification.
- **0.4.17** (2026-12-22): 6 strings changed, most of them because "모양" (shape, look) sounded unnatural for "appearance": in the settings "모양 및 동작" is now "화면 및 알림" (display and notifications), the menu of a chat or a project says "꾸미기" (customize), and the choice of light or dark is titled "색상 모드" (color mode).
- **0.4.16** (2026-12-22): the description of the `/backup` command now names only what works in the Desktop app (`export` and `import`).

## For contributors

```bash
node tools/nbsp.mjs
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
node --test
hermes plugins validate .
```

- `check.mjs` verifies the file format and reports keys the given Hermes version no longer has and how many keys the pack leaves to English. Those that are not left so on purpose (`tools/left-in-english.json`) go to `missing.txt`, which is empty when all is translated.
- `tools/upstream.mjs` compares the English of two Hermes versions and loads the pack through the language registry of both. A key can keep its name while its English meaning changes, so compare against the revision named in the YAML header.
- `tools/on-screen.mjs` puts a number behind every new or changed string in the pack of a test Hermes and lists those that have not appeared on a screen yet.
- `locales/ko.desktop.yaml` is edited directly: one JSON-quoted `"key": "value"` pair per line, sorted by key. Type normal spaces and run `node tools/nbsp.mjs` afterwards.
- An entry that needs a branch or an array goes into `desktop/plugin.js` instead and must not stay in the YAML.
- `tests/terms.test.mjs` keeps one Korean word per feature: a word that was replaced must not come back, and keys whose names fix the feature must use its word. Where one English word names two different things (a git branch 브랜치, branching a chat 분기), both are listed there.
- No file may contain the invisible characters that Hermes's install scan reports as hidden text (U+2060 WORD JOINER, zero-width spaces, text-direction marks). One such line gives the plugin a caution verdict, and Hermes Desktop then refuses to install it from Git. The tests find them and `node tools/invisible.mjs` removes them. Text copied from the documents of 0.4.4 to 0.4.6 carries U+2060.
- The debug-share strings describe Hermes 1.0.3 and later (a private bundle with full logs sent to Nous). The confirmation keeps one line for 1.0.2 and earlier, which upload a summary to a public paste service instead.
- GitHub runs `node --test` and `check.mjs` on Windows and Linux for every push to `main` and every pull request (`.github/workflows/check.yml`); the first pull request of a new contributor waits for the maintainer to approve the run. When a new version reaches `main`, the same workflow makes the release; `tools/release-notes.mjs` writes its text from the two changelogs.
- Every Monday GitHub compares the newest Hermes release and the code on its `main` with the pack, and keeps one [issue](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/issues?q=label%3Auntranslated) that lists the strings that are new or whose English changed (`.github/workflows/new-strings.yml`, `tools/new-strings.mjs`).
- The full update procedure and the translation rules are in [docs/UPDATING.md](docs/UPDATING.md) (Korean).
- The full 0.4.12 glossary (846 rows) and sentence review sheets (browser-viewable UTF-8 CSV tables and `.xlsx` workbooks) are listed in [docs/lqa/README.md](docs/lqa/README.md): the tables open in the repository as it was at 0.4.12, and the workbooks are attached to the [0.4.12 release](https://github.com/KimDaeHwan99/hermes-lang-ko-plus/releases/tag/v0.4.12). They are a record of 0.4.12 and do not hold what changed later.

## Translation and attribution

- Korean strings: based on hermes-lang-ko 0.2.4 by Dante Labs (MIT), revised and extended in this repository.
- Key names and the English source text belong to [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) (MIT).

See [NOTICE](NOTICE).

## License

[MIT](LICENSE)
