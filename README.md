# ScreenDeck

Edit your Steam screenshots right in Gaming Mode: a controller-friendly, fullscreen editor for [Decky Loader](https://decky.xyz) on SteamOS.

> **Status: Beta.** Developed and tested on a Lenovo Legion Go S running SteamOS.

## Features

- 10 adjustment sliders: brightness, contrast, highlights, shadows, gamma, saturation, temperature, tint, vignette, sharpness
- Presets (Cinematic, Vivid, Black & White, Retro, Warm, Cool, Dramatic) plus your own saved presets
- One-tap auto enhance, before / after comparison, undo / redo with history
- Batch editing of several screenshots (newest N, optionally only the current game)
- Original backup on the first save and a "restore original" button
- Steam upload for screenshots of non-Steam games (experimental, see below)
- Built-in update check: ScreenDeck finds new releases on GitHub and installs them on request
- English and Deutsch, version display and patch notes inside the plugin

## Installation

1. Download `ScreenDeck.zip` from the [latest release](https://github.com/elkarbeenus/ScreenDeck/releases/latest).
2. In Decky open **Settings → Developer** (enable developer mode if needed) and choose **Install plugin from ZIP file**.
3. Pick the downloaded ZIP.

Each release also contains `ScreenDeck.zip.sha256` with the SHA-256 checksum of the ZIP.

## Updates

When you open ScreenDeck it asks GitHub (only this repository) whether a newer release exists. Nothing is downloaded or installed automatically. If an update is available, ScreenDeck shows the patch notes and an **Update now** button. After you confirm it:

1. downloads `ScreenDeck.zip` and `ScreenDeck.zip.sha256` from the release and checks the SHA-256,
2. checks the content (only files inside `ScreenDeck/`, no `..` paths or links, size limit, `plugin.json` name, matching versions, required files present),
3. backs up the running version (can be restored under **Settings → Updates**),
4. hands the verified file to Decky's own install dialog. Decky asks once more, replaces the plugin and reloads it. Steam is not restarted.

The plugin itself runs without root rights (`"flags": []`). The hand-over uses an internal Decky interface (`window.DeckyBackend`). If a Decky version does not offer it, ScreenDeck shows where the verified ZIP is stored so you can install it via *Install plugin from ZIP file*. The update check can be turned off in the settings.

## Usage

1. Take a screenshot in a game (e.g. Steam button + R1).
2. Open the quick access menu → Decky → **ScreenDeck** → **Open editor fullscreen**.
3. Pick a screenshot, adjust it, press **Save**.
4. Upload as usual through Steam's screenshot manager.

### Screenshots from non-Steam games (experimental)

Steam often refuses to upload screenshots of non-Steam games. In the editor, section **Steam upload**, pick a Steam game and press **Provide copy for Steam**. ScreenDeck puts a copy of the image (with your current edits) into that game's screenshot folder; the original is not changed. The target game can be searched by name (your Steam library, plus a Steam store lookup that needs internet) or entered as an AppID; the last used target is remembered. After copying, ScreenDeck waits a few seconds until Steam knows the copy and then offers **Upload to Steam now** (visibility: private, friends only or public). If Steam does not find the copy on its own, use **Restart Steam** (experimental) or restart Steam manually.

## How it works / safety

- Screenshots are read from `~/.local/share/Steam/userdata/<id>/760/remote/<appid>/screenshots/`.
- Image processing runs in the plugin's frontend (canvas); the Python backend only uses the standard library.
- Saving overwrites the screenshot (same resolution, JPEG quality 95) and regenerates Steam's thumbnail.
- Before the first overwrite the untouched original is backed up in the plugin's Decky settings folder. Edits are always applied to that original, so editing twice never stacks effects. "Restore original" brings it back. Updates keep these backups.

## For the maintainer

There is no build step: `dist/index.js` is the maintained source (written by hand, not minified). How to publish a new version is described in [RELEASING.md](RELEASING.md).

## License

BSD 3-Clause, see [LICENSE](LICENSE).

---

## Deutsch (Kurzfassung)

ScreenDeck ist ein Decky-Plugin zum Bearbeiten von Steam-Screenshots direkt im Gaming Mode (Vollbild-Editor mit Reglern, Presets, Auto-Optimierung, Vorher/Nachher, Verlauf, Stapelverarbeitung und Steam-Upload für Nicht-Steam-Spiele).

**Installation:** `ScreenDeck.zip` aus dem [neuesten Release](https://github.com/elkarbeenus/ScreenDeck/releases/latest) laden und über *Decky → Einstellungen → Entwickler → Plugin aus ZIP installieren* installieren.

**Updates:** Beim Öffnen fragt ScreenDeck GitHub nach einer neuen Version (abschaltbar in den Einstellungen). Ist eine da, zeigt es die Patchnotes und „Jetzt aktualisieren“. Nach deiner Bestätigung wird das Update geladen, per SHA-256 und Inhaltsprüfung kontrolliert, die alte Version gesichert und die Datei an Deckys eigenen Installationsdialog übergeben. Steam startet nicht neu, das Plugin braucht keine Root-Rechte. Die vorherige Version lässt sich unter *Einstellungen → Updates* wiederherstellen.
