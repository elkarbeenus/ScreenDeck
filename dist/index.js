const manifest = {"name":"ScreenDeck"};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const routerHook = api.routerHook;
const toaster = api.toaster;
const definePlugin = (fn) => {
    return (...args) => {
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var attr = props.attr,
      size = props.size,
      title = props.title,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaImage (props) {
  return GenIcon({"attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M464 448H48c-26.51 0-48-21.49-48-48V112c0-26.51 21.49-48 48-48h416c26.51 0 48 21.49 48 48v288c0 26.51-21.49 48-48 48zM112 120c-30.928 0-56 25.072-56 56s25.072 56 56 56 56-25.072 56-56-25.072-56-56-56zM64 384h384V272l-87.515-87.515c-4.686-4.686-12.284-4.686-16.971 0L208 320l-55.515-55.515c-4.686-4.686-12.284-4.686-16.971 0L64 336v48z"},"child":[]}]})(props);
}

const listScreenshots = callable("list_screenshots");
const readImage = callable("read_image");
const readThumb = callable("read_thumb");
const writeImage = callable("write_image");
const restoreOriginal = callable("restore_original");
const listUploadTargets = callable("list_upload_targets");
const importScreenshot = callable("import_screenshot");
const searchStore = callable("search_store");
const getFavoriteTarget = callable("get_favorite_target");
const setFavoriteTarget = callable("set_favorite_target");
const getPresets = callable("get_presets");
const savePreset = callable("save_preset");
const deletePreset = callable("delete_preset");
const getSettings = callable("get_settings");
const saveSettings = callable("save_settings");
const setUpdateCheck = callable("set_update_check");
const checkUpdate = callable("check_update");
const prepareUpdate = callable("prepare_update");
const getRollbackInfo = callable("get_rollback_info");
const appendUploadLog = callable("append_upload_log");
const readUploadLog = callable("read_upload_log");
const clearUploadLog = callable("clear_upload_log");
const getLastCopy = callable("get_last_copy");

// ------------------------------------------------------- Upload-Protokoll ---
// Schreibt mit, was Steam beim Bereitstellen und Hochladen zurückmeldet (nur lesende Abfragen).
function safeJson(v) {
    try {
        return JSON.parse(JSON.stringify(v, (k, x) => (typeof x === "bigint" ? String(x) : typeof x === "function" ? undefined : x)));
    }
    catch (e) {
        return String(v);
    }
}
function ulog(stage, data) {
    try {
        appendUploadLog(stage, safeJson(data)).catch(() => { });
    }
    catch (e) {
        /* Protokoll ist optional */
    }
}
/** Nur einfache Felder eines Steam-Objekts (Text, Zahl, Ja/Nein), höchstens 60. */
function plainFields(o) {
    const out = {};
    if (!o || typeof o !== "object")
        return o;
    let n = 0;
    for (const k of Object.keys(o)) {
        const v = o[k];
        if (v === null || ["string", "number", "boolean"].includes(typeof v)) {
            out[k] = typeof v === "string" && v.length > 200 ? v.slice(0, 200) + "…" : v;
            if (++n >= 60)
                break;
        }
    }
    return out;
}
/** Was Steam über das Ziel-Spiel weiß (Bibliothek, App-Übersicht). */
function ownershipInfo(appid) {
    const out = { appid: String(appid), inLibrary: null, overview: null };
    try {
        const lib = libraryApps();
        out.inLibrary = lib ? lib.some((g) => g.appid === String(appid)) : null;
    }
    catch (e) {
        out.inLibrary = "error: " + ((e && e.message) || e);
    }
    try {
        const st = window.appStore;
        if (st && typeof st.GetAppOverviewByAppID === "function") {
            const o = st.GetAppOverviewByAppID(Number(appid));
            out.overview = o ? plainFields(o) : null;
        }
        else
            out.overview = "GetAppOverviewByAppID fehlt";
    }
    catch (e) {
        out.overview = "error: " + ((e && e.message) || e);
    }
    return out;
}
function screenshotApiNames() {
    const sc = window.SteamClient && window.SteamClient.Screenshots;
    if (!sc)
        return [];
    const names = new Set();
    let p = sc;
    while (p && p !== Object.prototype) {
        Object.getOwnPropertyNames(p).forEach((n) => {
            try {
                if (n !== "constructor" && typeof sc[n] === "function")
                    names.add(n);
            }
            catch (e) { /* ignorieren */ }
        });
        p = Object.getPrototypeOf(p);
    }
    return Array.from(names).sort();
}
/** Welche Screenshots Steam für dieses Spiel kennt (Anzahl + die letzten 3), zum Vergleich mit unserer Kopie. */
async function appShotsSummary(appid) {
    try {
        const sc = window.SteamClient && window.SteamClient.Screenshots;
        if (!sc || typeof sc.GetAllAppsLocalScreenshots !== "function")
            return "GetAllAppsLocalScreenshots fehlt";
        const list = await sc.GetAllAppsLocalScreenshots();
        if (!Array.isArray(list))
            return { type: typeof list };
        const mine = list.filter((it) => it && String(it.nAppID) === String(appid));
        return { totalAllApps: list.length, forApp: mine.length, samples: mine.slice(-3).map(plainFields) };
    }
    catch (e) {
        return "error: " + ((e && e.message) || e);
    }
}
async function showUploadLog() {
    let r;
    try {
        r = await readUploadLog(40);
    }
    catch (e) {
        r = { ok: false, error: String((e && e.message) || e), lines: [] };
    }
    const lines = (r && r.lines) || [];
    const body = window.SP_REACT.createElement("div", { style: { fontSize: "10px", lineHeight: 1.35 } },
        lines.length
            ? lines.map((l, i) => window.SP_REACT.createElement(DFL.Focusable, { key: i, style: { fontFamily: "monospace", wordBreak: "break-all", whiteSpace: "pre-wrap", marginBottom: "5px" } }, l.length > 700 ? l.slice(0, 700) + " …" : l))
            : window.SP_REACT.createElement("div", null, r && r.error ? r.error : t("log.empty")),
        window.SP_REACT.createElement("div", { style: { marginTop: "8px", fontSize: "11px", opacity: 0.8 } }, t("log.path", { path: (r && r.path) || "" })));
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("log.title", { n: (r && r.total) || lines.length }), strDescription: body, strOKButtonText: "OK" }));
}
function confirmClearUploadLog() {
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("log.clearTitle"), strDescription: t("log.clearDesc"), strOKButtonText: t("btn.delete"), onOK: () => {
            clearUploadLog().catch(() => { });
        } }));
}
/** Meldet sich für alle Screenshot-Benachrichtigungen von Steam an und protokolliert sie (ms lang). */
function watchScreenshotEvents(ms) {
    const sc = window.SteamClient && window.SteamClient.Screenshots;
    const regs = [];
    for (const name of screenshotApiNames().filter((n) => /^RegisterFor/.test(n))) {
        try {
            const h = sc[name]((...args) => ulog("event", { name, args: args.map((a) => (a && typeof a === "object" ? { ...plainFields(a) } : a)) }));
            regs.push({ name, h });
        }
        catch (e) {
            ulog("event_register_error", { name, error: String((e && e.message) || e) });
        }
    }
    if (regs.length)
        ulog("events_watching", { names: regs.map((r) => r.name), ms });
    setTimeout(() => {
        for (const r of regs) {
            try {
                if (r.h && typeof r.h.unregister === "function")
                    r.h.unregister();
            }
            catch (e) { /* ignorieren */ }
        }
    }, ms);
}

// Reine Bildverarbeitung auf RGBA-Pixelpuffern (kein DOM nötig).
const DEFAULT_PARAMS = {
    brightness: 0,
    contrast: 0,
    highlights: 0,
    shadows: 0,
    gamma: 0,
    saturation: 0,
    temperature: 0,
    tint: 0,
    vignette: 0,
    sharpness: 0,
};
const PARAM_KEYS = Object.keys(DEFAULT_PARAMS);
function isDefault(p) {
    return PARAM_KEYS.every((k) => p[k] === 0);
}
function sameParams(a, b) {
    return PARAM_KEYS.every((k) => a[k] === b[k]);
}
function normalizeParams(p) {
    const out = { ...DEFAULT_PARAMS };
    for (const k of PARAM_KEYS) {
        const v = p[k];
        if (typeof v === "number" && isFinite(v))
            out[k] = v;
    }
    return out;
}
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
function smooth(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
}
/** Einfacher Box-Blur (horizontal + vertikal), nur RGB. */
function boxBlur(src, w, h, r) {
    const tmp = new Uint8ClampedArray(src.length);
    const dst = new Uint8ClampedArray(src.length);
    const div = 2 * r + 1;
    for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let c = 0; c < 3; c++) {
            let sum = 0;
            for (let k = -r; k <= r; k++)
                sum += src[(row + clamp(k, 0, w - 1)) * 4 + c];
            for (let x = 0; x < w; x++) {
                tmp[(row + x) * 4 + c] = sum / div;
                const add = Math.min(x + r + 1, w - 1);
                const rem = Math.max(x - r, 0);
                sum += src[(row + add) * 4 + c] - src[(row + rem) * 4 + c];
            }
        }
    }
    for (let x = 0; x < w; x++) {
        for (let c = 0; c < 3; c++) {
            let sum = 0;
            for (let k = -r; k <= r; k++)
                sum += tmp[(clamp(k, 0, h - 1) * w + x) * 4 + c];
            for (let y = 0; y < h; y++) {
                dst[(y * w + x) * 4 + c] = sum / div;
                const add = Math.min(y + r + 1, h - 1);
                const rem = Math.max(y - r, 0);
                sum += tmp[(add * w + x) * 4 + c] - tmp[(rem * w + x) * 4 + c];
            }
        }
    }
    return dst;
}
function unsharp(buf, w, h, amount) {
    const radius = Math.max(1, Math.round(w / 640));
    const blur = boxBlur(buf, w, h, radius);
    for (let i = 0; i < buf.length; i += 4) {
        for (let c = 0; c < 3; c++) {
            const o = buf[i + c];
            buf[i + c] = o + amount * (o - blur[i + c]);
        }
    }
}
/** Wendet alle Regler an und gibt einen neuen RGBA-Puffer zurück. */
function applyParams(src, w, h, p) {
    const out = new Uint8ClampedArray(src.length);
    if (isDefault(p)) {
        out.set(src);
        return out;
    }
    const rGain = 1 + (0.25 * p.temperature) / 100 + (0.06 * p.tint) / 100;
    const gGain = 1 - (0.18 * p.tint) / 100;
    const bGain = 1 - (0.25 * p.temperature) / 100 + (0.06 * p.tint) / 100;
    const bright = (p.brightness / 100) * 0.4;
    const shadowAmt = (p.shadows / 100) * 0.35;
    const highAmt = (p.highlights / 100) * 0.35;
    const invGamma = 1 / Math.pow(2, p.gamma / 100);
    const cFactor = Math.pow(2, p.contrast / 100);
    const sat = 1 + p.saturation / 100;
    const vig = p.vignette / 100;
    for (let y = 0; y < h; y++) {
        const ny = ((y + 0.5) / h) * 2 - 1;
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            let r = (src[i] / 255) * rGain + bright;
            let g = (src[i + 1] / 255) * gGain + bright;
            let b = (src[i + 2] / 255) * bGain + bright;
            // Lichter & Schatten (nach Helligkeit gewichtet, Farbe bleibt erhalten)
            if (shadowAmt !== 0 || highAmt !== 0) {
                const l = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b, 0, 1);
                const d = shadowAmt * (1 - smooth(0, 0.55, l)) + highAmt * smooth(0.45, 1, l);
                r += d;
                g += d;
                b += d;
            }
            r = clamp(r, 0, 1);
            g = clamp(g, 0, 1);
            b = clamp(b, 0, 1);
            if (invGamma !== 1) {
                r = Math.pow(r, invGamma);
                g = Math.pow(g, invGamma);
                b = Math.pow(b, invGamma);
            }
            if (cFactor !== 1) {
                r = clamp((r - 0.5) * cFactor + 0.5, 0, 1);
                g = clamp((g - 0.5) * cFactor + 0.5, 0, 1);
                b = clamp((b - 0.5) * cFactor + 0.5, 0, 1);
            }
            if (sat !== 1) {
                const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                r = l + (r - l) * sat;
                g = l + (g - l) * sat;
                b = l + (b - l) * sat;
            }
            if (vig > 0) {
                const nx = ((x + 0.5) / w) * 2 - 1;
                const dist = Math.sqrt(nx * nx + ny * ny) / Math.SQRT2;
                const f = 1 - vig * 0.85 * smooth(0.3, 1, dist);
                r *= f;
                g *= f;
                b *= f;
            }
            out[i] = r * 255;
            out[i + 1] = g * 255;
            out[i + 2] = b * 255;
            out[i + 3] = src[i + 3];
        }
    }
    if (p.sharpness > 0)
        unsharp(out, w, h, (p.sharpness / 100) * 1.5);
    return out;
}
/**
 * Auto-Optimierung: schaut sich Histogramm, Mitteltöne, Schatten/Lichter und
 * Farbigkeit an und setzt sinnvolle Regler. Keine Farbstich-Korrektur, weil
 * Spiele oft bewusst farbig sind.
 */
