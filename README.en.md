# hermes-lang-ko-plus

Korean (한국어) language pack for [Hermes Desktop](https://github.com/NousResearch/hermes-agent), reviewed end to end against the Hermes English text (up to 1.0.7). It also makes Korean lines break between words instead of in the middle of one.

한국어 안내: [README.md](README.md)

It has two halves that install as one plugin:

- `locales/ko.desktop.yaml`: 7,537 plain-text strings, 1,256 of them `redesign.*` keys for the redesigned interface's own screens.
- `desktop/plugin.js`: 74 entries that a YAML pack cannot express (sentences with optional parts, on/off wording, wording that depends on a count, rotating placeholders, the particle after an agent's name), the chat intro lines for all 15 personalities, and one style rule for Korean line breaking.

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

**Then turn on the Desktop half.** After a command-line install Desktop copies `desktop/plugin.js` into place but leaves it switched off, as it does for every package's Desktop half. Until you switch it on, the strings that live there (chat intro lines, the composer placeholder, sentences with optional parts) stay English, and Korean lines still break in the middle of a word. In Desktop open Agents → your agent → Plugins, find **한국어 언어 팩 (hermes-lang-ko-plus)** under *Runs in the app* (앱에서 실행), and turn its switch on. Up to 0.3.0 it is called **Korean language pack (plus)**. It takes effect at once and the choice is remembered. (Seen on Hermes Desktop 1.0.0 and 1.0.4, new interface.)

### Update and remove

In Desktop open Agents → your agent → Plugins: **Update all** at the top updates, and the **⋯** menu of the plugin removes it. On the command line use `hermes plugins update hermes-lang-ko-plus` and `hermes plugins remove hermes-lang-ko-plus`.

An install from the catalog (by name, or from Hermes Market) only ever updates to the commit the catalog pins, which changes after a maintainer review and can be behind this repository. To use the latest commit before that, remove the plugin and install it again as `KimDaeHwan99/hermes-lang-ko-plus`.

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

Measured against the Desktop key export of Hermes Agent 1.0.7 (7,668 text entries; about 1,500 of them do not exist in Hermes 1.0.2 and earlier, where they are ignored):

| | Entries |
| --- | --- |
| Translated in `ko.desktop.yaml` | 7,516 (16 more are kept for older Hermes versions, one of which the next version uses again, and 5 are there ahead of the next one) |
| Translated in `desktop/plugin.js` | 74, plus the intro lines (15 personalities × 5, and 5 for custom personalities) |
| Left identical to English on purpose | 77 (brand names, URLs, units and format-only patterns such as `${a} · ${b}`) |

The 6 strings for the next version come from Hermes main at `e44de83` (2026-12-18). Hermes 1.0.7 ignores them; they appear once Hermes itself is updated, without a new version of this pack. Where the English of a key differs between Hermes versions, the Korean is worded to be true in each of them. Checked by loading the pack through the language registry of 1.0.4, of 1.0.7 and of that commit: no string has the wrong type in any of them. If the English changes again before the release, the affected strings are corrected in a later update.

Core, CLI and TUI messages are not part of this pack. They use the Korean catalogs bundled with Hermes.

### Wording follows the redesigned interface

Hermes 1.0 ships two wordings for about 590 keys: the classic one, and the one the redesigned interface (the default) shows, where Sessions are Chats, Profiles are Agents, Cron jobs are Routines and Gateways are Machines. A pack string is shown in both interfaces, so for those keys the Korean follows the redesigned wording: 대화, 에이전트, 루틴, 컴퓨터, 라이브러리.

### Known limitation

In Hermes 1.0.2 and earlier, some screens of the redesigned interface keep their text in per-module tables that only the nine built-in languages can fill (about 1,200 strings, for example parts of Settings), so they stay in English whatever pack is installed. This was reported as [NousResearch/hermes-agent#167803](https://github.com/NousResearch/hermes-agent/issues/167803) and fixed upstream in [#168631](https://github.com/NousResearch/hermes-agent/pull/168631): Hermes 1.0.3 and later read `redesign.<area>.*` keys from language packs. This pack translates all 1,252 of them that carry text, checked by loading it through the language registry of Hermes 1.0.6. Updating Hermes is all it takes. Settings, About, Display, Chats, Agents, Connections, Library, Routines and Inbox were also opened in Hermes Desktop 1.0.4.

Some strings are still hardcoded in Hermes 1.0.6 and stay in English, for example "Your agents" and "AI accounts & keys" on the Agents page and the short reasoning-level label "Med"; [NousResearch/hermes-agent#139461](https://github.com/NousResearch/hermes-agent/issues/139461) collects them. Text that belongs to Hermes's built-in plugins is out of reach as well: Bot Mode and Kanban register their own strings with `ctx.i18n.register`, and a language pack can only fill the app catalog. In Hermes 1.0.6 the "New agent" dialog and the "This device" label under an agent's name therefore stay in English with any pack (seen on screen; the code is the same on main at `35ee9b9`). The first screen while the app starts ("Loading the desktop app...") appears before any language pack is loaded, so it is English too.

The debug-share strings describe Hermes 1.0.3 and later (a private bundle with full logs sent to Nous). The confirmation keeps one line for 1.0.2 and earlier, which upload a summary to a public paste service instead.

## Line breaking

Hermes has no line-breaking rule for Korean, so the browser ends a line at any syllable ("공개하지 마 / 세요"). Since 0.4.0 the pack corrects this in two ways:

- **One style rule**, added by `desktop/plugin.js` and removed again when the plugin is turned off: `:root:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }`. Hermes writes the interface language to `<html lang>`, so the rule applies to the Korean interface only. It sets two inherited properties on the root element and selects no element of the app. It needs the Desktop half to be switched on.
- **No-break spaces (U+00A0)** in about 1,700 places where the second word should not start a line on its own ("실행할 수", "실행 중", "한 번"). `tools/nbsp.mjs` puts them in, and the check and the tests fail when it has not been run. This part works without the Desktop half.

Measured in Hermes 1.0.6 on 48 screens, before and after: lines broken in the middle of a Korean word went from 55 to 0 at a window width of 1180 px and from 96 to 0 at 800 px, and no element overflowed more than before. The three strings that were reported were also swept over 211 container widths (160 to 1000 px) on a separate test page: no break inside a word and no "실행할 / 수" break at any width.

Things to know:

- The rule covers the whole Korean interface, chat text included. Korean answers wrap between words, and Chinese or Japanese text in a chat wraps at punctuation and spaces; a run that does not fit on one line still breaks inside.
- `text-wrap: pretty` is left out on purpose: it moves lines that are already on screen while an answer is being written.
- The command palette and the settings search look for each typed word on its own, so they find strings with a no-break space either way. The search box of the shortcut list looks for the typed phrase as a whole, so shortcut names (`keybinds.*`) keep normal spaces.
- Text copied from the interface carries the no-break spaces with it.

## What this plugin does and does not do

- `locales/` is text only.
- `__init__.py` holds only a `register()` that returns immediately. It exists because Desktop's *Install from Git* check expects it beside `plugin.yaml`.
- `desktop/plugin.js` makes one SDK call, `ctx.i18n.registerAppLocale('ko', …)`, with functions that build Korean sentences from their arguments, and adds one `<style>` element that holds the single rule shown under [Line breaking](#line-breaking); `ctx.onDispose` removes it. That is all it does to the page: it reads and changes no element of the app. It has no imports, makes no network requests, stores nothing and patches nothing.
- No key is defined in both halves, so the two never compete. `tools/check.mjs` and the tests enforce this.
- Registering the pack never changes `display.language`. You opt in by choosing 한국어.
- `hermes plugins validate .` passes with the security scan reporting `safe` and the Desktop half staying inside the plugin SDK surface.

## How it was reviewed

Every entry was compared with its English source in two full passes (36 review batches, about 730 findings), and each finding was accepted, edited or rejected individually. A consistency pass then unified terms across the catalog. Both halves were also loaded through Hermes Desktop's own language registry (v1.0.0 sources): every entry has the type Hermes expects, and the result is the same whichever half loads first. The translation and review were done with AI assistance (Claude) under the direction of a native Korean speaker. Mistakes are still possible in 7,500 strings: please open an issue with the screen and the wording you expected.

For 0.4.0 the 7,509 strings of the previous release were compared with the English again from the start: all of them once, and about three quarters a second time. Of 490 findings, 6 were rejected and 8 were resolved with a different wording than proposed; 533 strings in the YAML and 27 lines in `desktop/plugin.js` changed. Where the meaning was in doubt, the behaviour was read in the Hermes source (spoken approval, for example, only recognises the English words "yes" and "no", and the notice now says so). The 32 strings that are new since 0.3.2 were translated at the same time. This release was checked in the web app of Hermes 1.0.6 (`hermes webapp`, the same interface code as Desktop) running from a temporary home; it was not opened in the installed Desktop window. The files of an installed Desktop 1.0.6 were read instead: its window carries the code that writes the language to `<html lang>` and sets no content security policy that would block the style.

For 0.4.1 the second reading was completed. The 1,665 strings that had been read once were read again, so each of those 7,509 strings has now been compared with the English twice; the 63 entries of `desktop/plugin.js`, the 80 intro lines and the 31 strings added to the YAML in 0.4.0 were read again in a review separate from the translation. All 41 findings were applied, 3 of them with a different wording than proposed, and the same kinds of problem were then searched for across the pack: 63 strings in the YAML, 14 sentences and 7 intro lines in `desktop/plugin.js` changed. The name of a button or menu inside a sentence is now in single quotes, an AI reply is 응답 and a person's answer 답변, and Tips is 팁. Sentences in `desktop/plugin.js` used to attach a particle to a name supplied at run time, which showed both forms for a name in Latin letters ("gpt-5을(를)"); 11 of them now put a noun after the name ("gpt-5 모델을"). 154 YAML strings keep the dual form after a placeholder, because a plain string cannot choose. Two strings that are new on Hermes main at `6e1207a` were added, and two whose English changed there were reworded to be true in 1.0.6 and in the next version. `register()` now catches an error from adding the style: Hermes unloads everything a plugin registered when its `register()` throws, and the translations must not depend on the style. Checked through the language registry of 1.0.4, 1.0.6 and `6e1207a` (7,422, 7,522 and 7,526 YAML strings registered, none with the wrong type), by measuring every changed string at 211 widths from 160 to 1000 px (no break inside a word), and in the web app of Hermes 1.0.6 on 13 settings pages and 7 other screens (no line broken inside a word; the 4 changed strings that appear there show the new wording); not in the installed Desktop window.

For 0.4.2 the dual particles are gone. 155 YAML strings showed both forms of a particle after a placeholder ("{0}을(를)", "{0}(으)로": the 154 counted for 0.4.1 and one "{0}과(와)" that count missed). 145 of them now put a noun after the name that says what it is ("{0} 모델로", "{0} 계정으로") or use a particle that has one form ("{0}에 연결된"), each checked against the value the Hermes source passes in. The other 10, the voice and agent-switch sentences, moved to `desktop/plugin.js`, which picks the particle by how the name ends when it is read aloud in Korean ("Hermes가 듣는 중…", "코딩봇이 듣는 중…", "Sam으로 전환", '"Hey Hermes"라고 말하면 시작합니다'). Where a name can be read more than one way, its usual reading decides ("Bob이", read 밥; "Greg이", "Joseph이", "New York이"), and digits are read in Korean ("비서1로", 일); only a name that ends in characters with no reading to go by, such as an emoji or Chinese characters, gets a noun ("🤖 에이전트가 듣는 중…"). `redesign.*` strings cannot do this, because Hermes takes only plain strings for them. A review separate from the translation reread the 145 sentences; its 3 findings were applied (a notice that only local servers get now says 서버, not 앱), and the diagnostics upload-ID line, which is cut to one line, was shortened so that the ID stays visible. The particle choice was tried on 1,401 names (English, romanized Korean, Japanese, Chinese, Vietnamese and European names, mythology, products, initialisms, digits), and each gets the particle of its usual reading; the findings of a separate review were applied. Accents are read through (José 호세, Müller 뮐러). A rare name from another language that looks English is read the English way and can get the wrong particle (the French name Durand, 뒤랑, is taken as 듀랜드). Checked through the language registry of 1.0.4, 1.0.6 and `6e1207a` (7,412, 7,512 and 7,516 YAML strings registered, none with the wrong type; the 10 moved sentences come out with the right particle in all three), by measuring every changed string at 211 widths from 160 to 1000 px (no break inside a word), and in the web app of Hermes 1.0.6 (the wake-word hint and the pet search message show the new wording). The sentences shown during a voice conversation were not seen on screen, and this version was not opened in the installed Desktop window.

For 0.4.3 the 5 strings that are new on Hermes main at `e44de83` (2026-12-18) are translated: the card that a remote agent's first reach for this computer raises in its chat (title, text, the Allow button, the notice when the answer cannot be saved) and the line under the switch on the agent's page. The title uses 에게, a particle with one form, so it fits any name ("Home server의 Hermes에게 이 컴퓨터 사용을 허용할까요?"). The new card reuses the entry of the Deny button on an older card (Hermes before 1.0.4), now worded Don't allow, and its text names that button, so 거부 became 허용 안 함, which also reads well beside 한 번 허용 and 이 대화에서 허용 on the older card. Hermes 1.0.4 to 1.0.7 use none of the 6 strings 0.4.3 changed, so their screens stay the same. Checked through the language registry of 1.0.4, 1.0.7 and `e44de83` (7,412, 7,516 and 7,522 strings shown in Korean, none wrong), and the 6 changed strings were laid out at 211 widths from 160 to 1000 px with no break inside a word; the card needs an agent on another computer and was not opened on screen.

## Updating to a new Hermes version

```bash
node tools/nbsp.mjs
node tools/check.mjs --keys <hermes-agent>/locales/_keys.desktop.json --missing missing.txt
node --test
hermes plugins validate .
```

`tools/upstream.mjs` compares the English of two Hermes versions and loads the pack through the language registry of both; the full update procedure is in [docs/UPDATING.md](docs/UPDATING.md) (Korean).

`check.mjs` verifies the file format and reports keys the given Hermes version no longer has and keys the pack leaves to English (`missing.txt`, which always contains the 77 intentional ones and one key whose English is an empty string). `locales/ko.desktop.yaml` is edited directly: one JSON-quoted `"key": "value"` pair per line, sorted by key. Type normal spaces and run `node tools/nbsp.mjs` afterwards. An entry that needs a branch or an array goes into `desktop/plugin.js` instead and must not stay in the YAML. A key can keep its name while its English meaning changes, so also compare the English values with the revision named in the YAML header.

## Translation and attribution

- Korean strings: based on hermes-lang-ko 0.2.4 by Dante Labs (MIT), revised and extended in this repository.
- Key names and the English source text belong to [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) (MIT).

See [NOTICE](NOTICE).

## License

[MIT](LICENSE)
