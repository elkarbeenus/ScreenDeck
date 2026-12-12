"""ScreenDeck - Backend (nur Python-Standardbibliothek, keine Abhängigkeiten).

Das Backend findet die Steam-Screenshots, liefert Bilddaten ans Frontend und
schreibt das bearbeitete Ergebnis zurück. Die eigentliche Bildbearbeitung
passiert im Frontend (Canvas), deshalb wird hier weder Pillow noch NumPy
benötigt.
"""

import asyncio
import base64
import glob
import hashlib
import io
import json
import os
import re
import shutil
import ssl
import stat
import tempfile
import time
import urllib.parse
import urllib.request
import zipfile

import decky

SCREENSHOT_EXT = (".jpg", ".jpeg", ".png")
NAME_RE = re.compile(r"^(?:\d+_)?(\d{14})_\d+\.")  # [<appid>_]<YYYYMMDDHHMMSS>_<n>.jpg
PARAM_KEYS = {
    "brightness", "contrast", "highlights", "shadows", "gamma",
    "saturation", "temperature", "tint", "vignette", "sharpness",
}

SETTINGS_DIR = decky.DECKY_PLUGIN_SETTINGS_DIR
BACKUP_DIR = os.path.join(SETTINGS_DIR, "backups")
INDEX_FILE = os.path.join(BACKUP_DIR, "index.json")
PRESET_FILE = os.path.join(SETTINGS_DIR, "presets.json")
SETTINGS_FILE = os.path.join(SETTINGS_DIR, "settings.json")

# Updates: nur dieses eine Repository wird gefragt (fest eingetragen).
PLUGIN_NAME = "ScreenDeck"
UPDATE_REPO = "elkarbeenus/ScreenDeck"
UPDATE_API = f"https://api.github.com/repos/{UPDATE_REPO}/releases/latest"
UPDATE_DL_PREFIX = f"https://github.com/{UPDATE_REPO}/releases/download/"
UPDATE_ZIP = "ScreenDeck.zip"
UPDATE_SHA = "ScreenDeck.zip.sha256"
UPDATE_DIR = os.path.join(SETTINGS_DIR, "update")
ROLLBACK_DIR = os.path.join(UPDATE_DIR, "previous")
UPLOAD_LOG = os.path.join(SETTINGS_DIR, "upload-log.txt")  # Diagnose-Protokoll für den Steam-Upload
MAX_LOG_BYTES = 256 * 1024
MAX_ZIP_BYTES = 20 * 1024 * 1024        # Download-Limit für die ZIP
MAX_UNZIPPED_BYTES = 60 * 1024 * 1024   # Summe aller entpackten Dateien
MAX_ZIP_ENTRIES = 300
REQUIRED_FILES = ("plugin.json", "package.json", "main.py", "dist/index.js")
USER_AGENT = "ScreenDeck-Updater"


# ---------------------------------------------------------------- Pfade ----

def _steam_roots():
    home = decky.DECKY_USER_HOME
    roots = []
    for rel in (".local/share/Steam", ".steam/steam", ".steam/root"):
        p = os.path.realpath(os.path.join(home, rel))
        if os.path.isdir(os.path.join(p, "userdata")) and p not in roots:
            roots.append(p)
    return roots


def _screenshot_files():
    files = set()
    for root in _steam_roots():
        pattern = os.path.join(root, "userdata", "*", "760", "remote", "*", "screenshots", "*")
        for f in glob.glob(pattern):
            if f.lower().endswith(SCREENSHOT_EXT) and os.path.isfile(f):
                files.add(os.path.realpath(f))
    return sorted(files)


def _is_valid_screenshot(path):
    """Nur echte Steam-Screenshots dürfen gelesen/geschrieben werden."""
    if not isinstance(path, str) or not path:
        return False
    rp = os.path.realpath(path)
    if not rp.lower().endswith(SCREENSHOT_EXT) or not os.path.isfile(rp):
        return False
    if os.path.basename(os.path.dirname(rp)) != "screenshots":
        return False
    sep = os.sep
    for root in _steam_roots():
        if rp.startswith(os.path.join(root, "userdata") + sep) and f"{sep}760{sep}remote{sep}" in rp:
            return True
    return False


SKIP_NAME_RE = re.compile(r"^(Proton|Steam Linux Runtime|Steamworks Common|SteamVR|Steam Controller|Steam Deck)", re.I)
SHORTCUT_MIN = 2 ** 31  # Nicht-Steam-Verknüpfungen haben große IDs mit gesetztem Top-Bit


def _makedirs_like(folder, like):
    """Legt Ordner an und übernimmt Besitzer/Rechte eines Referenzordners."""
    missing = []
    cur = folder
    while cur and not os.path.isdir(cur):
        missing.append(cur)
        parent = os.path.dirname(cur)
        if parent == cur:
            break
        cur = parent
    ref = like if like and os.path.exists(like) else cur
    for d in reversed(missing):
        os.mkdir(d)
        try:
            st = os.stat(ref)
            os.chmod(d, st.st_mode & 0o777)
            os.chown(d, st.st_uid, st.st_gid)
        except OSError:
            pass