function analyze(src, w, h) {
    const total = w * h;
    const step = Math.max(1, Math.floor(total / 120000));
    const hist = new Uint32Array(256);
    let n = 0;
    let sumL = 0;
    let dark = 0;
    let bright = 0;
    let satSum = 0;
    let satN = 0;
    for (let px = 0; px < total; px += step) {
        const i = px * 4;
        const r = src[i] / 255;
        const g = src[i + 1] / 255;
        const b = src[i + 2] / 255;
        const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        hist[Math.min(255, Math.round(l * 255))]++;
        sumL += l;
        n++;
        if (l < 0.08)
            dark++;
        if (l > 0.92)
            bright++;
        const mx = Math.max(r, g, b);
        if (mx > 0.1) {
            satSum += (mx - Math.min(r, g, b)) / mx;
            satN++;
        }
    }
    const percentile = (q) => {
        const target = n * q;
        let acc = 0;
        for (let v = 0; v < 256; v++) {
            acc += hist[v];
            if (acc >= target)
                return v / 255;
        }
        return 1;
    };
    const pLo = percentile(0.005);
    const pHi = percentile(0.995);
    const mean = clamp(sumL / Math.max(1, n), 0.05, 0.95);
    const darkFrac = dark / Math.max(1, n);
    const brightFrac = bright / Math.max(1, n);
    const meanSat = satN > 0 ? satSum / satN : 0.3;
    const range = Math.max(0.2, pHi - pLo);
    const contrast = clamp(Math.log2(0.92 / range) * 100, 0, 45);
    const gammaWanted = Math.log(mean) / Math.log(0.42); // >1 hellt auf
    const gamma = clamp(Math.log2(gammaWanted) * 100 * 0.7, -35, 45);
    const shadows = darkFrac > 0.12 ? clamp((darkFrac - 0.08) * 150, 0, 40) : 0;
    const highlights = brightFrac > 0.05 ? -clamp((brightFrac - 0.02) * 200, 0, 40) : 0;
    const saturation = meanSat < 0.3 ? clamp((0.3 - meanSat) * 100, 0, 25) + 5 : 5;
    const round = (v) => Math.round(v);
    return {
        ...DEFAULT_PARAMS,
        contrast: round(contrast),
        gamma: round(gamma),
        shadows: round(shadows),
        highlights: round(highlights),
        saturation: round(saturation),
        sharpness: 15,
    };
}

async function loadImage(b64, mime) {
    const img = new Image();
    img.src = `data:${mime};base64,${b64}`;
    await img.decode();
    return img;
}
/** Verkleinerte Pixeldaten für die schnelle Vorschau. */
function previewData(img, maxW) {
    const scale = Math.min(1, maxW / img.naturalWidth);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    return ctx.getImageData(0, 0, w, h);
}
/** RGBA-Daten als JPEG-Data-URL (für die Vorschau im Menü). */
function toDataUrl(data, w, h, quality = 0.88) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    const id = ctx.createImageData(w, h);
    id.data.set(data);
    ctx.putImageData(id, 0, 0);
    return c.toDataURL("image/jpeg", quality);
}
/** Bearbeitet das Bild in voller Auflösung. Mit auto=true wird pro Bild analysiert. */
async function processFull(b64, mime, params, auto = false) {
    const img = await loadImage(b64, mime);
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const id = ctx.getImageData(0, 0, w, h);
    const p = auto ? analyze(id.data, w, h) : params;
    id.data.set(applyParams(id.data, w, h, p));
    ctx.putImageData(id, 0, 0);
    const isPng = mime === "image/png";
    const data = c.toDataURL(isPng ? "image/png" : "image/jpeg", 0.95).split(",")[1];
    const tw = 200;
    const th = Math.max(1, Math.round((h * tw) / w));
    const tc = document.createElement("canvas");
    tc.width = tw;
    tc.height = th;
    tc.getContext("2d").drawImage(c, 0, 0, tw, th);
    const thumb = tc.toDataURL("image/jpeg", 0.85).split(",")[1];
    return { data, thumb };
}

