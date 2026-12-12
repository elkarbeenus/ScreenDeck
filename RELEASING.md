# Neue Version veröffentlichen

Alles geht im Browser auf github.com/elkarbeenus/ScreenDeck, am Handy oder am PC. Git oder Kommandozeile brauchst du nicht.

Beispiel: von 0.9.5 auf 0.9.6.

## 1. Version an zwei Stellen hochzählen

Datei antippen → Stift-Symbol (✏️ „Edit this file“) → ändern → **Commit changes…** → **Commit changes**.

- `package.json`: `"version": "0.9.6"`
- `dist/index.js`:
  - `const VERSION = "0.9.6 Beta";`
  - darunter in `PATCHNOTES` **ganz oben** einen neuen Eintrag mit `version: "0.9.6 Beta"`, Datum und Zeilen in `de` **und** `en`.

Die Zahl muss überall gleich sein. „Beta“ darf dahinter stehen.

## 2. Geänderte Dateien hochladen (falls Claude dir neue Dateien gegeben hat)

Im Repo **Add file → Upload files**, die Dateien hineinziehen bzw. auswählen → **Commit changes**.
Liegen Dateien in einem Unterordner (z. B. `dist/index.js`), öffne zuerst diesen Ordner im Repo und lade sie dort hoch. Sonst landen sie im Stammordner.

## 3. Release auslösen

Reiter **Actions** → links **Release** → rechts **Run workflow** → grüner Button **Run workflow**.

Der Workflow setzt den Tag `v0.9.6` selbst, prüft, dass `package.json`, `VERSION` und die Patchnotes zusammenpassen, prüft den Code, baut `ScreenDeck.zip` samt `ScreenDeck.zip.sha256` und legt das Release an.

## 4. Prüfen

- Unter **Actions** muss der Lauf einen grünen Haken haben. Bei einem roten Kreuz den Lauf antippen. Die Fehlermeldung sagt auf Deutsch, was nicht passt, z. B. „package.json hat … der Tag ist …“. Korrigieren und Schritt 3 wiederholen.
- Unter **Releases** muss die neue Version mit `ScreenDeck.zip` und `ScreenDeck.zip.sha256` stehen.
- Auf der Legion ScreenDeck öffnen: Es sollte „Version 0.9.6 verfügbar“ melden.

## Hinweise

- Ein Release nie nachträglich mit anderen Dateien überschreiben. Bei einem Fehler lieber eine neue Version (0.9.7) machen.
- Den Haken „Set as a pre-release“ nicht setzen. Vorabversionen sieht die Update-Prüfung absichtlich nicht.
- Für Git-Nutzer: Ein gepushter Tag `v0.9.6` löst denselben Workflow aus.