def _key(path):
    return hashlib.sha1(path.encode("utf-8")).hexdigest()[:16]


def _backup_path(path):
    return os.path.join(BACKUP_DIR, _key(path) + os.path.splitext(path)[1].lower())


def _thumb_path(path):
    return os.path.join(os.path.dirname(path), "thumbnails", os.path.basename(path))


def _thumb_backup_path(path):
    return _backup_path(path) + ".thumb"


# ------------------------------------------------------------ Hilfsfunktionen

def _load_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return default


def _save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)


def _atomic_write(dest, data, like=None):
    """Schreibt atomar und übernimmt Besitzer/Rechte der Originaldatei,
    damit Steam die Datei auch nach dem Überschreiben noch verwalten kann."""
    folder = os.path.dirname(dest)
    fd, tmp = tempfile.mkstemp(dir=folder, prefix=".ssw_", suffix=".tmp")
    try:
        with os.fdopen(fd, "wb") as fh:
            fh.write(data)
        ref = like if like and os.path.exists(like) else (dest if os.path.exists(dest) else None)
        if ref:
            st = os.stat(ref)
            try:
                os.chmod(tmp, st.st_mode & 0o777)
                os.chown(tmp, st.st_uid, st.st_gid)
            except OSError:
                pass
        os.replace(tmp, dest)
    except Exception:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def _game_names():
    """AppID -> Spielname aus den installierten appmanifest-Dateien."""
    libs = []
    for root in _steam_roots():
        libs.append(os.path.join(root, "steamapps"))
        try:
            with open(os.path.join(root, "steamapps", "libraryfolders.vdf"),
                      "r", encoding="utf-8", errors="ignore") as fh:
                for m in re.finditer(r'"path"\s+"([^"]+)"', fh.read()):
                    libs.append(os.path.join(m.group(1).replace("\\\\", "/"), "steamapps"))
        except OSError:
            pass
    names = {}
    seen = set()
    for lib in libs:
        if lib in seen:
            continue
        seen.add(lib)
        for mf in glob.glob(os.path.join(lib, "appmanifest_*.acf")):
            try:
                with open(mf, "r", encoding="utf-8", errors="ignore") as fh:
                    txt = fh.read()
            except OSError:
                continue
            a = re.search(r'"appid"\s+"(\d+)"', txt)
            n = re.search(r'"name"\s+"([^"]*)"', txt)
            if a and n:
                names[a.group(1)] = n.group(1)
    return names


def _prune_backups():
    """Entfernt Backups von Screenshots, die in Steam gelöscht wurden."""
    index = _load_json(INDEX_FILE, {})
    changed = False
    for key, path in list(index.items()):
        if not os.path.exists(path):
            for ext in (".jpg", ".jpeg", ".png"):
                for suffix in ("", ".thumb"):
                    f = os.path.join(BACKUP_DIR, key + ext + suffix)
                    if os.path.exists(f):
                        try:
                            os.remove(f)
                        except OSError:
                            pass
            del index[key]
            changed = True
    if changed:
        _save_json(INDEX_FILE, index)


def _migrate_old_settings():
    """Übernimmt Backups, Presets und Einstellungen der früheren Version (DeckyScreen) einmalig."""
    marker = os.path.join(SETTINGS_DIR, ".migrated_from_deckyscreen")
    if os.path.exists(marker):
        return
    parent = os.path.dirname(os.path.normpath(SETTINGS_DIR))
    os.makedirs(SETTINGS_DIR, exist_ok=True)
    for old in ("DeckyScreen", "deckyscreen", "screendeck", "ScreenDeck"):
        src = os.path.join(parent, old)
        if not os.path.isdir(src) or os.path.realpath(src) == os.path.realpath(SETTINGS_DIR):
            continue
        for name in os.listdir(src):
            s_path = os.path.join(src, name)
            d_path = os.path.join(SETTINGS_DIR, name)
            if os.path.isdir(s_path):
                shutil.copytree(s_path, d_path, dirs_exist_ok=True,
                                ignore=lambda _d, files: [f for f in files if os.path.exists(os.path.join(d_path, f))])
            elif not os.path.exists(d_path):
                shutil.copy2(s_path, d_path)
        decky.logger.info(f"Einstellungen aus {src} übernommen")
    with open(marker, "w", encoding="utf-8") as fh:
        fh.write("ok")


# ---------------------------------------------------------------- Updates --
#
# Ablauf: check_update() fragt nur die GitHub-API nach dem neuesten Release.
# prepare_update() lädt ScreenDeck.zip + ScreenDeck.zip.sha256, prüft die
# Prüfsumme und den Inhalt, sichert die laufende Version und legt die geprüfte
# ZIP im Einstellungsordner ab. Installiert wird sie danach von Decky selbst
# (Frontend ruft Deckys Installationsdialog auf), daher braucht ScreenDeck
# keine Root-Rechte.