const DICT = {
    de: {
        "p.brightness": "Helligkeit",
        "p.contrast": "Kontrast",
        "p.highlights": "Lichter",
        "p.shadows": "Schatten",
        "p.gamma": "Gamma",
        "p.saturation": "Sättigung",
        "p.temperature": "Farbtemperatur",
        "p.tint": "Tönung",
        "p.vignette": "Vignette",
        "p.sharpness": "Schärfe",
        "tab.licht": "Licht",
        "tab.farbe": "Farbe",
        "tab.effekte": "Effekte",
        "preset.original": "Original",
        "preset.cinema": "Kino",
        "preset.vivid": "Lebendig",
        "preset.bw": "Schwarzweiß",
        "preset.retro": "Retro",
        "preset.warm": "Warm",
        "preset.cool": "Kühl",
        "preset.dramatic": "Dramatisch",
        "nav.screenshots": "Screenshots",
        "nav.settings": "Einstellungen",
        "nav.notes": "Patchnotes",
        "nav.refresh": "Aktualisieren",
        "loading": "Lade …",
        "list.empty": "Keine Screenshots gefunden. Mach zuerst im Spiel einen Screenshot (z. B. Steam-Taste + R1).",
        "list.error": "Fehler beim Laden der Liste",
        "edited": "bearbeitet",
        "busy.loadImage": "Lade Bild …",
        "error.prefix": "Fehler: {msg}",
        "error.read": "Lesefehler",
        "error.write": "Schreibfehler",
        "error.unknown": "unbekannt",
        "preset.needName": "Bitte zuerst einen Preset-Namen eingeben",
        "preset.saved": "Preset „{name}“ gespeichert",
        "preset.deleteTitle": "Preset löschen?",
        "preset.deleteDesc": "„{name}“ wird gelöscht.",
        "btn.delete": "Löschen",
        "save.saving": "Speichere …",
        "save.done": "Gespeichert. Das Original-Backup liegt bereit.",
        "toast.saved": "Screenshot gespeichert",
        "restore.title": "Original wiederherstellen?",
        "restore.desc": "Der Screenshot wird auf den Stand vor der ersten Bearbeitung zurückgesetzt.",
        "restore.btn": "Wiederherstellen",
        "restore.busy": "Stelle wieder her …",
        "restore.done": "Original wiederhergestellt",
        "batch.progress": "Stapel {i}/{n} …",
        "batch.done": "Stapel fertig: {ok} bearbeitet",
        "batch.failed": ", {n} fehlgeschlagen",
        "batch.confirmTitle": "Stapelverarbeitung starten?",
        "batch.confirmDesc": "{n} Screenshots werden bearbeitet ({mode}). Die Originale werden vorher gesichert.",
        "batch.modeAuto": "Auto-Optimierung je Bild",
        "batch.modeParams": "mit den aktuellen Reglern",
        "btn.start": "Starten",
        "discard.title": "Änderungen verwerfen?",
        "discard.desc": "Nicht gespeicherte Änderungen gehen verloren.",
        "btn.discard": "Verwerfen",
        "btn.save": "Speichern",
        "btn.restoreShort": "Original zurück",
        "btn.backToList": "Zurück zur Liste",
        "label.before": "VORHER",
        "sec.edit": "Bearbeiten",
        "toggle.before": "Vorher ansehen",
        "btn.undo": "↶ Rückgängig",
        "btn.redo": "Wiederholen ↷",
        "btn.resetTab": "{tab} zurücksetzen",
        "hist.tabReset": "{tab} zurückgesetzt",
        "sec.looks": "Looks & Auto",
        "field.preset": "Preset",
        "btn.auto": "Auto-Optimierung",
        "hist.auto": "Auto-Optimierung",
        "placeholder.preset": "Name für eigenes Preset",
        "btn.savePreset": "Aktuelle Einstellungen als Preset speichern",
        "btn.deletePreset": "Gewähltes Preset löschen",
        "hist.preset": "Preset: {name}",
        "hist.change": "Änderung",
        "sec.batch": "Stapelverarbeitung",
        "sec.upload": "Steam-Upload (Nicht-Steam-Spiele)",
        "upload.desc": "Legt eine Kopie als Screenshot in ein echtes Steam-Spiel. Dort kannst du sie wie gewohnt über Steam hochladen. Das Original bleibt unverändert.",
        "upload.game": "Ziel-Spiel",
        "upload.none": "Keine installierten Steam-Spiele gefunden",
        "upload.pick": "Bitte zuerst ein Ziel-Spiel wählen",
        "upload.btn": "Als Kopie für Steam bereitstellen",
        "upload.busy": "Kopiere …",
        "upload.done": "Kopie liegt unter „{game}“. Steam-Taste → Medien → Screenshots → Hochladen. Erscheint sie nicht, Steam neu starten.",
        "upload.toast": "Kopie für Steam-Upload bereitgestellt",
        "diag.btn": "Steam-Schnittstellen anzeigen (Diagnose)",
        "diag.title": "SteamClient.Screenshots",
        "diag.none": "Keine Schnittstelle gefunden",
        "upload.custom": "Eigene AppID (optional)",
        "restart.btn": "Steam neu starten",
        "restart.title": "Steam neu starten?",
        "restart.desc": "Steam startet neu, damit die Kopie in den Medien erscheint. Laufende Spiele werden beendet.",
        "restart.ok": "Neu starten",
        "restart.unavailable": "Steam-Neustart wird auf diesem Gerät nicht unterstützt",
        "upload.waiting": "Warte auf Steam …",
        "upload.ready": "Kopie liegt unter „{game}“ und Steam kennt sie. Sichtbarkeit wählen und „Jetzt hochladen“ tippen.",
        "upload.privacy": "Sichtbarkeit",
        "priv.private": "Privat",
        "priv.friends": "Nur Freunde",
        "priv.public": "Öffentlich",
        "upload.now": "Jetzt zu Steam hochladen",
        "upload.uploading": "Lade hoch …",
        "upload.uploaded": "Hochgeladen unter „{game}“ (von Steam bestätigt)",
        "upload.sent": "Upload an Steam übergeben, aber noch nicht bestätigt. Bitte in den Medien prüfen.",
        "upload.noApi": "Steam bietet auf diesem Gerät keine Upload-Funktion an",
        "upload.failed": "Steam hat den Upload abgelehnt",
        "upload.toastUp": "Screenshot hochgeladen",
        "list.more": "Mehr laden",
        "upload.search": "Spiel suchen (Name oder AppID)",
        "upload.storeBusy": "Suche im Steam-Store …",
        "upload.storeErr": "Steam-Store-Suche fehlgeschlagen. Bibliothek und AppID funktionieren weiterhin.",
        "upload.storeReason": "Grund: {msg}",
        "upload.notOwned": "⚠ Dieses Spiel ist nicht in deiner Steam-Bibliothek. Steam lehnt den Upload für Spiele, die du nicht besitzt, sehr wahrscheinlich ab („Beim Hochladen … ist ein Fehler aufgetreten“). Besser ein eigenes Spiel wählen.",
        "upload.recheck": "Letzte Kopie erneut suchen ({game})",
        "upload.recheckDesc": "Nach einem Steam-Neustart: findet die zuletzt bereitgestellte Kopie und bietet „Jetzt zu Steam hochladen“ an.",
        "upload.recheckNone": "Steam kennt die Kopie unter „{game}“ noch nicht. Steam neu starten und danach erneut suchen.",
        "log.section": "Upload-Protokoll (Diagnose)",
        "log.desc": "Schreibt beim Bereitstellen und Hochladen mit, was Steam zurückmeldet. Zeig es Claude, wenn ein Upload scheitert.",
        "log.show": "Protokoll anzeigen",
        "log.clear": "Protokoll löschen",
        "log.title": "Upload-Protokoll ({n} Einträge, neueste unten)",
        "log.empty": "Noch keine Einträge. Stelle eine Kopie bereit und lade sie hoch, dann erscheint hier das Protokoll.",
        "log.path": "Datei: {path}",
        "log.clearTitle": "Protokoll löschen?",
        "log.clearDesc": "Alle Einträge des Upload-Protokolls werden gelöscht.",
        "upload.storeTag": " · Store",
        "upload.matches": "{n} Treffer",
        "upload.noLib": "Steam-Bibliothek nicht lesbar: Es werden nur installierte Spiele durchsucht. Die AppID funktioniert weiterhin.",
        "batch.count": "Anzahl neueste Screenshots",
        "batch.sameGame": "Nur dieses Spiel",
        "batch.auto": "Auto-Optimierung je Bild",
        "batch.autoDesc": "Aus: aktuelle Regler auf alle anwenden",
        "btn.batchStart": "Stapel starten",
        "sec.history": "Verlauf (antippen = dorthin springen)",
        "hint.toList": "Zur Liste",
        "hint.back": "Zurück",
        "qam.open": "Editor im Vollbild öffnen",
        "qam.desc": "Screenshots bearbeiten: Licht, Farbe, Filter, Auto-Optimierung, Stapelverarbeitung.",
        "qam.version": "Version {v}",
        "settings.title": "Einstellungen",
        "settings.language": "Sprache",
        "settings.version": "Version",
        "settings.about": "ScreenDeck bearbeitet Steam-Screenshots direkt im Gaming Mode.",
        "notes.title": "Patchnotes",
        "upd.title": "Updates",
        "upd.toggle": "Beim Öffnen nach Updates suchen",
        "upd.toggleDesc": "Fragt nur GitHub (elkarbeenus/ScreenDeck) nach der neuesten Version. Installiert wird nie ohne deine Bestätigung.",
        "upd.status": "Update-Prüfung: {s}",
        "upd.idle": "noch nicht geprüft",
        "upd.off": "ausgeschaltet",
        "upd.checking": "prüfe …",
        "upd.current": "aktuell",
        "upd.available": "Version {v} verfügbar",
        "upd.noAssets": "Version {v} gefunden, aber das Release ist unvollständig",
        "upd.error": "GitHub nicht erreichbar (offline?)",
        "upd.noRelease": "noch kein Release auf GitHub",
        "upd.handed": "An Decky übergeben. Bitte im Decky-Dialog bestätigen.",
        "upd.checkNow": "Jetzt nach Updates suchen",
        "upd.now": "Jetzt aktualisieren",
        "upd.btnAvail": "Update auf {v}: Jetzt aktualisieren",
        "upd.preparing": "Lade und prüfe Update …",
        "upd.handover": "Übergebe an Decky …",
        "upd.failed": "Update fehlgeschlagen: {msg}",
        "upd.confirmTitle": "Auf Version {v} aktualisieren?",
        "upd.confirmDesc": "ScreenDeck lädt das Update von GitHub, prüft Prüfsumme (SHA-256) und Inhalt und sichert die aktuelle Version. Danach fragt Decky noch einmal nach und installiert. Steam startet nicht neu; Screenshots, Backups und Einstellungen bleiben erhalten.",
        "upd.notesHead": "Neu in {v}:",
        "upd.manualTitle": "Manuelle Installation nötig",
        "upd.manualDesc": "Diese Decky-Version lässt Plugins keine Installation starten. Das geprüfte Update liegt hier: {path} Installiere es über Decky → Einstellungen → Entwickler → „Plugin aus ZIP installieren“.",
        "upd.rollback": "Vorherige Version {v} wiederherstellen",
        "upd.rollbackTitle": "Version {v} wiederherstellen?",
        "upd.rollbackDesc": "Decky installiert die gesicherte Version {v} anstelle der aktuellen. Screenshots, Backups und Einstellungen bleiben erhalten.",
        "upd.headerBadge": "Update {v}",
    },
    en: {
        "p.brightness": "Brightness",
        "p.contrast": "Contrast",
        "p.highlights": "Highlights",
        "p.shadows": "Shadows",
        "p.gamma": "Gamma",
        "p.saturation": "Saturation",
        "p.temperature": "Temperature",
        "p.tint": "Tint",
        "p.vignette": "Vignette",
        "p.sharpness": "Sharpness",
        "tab.licht": "Light",
        "tab.farbe": "Color",
        "tab.effekte": "Effects",
        "preset.original": "Original",
        "preset.cinema": "Cinematic",
        "preset.vivid": "Vivid",
        "preset.bw": "Black & White",
        "preset.retro": "Retro",
        "preset.warm": "Warm",
        "preset.cool": "Cool",
        "preset.dramatic": "Dramatic",
        "nav.screenshots": "Screenshots",
        "nav.settings": "Settings",
        "nav.notes": "Patch notes",
        "nav.refresh": "Refresh",
        "loading": "Loading …",
        "list.empty": "No screenshots found. Take a screenshot in a game first (e.g. Steam button + R1).",
        "list.error": "Could not load the list",
        "edited": "edited",
        "busy.loadImage": "Loading image …",
        "error.prefix": "Error: {msg}",
        "error.read": "Read error",
        "error.write": "Write error",
        "error.unknown": "unknown",
        "preset.needName": "Please enter a preset name first",
        "preset.saved": "Preset “{name}” saved",
        "preset.deleteTitle": "Delete preset?",
        "preset.deleteDesc": "“{name}” will be deleted.",
        "btn.delete": "Delete",
        "save.saving": "Saving …",
        "save.done": "Saved. The original backup is ready.",
        "toast.saved": "Screenshot saved",
        "restore.title": "Restore original?",
        "restore.desc": "The screenshot will be reset to its state before the first edit.",
        "restore.btn": "Restore",
        "restore.busy": "Restoring …",
        "restore.done": "Original restored",
        "batch.progress": "Batch {i}/{n} …",
        "batch.done": "Batch done: {ok} edited",
        "batch.failed": ", {n} failed",
        "batch.confirmTitle": "Start batch processing?",
        "batch.confirmDesc": "{n} screenshots will be edited ({mode}). Originals are backed up first.",
        "batch.modeAuto": "auto enhance per image",
        "batch.modeParams": "with the current sliders",
        "btn.start": "Start",
        "discard.title": "Discard changes?",
        "discard.desc": "Unsaved changes will be lost.",
        "btn.discard": "Discard",
        "btn.save": "Save",
        "btn.restoreShort": "Restore original",
        "btn.backToList": "Back to list",
        "label.before": "BEFORE",
        "sec.edit": "Edit",
        "toggle.before": "View before",
        "btn.undo": "↶ Undo",
        "btn.redo": "Redo ↷",
        "btn.resetTab": "Reset {tab}",
        "hist.tabReset": "{tab} reset",
        "sec.looks": "Looks & Auto",
        "field.preset": "Preset",
        "btn.auto": "Auto enhance",
        "hist.auto": "Auto enhance",
        "placeholder.preset": "Name for custom preset",
        "btn.savePreset": "Save current settings as preset",
        "btn.deletePreset": "Delete selected preset",
        "hist.preset": "Preset: {name}",
        "hist.change": "Change",
        "sec.batch": "Batch processing",
        "sec.upload": "Steam upload (non-Steam games)",
        "upload.desc": "Puts a copy into a real Steam game's screenshots so you can upload it through Steam as usual. The original stays untouched.",
        "upload.game": "Target game",
        "upload.none": "No installed Steam games found",
        "upload.pick": "Please choose a target game first",
        "upload.btn": "Provide copy for Steam",
        "upload.busy": "Copying …",
        "upload.done": "Copy is in “{game}”. Steam button → Media → Screenshots → Upload. If it does not show up, restart Steam.",
        "upload.toast": "Copy ready for Steam upload",
        "diag.btn": "Show Steam interfaces (diagnostics)",
        "diag.title": "SteamClient.Screenshots",
        "diag.none": "No interface found",
        "upload.custom": "Custom AppID (optional)",
        "restart.btn": "Restart Steam",
        "restart.title": "Restart Steam?",
        "restart.desc": "Steam restarts so the copy shows up in Media. Running games will be closed.",
        "restart.ok": "Restart",
        "restart.unavailable": "Restarting Steam is not supported on this device",
        "upload.waiting": "Waiting for Steam …",
        "upload.ready": "Copy is in “{game}” and Steam knows it. Choose visibility and tap “Upload now”.",
        "upload.privacy": "Visibility",
        "priv.private": "Private",
        "priv.friends": "Friends only",
        "priv.public": "Public",
        "upload.now": "Upload to Steam now",
        "upload.uploading": "Uploading …",
        "upload.uploaded": "Uploaded under “{game}” (confirmed by Steam)",
        "upload.sent": "Upload handed to Steam but not confirmed yet. Please check in Media.",
        "upload.noApi": "Steam offers no upload function on this device",
        "upload.failed": "Steam rejected the upload",
        "upload.toastUp": "Screenshot uploaded",
        "list.more": "Load more",
        "upload.search": "Search game (name or AppID)",
        "upload.storeBusy": "Searching the Steam store …",
        "upload.storeErr": "Steam store search failed. Library and AppID still work.",
        "upload.storeReason": "Reason: {msg}",
        "upload.notOwned": "⚠ This game is not in your Steam library. Steam will most likely reject the upload for games you do not own (“An error occurred while uploading …”). Better pick a game you own.",
        "upload.recheck": "Search last copy again ({game})",
        "upload.recheckDesc": "After a Steam restart: finds the last provided copy and offers “Upload to Steam now”.",
        "upload.recheckNone": "Steam does not know the copy in “{game}” yet. Restart Steam and search again afterwards.",
        "log.section": "Upload log (diagnostics)",
        "log.desc": "Records what Steam reports while providing and uploading a copy. Show it to Claude if an upload fails.",
        "log.show": "Show log",
        "log.clear": "Clear log",
        "log.title": "Upload log ({n} entries, newest at the bottom)",
        "log.empty": "No entries yet. Provide a copy and upload it, then the log appears here.",
        "log.path": "File: {path}",
        "log.clearTitle": "Clear log?",
        "log.clearDesc": "All entries of the upload log will be deleted.",
        "upload.storeTag": " · Store",
        "upload.matches": "{n} matches",
        "upload.noLib": "Steam library not readable: only installed games are searched. The AppID still works.",
        "batch.count": "Number of newest screenshots",
        "batch.sameGame": "This game only",
        "batch.auto": "Auto enhance per image",
        "batch.autoDesc": "Off: apply current sliders to all",
        "btn.batchStart": "Start batch",
        "sec.history": "History (select to jump back)",
        "hint.toList": "To list",
        "hint.back": "Back",
        "qam.open": "Open editor fullscreen",
        "qam.desc": "Edit screenshots: light, color, filters, auto enhance, batch processing.",
        "qam.version": "Version {v}",
        "settings.title": "Settings",
        "settings.language": "Language",
        "settings.version": "Version",
        "settings.about": "ScreenDeck edits Steam screenshots right in Gaming Mode.",
        "notes.title": "Patch notes",
        "upd.title": "Updates",
        "upd.toggle": "Check for updates when opening",
        "upd.toggleDesc": "Only asks GitHub (elkarbeenus/ScreenDeck) for the newest version. Nothing is installed without your confirmation.",
        "upd.status": "Update check: {s}",
        "upd.idle": "not checked yet",
        "upd.off": "turned off",
        "upd.checking": "checking …",
        "upd.current": "up to date",
        "upd.available": "version {v} available",
        "upd.noAssets": "version {v} found, but the release is incomplete",
        "upd.error": "GitHub unreachable (offline?)",
        "upd.noRelease": "no release on GitHub yet",
        "upd.handed": "Handed to Decky. Please confirm in the Decky dialog.",
        "upd.checkNow": "Check for updates now",
        "upd.now": "Update now",
        "upd.btnAvail": "Update to {v}: update now",
        "upd.preparing": "Downloading and verifying update …",
        "upd.handover": "Handing over to Decky …",
        "upd.failed": "Update failed: {msg}",
        "upd.confirmTitle": "Update to version {v}?",
        "upd.confirmDesc": "ScreenDeck downloads the update from GitHub, verifies checksum (SHA-256) and content and backs up the current version. Decky then asks once more and installs it. Steam does not restart; screenshots, backups and settings are kept.",
        "upd.notesHead": "New in {v}:",
        "upd.manualTitle": "Manual installation needed",
        "upd.manualDesc": "This Decky version does not let plugins start an installation. The verified update is here: {path} Install it via Decky → Settings → Developer → “Install plugin from ZIP file”.",
        "upd.rollback": "Restore previous version {v}",
        "upd.rollbackTitle": "Restore version {v}?",
        "upd.rollbackDesc": "Decky installs the backed-up version {v} in place of the current one. Screenshots, backups and settings are kept.",
        "upd.headerBadge": "Update {v}",
    },
};
let current = "de"; // Standard: Deutsch
let loaded = false;
const listeners = new Set();
function setLang(l) {
    current = l;
    listeners.forEach((f) => f());
}
function t(key, vars) {
    let s = DICT[current][key] ?? DICT.de[key] ?? key;
    if (vars)
        for (const k of Object.keys(vars))
            s = s.split(`{${k}}`).join(String(vars[k]));
    return s;
}
/** Hook: rendert die Komponente neu, wenn die Sprache gewechselt wird. */
function useLang() {
    const [l, setL] = SP_REACT.useState(current);
    SP_REACT.useEffect(() => {
        const f = () => setL(current);
        listeners.add(f);
        f();
        return () => {
            listeners.delete(f);
        };
    }, []);
    return l;
}
/** Lädt die gespeicherten Einstellungen (Sprache, Update-Prüfung) einmalig aus dem Backend. */
let settingsPromise = null;
function initLanguage() {
    if (!settingsPromise) {
        settingsPromise = (async () => {
            try {
                const s = await getSettings();
                if (s && (s.language === "de" || s.language === "en"))
                    setLang(s.language);
                if (s && typeof s.update_check === "boolean")
                    setUpd({ enabled: s.update_check });
                loaded = true;
            }
            catch (e) {
                settingsPromise = null; // beim nächsten Öffnen erneut versuchen; Standard (Deutsch) behalten
            }
        })();
    }
    return settingsPromise;
}
// ------------------------------------------------------------ Updates ---
// Gemeinsamer Zustand für Schnellzugriffsmenü und Vollbild-Editor.
const UPD = { enabled: true, status: "idle", latest: "", notes: "", url: "", error: "", busy: "", checkedAt: 0 };
const updListeners = new Set();
function setUpd(patch) {
    Object.assign(UPD, patch);
    updListeners.forEach((f) => f());
}
function useUpdate() {
    const [, force] = SP_REACT.useState(0);
    SP_REACT.useEffect(() => {
        const f = () => force((n) => n + 1);
        updListeners.add(f);
        return () => {
            updListeners.delete(f);
        };
    }, []);
    return UPD;
}
const UPDATE_RECHECK_MS = 15 * 60 * 1000; // GitHub erlaubt ohne Anmeldung nur 60 Anfragen pro Stunde
const INSTALL_TYPE_UPDATE = 2; // Deckys InstallType: INSTALL 0, REINSTALL 1, UPDATE 2, DOWNGRADE 3, OVERWRITE 4
const INSTALL_TYPE_DOWNGRADE = 3;
async function runUpdateCheck(force) {
    if (UPD.status === "checking" || UPD.busy)
        return;
    if (!force && UPD.checkedAt && Date.now() - UPD.checkedAt < UPDATE_RECHECK_MS)
        return;
    setUpd({ status: "checking", error: "" });
    try {
        const r = await checkUpdate();
        if (r && r.ok) {
            setUpd({
                status: r.update ? "available" : r.assets_missing ? "noassets" : "current",
                latest: r.latest || "",
                notes: r.notes || "",
                url: r.url || "",
                checkedAt: Date.now(),
            });
        }
        else if (r && r.no_release) {
            setUpd({ status: "norelease", checkedAt: Date.now() });
        }
        else {
            setUpd({ status: "error", checkedAt: 0 }); // offline o. Ä.: leise, beim nächsten Öffnen erneut
        }
    }
    catch (e) {
        setUpd({ status: "error", checkedAt: 0 });
    }
}
/** Wird beim Öffnen des Plugins aufgerufen (Schnellzugriff oder Editor). */
async function autoCheckUpdate() {
    await initLanguage();
    if (!UPD.enabled) {
        setUpd({ status: "off" });
        return;
    }
    if (UPD.status === "off")
        setUpd({ status: "idle" });
    await runUpdateCheck(false);
}
async function toggleUpdateCheck(on) {
    setUpd({ enabled: on, status: on ? "idle" : "off", checkedAt: on ? UPD.checkedAt : 0 });
    try {
        await setUpdateCheck(on);
    }
    catch (e) {
        /* ignorieren */
    }
    if (on)
        runUpdateCheck(true);
}
function updStatusText(u, version) {
    if (u.busy)
        return u.busy;
    switch (u.status) {
        case "off": return t("upd.off");
        case "checking": return t("upd.checking");
        case "current": return t("upd.current");
        case "available": return t("upd.available", { v: u.latest });
        case "noassets": return t("upd.noAssets", { v: u.latest });
        case "error": return t("upd.error");
        case "norelease": return t("upd.noRelease");
        case "handed": return t("upd.handed");
        default: return t("upd.idle");
    }
}
/** Abschnitt der Release-Beschreibung in der aktuellen Sprache (## Deutsch / ## English). */
function releaseNotesLines(body) {
    const text = String(body || "").replace(/\r/g, "");
    const head = current === "en" ? /^##\s*English\s*$/m : /^##\s*Deutsch\s*$/m;
    const m = text.match(head);
    let part = text;
    if (m) {
        const rest = text.slice(m.index + m[0].length);
        const next = rest.search(/^##\s/m);
        part = next >= 0 ? rest.slice(0, next) : rest;
    }
    return part
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && !/^#/.test(l))
        .slice(0, 12);
}
/** Deckys eigener Installer (interne Schnittstelle, kann in anderen Decky-Versionen fehlen). */
function deckyInstaller() {
    const b = window.DeckyBackend;
    return b && typeof b.call === "function" ? b : null;
}
function withTimeout(p, ms) {
    return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("Timeout")), ms))]);
}
function showManualInstall(path) {
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("upd.manualTitle"), strDescription: t("upd.manualDesc", { path: path }), strOKButtonText: "OK" }));
}
async function handToDecky(prep, installType) {
    const b = deckyInstaller();
    if (!b) {
        showManualInstall(prep.path);
        return false;
    }
    // Decky zeigt seinen eigenen Bestätigungsdialog, prüft die SHA-256 erneut und installiert die lokale Datei.
    await withTimeout(b.call("utilities/install_plugin", prep.file, prep.name, prep.version, prep.sha256, installType), 15000);
    return true;
}
async function doUpdate() {
    if (UPD.busy)
        return;
    setUpd({ busy: t("upd.preparing"), error: "" });
    try {
        const r = await prepareUpdate();
        if (!r || !r.ok)
            throw new Error((r && r.error) || t("error.unknown"));
        setUpd({ busy: t("upd.handover") });
        const handed = await handToDecky(r, INSTALL_TYPE_UPDATE);
        setUpd({ busy: "", status: handed ? "handed" : UPD.status });
    }
    catch (e) {
        setUpd({ busy: "", error: t("upd.failed", { msg: (e && e.message) || t("error.unknown") }) });
    }
}
function startUpdate() {
    if (UPD.status !== "available" || UPD.busy)
        return;
    const lines = releaseNotesLines(UPD.notes);
    const desc = window.SP_REACT.createElement("div", { style: { fontSize: "13px", lineHeight: 1.4 } },
        lines.length ? window.SP_REACT.createElement("div", { style: { fontWeight: 600, marginBottom: "4px" } }, t("upd.notesHead", { v: UPD.latest })) : null,
        lines.map((l, i) => window.SP_REACT.createElement("div", { key: i, style: { marginBottom: "3px" } }, /^[-*•]\s/.test(l) ? "• " + l.replace(/^[-*•]\s+/, "") : l)),
        window.SP_REACT.createElement("div", { style: { marginTop: "10px", opacity: 0.8 } }, t("upd.confirmDesc")));
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("upd.confirmTitle", { v: UPD.latest }), strDescription: desc, strOKButtonText: t("upd.now"), onOK: () => {
            doUpdate();
        } }));
}
function startRollback(info, onError) {
    if (!info || !info.available)
        return;
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("upd.rollbackTitle", { v: info.version }), strDescription: t("upd.rollbackDesc", { v: info.version }), strOKButtonText: t("restore.btn"), onOK: async () => {
            try {
                await handToDecky(info, INSTALL_TYPE_DOWNGRADE);
            }
            catch (e) {
                onError(t("upd.failed", { msg: (e && e.message) || t("error.unknown") }));
            }
        } }));
}
/** Status-Zeilen und Buttons für Einstellungen und Schnellzugriff. */
function UpdateRows({ full }) {
    useLang();
    const u = useUpdate();
    const [rb, setRb] = SP_REACT.useState(null);
    const [rbErr, setRbErr] = SP_REACT.useState("");
    SP_REACT.useEffect(() => {
        if (!full)
            return;
        getRollbackInfo()
            .then((r) => setRb(r && r.ok && r.available ? r : null))
            .catch(() => setRb(null));
    }, [full]);
    const rows = [];
    const small = (txt, key, op = 0.75) => window.SP_REACT.createElement(DFL.PanelSectionRow, { key },
        window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: op } }, txt));
    if (full) {
        rows.push(window.SP_REACT.createElement(DFL.PanelSectionRow, { key: "tg" },
            window.SP_REACT.createElement(DFL.ToggleField, { label: t("upd.toggle"), description: t("upd.toggleDesc"), checked: u.enabled, onChange: (v) => toggleUpdateCheck(v) })));
    }
    rows.push(small(t("upd.status", { s: updStatusText(u) }), "st", full ? 0.9 : 0.6));
    if (u.error)
        rows.push(small(u.error, "er", 0.9));
    if (u.status === "available") {
        rows.push(window.SP_REACT.createElement(DFL.PanelSectionRow, { key: "up" },
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: startUpdate, disabled: !!u.busy }, t("upd.btnAvail", { v: u.latest }))));
    }
    if (full) {
        rows.push(window.SP_REACT.createElement(DFL.PanelSectionRow, { key: "ck" },
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: () => runUpdateCheck(true), disabled: !!u.busy || u.status === "checking" }, t("upd.checkNow"))));
        if (rb) {
            rows.push(window.SP_REACT.createElement(DFL.PanelSectionRow, { key: "rb" },
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: () => startRollback(rb, setRbErr), disabled: !!u.busy }, t("upd.rollback", { v: rb.version }))));
        }
        if (rbErr)
            rows.push(small(rbErr, "rbe", 0.9));
    }
    return window.SP_REACT.createElement(window.SP_REACT.Fragment, null, rows);
}
async function changeLanguage(l) {
    setLang(l);
    try {
        await saveSettings(l);
    }
    catch (e) {
        /* ignorieren */
    }
}

