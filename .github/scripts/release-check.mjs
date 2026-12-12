// Prüft vor einem Release, dass alle Versionsangaben zusammenpassen, und
// schreibt die Release-Beschreibung (Patchnotes Deutsch + Englisch).
//
// Aufruf: node .github/scripts/release-check.mjs v0.9.5 release-notes.md
import { readFileSync, writeFileSync } from "node:fs";

const tag = process.argv[2] || "";
const outFile = process.argv[3] || "release-notes.md";

function fail(msg) {
  console.error(`::error::${msg}`);
  process.exit(1);
}
const num = (s) => {
  const m = String(s || "").match(/\d+(?:\.\d+)*/);
  return m ? m[0] : "";
};

if (!/^v\d+\.\d+\.\d+$/.test(tag)) fail(`Der Tag "${tag}" muss so aussehen: v0.9.5`);
const version = tag.slice(1);

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (pkg.version !== version)
  fail(`package.json hat "version": "${pkg.version}", der Tag ist ${tag}. Beides muss gleich sein.`);

const plugin = JSON.parse(readFileSync("plugin.json", "utf8"));
if (plugin.name !== "ScreenDeck") fail(`plugin.json muss "name": "ScreenDeck" enthalten.`);

const js = readFileSync("dist/index.js", "utf8");
const vm = js.match(/const VERSION = "([^"]*)"/);
if (!vm) fail("In dist/index.js wurde keine Zeile const VERSION = \"...\" gefunden.");
if (num(vm[1]) !== version)
  fail(`dist/index.js hat VERSION = "${vm[1]}", der Tag ist ${tag}. Die Zahl muss gleich sein (z. B. "${version} Beta").`);

const marker = "const PATCHNOTES = ";
const start = js.indexOf(marker);
const end = js.indexOf("\n];", start);
if (start < 0 || end < 0) fail("PATCHNOTES in dist/index.js nicht gefunden.");
let notes;
try {
  notes = new Function(`return ${js.slice(start + marker.length, end + 3)}`)();
} catch (e) {
  fail(`PATCHNOTES in dist/index.js sind nicht lesbar: ${e.message}`);
}
if (!Array.isArray(notes) || !notes.length) fail("PATCHNOTES sind leer.");
if (num(notes[0].version) !== version)
  fail(`Der oberste PATCHNOTES-Eintrag ist "${notes[0].version}", erwartet wird ${version}.`);
const entry = notes[0];
if (!Array.isArray(entry.de) || !entry.de.length || !Array.isArray(entry.en) || !entry.en.length)
  fail(`Der PATCHNOTES-Eintrag ${version} braucht Zeilen in "de" und "en".`);

const body = [
  "## Deutsch",
  ...entry.de.map((l) => `- ${l}`),
  "",
  "## English",
  ...entry.en.map((l) => `- ${l}`),
  "",
  "## Installation",
  "Bestehende Installation: ScreenDeck öffnen, das Update erscheint dort automatisch.",
  "Neu: `ScreenDeck.zip` herunterladen und über Decky → Einstellungen → Entwickler → „Plugin aus ZIP installieren“ installieren.",
  "",
  "Existing install: open ScreenDeck, it offers the update itself. New install: download `ScreenDeck.zip` and use Decky → Settings → Developer → Install plugin from ZIP file.",
  "",
].join("\n");

writeFileSync(outFile, body, "utf8");
console.log(`OK: Tag, package.json, VERSION und PATCHNOTES passen zusammen (${version}).`);