def _parse_version(v):
    """'v0.9.10', '0.9.10 Beta' -> (0, 9, 10). None, wenn keine Zahl enthalten ist."""
    m = re.search(r"\d+(?:\.\d+)*", str(v or ""))
    if not m:
        return None
    return tuple(int(x) for x in m.group(0).split("."))


def _cmp_versions(a, b):
    """1 wenn a neuer ist, -1 wenn älter, 0 wenn gleich, None wenn nicht lesbar."""
    pa, pb = _parse_version(a), _parse_version(b)
    if pa is None or pb is None:
        return None
    n = max(len(pa), len(pb))
    pa = pa + (0,) * (n - len(pa))
    pb = pb + (0,) * (n - len(pb))
    return (pa > pb) - (pa < pb)


def _version_str(v):
    p = _parse_version(v)
    return ".".join(str(x) for x in p) if p else ""


def _plugin_dir():
    d = getattr(decky, "DECKY_PLUGIN_DIR", "")
    return d or os.path.dirname(os.path.abspath(__file__))


def _current_version():
    data = _load_json(os.path.join(_plugin_dir(), "package.json"), {})
    v = data.get("version") if isinstance(data, dict) else ""
    return _version_str(v or getattr(decky, "DECKY_PLUGIN_VERSION", ""))


def _ssl_context():
    # Deckys gebündeltes Python findet die System-Zertifikate nicht immer; certifi ist meist dabei.
    try:
        import certifi  # noqa: PLC0415
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:  # noqa: BLE001
        return ssl.create_default_context()


def _http_get(url, limit, timeout=10, accept="*/*"):
    if not url.startswith("https://"):
        raise ValueError("Nur HTTPS erlaubt")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
    with urllib.request.urlopen(req, timeout=timeout, context=_ssl_context()) as resp:
        data = resp.read(limit + 1)
    if len(data) > limit:
        raise ValueError("Download ist größer als erlaubt")
    return data


def _fetch_latest():
    raw = _http_get(UPDATE_API, 1024 * 1024, accept="application/vnd.github+json")
    rel = json.loads(raw.decode("utf-8", "replace"))
    if not isinstance(rel, dict) or rel.get("draft") or rel.get("prerelease"):
        raise ValueError("Kein gültiges Release gefunden")
    version = _version_str(rel.get("tag_name"))
    if not version:
        raise ValueError("Release ohne Versionsnummer")
    assets = {}
    for a in rel.get("assets") or []:
        if not isinstance(a, dict):
            continue
        name = a.get("name")
        url = str(a.get("browser_download_url") or "")
        if name in (UPDATE_ZIP, UPDATE_SHA) and url.startswith(UPDATE_DL_PREFIX):
            assets[name] = url
    html = str(rel.get("html_url") or "")
    return {
        "version": version,
        "notes": str(rel.get("body") or "")[:6000],
        "url": html if html.startswith(f"https://github.com/{UPDATE_REPO}/") else "",
        "zip_url": assets.get(UPDATE_ZIP, ""),
        "sha_url": assets.get(UPDATE_SHA, ""),
    }


def _member_parts(name):
    """Prüft einen ZIP-Eintrag (Zip-Slip) und liefert die Pfadteile unterhalb von ScreenDeck/."""
    if not name or "\\" in name or name.startswith("/") or ":" in name or "\x00" in name:
        raise ValueError(f"Unzulässiger Pfad in der ZIP: {name!r}")
    parts = [p for p in name.split("/") if p != ""]
    if not parts or parts[0] != PLUGIN_NAME:
        raise ValueError(f"Datei liegt nicht im Ordner {PLUGIN_NAME}/: {name!r}")
    if any(p in (".", "..") for p in parts):
        raise ValueError(f"Unzulässiger Pfad in der ZIP: {name!r}")
    return parts[1:]