const BUILTIN_PRESETS = [
    { id: "original", params: {} },
    {
        id: "cinema",
        params: { contrast: 22, saturation: -14, temperature: -10, tint: 4, highlights: -12, shadows: -8, vignette: 35 },
    },
    {
        id: "vivid",
        params: { contrast: 12, saturation: 38, highlights: -8, shadows: 10, sharpness: 15 },
    },
    {
        id: "bw",
        params: { saturation: -100, contrast: 20, vignette: 20 },
    },
    {
        id: "retro",
        params: { saturation: -22, temperature: 28, tint: 8, contrast: -8, shadows: 25, highlights: -10, vignette: 40 },
    },
    { id: "warm", params: { temperature: 30, saturation: 8, highlights: -6 } },
    { id: "cool", params: { temperature: -30, saturation: 5, contrast: 6 } },
    {
        id: "dramatic",
        params: { contrast: 32, highlights: -28, shadows: 20, saturation: 15, sharpness: 25, vignette: 25 },
    },
];

// Bei jedem Update: VERSION hochzählen (Zahlenteil muss zu "version" in package.json und zum Git-Tag passen)
// und oben einen neuen Eintrag in PATCHNOTES anlegen. Der Release-Workflow prüft das.
const VERSION = "0.9.9 Beta";
const PATCHNOTES = [
    {
        version: "0.9.9 Beta",
        date: "2026-12-12",
        de: [
            "Neu: „Letzte Kopie erneut suchen“ im Steam-Upload. Nach einem Steam-Neustart findet ScreenDeck die zuletzt bereitgestellte Kopie wieder und lädt sie selbst hoch, statt über Steams Medienverwaltung",
            "Das Upload-Protokoll zeigt zusätzlich, welche Screenshots Steam für das Ziel-Spiel kennt und wie sie benannt sind",
        ],
        en: [
            "New: “Search last copy again” in the Steam upload. After a Steam restart ScreenDeck finds the last provided copy again and uploads it itself instead of through Steam's media manager",
            "The upload log additionally shows which screenshots Steam knows for the target game and how they are named",
        ],
    },
    {
        version: "0.9.8 Beta",
        date: "2026-12-12",
        de: [
            "Neu: Warnhinweis beim Steam-Upload, wenn das Ziel-Spiel nicht in deiner Bibliothek ist. Steam lehnt Uploads für nicht gekaufte Spiele ab",
            "Neu: Upload-Protokoll (Einstellungen → Upload-Protokoll). Es schreibt beim Bereitstellen und Hochladen mit, was Steam zurückmeldet, damit sich Fehler genau nachvollziehen lassen",
            "Nach dem Hochladen wartet ScreenDeck jetzt bis zu 15 Sekunden auf Steams Bestätigung",
        ],
        en: [
            "New: warning in the Steam upload when the target game is not in your library. Steam rejects uploads for games you do not own",
            "New: upload log (Settings → Upload log). It records what Steam reports while providing and uploading a copy so failures can be traced exactly",
            "After uploading, ScreenDeck now waits up to 15 seconds for Steam's confirmation",
        ],
    },
    {
        version: "0.9.7 Beta",
        date: "2026-12-12",
        de: [
            "Fix: Die Namenssuche im Steam-Store meldete auf SteamOS „nicht erreichbar“, obwohl Internet da war. Sie nutzt jetzt dieselbe sichere Verbindung wie die Update-Funktion",
            "Scheitert die Store-Suche trotzdem, wird der genaue Grund angezeigt",
        ],
        en: [
            "Fix: the Steam store name search reported “unreachable” on SteamOS although internet was available. It now uses the same secure connection as the update function",
            "If the store search still fails, the exact reason is shown",
        ],
    },
    {
        version: "0.9.6 Beta",
        date: "2026-12-12",
        de: [
            "Testversion für die neue Update-Funktion: Wenn du das hier liest, hat das Update aus ScreenDeck heraus geklappt. Sonst keine Änderungen",
        ],
        en: [
            "Test release for the new update function: if you can read this, updating from inside ScreenDeck worked. No other changes",
        ],
    },
    {
        version: "0.9.5 Beta",
        date: "2026-12-12",
        de: [
            "Neu: ScreenDeck sucht beim Öffnen auf GitHub nach einer neuen Version (in den Einstellungen abschaltbar) und zeigt dann die Neuerungen und „Jetzt aktualisieren“",
            "Neu: Updates werden vor der Installation per SHA-256-Prüfsumme und Inhaltsprüfung kontrolliert und danach über Deckys eigenen Installationsdialog installiert, ohne Steam-Neustart und ohne Root-Rechte (experimentell)",
            "Neu: Vor jedem Update wird die bisherige Version gesichert und lässt sich in den Einstellungen wiederherstellen",
            "Neu: Einstellungen und Schnellzugriff zeigen den Status der Update-Prüfung",
        ],
        en: [
            "New: ScreenDeck checks GitHub for a new version when opened (can be turned off in the settings) and then shows what's new plus “Update now”",
            "New: updates are verified by SHA-256 checksum and content check before installing and are then installed through Decky's own install dialog, without restarting Steam and without root rights (experimental)",
            "New: the previous version is backed up before every update and can be restored in the settings",
            "New: settings and the quick access menu show the update check status",
        ],
    },
    {
        version: "0.9.4 Beta",
        date: "2026-12-10",
        de: [
            "Neu: Die Namenssuche für das Ziel-Spiel fragt zusätzlich den Steam-Store ab, sodass sich auch Spiele finden lassen, die nicht in deiner Bibliothek sind (braucht Internet, experimentell)",
        ],
        en: [
            "New: the target game name search now also queries the Steam store, so games that are not in your library can be found as well (needs internet, experimental)",
        ],
    },
    {
        version: "0.9.3 Beta",
        date: "2026-12-10",
        de: [
            "Neu: Beim Steam-Upload lässt sich das Ziel-Spiel per Namen suchen (durchsucht deine Steam-Bibliothek, auch nicht installierte Spiele). Die Eingabe einer AppID funktioniert weiterhin im selben Feld",
        ],
        en: [
            "New: the target game for the Steam upload can be searched by name (searches your Steam library, including games that are not installed). Entering an AppID still works in the same field",
        ],
    },
    {
        version: "0.9.2 Beta",
        date: "2026-12-10",
        de: [
            "Fix: Die Übersicht zeigte nur die neuesten 48 Screenshots. Mit „Mehr laden“ unter der Liste lassen sich weitere laden",
            "Fix: Datum und Reihenfolge werden jetzt auch bei Screenshots erkannt, deren Dateiname nicht mit der AppID beginnt (so benennt Steam echte Screenshots)",
        ],
        en: [
            "Fix: the overview only showed the newest 48 screenshots. “Load more” below the list loads further ones",
            "Fix: date and order are now also detected for screenshots whose file name does not start with the AppID (that is how Steam names real screenshots)",
        ],
    },
    {
        version: "0.9.1 Beta",
        date: "2026-12-10",
        de: ["Der Steam-Upload steht jetzt standardmäßig auf „Öffentlich“ (weiterhin änderbar)"],
        en: ["The Steam upload now defaults to “Public” (can still be changed)"],
    },
    {
        version: "0.9 Beta",
        date: "2026-12-10",
        de: [
            "Neu: Nach dem Kopieren wartet ScreenDeck kurz, bis Steam die Kopie kennt, und bietet dann „Jetzt zu Steam hochladen“ an (mit Sichtbarkeit: privat, nur Freunde, öffentlich). Ein Steam-Neustart ist dafür nur noch nötig, falls Steam die Kopie nicht von selbst findet (experimentell)",
        ],
        en: [
            "New: after copying, ScreenDeck briefly waits until Steam knows the copy and then offers “Upload to Steam now” (with visibility: private, friends only, public). A Steam restart is only needed if Steam does not find the copy on its own (experimental)",
        ],
    },
    {
        version: "0.8 Beta",
        date: "2026-12-10",
        de: [
            "Neu: Beim Steam-Upload kann eine eigene AppID eingegeben werden (auch für nicht installierte Spiele)",
            "Neu: Das zuletzt benutzte Ziel-Spiel wird dauerhaft gemerkt und beim nächsten Start vorausgewählt",
            "Neu: Button „Steam neu starten“, damit die Kopie in den Medien erscheint (experimentell)",
            "Diagnose in den Einstellungen zeigt jetzt zusätzlich Beispieldaten der Steam-Screenshot-Funktionen",
        ],
        en: [
            "New: a custom AppID can be entered for the Steam upload (also for games that are not installed)",
            "New: the last used target game is remembered permanently and preselected on the next start",
            "New: “Restart Steam” button so the copy shows up in Media (experimental)",
            "Diagnostics in the settings now also show sample data of Steam's screenshot functions",
        ],
    },
    {
        version: "0.7 Beta",
        date: "2026-12-10",
        de: [
            "Neu: Screenshots (z. B. aus Nicht-Steam-Spielen) lassen sich als Kopie in den Screenshot-Ordner eines echten Steam-Spiels legen und dann über Steam hochladen. Das Original bleibt unverändert (experimentell)",
            "Neu: Diagnose in den Einstellungen zeigt, welche Screenshot-Funktionen Steam bereitstellt",
        ],
        en: [
            "New: screenshots (e.g. from non-Steam games) can be copied into the screenshot folder of a real Steam game and then uploaded through Steam. The original stays untouched (experimental)",
            "New: diagnostics in the settings show which screenshot functions Steam provides",
        ],
    },
    {
        version: "0.6 Beta",
        date: "2026-10-28",
        de: [
            "Das Plugin heißt jetzt ScreenDeck (früher DeckyScreen)",
            "Backups, eigene Presets und die Spracheinstellung werden beim ersten Start automatisch aus der alten Version übernommen",
        ],
        en: [
            "The plugin is now called ScreenDeck (formerly DeckyScreen)",
            "Backups, custom presets and the language setting are carried over automatically from the old version on first start",
        ],
    },
    {
        version: "0.5 Beta",
        date: "2026-10-28",
        de: [
            "Erste Beta-Version: Editor im Vollbild, Start über das Schnellzugriffsmenü",
            "Regler: Helligkeit, Kontrast, Lichter, Schatten, Gamma, Sättigung, Farbtemperatur, Tönung, Vignette, Schärfe",
            "Presets (Kino, Lebendig, Schwarzweiß, Retro, Warm, Kühl, Dramatisch) und eigene Presets",
            "Auto-Optimierung, Vorher/Nachher-Ansicht, Rückgängig/Wiederholen mit Verlauf",
            "Stapelverarbeitung für mehrere Screenshots",
            "Original-Backup beim ersten Speichern und Wiederherstellen-Funktion",
            "Thumbnail-Übersicht, im Raster mit dem Steuerkreuz in alle Richtungen navigierbar",
            "Neu: Einstellungen mit Sprachwahl (Deutsch / English), Versionsanzeige und Patchnotes",
            "Neu: Die B-Taste geht eine Ebene zurück (Editor → Übersicht) statt das Plugin zu verlassen; bei ungespeicherten Änderungen gibt es eine Nachfrage",
            "Fix: Buttons werden nicht mehr von der Steam-Fußleiste verdeckt",
        ],
        en: [
            "First beta: fullscreen editor, opened from the quick access menu",
            "Sliders: brightness, contrast, highlights, shadows, gamma, saturation, temperature, tint, vignette, sharpness",
            "Presets (Cinematic, Vivid, Black & White, Retro, Warm, Cool, Dramatic) and custom presets",
            "Auto enhance, before/after view, undo/redo with history",
            "Batch processing for multiple screenshots",
            "Original backup on first save and a restore function",
            "Thumbnail overview, navigable in all directions with the D-pad",
            "New: settings with language selection (Deutsch / English), version display and patch notes",
            "New: the B button goes back one level (editor → overview) instead of leaving the plugin; unsaved changes trigger a confirmation",
            "Fix: buttons are no longer covered by the Steam footer bar",
        ],
    },
];

