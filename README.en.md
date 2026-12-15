# hermes-lang-ko-plus

Korean (한국어) language pack for [Hermes Desktop](https://github.com/NousResearch/hermes-agent), reviewed end to end against the Hermes English text (up to 1.0.4).

한국어 안내: [README.md](README.md)

It has two halves that install as one plugin:

- `locales/ko.desktop.yaml`: 7,509 plain-text strings, 1,256 of them `redesign.*` keys for the redesigned interface's own screens.
- `desktop/plugin.js`: 63 entries that a YAML pack cannot express (sentences with optional parts, on/off wording, rotating placeholders, correct Korean particles after names) and the chat intro lines for all 15 personalities.

## Relation to hermes-lang-ko

This pack is derived from [dandacompany/hermes-lang-ko](https://github.com/dandacompany/hermes-lang-ko) 0.2.4 by Dante Labs (MIT), which targets Hermes 0.22.5. Updates for newer Hermes versions were offered there as pull requests [#1](https://github.com/dandacompany/hermes-lang-ko/pull/1) (2026-10-25) and [#2](https://github.com/dandacompany/hermes-lang-ko/pull/2) and have had no maintainer response, so they are published here as a separate plugin. Everything here may be merged back into the original under the same license.

Compared with hermes-lang-ko 0.2.4: 820 strings added, 752 revised, 176 removed (keys Hermes no longer has, or entries that moved into the Desktop half).

Both packs register the language id `ko`. Install only one of them: remove `hermes-lang-ko` before installing this pack.

## Requirements

- Hermes Agent 0.21.6 or later (the first release with language packs). The strings follow Hermes 1.0; on older versions the keys that Hermes does not know are ignored.

## Install

Listed in the Hermes plugin catalog since 2026-12-11 ([NousResearch/hermes-agent#167827](https://github.com/NousResearch/hermes-agent/pull/167827)), so it can be installed by name. The catalog pins a reviewed commit; use `KimDaeHwan99/hermes-lang-ko-plus` instead of the name to get the latest commit of this repository.

### Hermes Desktop

Find `hermes-lang-ko-plus` in the plugin list and install it, or use Capabilities → Plugins → **Install from Git**: enter `https://github.com/KimDaeHwan99/hermes-lang-ko-plus`, keep both the agent and the Desktop target selected, then **Review repository** and **Install**. Choose **한국어** in the language switcher (or run the last command below) and restart Desktop.

### Command line

```bash
hermes plugins install hermes-lang-ko-plus
hermes config set display.language ko
```

Restart Desktop (and any running gateway) so it reloads the language list. Plugins are per profile: install the pack in the profile your Desktop backend runs, or pass `-p <profile>`.

**Then turn on the Desktop half.** After a command-line install Desktop copies `desktop/plugin.js` into place but leaves it switched off, as it does for every package's Desktop half. Until you switch it on, the strings that live there (chat intro lines, the composer placeholder, sentences with optional parts) stay English. In Desktop open Agents → your agent → Plugins, find **한국어 언어 팩 (hermes-lang-ko-plus)** under *Runs in the app* (앱에서 실행), and turn its switch on. Up to 0.3.0 it is called **Korean language pack (plus)**. It takes effect at once and the choice is remembered. (Seen on Hermes Desktop 1.0.0 and 1.0.4, new interface.)

### Update and remove

In Desktop open Agents → your agent → Plugins: **Update all** at the top updates, and the **⋯** menu of the plugin removes it. On the command line use `hermes plugins update hermes-lang-ko-plus` and `hermes plugins remove hermes-lang-ko-plus`.

### Verify

```bash
hermes plugins list                  # hermes-lang-ko-plus, enabled
hermes config get display.language   # ko
```

### Screenshots

Taken on Hermes Desktop 1.0.4 (Windows, new interface) with this pack installed; the composer is from 1.0.0.

Settings:

![Settings in Korean](docs/screenshots/settings-home.jpg)

Settings → Display:

![Settings, Display page in Korean](docs/screenshots/settings-display.jpg)

The composer placeholder comes from the Desktop half:

![Composer placeholder in Korean](docs/screenshots/composer-placeholder.jpg)

The Desktop half's switch (Agents → your agent → Plugins):

![The pack's switch under Runs in the app](docs/screenshots/desktop-half-switch.jpg)

## Coverage

Measured against the Desktop key export of Hermes Agent 1.0.4 (7,563 text entries; about 1,400 of them do not exist in Hermes 1.0.2 and earlier, where they are ignored):

| | Entries |
| --- | --- |
| Translated in `ko.desktop.yaml` | 7,422 (15 more are kept for older Hermes versions, and 72 are there ahead of the next one) |
| Translated in `desktop/plugin.js` | 63, plus the intro lines (15 personalities × 5, and 5 for custom personalities) |
| Left identical to English on purpose | 77 (brand names, URLs, units and format-only patterns such as `${a} · ${b}`) |

The 72 strings for the next version come from Hermes main at `1a90509` (2026-12-15). Hermes 1.0.4 ignores them; they appear once Hermes itself is updated, without a new version of this pack. Four strings whose English changes under the same key are worded to be true in both versions. Checked by loading the pack through the language registry of 1.0.4 and of that commit. If the English changes again before the release, the affected strings are corrected in a later update.

Core, CLI and TUI messages are not part of this pack. They use the Korean catalogs bundled with Hermes.

### Wording follows the redesigned interface

Hermes 1.0 ships two wordings for about 590 keys: the classic one, and the one the redesigned interface (the default) shows, where Sessions are Chats, Profiles are Agents, Cron jobs are Routines and Gateways are Machines. A pack string is shown in both interfaces, so for those keys the Korean follows the redesigned wording: 대화, 에이전트, 루틴, 컴퓨터, 라이브러리.

### Known limitation

In Hermes 1.0.2 and earlier, some screens of the redesigned interface keep their text in per-module tables that only the nine built-in languages can fill (about 1,200 strings, for example parts of Settings), so they stay in English whatever pack is installed. This was reported as [NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803) and fixed upstream in [#168631](https://github.com/NousResearch/hermes-agent/pull/168631): Hermes 1.0.3 and later read `redesign.<area>.*` keys from language packs. This pack translates all 1,238 of them that carry text, checked by loading it through the language registry of Hermes 1.0.4. Updating Hermes is all it takes. Settings, About, Display, Chats, Agents, Connections, Library, Routines and Inbox were also opened in Hermes Desktop 1.0.4.

A few strings are still hardcoded in Hermes 1.0.4 and stay in English, for example "Your agents" and "AI accounts & keys" on the Agents page and the machine label "This device". The first screen while the app starts ("Loading the desktop app...") appears before any language pack is loaded, so it is English too.

The debug-share strings describe Hermes 1.0.3 and later (a private bundle with full logs sent to Nous). The confirmation keeps one line for 1.0.2 and earlier, which upload a summary to a public paste service instead.

## What this plugin does and does not do

- `locales/` is text only.
- `__init__.py` holds only a `register()` that returns immediately. It exists because Desktop's *Install from Git* check expects it beside `plugin.yaml`.
- `desktop/plugin.js` makes one SDK call, `ctx.i18n.registerAppLocale('ko', …)`, with functions that build Korean sentences from their arguments. It has no imports, makes no network requests, stores nothing, and does not touch the page (no DOM access, no patching).
- No key is defined in both halves, so the two never compete. `tools/check.mjs` and the tests enforce this.
- Registering the pack never changes `display.language`. You opt in by choosing 한국어.
- `hermes plugins validate .` passes with the security scan reporting `safe` and the Desktop half staying inside the plugin SDK surface.

## How it was reviewed

Every entry was compared with its English source in two full passes (36 review batches, about 730 findings), and each finding was accepted, edited or rejected individually. A consistency pass then unified terms across the catalog. Both halves were also loaded through Hermes Desktop's own language registry (v1.0.0 sources): every entry has the type Hermes expects, and the result is the same whichever half loads first. The translation and review were done with AI assistance (Claude) under the direction of a native Korean speaker. Mistakes are still possible in 7,400 strings: please open an issue with the screen and the wording you expected.

## Updating to a new Hermes version

```bash
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
node --test
hermes plugins validate .
```

`tools/upstream.mjs` compares the English of two Hermes versions and loads the pack through the language registry of both; the full update procedure is in [docs/UPDATING.md](docs/UPDATING.md) (Korean).

`check.mjs` verifies the file format and reports keys the given Hermes version no longer has and keys the pack leaves to English (`missing.txt`, which always contains the 77 intentional ones and one key whose English is an empty string). `locales/ko.desktop.yaml` is edited directly: one JSON-quoted `"key": "value"` pair per line, sorted by key. An entry that needs a branch or an array goes into `desktop/plugin.js` instead and must not stay in the YAML. A key can keep its name while its English meaning changes, so also compare the English values with the revision named in the YAML header.

## Translation and attribution

- Korean strings: based on hermes-lang-ko 0.2.4 by Dante Labs (MIT), revised and extended in this repository.
- Key names and the English source text belong to [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) (MIT).

See [NOTICE](NOTICE).

## License

[MIT](LICENSE)