def _validate_update_zip(data, expected_version):
    """Prüft die Update-ZIP vollständig. Wirft ValueError mit verständlicher Meldung."""
    try:
        zf = zipfile.ZipFile(io.BytesIO(data))
    except zipfile.BadZipFile as e:
        raise ValueError("Die Datei ist keine gültige ZIP") from e
    with zf:
        infos = zf.infolist()
        if not infos or len(infos) > MAX_ZIP_ENTRIES:
            raise ValueError("Unerwartete Anzahl Dateien in der ZIP")
        total = 0
        files = {}
        for info in infos:
            rel = _member_parts(info.filename)
            if stat.S_ISLNK(info.external_attr >> 16):
                raise ValueError(f"Symbolische Links sind nicht erlaubt: {info.filename!r}")
            total += info.file_size
            if total > MAX_UNZIPPED_BYTES:
                raise ValueError("Entpackter Inhalt ist größer als erlaubt")
            if not info.is_dir() and rel:
                files["/".join(rel)] = info
        missing = [f for f in REQUIRED_FILES if f not in files]
        if missing:
            raise ValueError("In der ZIP fehlen: " + ", ".join(missing))
        if zf.testzip() is not None:
            raise ValueError("ZIP ist beschädigt (Prüfsummenfehler)")

        # In ein Temp-Verzeichnis entpacken und dort die Inhalte prüfen.
        tmp = tempfile.mkdtemp(prefix="screendeck_update_")
        try:
            root = os.path.realpath(tmp)
            for rel_name, info in files.items():
                dest = os.path.realpath(os.path.join(root, *rel_name.split("/")))
                if not dest.startswith(root + os.sep):
                    raise ValueError(f"Unzulässiger Pfad in der ZIP: {info.filename!r}")
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                with zf.open(info) as src, open(dest, "wb") as out:
                    shutil.copyfileobj(src, out)

            plugin = _load_json(os.path.join(root, "plugin.json"), None)
            if not isinstance(plugin, dict) or plugin.get("name") != PLUGIN_NAME:
                raise ValueError(f'plugin.json muss "name": "{PLUGIN_NAME}" enthalten')
            pkg = _load_json(os.path.join(root, "package.json"), None)
            if not isinstance(pkg, dict) or _cmp_versions(pkg.get("version"), expected_version) != 0:
                raise ValueError("Version in package.json passt nicht zum Release")
            with open(os.path.join(root, "dist", "index.js"), "r", encoding="utf-8", errors="replace") as fh:
                m = re.search(r'const VERSION = "([^"]*)"', fh.read())
            if not m or _cmp_versions(m.group(1), expected_version) != 0:
                raise ValueError("VERSION in dist/index.js passt nicht zum Release")
            with open(os.path.join(root, "main.py"), "r", encoding="utf-8") as fh:
                try:
                    compile(fh.read(), "main.py", "exec")
                except SyntaxError as e:
                    raise ValueError(f"main.py im Update ist fehlerhaft: {e}") from e
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def _backup_current(version):
    """Packt die laufende Version als ZIP für ein Rollback (nur die letzte wird behalten)."""
    src = _plugin_dir()
    if not os.path.isfile(os.path.join(src, "plugin.json")):
        raise ValueError("Plugin-Ordner nicht gefunden, Sicherung nicht möglich")
    os.makedirs(ROLLBACK_DIR, exist_ok=True)
    dest = os.path.join(ROLLBACK_DIR, f"{PLUGIN_NAME}-{version or 'alt'}.zip")
    fd, tmp = tempfile.mkstemp(dir=ROLLBACK_DIR, prefix=".bak_", suffix=".tmp")
    os.close(fd)
    try:
        with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zf:
            for root, dirs, names in os.walk(src):
                dirs[:] = sorted(d for d in dirs if d not in ("__pycache__", ".git", "node_modules"))
                for n in sorted(names):
                    full = os.path.join(root, n)
                    if os.path.islink(full) or not os.path.isfile(full):
                        continue
                    rel = os.path.relpath(full, src).replace(os.sep, "/")
                    zf.write(full, f"{PLUGIN_NAME}/{rel}")
        for old in os.listdir(ROLLBACK_DIR):
            p = os.path.join(ROLLBACK_DIR, old)
            if old.endswith(".zip") and os.path.isfile(p):
                os.remove(p)
        os.replace(tmp, dest)
    except Exception:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise
    return dest


def _cleanup_update_files():
    """Entfernt heruntergeladene Update-ZIPs, die nicht neuer als die laufende Version sind."""
    if not os.path.isdir(UPDATE_DIR):
        return
    current = _current_version()
    for n in os.listdir(UPDATE_DIR):
        p = os.path.join(UPDATE_DIR, n)
        if not os.path.isfile(p):
            continue
        if n.startswith(".upd_") or (n.startswith(PLUGIN_NAME + "-") and n.endswith(".zip")
                                     and _cmp_versions(n, current) in (0, -1, None)):
            try:
                os.remove(p)
            except OSError:
                pass