// Bleibt erhalten, wenn der Editor verlassen wird (z. B. über die Steam-Taste).
let savedSession = null;
let lastTarget = ""; // zuletzt gewähltes Ziel-Spiel für den Steam-Upload
const SKIP_GAME_RE = /^(Proton|Steam Linux Runtime|Steamworks Common|SteamVR|Steam Controller|Steam Deck)/i;
/** Spiele aus Steams eigener Bibliothek (auch nicht installierte). null, wenn Steam sie nicht herausgibt. */
function libraryApps() {
    try {
        const store = window.appStore;
        if (!store || !store.allApps)
            return null;
        const out = [];
        for (const a of Array.from(store.allApps)) {
            const id = a && a.appid;
            const name = a && a.display_name;
            if (typeof id !== "number" || id <= 0 || id >= 2147483648 || !name || SKIP_GAME_RE.test(name))
                continue;
            out.push({ appid: String(id), name: String(name) });
        }
        return out;
    }
    catch (e) {
        return null;
    }
}
const TABS = ["licht", "farbe", "effekte"];
const SLIDERS = {
    licht: [
        { key: "brightness", min: -100, max: 100 },
        { key: "contrast", min: -100, max: 100 },
        { key: "highlights", min: -100, max: 100 },
        { key: "shadows", min: -100, max: 100 },
        { key: "gamma", min: -100, max: 100 },
    ],
    farbe: [
        { key: "saturation", min: -100, max: 100 },
        { key: "temperature", min: -100, max: 100 },
        { key: "tint", min: -100, max: 100 },
    ],
    effekte: [
        { key: "vignette", min: 0, max: 100 },
        { key: "sharpness", min: 0, max: 100 },
    ],
};
const pLabel = (k) => t("p." + k);
const tabName = (id) => t("tab." + id);
const presetName = (id) => t("preset." + id);
const fmt = (v) => (v > 0 ? "+" : "") + Math.round(v);
const INITIAL_HIST = { entries: [{ label: "Original", params: DEFAULT_PARAMS }], idx: 0 };
const smallBtn = {
    flex: 1,
    minWidth: 0,
    padding: "8px 4px",
    fontSize: "13px",
    whiteSpace: "nowrap",
};
const rowProps = { "flow-children": "row" };
function Editor() {
    const lang = useLang();
    const upd = useUpdate();
    const [mode, setMode] = SP_REACT.useState("list");
    const [page, setPage] = SP_REACT.useState("shots");
    const [shots, setShots] = SP_REACT.useState([]);
    const [loadingList, setLoadingList] = SP_REACT.useState(false);
    const [current, setCurrent] = SP_REACT.useState(null);
    const [params, setParams] = SP_REACT.useState(DEFAULT_PARAMS);
    const [hist, setHist] = SP_REACT.useState(INITIAL_HIST);
    const [tab, setTab] = SP_REACT.useState("licht");
    const [showOriginal, setShowOriginal] = SP_REACT.useState(false);
    const [busy, setBusy] = SP_REACT.useState("");
    const [status, setStatus] = SP_REACT.useState("");
    const [previewUrl, setPreviewUrl] = SP_REACT.useState("");
    const [ready, setReady] = SP_REACT.useState(0);
    const [customPresets, setCustomPresets] = SP_REACT.useState({});
    const [presetSel, setPresetSel] = SP_REACT.useState("b:original");
    const [newPresetName, setNewPresetName] = SP_REACT.useState("");
    const [batchCount, setBatchCount] = SP_REACT.useState(5);
    const [batchSameGame, setBatchSameGame] = SP_REACT.useState(true);
    const [batchAuto, setBatchAuto] = SP_REACT.useState(false);
    const [targets, setTargets] = SP_REACT.useState([]);
    const [targetApp, setTargetApp] = SP_REACT.useState(lastTarget);
    const [customId, setCustomId] = SP_REACT.useState("");
    const [pending, setPending] = SP_REACT.useState(null); // Kopie, die Steam kennt und die hochgeladen werden kann
    const [listLimit, setListLimit] = SP_REACT.useState(48);
    const [storeHits, setStoreHits] = SP_REACT.useState([]);
    const [storeState, setStoreState] = SP_REACT.useState("");
    const [storeErrMsg, setStoreErrMsg] = SP_REACT.useState(""); // genauer Grund, wenn die Store-Suche scheitert
    const [lastCopy, setLastCopy] = SP_REACT.useState(null); // zuletzt bereitgestellte Kopie (für „erneut suchen“)
    const [extraNames, setExtraNames] = SP_REACT.useState({});
    const [privacy, setPrivacy] = SP_REACT.useState(8); // 2 = privat, 4 = Freunde, 8 = öffentlich (Standard)
    const previewBase = SP_REACT.useRef(null);
    const origRef = SP_REACT.useRef(null);
    const origUrl = SP_REACT.useRef("");
    const paramsRef = SP_REACT.useRef(DEFAULT_PARAMS);
    const savedParamsRef = SP_REACT.useRef(DEFAULT_PARAMS); // Stand beim Öffnen bzw. letztem Speichern
    const histRef = SP_REACT.useRef(INITIAL_HIST);
    const commitTimer = SP_REACT.useRef(null);
    const lastKey = SP_REACT.useRef(null);
    // ------------------------------------------------------------- Verlauf --
    const setHistBoth = (h) => {
        histRef.current = h;
        setHist(h);
    };
    const commitHistory = (labelOverride) => {
        const snap = { ...paramsRef.current };
        const h = histRef.current;
        const base = h.entries.slice(0, h.idx + 1);
        if (sameParams(base[base.length - 1].params, snap))
            return;
        const key = lastKey.current;
        const label = labelOverride || (key ? `${pLabel(key)} ${fmt(snap[key])}` : t("hist.change"));
        base.push({ label, params: snap });
        const entries = base.slice(-40);
        setHistBoth({ entries, idx: entries.length - 1 });
    };
    const flushPending = () => {
        if (commitTimer.current) {
            clearTimeout(commitTimer.current);
            commitTimer.current = null;
            commitHistory();
        }
    };
    const changeParam = (key, value) => {
        const next = { ...paramsRef.current, [key]: value };
        paramsRef.current = next;
        setParams(next);
        lastKey.current = key;
        if (commitTimer.current)
            clearTimeout(commitTimer.current);
        commitTimer.current = setTimeout(() => {
            commitTimer.current = null;
            commitHistory();
        }, 700);
    };
    const applyWhole = (p, label) => {
        flushPending();
        paramsRef.current = p;
        setParams(p);
        commitHistory(label);
    };
    const jump = (i) => {
        flushPending();
        const h = histRef.current;
        if (i < 0 || i >= h.entries.length)
            return;
        const p = { ...h.entries[i].params };
        paramsRef.current = p;
        setParams(p);
        setHistBoth({ entries: h.entries, idx: i });
    };
    const undo = () => {
        flushPending();
        jump(histRef.current.idx - 1);
    };
    const redo = () => {
        flushPending();
        jump(histRef.current.idx + 1);
    };
    const resetTab = () => {
        const p = { ...paramsRef.current };
        SLIDERS[tab].forEach((s) => (p[s.key] = 0));
        applyWhole(p, t("hist.tabReset", { tab: tabName(tab) }));
    };
    // ------------------------------------------------------------- Laden ----
    const errText = (e) => t("error.prefix", { msg: (e && e.message) || t("error.unknown") });
    const refreshList = async (limitOverride) => {
        setLoadingList(true);
        try {
            setShots(await listScreenshots(typeof limitOverride === "number" ? limitOverride : listLimit));
        }
        catch (e) {
            setStatus(t("list.error"));
        }
        setLoadingList(false);
    };
    const loadMore = async () => {
        const n = listLimit + 48;
        setListLimit(n);
        await refreshList(n);
    };
    const loadPresets = async () => {
        try {
            const r = await getPresets();
            setCustomPresets(r.presets || {});
        }
        catch (e) {
            /* ignorieren */
        }
    };
    const openShot = async (item, restore) => {
        setBusy(t("busy.loadImage"));
        setStatus("");
        try {
            const res = await readImage(item.path, true);
            if (!res.ok)
                throw new Error(res.error || t("error.read"));
            const img = await loadImage(res.data, res.mime);
            const base = previewData(img, 720);
            previewBase.current = base;
            origRef.current = { b64: res.data, mime: res.mime };
            origUrl.current = toDataUrl(base.data, base.width, base.height);
            const p = restore ? restore.params : DEFAULT_PARAMS;
            const h = restore ? restore.hist : INITIAL_HIST;
            paramsRef.current = p;
            savedParamsRef.current = DEFAULT_PARAMS;
            setParams(p);
            setHistBoth(h);
            if (restore)
                setTab(restore.tab);
            setShowOriginal(false);
            setCurrent({ ...item, edited: !!res.edited });
            setMode("edit");
            setReady((n) => n + 1);
        }
        catch (e) {
            setStatus(errText(e));
        }
        finally {
            setBusy("");
        }
    };
    SP_REACT.useEffect(() => {
        initLanguage();
        autoCheckUpdate();
        refreshList();
        loadPresets();
        if (savedSession)
            openShot(savedSession.item, savedSession);
        return () => {
            if (commitTimer.current)
                clearTimeout(commitTimer.current);
        };
    }, []);
    SP_REACT.useEffect(() => {
        if (mode === "edit" && current)
            savedSession = { item: current, params, hist, tab };
    }, [mode, current, params, hist, tab]);
    // Vorschau neu berechnen
    SP_REACT.useEffect(() => {
        const base = previewBase.current;
        if (!base)
            return;
        const timer = setTimeout(() => {
            if (showOriginal)
                setPreviewUrl(origUrl.current);
            else
                setPreviewUrl(toDataUrl(applyParams(base.data, base.width, base.height, params), base.width, base.height));
        }, 20);
        return () => clearTimeout(timer);
    }, [params, showOriginal, ready]);
    // ----------------------------------------------------------- Aktionen ---
    const backToList = () => {
        flushPending();
        savedSession = null;
        previewBase.current = null;
        origRef.current = null;
        setPreviewUrl("");
        setCurrent(null);
        setMode("list");
        setStatus("");
        refreshList();
    };
    /** Zurück zur Übersicht; fragt nach, wenn es ungespeicherte Änderungen gibt. */
    const tryBack = () => {
        flushPending();
        if (!sameParams(paramsRef.current, savedParamsRef.current)) {
            DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("discard.title"), strDescription: t("discard.desc"), strOKButtonText: t("btn.discard"), onOK: backToList }));
        }
        else {
            backToList();
        }
    };
    /** B-Taste: eine Ebene zurück. In der Übersicht kein Handler, dann verlässt Steam die Seite. */
    const handleCancel = (e) => {
        if (e && e.stopPropagation)
            e.stopPropagation();
        if (mode === "edit")
            tryBack();
        else if (page !== "shots")
            setPage("shots");
    };
    const cancelProps = mode === "edit"
        ? { onCancel: handleCancel, onCancelActionDescription: t("hint.toList") }
        : page !== "shots"
            ? { onCancel: handleCancel, onCancelActionDescription: t("hint.back") }
            : {};
    const doAuto = () => {
        const base = previewBase.current;
        if (!base)
            return;
        applyWhole(analyze(base.data, base.width, base.height), t("hist.auto"));
        setPresetSel("b:original");
    };
    const applyPresetKey = (key) => {
        setPresetSel(key);
        const id = key.slice(2);
        const builtin = key.startsWith("b:");
        const src = builtin ? BUILTIN_PRESETS.find((b) => b.id === id)?.params : customPresets[id];
        if (!src)
            return;
        applyWhole(normalizeParams(src), t("hist.preset", { name: builtin ? presetName(id) : id }));
    };
    const saveCustom = async () => {
        const name = newPresetName.trim();
        if (!name) {
            setStatus(t("preset.needName"));
            return;
        }
        flushPending();
        const r = await savePreset(name, paramsRef.current);
        if (r.ok) {
            await loadPresets();
            setPresetSel("c:" + name);
            setNewPresetName("");
            setStatus(t("preset.saved", { name }));
        }
        else {
            setStatus(t("error.prefix", { msg: r.error || t("error.unknown") }));
        }
    };
    const removeCustom = () => {
        if (!presetSel.startsWith("c:"))
            return;
        const name = presetSel.slice(2);
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("preset.deleteTitle"), strDescription: t("preset.deleteDesc", { name }), strOKButtonText: t("btn.delete"), onOK: async () => {
                await deletePreset(name);
                await loadPresets();
                setPresetSel("b:original");
            } }));
    };
    const save = async () => {
        if (!current || !origRef.current)
            return;
        flushPending();
        setBusy(t("save.saving"));
        setStatus("");
        try {
            const { data, thumb } = await processFull(origRef.current.b64, origRef.current.mime, paramsRef.current);
            const r = await writeImage(current.path, data, thumb);
            if (!r.ok)
                throw new Error(r.error || t("error.write"));
            savedParamsRef.current = { ...paramsRef.current };
            setCurrent({ ...current, edited: true });
            setStatus(t("save.done"));
            toaster.toast({ title: "ScreenDeck", body: t("toast.saved") });
            refreshList();
        }
        catch (e) {
            setStatus(errText(e));
        }
        finally {
            setBusy("");
        }
    };
    const restore = () => {
        if (!current)
            return;
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("restore.title"), strDescription: t("restore.desc"), strOKButtonText: t("restore.btn"), onOK: async () => {
                setBusy(t("restore.busy"));
                const r = await restoreOriginal(current.path);
                setBusy("");
                if (r.ok) {
                    setStatus(t("restore.done"));
                    await refreshList();
                    await openShot({ ...current, edited: false });
                }
                else {
                    setStatus(t("error.prefix", { msg: r.error || t("error.unknown") }));
                }
            } }));
    };
    const loadTargets = async () => {
        try {
            const list = await listUploadTargets();
            if (Array.isArray(list))
                setTargets(list);
        }
        catch (e) {
            /* Ziel-Liste ist optional */
        }
    };
    SP_REACT.useEffect(() => {
        loadTargets();
        getLastCopy()
            .then((r) => setLastCopy(r && r.copy && r.copy.exists ? r.copy : null))
            .catch(() => { });
        if (!lastTarget) {
            getFavoriteTarget()
                .then((r) => {
                if (r && r.appid && !lastTarget) {
                    lastTarget = r.appid;
                    setTargetApp(r.appid);
                }
            })
                .catch(() => { });
        }
    }, []);
    const steamShots = () => window.SteamClient && window.SteamClient.Screenshots;
    // Sucht die Kopie in Steams eigener Screenshot-Liste (nur lesende Aufrufe).
    const findInSteam = async (appid, filename) => {
        const sc = steamShots();
        if (!sc || typeof sc.GetAllAppsLocalScreenshots !== "function")
            return null;
        try {
            if (typeof sc.GetLocalScreenshotCount === "function")
                await sc.GetLocalScreenshotCount(Number(appid)); // kann Steam zum Einlesen des Ordners bringen
        }
        catch (e) {
            /* optional */
        }
        const list = await sc.GetAllAppsLocalScreenshots();
        if (!Array.isArray(list))
            return null;
        return (list.find((it) => it && String(it.nAppID) === String(appid) && typeof it.strUrl === "string" && it.strUrl.endsWith("/" + filename)) || null);
    };
    const waitForSteam = async (appid, filename, tries) => {
        for (let i = 0; i < tries; i++) {
            try {
                const hit = await findInSteam(appid, filename);
                if (hit)
                    return hit;
            }
            catch (e) {
                /* weiter versuchen */
            }
            await new Promise((r) => setTimeout(r, 1000));
        }
        return null;
    };
    const uploadCopy = async () => {
        if (!current || !origRef.current)
            return;
        if (!targetApp) {
            setStatus(t("upload.pick"));
            return;
        }
        flushPending();
        setPending(null);
        setBusy(t("upload.busy"));
        setStatus("");
        try {
            // Aktueller Bearbeitungsstand wird als Kopie abgelegt; das Original bleibt unberührt.
            const { data, thumb } = await processFull(origRef.current.b64, origRef.current.mime, paramsRef.current);
            const r = await importScreenshot(current.path, targetApp, data, thumb);
            if (!r.ok)
                throw new Error(r.error || t("error.write"));
            lastTarget = targetApp;
            setFavoriteTarget(targetApp).catch(() => { });
            const g = allGames.find((x) => x.appid === targetApp);
            const gameName = g ? g.name : extraNames[targetApp] || "AppID " + targetApp;
            const fname = String(r.path).split("/").pop();
            ulog("copy", { target: targetApp, game: gameName, file: r.path, ownership: ownershipInfo(targetApp) });
            setBusy(t("upload.waiting"));
            setLastCopy({ appid: targetApp, name: fname, path: r.path, exists: true });
            const hit = await waitForSteam(targetApp, fname, 8);
            ulog("steam_knows", { found: !!hit, hit: hit ? plainFields(hit) : null, steamShotsForApp: await appShotsSummary(targetApp) });
            if (hit) {
                setPending({ appid: targetApp, handle: hit.hHandle, name: fname, game: gameName });
                setStatus(t("upload.ready", { game: gameName }));
            }
            else {
                setStatus(t("upload.done", { game: gameName }));
            }
            toaster.toast({ title: "ScreenDeck", body: t("upload.toast") });
        }
        catch (e) {
            setStatus(errText(e));
        }
        finally {
            setBusy("");
        }
    };
    const gameNameFor = (appid) => {
        const g = allGames.find((x) => x.appid === appid);
        return g ? g.name : extraNames[appid] || "AppID " + appid;
    };
    /** Sucht die zuletzt bereitgestellte Kopie erneut in Steam (z. B. nach einem Steam-Neustart). */
    const recheckCopy = async () => {
        if (!lastCopy)
            return;
        const copy = lastCopy;
        const gameName = gameNameFor(copy.appid);
        setPending(null);
        setBusy(t("upload.waiting"));
        setStatus("");
        try {
            ulog("recheck_start", { copy, ownership: ownershipInfo(copy.appid) });
            const hit = await waitForSteam(copy.appid, copy.name, 5);
            ulog("steam_knows", { recheck: true, found: !!hit, hit: hit ? plainFields(hit) : null, steamShotsForApp: await appShotsSummary(copy.appid) });
            if (hit) {
                setPending({ appid: copy.appid, handle: hit.hHandle, name: copy.name, game: gameName });
                setStatus(t("upload.ready", { game: gameName }));
            }
            else {
                setStatus(t("upload.recheckNone", { game: gameName }));
            }
        }
        catch (e) {
            ulog("recheck_error", { message: String((e && e.message) || e) });
            setStatus(errText(e));
        }
        finally {
            setBusy("");
        }
    };
    const uploadNow = async () => {
        if (!pending)
            return;
        const job = pending;
        const sc = steamShots();
        setBusy(t("upload.uploading"));
        setStatus("");
        try {
            ulog("upload_start", { appid: job.appid, handle: job.handle, file: job.name, privacy, ownership: ownershipInfo(job.appid), api: screenshotApiNames() });
            if (!sc || typeof sc.UploadLocalScreenshot !== "function")
                throw new Error(t("upload.noApi"));
            watchScreenshotEvents(30000);
            const ok = await sc.UploadLocalScreenshot(String(job.appid), job.handle, privacy);
            ulog("upload_call", { result: ok, type: typeof ok });
            if (ok === false)
                throw new Error(t("upload.failed"));
            setPending(null); // verhindert doppeltes Hochladen
            let confirmed = false;
            let lastState = "";
            let lastHit = null;
            for (let i = 0; i < 15 && !confirmed; i++) {
                await new Promise((r) => setTimeout(r, 1000));
                try {
                    const hit = await findInSteam(job.appid, job.name);
                    lastHit = hit ? plainFields(hit) : null;
                    const state = JSON.stringify(lastHit);
                    if (state !== lastState) {
                        ulog("upload_state", { second: i + 1, hit: lastHit });
                        lastState = state;
                    }
                    confirmed = !!(hit && hit.bUploaded);
                }
                catch (e) {
                    ulog("upload_poll_error", { second: i + 1, error: String((e && e.message) || e) });
                }
            }
            ulog("upload_end", { confirmed, hit: lastHit });
            setStatus(t(confirmed ? "upload.uploaded" : "upload.sent", { game: job.game }));
            if (confirmed)
                toaster.toast({ title: "ScreenDeck", body: t("upload.toastUp") });
        }
        catch (e) {
            ulog("upload_error", { message: String((e && e.message) || e) });
            setStatus(errText(e));
        }
        finally {
            setBusy("");
        }
    };
    const diagnose = async () => {
        const sc = window.SteamClient && window.SteamClient.Screenshots;
        const short = (v) => {
            let str;
            try {
                str = JSON.stringify(v);
            }
            catch (e) {
                str = String(v);
            }
            if (str === undefined)
                str = String(v);
            return str.length > 420 ? str.slice(0, 420) + " …" : str;
        };
        // Nur lesende Funktionen werden aufgerufen (nie Löschen oder Hochladen).
        const probe = async (name) => {
            try {
                if (!sc || typeof sc[name] !== "function")
                    return `${name}: –`;
                const r = await Promise.race([
                    Promise.resolve(sc[name]()),
                    new Promise((_, rej) => setTimeout(() => rej(new Error("Timeout")), 3000)),
                ]);
                if (Array.isArray(r))
                    return `${name}: ${r.length} items, first: ${short(r[0])}`;
                return `${name}: ${short(r)}`;
            }
            catch (e) {
                return `${name}: error ${(e && e.message) || e}`;
            }
        };
        const names = [
            "GetAllAppsLocalScreenshotsCount",
            "GetNumGamesWithLocalScreenshots",
            "GetLastScreenshotTaken",
            "GetAllAppsLocalScreenshots",
        ];
        const lines = await Promise.all(names.map(probe));
        console.log("[ScreenDeck] diagnostics:", lines);
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, {
            strTitle: t("diag.title"),
            strDescription: window.SP_REACT.createElement("div", null, lines.map((l, i) => (window.SP_REACT.createElement("div", { key: i, style: { fontSize: "11px", marginBottom: "6px", wordBreak: "break-all" } }, l)))),
            strOKButtonText: "OK",
        }));
    };
    const restartSteam = () => {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("restart.title"), strDescription: t("restart.desc"), strOKButtonText: t("restart.ok"), onOK: () => {
                try {
                    const u = window.SteamClient && window.SteamClient.User;
                    if (u && typeof u.StartRestart === "function")
                        u.StartRestart(false);
                    else
                        setStatus(t("restart.unavailable"));
                }
                catch (e) {
                    setStatus(errText(e));
                }
            } }));
    };
    const libInfo = SP_REACT.useMemo(() => {
        const lib = libraryApps();
        const map = new Map();
        for (const g of targets)
            map.set(g.appid, g.name);
        for (const g of lib || [])
            map.set(g.appid, g.name);
        const games = Array.from(map, ([appid, name]) => ({ appid, name })).sort((a, b) => a.name.localeCompare(b.name));
        return { games, libOk: !!lib };
    }, [targets]);
    const allGames = libInfo.games;
    const searchQ = customId.trim().toLowerCase();
    const nameSearch = !!searchQ && !/^\d+$/.test(searchQ);
    const matches = nameSearch ? allGames.filter((g) => g.name.toLowerCase().includes(searchQ)) : allGames;
    // Zusätzlich im Steam-Store suchen (verzögert, damit nicht bei jedem Buchstaben angefragt wird).
    SP_REACT.useEffect(() => {
        const q = customId.trim();
        if (!q || /^\d+$/.test(q) || q.length < 3) {
            setStoreHits([]);
            setStoreState("");
            return undefined;
        }
        setStoreState("loading");
        let cancelled = false;
        const timer = setTimeout(async () => {
            try {
                const r = await searchStore(q);
                if (cancelled)
                    return;
                if (r && r.ok) {
                    const hits = r.items || [];
                    setStoreHits(hits);
                    setExtraNames((prev) => {
                        const n = { ...prev };
                        for (const x of hits)
                            n[x.appid] = x.name;
                        return n;
                    });
                    setStoreState("");
                    const ql = q.toLowerCase();
                    const localCount = allGames.filter((g) => g.name.toLowerCase().includes(ql)).length;
                    if (!localCount && hits.length === 1)
                        setTargetApp(hits[0].appid);
                }
                else {
                    setStoreHits([]);
                    setStoreErrMsg(String((r && r.error) || ""));
                    setStoreState("error");
                }
            }
            catch (e) {
                if (!cancelled) {
                    setStoreHits([]);
                    setStoreErrMsg(String((e && e.message) || e || ""));
                    setStoreState("error");
                }
            }
        }, 600);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [customId]);
    const storeExtra = nameSearch ? storeHits.filter((h) => !allGames.some((g) => g.appid === h.appid)) : [];
    const uploadOptions = (() => {
        const o = matches.slice(0, 200).map((g) => ({ data: g.appid, label: g.name }));
        for (const h of storeExtra)
            o.push({ data: h.appid, label: h.name + t("upload.storeTag") });
        if (targetApp && !o.some((x) => x.data === targetApp)) {
            const known = allGames.find((g) => g.appid === targetApp);
            const nm = known ? known.name : extraNames[targetApp];
            o.unshift({ data: targetApp, label: nm || "AppID " + targetApp });
        }
        return o;
    })();
    const runBatch = async (list) => {
        let ok = 0;
        let failed = 0;
        for (let i = 0; i < list.length; i++) {
            setBusy(t("batch.progress", { i: i + 1, n: list.length }));
            try {
                const rd = await readImage(list[i].path, true);
                if (!rd.ok)
                    throw new Error(rd.error);
                const res = await processFull(rd.data, rd.mime, paramsRef.current, batchAuto);
                const wr = await writeImage(list[i].path, res.data, res.thumb);
                if (!wr.ok)
                    throw new Error(wr.error);
                ok++;
            }
            catch (e) {
                failed++;
            }
        }
        setBusy("");
        setStatus(t("batch.done", { ok }) + (failed ? t("batch.failed", { n: failed }) : ""));
        toaster.toast({ title: "ScreenDeck", body: t("batch.done", { ok }) });
        refreshList();
    };
    const startBatch = () => {
        if (!current)
            return;
        flushPending();
        const list = shots.filter((s) => !batchSameGame || s.appid === current.appid).slice(0, batchCount);
        if (list.length === 0)
            return;
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t("batch.confirmTitle"), strDescription: t("batch.confirmDesc", {
                n: list.length,
                mode: batchAuto ? t("batch.modeAuto") : t("batch.modeParams"),
            }), strOKButtonText: t("btn.start"), onOK: () => runBatch(list) }));
    };
    // ------------------------------------------------------------ Ansicht ---
    // Oben 40px für die Steam-Leiste, unten ~72px frei für die Steam-Fußleiste ("MENÜ" usw.).
    // Feste Höhe in vh, damit nichts überläuft und die Seite beim Fokussieren nicht hochscrollt.
    const pageStyle = {
        marginTop: "40px",
        height: "calc(100vh - 112px)",
        boxSizing: "border-box",
        padding: "0 20px 8px",
        overflow: "hidden",
    };
    const fmtDate = (d) => {
        const [y, m, day] = d.split("-");
        return lang === "de" ? `${day}.${m}.${y}` : d;
    };
    // ---- Übersicht / Einstellungen / Patchnotes
    if (mode !== "edit" || !current) {
        const navBtn = (active) => ({
            width: "auto",
            minWidth: "130px",
            padding: "8px 14px",
            background: active ? "#1a9fff" : undefined,
        });
        const header = (window.SP_REACT.createElement("div", { style: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" } },
            window.SP_REACT.createElement("div", { style: { flex: 1, display: "flex", alignItems: "baseline", gap: "10px" } },
                window.SP_REACT.createElement("div", { style: { fontSize: "22px", fontWeight: 600 } }, "ScreenDeck"),
                window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.7 } }, VERSION),
                upd.status === "available" ? (window.SP_REACT.createElement("div", { style: { fontSize: "12px", color: "#1a9fff" } }, t("upd.headerBadge", { v: upd.latest }))) : null),
            window.SP_REACT.createElement(DFL.Focusable, { style: { display: "flex", gap: "8px" }, ...rowProps },
                window.SP_REACT.createElement(DFL.DialogButton, { style: navBtn(page === "shots"), onClick: () => setPage("shots") }, t("nav.screenshots")),
                window.SP_REACT.createElement(DFL.DialogButton, { style: navBtn(page === "settings"), onClick: () => setPage("settings") }, t("nav.settings")),
                window.SP_REACT.createElement(DFL.DialogButton, { style: navBtn(page === "notes"), onClick: () => setPage("notes") }, t("nav.notes")),
                page === "shots" ? (window.SP_REACT.createElement(DFL.DialogButton, { style: { width: "auto", minWidth: "130px", padding: "8px 14px" }, onClick: refreshList, disabled: loadingList || !!busy }, busy || (loadingList ? t("loading") : t("nav.refresh")))) : null)));
        let body;
        if (page === "settings") {
            body = (window.SP_REACT.createElement("div", { style: { flex: 1, overflowY: "auto", maxWidth: "640px" } },
                window.SP_REACT.createElement(DFL.PanelSection, { title: t("settings.title") },
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.DropdownItem, { label: t("settings.language"), rgOptions: [
                                { data: "de", label: "Deutsch" },
                                { data: "en", label: "English" },
                            ], selectedOption: lang, onChange: (o) => changeLanguage(o.data) })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { fontSize: "14px" } },
                            t("settings.version"),
                            ": ",
                            window.SP_REACT.createElement("b", null, VERSION))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { fontSize: "13px", opacity: 0.75 } }, t("settings.about"))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: diagnose }, t("diag.btn")))),
                window.SP_REACT.createElement(DFL.PanelSection, { title: t("upd.title") },
                    window.SP_REACT.createElement(UpdateRows, { full: true })),
                window.SP_REACT.createElement(DFL.PanelSection, { title: t("log.section") },
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.75 } }, t("log.desc"))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: showUploadLog }, t("log.show"))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: confirmClearUploadLog }, t("log.clear"))))));
        }
        else if (page === "notes") {
            body = (window.SP_REACT.createElement("div", { style: { flex: 1, overflowY: "auto" } }, PATCHNOTES.map((n) => (window.SP_REACT.createElement("div", { key: n.version, style: { marginBottom: "18px" } },
                window.SP_REACT.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" } },
                    window.SP_REACT.createElement("div", { style: { fontSize: "18px", fontWeight: 600 } }, n.version),
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.7 } }, fmtDate(n.date))),
                (lang === "de" ? n.de : n.en).map((line, i) => (window.SP_REACT.createElement(DFL.Focusable, { key: i, style: { padding: "5px 10px", fontSize: "14px", lineHeight: 1.4 } },
                    "\u2022 ",
                    line))))))));
        }
        else {
            // Raster als Zeilen: Steam navigiert links/rechts nur innerhalb eines "row"-Containers
            const COLS = 4;
            const rows = [];
            for (let i = 0; i < shots.length; i += COLS)
                rows.push(shots.slice(i, i + COLS));
            body = (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                status ? window.SP_REACT.createElement("div", { style: { fontSize: "13px", marginBottom: "8px" } }, status) : null,
                shots.length === 0 && !loadingList ? (window.SP_REACT.createElement("div", { style: { fontSize: "14px", opacity: 0.8 } }, t("list.empty"))) : null,
                window.SP_REACT.createElement("div", { style: { flex: 1, overflowY: "auto" } },
                    window.SP_REACT.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "12px" } }, rows.map((row, ri) => (window.SP_REACT.createElement(DFL.Focusable, { key: ri, style: { display: "flex", gap: "12px" }, ...rowProps }, row.map((s) => (window.SP_REACT.createElement(DFL.DialogButton, { key: s.path, disabled: !!busy, onClick: () => openShot(s), style: {
                            flex: "0 0 calc((100% - 36px) / 4)",
                            width: "auto",
                            minWidth: 0,
                            height: "auto",
                            padding: "6px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "stretch",
                            justifyContent: "flex-start",
                            gap: "4px",
                            overflow: "hidden",
                        } },
                        window.SP_REACT.createElement(Thumb, { path: s.path }),
                        window.SP_REACT.createElement("div", { style: {
                                width: "100%",
                                fontSize: "12px",
                                textAlign: "left",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                            } }, s.game),
                        window.SP_REACT.createElement("div", { style: { width: "100%", fontSize: "11px", opacity: 0.7, textAlign: "left" } },
                            s.when,
                            s.edited ? " · " + t("edited") : ""))))))))),
                shots.length >= listLimit ? (window.SP_REACT.createElement(DFL.Focusable, { style: { display: "flex", marginTop: "8px" }, ...rowProps },
                    window.SP_REACT.createElement(DFL.DialogButton, { style: { width: "auto", minWidth: "200px", padding: "8px 14px" }, disabled: loadingList || !!busy, onClick: loadMore }, t("list.more")))) : null));
        }
        return (window.SP_REACT.createElement(DFL.Focusable, { style: { ...pageStyle, display: "flex", flexDirection: "column" }, ...cancelProps },
            header,
            body));
    }
    // ---- Editor: großes Bild links, Regler rechts
    const presetOptions = [
        ...BUILTIN_PRESETS.map((b) => ({ data: "b:" + b.id, label: presetName(b.id) })),
        ...Object.keys(customPresets).map((n) => ({ data: "c:" + n, label: "★ " + n })),
    ];
    const historyShown = hist.entries
        .map((e, i) => ({ e, i }))
        .slice(-12)
        .reverse();
    return (window.SP_REACT.createElement(DFL.Focusable, { style: { ...pageStyle, display: "flex", gap: "20px" }, ...cancelProps },
        window.SP_REACT.createElement("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" } },
            window.SP_REACT.createElement("div", { style: { fontSize: "14px", opacity: 0.8, marginBottom: "6px" } },
                current.game,
                " \u00B7 ",
                current.when,
                current.edited ? " · " + t("edited") : ""),
            window.SP_REACT.createElement("div", { style: {
                    position: "relative",
                    flex: 1,
                    minHeight: 0,
                    background: "#000",
                    borderRadius: "6px",
                    overflow: "hidden",
                } },
                previewUrl ? (window.SP_REACT.createElement("img", { src: previewUrl, style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "contain" } })) : null,
                showOriginal ? (window.SP_REACT.createElement("div", { style: {
                        position: "absolute",
                        top: "8px",
                        left: "8px",
                        background: "rgba(0,0,0,0.65)",
                        padding: "3px 8px",
                        borderRadius: "4px",
                        fontSize: "12px",
                    } }, t("label.before"))) : null),
            window.SP_REACT.createElement("div", { style: { minHeight: "22px", fontSize: "13px", margin: "6px 0" } }, busy || status),
            window.SP_REACT.createElement(DFL.Focusable, { style: { display: "flex", gap: "10px" }, ...rowProps },
                window.SP_REACT.createElement(DFL.DialogButton, { style: smallBtn, onClick: save, disabled: !!busy || isDefault(params) }, t("btn.save")),
                current.edited ? (window.SP_REACT.createElement(DFL.DialogButton, { style: smallBtn, onClick: restore, disabled: !!busy }, t("btn.restoreShort"))) : null,
                window.SP_REACT.createElement(DFL.DialogButton, { style: smallBtn, onClick: tryBack, disabled: !!busy }, t("btn.backToList")))),
        window.SP_REACT.createElement("div", { style: { width: "420px", overflowY: "auto" } },
            window.SP_REACT.createElement(DFL.PanelSection, { title: t("sec.edit") },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ToggleField, { label: t("toggle.before"), checked: showOriginal, onChange: (v) => setShowOriginal(v) })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.Focusable, { style: { display: "flex", gap: "6px" }, ...rowProps },
                        window.SP_REACT.createElement(DFL.DialogButton, { style: smallBtn, disabled: hist.idx <= 0 || !!busy, onClick: undo }, t("btn.undo")),
                        window.SP_REACT.createElement(DFL.DialogButton, { style: smallBtn, disabled: hist.idx >= hist.entries.length - 1 || !!busy, onClick: redo }, t("btn.redo")))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.Focusable, { style: { display: "flex", gap: "6px" }, ...rowProps }, TABS.map((id) => (window.SP_REACT.createElement(DFL.DialogButton, { key: id, style: { ...smallBtn, background: tab === id ? "#1a9fff" : undefined }, onClick: () => setTab(id) }, tabName(id)))))),
                SLIDERS[tab].map((s) => (window.SP_REACT.createElement(DFL.PanelSectionRow, { key: s.key },
                    window.SP_REACT.createElement(DFL.SliderField, { label: pLabel(s.key), value: params[s.key], min: s.min, max: s.max, step: 1, showValue: true, onChange: (v) => changeParam(s.key, v), ...{ resetValue: 0 } })))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: resetTab, disabled: !!busy }, t("btn.resetTab", { tab: tabName(tab) })))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: t("sec.looks") },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.DropdownItem, { label: t("field.preset"), rgOptions: presetOptions, selectedOption: presetSel, onChange: (opt) => applyPresetKey(opt.data) })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: doAuto, disabled: !!busy }, t("btn.auto"))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.TextField, { value: newPresetName, onChange: (e) => setNewPresetName(e.target.value), ...{ placeholder: t("placeholder.preset") } })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: saveCustom, disabled: !!busy }, t("btn.savePreset"))),
                presetSel.startsWith("c:") ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: removeCustom, disabled: !!busy }, t("btn.deletePreset")))) : null),
            window.SP_REACT.createElement(DFL.PanelSection, { title: t("sec.upload") },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.8 } }, t("upload.desc"))),
                uploadOptions.length ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.DropdownItem, { label: t("upload.game"), rgOptions: uploadOptions, selectedOption: targetApp || undefined, onChange: (o) => setTargetApp(o.data) }))) : (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "13px", opacity: 0.75 } }, t("upload.none")))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.TextField, { label: t("upload.search"), value: customId, onChange: (e) => {
                            const raw = String(e.target.value).slice(0, 40);
                            setCustomId(raw);
                            const q = raw.trim();
                            if (/^\d{1,10}$/.test(q)) {
                                if (Number(q) < 2147483648)
                                    setTargetApp(q);
                                return;
                            }
                            if (q) {
                                const ql = q.toLowerCase();
                                const m = allGames.filter((g) => g.name.toLowerCase().includes(ql));
                                if (m.length === 1)
                                    setTargetApp(m[0].appid);
                            }
                        } })),
                nameSearch ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.75 } }, t("upload.matches", { n: matches.length + storeExtra.length })))) : null,
                storeState ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.75 } }, storeState === "loading"
                        ? t("upload.storeBusy")
                        : t("upload.storeErr") + (storeErrMsg ? " " + t("upload.storeReason", { msg: storeErrMsg.slice(0, 120) }) : "")))) : null,
                !libInfo.libOk ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.75 } }, t("upload.noLib")))) : null,
                targetApp && libInfo.libOk && !allGames.some((g) => g.appid === targetApp) ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { fontSize: "12px", color: "#ffb347" } }, t("upload.notOwned")))) : null,
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: uploadCopy, disabled: !!busy || !targetApp }, t("upload.btn"))),
                lastCopy && !pending ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: recheckCopy, disabled: !!busy, description: t("upload.recheckDesc") }, t("upload.recheck", { game: gameNameFor(lastCopy.appid) })))) : null,
                pending ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.DropdownItem, { label: t("upload.privacy"), rgOptions: [
                            { data: 2, label: t("priv.private") },
                            { data: 4, label: t("priv.friends") },
                            { data: 8, label: t("priv.public") },
                        ], selectedOption: privacy, onChange: (o) => setPrivacy(o.data) }))) : null,
                pending ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: uploadNow, disabled: !!busy }, t("upload.now")))) : null,
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: restartSteam, disabled: !!busy }, t("restart.btn")))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: t("sec.batch") },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.SliderField, { label: t("batch.count"), value: batchCount, min: 2, max: 30, step: 1, showValue: true, onChange: (v) => setBatchCount(v) })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ToggleField, { label: t("batch.sameGame"), checked: batchSameGame, onChange: (v) => setBatchSameGame(v) })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ToggleField, { label: t("batch.auto"), description: t("batch.autoDesc"), checked: batchAuto, onChange: (v) => setBatchAuto(v) })),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: startBatch, disabled: !!busy }, t("btn.batchStart")))),
            hist.entries.length > 1 ? (window.SP_REACT.createElement(DFL.PanelSection, { title: t("sec.history") }, historyShown.map(({ e, i }) => (window.SP_REACT.createElement(DFL.PanelSectionRow, { key: i },
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: () => jump(i), disabled: !!busy },
                    i === hist.idx ? "● " : "",
                    e.label)))))) : null)));
}
/** Steam-Thumbnail für das Raster. */
function Thumb({ path }) {
    const [src, setSrc] = SP_REACT.useState("");
    SP_REACT.useEffect(() => {
        let alive = true;
        readThumb(path)
            .then((r) => {
            if (alive && r.ok)
                setSrc(`data:${r.mime};base64,${r.data}`);
        })
            .catch(() => { });
        return () => {
            alive = false;
        };
    }, [path]);
    return (window.SP_REACT.createElement("div", { style: { width: "100%", aspectRatio: "16 / 10", background: "#000", borderRadius: "3px", overflow: "hidden" } }, src ? window.SP_REACT.createElement("img", { src: src, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : null));
}

const ROUTE = "/screendeck";
function QuickAccessPanel() {
    useLang(); // neu rendern bei Sprachwechsel
    SP_REACT.useEffect(() => {
        autoCheckUpdate(); // Update-Prüfung nur beim Öffnen (abschaltbar)
    }, []);
    const open = () => {
        DFL.Navigation.CloseSideMenus();
        DFL.Navigation.Navigate(ROUTE);
    };
    return (window.SP_REACT.createElement(DFL.PanelSection, { title: "ScreenDeck" },
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: open }, t("qam.open"))),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.8 } }, t("qam.desc"))),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "12px", opacity: 0.6 } }, t("qam.version", { v: VERSION }))),
        window.SP_REACT.createElement(UpdateRows, { full: false })));
}
var index = definePlugin(() => {
    initLanguage();
    routerHook.addRoute(ROUTE, () => window.SP_REACT.createElement(Editor, null), { exact: true });
    return {
        name: "ScreenDeck",
        titleView: window.SP_REACT.createElement("div", { className: DFL.staticClasses.Title }, "ScreenDeck"),
        content: window.SP_REACT.createElement(QuickAccessPanel, null),
        icon: window.SP_REACT.createElement(FaImage, null),
        onDismount() {
            routerHook.removeRoute(ROUTE);
        },
    };
});

export { index as default };