def _prepare_update_sync():
    current = _current_version()
    rel = _fetch_latest()
    if _cmp_versions(rel["version"], current) != 1:
        raise ValueError("Keine neuere Version vorhanden")
    if not rel["zip_url"] or not rel["sha_url"]:
        raise ValueError(f"Im Release fehlt {UPDATE_ZIP} oder {UPDATE_SHA}")
    sha_text = _http_get(rel["sha_url"], 4096).decode("ascii", "replace")
    m = re.match(r"\s*([0-9a-fA-F]{64})(?:\s|$)", sha_text)
    if not m:
        raise ValueError("Prüfsummendatei ist ungültig")
    expected = m.group(1).lower()
    data = _http_get(rel["zip_url"], MAX_ZIP_BYTES, timeout=60)
    actual = hashlib.sha256(data).hexdigest()
    if actual != expected:
        raise ValueError("SHA-256 stimmt nicht überein, Update abgebrochen")
    _validate_update_zip(data, rel["version"])
    backup = _backup_current(current)
    os.makedirs(UPDATE_DIR, exist_ok=True)
    target = os.path.join(UPDATE_DIR, f"{PLUGIN_NAME}-{rel['version']}.zip")
    fd, tmp = tempfile.mkstemp(dir=UPDATE_DIR, prefix=".upd_", suffix=".tmp")
    with os.fdopen(fd, "wb") as fh:
        fh.write(data)
    os.chmod(tmp, 0o644)
    os.replace(tmp, target)
    decky.logger.info(f"Update {current} -> {rel['version']} geprüft und bereitgelegt: {target}")
    return {
        "ok": True,
        "name": PLUGIN_NAME,
        "version": rel["version"],
        "file": "file://" + target,
        "path": target,
        "sha256": actual,
        "backup": backup,
    }


def _rollback_info_sync():
    current = _current_version()
    if not os.path.isdir(ROLLBACK_DIR):
        return {"ok": True, "available": False}
    for n in sorted(os.listdir(ROLLBACK_DIR)):
        p = os.path.join(ROLLBACK_DIR, n)
        if not (n.startswith(PLUGIN_NAME + "-") and n.endswith(".zip") and os.path.isfile(p)):
            continue
        version = _version_str(n)
        if not version or _cmp_versions(version, current) != -1:
            continue  # nur ältere Versionen anbieten
        with open(p, "rb") as fh:
            data = fh.read()
        try:
            _validate_update_zip(data, version)
        except ValueError as e:
            decky.logger.error(f"Rollback-Sicherung ungültig: {e}")
            continue
        return {
            "ok": True,
            "available": True,
            "name": PLUGIN_NAME,
            "version": version,
            "file": "file://" + p,
            "path": p,
            "sha256": hashlib.sha256(data).hexdigest(),
        }
    return {"ok": True, "available": False}


# ------------------------------------------------------------------ Plugin --

class Plugin:
    async def list_screenshots(self, limit: int = 60) -> list:
        try:
            _prune_backups()
            names = _game_names()
            items = []
            for f in _screenshot_files():
                base = os.path.basename(f)
                m = NAME_RE.match(base)
                ts = m.group(1) if m else time.strftime("%Y%m%d%H%M%S", time.localtime(os.path.getmtime(f)))
                appid = os.path.basename(os.path.dirname(os.path.dirname(f)))
                items.append({
                    "path": f,
                    "appid": appid,
                    "game": names.get(appid) or f"App {appid}",
                    "when": f"{ts[6:8]}.{ts[4:6]}.{ts[0:4]} {ts[8:10]}:{ts[10:12]}",
                    "sort": ts,
                    "edited": os.path.exists(_backup_path(f)),
                })
            items.sort(key=lambda i: i["sort"], reverse=True)
            return items[: max(1, int(limit))]
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"list_screenshots: {e}")
            return []

    async def read_image(self, path: str, original: bool = True) -> dict:
        try:
            if not _is_valid_screenshot(path):
                return {"ok": False, "error": "Ungültiger Screenshot-Pfad"}
            rp = os.path.realpath(path)
            bp = _backup_path(rp)
            edited = os.path.exists(bp)
            src = bp if (original and edited) else rp
            with open(src, "rb") as fh:
                raw = fh.read()
            mime = "image/png" if rp.lower().endswith(".png") else "image/jpeg"
            return {
                "ok": True,
                "data": base64.b64encode(raw).decode("ascii"),
                "mime": mime,
                "edited": edited,
            }
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"read_image: {e}")
            return {"ok": False, "error": str(e)}

    async def read_thumb(self, path: str) -> dict:
        """Steam-Thumbnail für die Übersicht (klein, wenige KB)."""
        try:
            if not _is_valid_screenshot(path):
                return {"ok": False, "error": "Ungültiger Screenshot-Pfad"}
            tp = _thumb_path(os.path.realpath(path))
            if not os.path.isfile(tp):
                return {"ok": False, "error": "Kein Thumbnail"}
            with open(tp, "rb") as fh:
                raw = fh.read()
            mime = "image/png" if tp.lower().endswith(".png") else "image/jpeg"
            return {"ok": True, "data": base64.b64encode(raw).decode("ascii"), "mime": mime}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"read_thumb: {e}")
            return {"ok": False, "error": str(e)}

    async def write_image(self, path: str, data: str, thumb: str = "") -> dict:
        try:
            if not _is_valid_screenshot(path):
                return {"ok": False, "error": "Ungültiger Screenshot-Pfad"}
            rp = os.path.realpath(path)
            raw = base64.b64decode(data)
            is_png = rp.lower().endswith(".png")
            if is_png and not raw.startswith(b"\x89PNG"):
                return {"ok": False, "error": "Bilddaten passen nicht zum Dateityp (PNG erwartet)"}
            if not is_png and not raw.startswith(b"\xff\xd8"):
                return {"ok": False, "error": "Bilddaten passen nicht zum Dateityp (JPEG erwartet)"}

            os.makedirs(BACKUP_DIR, exist_ok=True)
            bp = _backup_path(rp)
            tp = _thumb_path(rp)
            if not os.path.exists(bp):  # erstes Original niemals überschreiben
                shutil.copy2(rp, bp)
                if os.path.isfile(tp):
                    shutil.copy2(tp, _thumb_backup_path(rp))
                index = _load_json(INDEX_FILE, {})
                index[_key(rp)] = rp
                _save_json(INDEX_FILE, index)

            _atomic_write(rp, raw)
            if thumb and os.path.isdir(os.path.dirname(tp)):
                _atomic_write(tp, base64.b64decode(thumb), like=rp)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"write_image: {e}")
            return {"ok": False, "error": str(e)}

    async def list_upload_targets(self) -> list:
        """Installierte echte Steam-Spiele, in deren Screenshot-Ordner ein Bild gelegt werden kann."""
        try:
            out = []
            for appid, name in _game_names().items():
                if not appid.isdigit() or int(appid) >= SHORTCUT_MIN:
                    continue
                if SKIP_NAME_RE.match(name):
                    continue
                out.append({"appid": appid, "name": name})
            out.sort(key=lambda g: g["name"].lower())
            return out
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"list_upload_targets: {e}")
            return []

    async def import_screenshot(self, source_path: str, target_appid: str, data: str, thumb: str = "") -> dict:
        """Legt ein Bild als neuen Screenshot im Ordner eines echten Steam-Spiels ab.

        Das Original (z. B. von einem Nicht-Steam-Spiel) bleibt unangetastet.
        """
        try:
            if not _is_valid_screenshot(source_path):
                return {"ok": False, "error": "Ungültiger Screenshot-Pfad"}
            target_appid = str(target_appid)
            if not target_appid.isdigit() or int(target_appid) >= SHORTCUT_MIN:
                return {"ok": False, "error": "Ungültiges Zielspiel"}
            raw = base64.b64decode(data)
            if raw.startswith(b"\x89PNG"):
                ext = ".png"
            elif raw.startswith(b"\xff\xd8"):
                ext = ".jpg"
            else:
                return {"ok": False, "error": "Bilddaten sind weder JPEG noch PNG"}

            src = os.path.realpath(source_path)
            remote_dir = os.path.dirname(os.path.dirname(os.path.dirname(src)))  # .../760/remote
            if os.path.basename(remote_dir) != "remote":
                return {"ok": False, "error": "Steam-Ordner nicht erkannt"}
            shots_dir = os.path.join(remote_dir, target_appid, "screenshots")
            thumbs_dir = os.path.join(shots_dir, "thumbnails")
            _makedirs_like(shots_dir, os.path.dirname(src))
            _makedirs_like(thumbs_dir, os.path.dirname(src))

            stamp = time.strftime("%Y%m%d%H%M%S")
            n = 1
            while True:
                name = f"{target_appid}_{stamp}_{n}{ext}"
                if not os.path.exists(os.path.join(shots_dir, name)):
                    break
                n += 1
            dest = os.path.join(shots_dir, name)
            _atomic_write(dest, raw, like=src)
            if thumb:
                _atomic_write(os.path.join(thumbs_dir, name), base64.b64decode(thumb), like=src)
            decky.logger.info(f"Screenshot importiert: {dest}")
            try:  # letzte Kopie merken, damit sie nach einem Steam-Neustart erneut gesucht werden kann
                settings = _load_json(SETTINGS_FILE, {})
                settings["last_copy"] = {"appid": target_appid, "name": name, "path": dest,
                                         "t": time.strftime("%Y-%m-%d %H:%M:%S")}
                _save_json(SETTINGS_FILE, settings)
            except Exception as e:  # noqa: BLE001
                decky.logger.error(f"last_copy: {e}")
            return {"ok": True, "path": dest}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"import_screenshot: {e}")
            return {"ok": False, "error": str(e)}

    async def search_store(self, term: str) -> dict:
        """Sucht Spiele nach Namen im Steam-Store (braucht Internet). Liefert nur AppID und Name."""
        term = (term or "").strip()
        if len(term) < 2:
            return {"ok": True, "items": []}
        query = urllib.parse.urlencode({"term": term[:60], "l": "german", "cc": "DE"})
        url = "https://store.steampowered.com/api/storesearch/?" + query

        def fetch():
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (ScreenDeck Decky plugin)"})
            # Wie beim Update: eigenes Zertifikatsbündel, sonst scheitert HTTPS in Deckys Python auf SteamOS.
            with urllib.request.urlopen(req, timeout=8, context=_ssl_context()) as resp:
                return json.loads(resp.read(2 * 1024 * 1024).decode("utf-8", "replace"))

        try:
            data = await asyncio.get_running_loop().run_in_executor(None, fetch)
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"search_store: {e!r}")
            return {"ok": False, "error": str(e)[:200] or type(e).__name__}
        out = []
        for it in (data.get("items") or []) if isinstance(data, dict) else []:
            try:
                appid = int(it.get("id") or it.get("appid") or 0)
            except (TypeError, ValueError):
                continue
            name = str(it.get("name") or "").strip()
            if appid <= 0 or appid >= SHORTCUT_MIN or not name:
                continue
            if it.get("type") not in (None, "app"):
                continue
            out.append({"appid": str(appid), "name": name})
        return {"ok": True, "items": out[:10]}

    async def get_last_copy(self) -> dict:
        """Zuletzt bereitgestellte Kopie (für „Kopie erneut suchen“), mit Angabe, ob die Datei noch da ist."""
        c = _load_json(SETTINGS_FILE, {}).get("last_copy")
        if not isinstance(c, dict):
            return {"ok": True, "copy": None}
        appid, name, path = str(c.get("appid", "")), str(c.get("name", "")), str(c.get("path", ""))
        if not appid.isdigit() or not name or os.path.basename(path) != name:
            return {"ok": True, "copy": None}
        return {"ok": True, "copy": {"appid": appid, "name": name, "path": path, "t": c.get("t", ""),
                                     "exists": _is_valid_screenshot(path)}}

    async def get_favorite_target(self) -> dict:
        data = _load_json(SETTINGS_FILE, {})
        fav = str(data.get("favorite_target", ""))
        ok = fav.isdigit() and int(fav) < SHORTCUT_MIN
        return {"appid": fav if ok else ""}

    async def set_favorite_target(self, appid: str) -> dict:
        try:
            appid = str(appid)
            if not appid.isdigit() or int(appid) >= SHORTCUT_MIN:
                return {"ok": False, "error": "Ungültiges Zielspiel"}
            data = _load_json(SETTINGS_FILE, {})
            data["favorite_target"] = appid
            _save_json(SETTINGS_FILE, data)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"set_favorite_target: {e}")
            return {"ok": False, "error": str(e)}

    async def restore_original(self, path: str) -> dict:
        try:
            if not _is_valid_screenshot(path):
                return {"ok": False, "error": "Ungültiger Screenshot-Pfad"}
            rp = os.path.realpath(path)
            bp = _backup_path(rp)
            if not os.path.exists(bp):
                return {"ok": False, "error": "Kein Backup vorhanden"}
            with open(bp, "rb") as fh:
                _atomic_write(rp, fh.read())
            tp = _thumb_path(rp)
            tb = _thumb_backup_path(rp)
            if os.path.exists(tb) and os.path.isdir(os.path.dirname(tp)):
                with open(tb, "rb") as fh:
                    _atomic_write(tp, fh.read(), like=rp)
            for f in (bp, tb):
                if os.path.exists(f):
                    os.remove(f)
            index = _load_json(INDEX_FILE, {})
            index.pop(_key(rp), None)
            _save_json(INDEX_FILE, index)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"restore_original: {e}")
            return {"ok": False, "error": str(e)}

    # ----------------------------------------------------------- Presets --

    async def get_presets(self) -> dict:
        return {"presets": _load_json(PRESET_FILE, {})}

    async def save_preset(self, name: str, params: dict) -> dict:
        try:
            name = str(name).strip()[:30]
            if not name:
                return {"ok": False, "error": "Bitte einen Namen eingeben"}
            clean = {}
            for k, v in (params or {}).items():
                if k in PARAM_KEYS:
                    clean[k] = float(v)
            presets = _load_json(PRESET_FILE, {})
            presets[name] = clean
            _save_json(PRESET_FILE, presets)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"save_preset: {e}")
            return {"ok": False, "error": str(e)}

    async def delete_preset(self, name: str) -> dict:
        try:
            presets = _load_json(PRESET_FILE, {})
            presets.pop(name, None)
            _save_json(PRESET_FILE, presets)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"delete_preset: {e}")
            return {"ok": False, "error": str(e)}

    # ---------------------------------------------------------- Settings --

    async def get_settings(self) -> dict:
        data = _load_json(SETTINGS_FILE, {})
        lang = data.get("language", "de")
        return {
            "language": lang if lang in ("de", "en") else "de",
            "update_check": data.get("update_check", True) is not False,
            "version": _current_version(),
        }

    async def set_update_check(self, enabled: bool) -> dict:
        try:
            data = _load_json(SETTINGS_FILE, {})
            data["update_check"] = bool(enabled)
            _save_json(SETTINGS_FILE, data)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"set_update_check: {e}")
            return {"ok": False, "error": str(e)}

    # ------------------------------------------------ Upload-Protokoll --

    async def append_upload_log(self, stage: str, data=None) -> dict:
        """Hängt einen Eintrag an das Upload-Protokoll an (eine JSON-Zeile pro Eintrag)."""
        try:
            entry = {
                "t": time.strftime("%Y-%m-%d %H:%M:%S"),
                "v": _current_version(),
                "stage": str(stage)[:40],
                "data": data,
            }
            line = json.dumps(entry, ensure_ascii=False, default=str)
            if len(line) > 20000:
                line = json.dumps({**entry, "data": str(data)[:19000] + " …"}, ensure_ascii=False, default=str)
            os.makedirs(SETTINGS_DIR, exist_ok=True)
            with open(UPLOAD_LOG, "a", encoding="utf-8") as fh:
                fh.write(line + "\n")
            if os.path.getsize(UPLOAD_LOG) > MAX_LOG_BYTES:  # älteste Hälfte verwerfen
                with open(UPLOAD_LOG, "r", encoding="utf-8", errors="replace") as fh:
                    lines = fh.readlines()
                with open(UPLOAD_LOG, "w", encoding="utf-8") as fh:
                    fh.writelines(lines[len(lines) // 2:])
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"append_upload_log: {e}")
            return {"ok": False, "error": str(e)}

    async def read_upload_log(self, max_lines: int = 200) -> dict:
        try:
            if not os.path.isfile(UPLOAD_LOG):
                return {"ok": True, "lines": [], "path": UPLOAD_LOG}
            with open(UPLOAD_LOG, "r", encoding="utf-8", errors="replace") as fh:
                lines = [ln.rstrip("\n") for ln in fh.readlines()]
            n = max(1, min(int(max_lines), 1000))
            return {"ok": True, "lines": lines[-n:], "total": len(lines), "path": UPLOAD_LOG}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"read_upload_log: {e}")
            return {"ok": False, "error": str(e), "lines": [], "path": UPLOAD_LOG}

    async def clear_upload_log(self) -> dict:
        try:
            if os.path.isfile(UPLOAD_LOG):
                os.remove(UPLOAD_LOG)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            return {"ok": False, "error": str(e)}

    # ----------------------------------------------------------- Updates --

    async def check_update(self) -> dict:
        """Fragt nur die GitHub-API nach dem neuesten Release. Fehler (z. B. offline) werden leise gemeldet."""
        current = _current_version()
        try:
            rel = await asyncio.get_running_loop().run_in_executor(None, _fetch_latest)
        except Exception as e:  # noqa: BLE001
            decky.logger.info(f"check_update: nicht erreichbar ({e})")
            return {"ok": False, "current": current, "error": str(e)[:200],
                    "no_release": getattr(e, "code", None) == 404}
        newer = _cmp_versions(rel["version"], current) == 1
        return {
            "ok": True,
            "current": current,
            "latest": rel["version"],
            "update": bool(newer and rel["zip_url"] and rel["sha_url"]),
            "assets_missing": bool(newer and not (rel["zip_url"] and rel["sha_url"])),
            "notes": rel["notes"],
            "url": rel["url"],
        }

    async def prepare_update(self) -> dict:
        """Lädt, prüft und sichert. Installiert wird anschließend über Deckys eigenen Dialog."""
        try:
            return await asyncio.get_running_loop().run_in_executor(None, _prepare_update_sync)
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"prepare_update: {e}")
            return {"ok": False, "error": str(e)[:300]}

    async def get_rollback_info(self) -> dict:
        try:
            return await asyncio.get_running_loop().run_in_executor(None, _rollback_info_sync)
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"get_rollback_info: {e}")
            return {"ok": False, "available": False, "error": str(e)[:300]}

    async def save_settings(self, language: str) -> dict:
        try:
            if language not in ("de", "en"):
                return {"ok": False, "error": "Ungültige Sprache"}
            data = _load_json(SETTINGS_FILE, {})
            data["language"] = language
            _save_json(SETTINGS_FILE, data)
            return {"ok": True}
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"save_settings: {e}")
            return {"ok": False, "error": str(e)}

    # --------------------------------------------------------- Lifecycle --

    async def _main(self):
        try:
            _migrate_old_settings()
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"Migration: {e}")
        os.makedirs(BACKUP_DIR, exist_ok=True)
        try:
            _cleanup_update_files()
        except Exception as e:  # noqa: BLE001
            decky.logger.error(f"Update-Aufräumen: {e}")
        decky.logger.info(f"ScreenDeck {_current_version()} gestartet")

    async def _unload(self):
        decky.logger.info("ScreenDeck beendet")

    async def _uninstall(self):
        # WICHTIG: Decky ruft das auch bei jedem Update auf (altes Plugin wird erst
        # entfernt, dann neu installiert). Deshalb hier NIEMALS Backups, Presets oder
        # Einstellungen löschen.
        pass
