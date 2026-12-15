#!/usr/bin/env node
// Generates the seven property-reference pages of the MingToon docs site in
// Korean, English and Japanese.
//
//   node scripts/gen-reference.mjs [productRoot] [siteRoot]
//   MINGTOON_ROOT=<package> npm run gen:reference
//
// Inputs
//   1. Editor/InspectorUx/MingToonShaderGUI.InspectorUx.cs -> DrawFullInspector
//      gives the tab / section order and, per section, the draw calls it makes.
//   2. Each draw call carries its own label and tooltip in all three languages,
//      either inline (LocalLabel(ko, en, ja)) or by catalogue key
//      (MingInspectorText.GetLabel / GetTooltip), resolved by reading the
//      registrations in Editor/InspectorUx/MingInspectorText.cs directly.
//   3. Shaders/MingToonBRP.shader Properties -> type, range, default.
//
// Output: one style-2-C table per inspector section, grouped into the seven
// reference pages, written once per locale. The frontmatter and the lead
// paragraphs of every page belong to whoever wrote them (a translator, for the
// two i18n trees) and are read back off disk untouched; only the tables and the
// section headings are generated.
//
// Re-runnable. Prints per-locale row counts, truncation checks and source-owned
// duplicate labels. Property ids disambiguate repeated live UI labels.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  readShaderProperties,
  buildSource,
  maskLiteralsAndComments,
  scanString,
  literalValue,
  parseArgs,
  firstLiteral,
  readTextCatalogue,
  readUiTextTriples,
  readKoreanLabelNormalizer,
} from './lib-inspector-order.mjs';

// fileURLToPath, not URL.pathname: the latter leaves %20 in place, so a path
// with a space in it ("New Project…") resolves to a directory that is not there.
const HERE = path.dirname(fileURLToPath(import.meta.url));

// The MingToon package to read. Override with MINGTOON_ROOT when the product
// lives somewhere else; the default is where it sits on the authoring machine.
const DEFAULT_ROOT =
  'C:/Users/zmnbn/AppData/Local/VRChatCreatorCompanion/VRChatProjects/New Project1231231234/Assets/StudioRaming/MingToon';
const ROOT = process.argv[2] || process.env.MINGTOON_ROOT || DEFAULT_ROOT;
// The docs site. Defaults to the repository this script ships in.
const SITE = process.argv[3] || path.resolve(HERE, '..');

for (const [label, dir] of [['MINGTOON_ROOT', ROOT], ['site root', SITE]]) {
  if (!fs.existsSync(dir)) {
    console.error(`[gen-reference] ${label} does not exist: ${dir}`);
    process.exit(1);
  }
}

const LANGS = ['ko', 'en', 'ja'];

// Catalogue labels use the current runtime Korean normalization. Tooltips
// returned by GetTooltip keep their separately registered wording.
const normalizeKoreanLabel = readKoreanLabelNormalizer(ROOT);

// A label or tooltip in all three languages.
function triple(ko, en, ja) {
  return { ko: ko || '', en: en || '', ja: ja || '' };
}
const labelTriple = (ko, en, ja) => triple(normalizeKoreanLabel(ko), en, ja);
const hasText = (t) => Boolean(t && (t.ko || t.en || t.ja));

// ------------------------------------------------------------- text catalogue
// Read straight out of MingInspectorText.cs, so the labels printed here are the
// ones the editor compiles. No exported snapshot to keep in sync.
const { entries: CATALOGUE, skipped: catalogueSkipped } = readTextCatalogue(ROOT);
const UI_TEXT = readUiTextTriples(ROOT);
const ENUM_KEYS = new Map();
for (const name of fs.readdirSync(path.join(ROOT, 'Editor/InspectorUx')).filter((n) => /^MingInspectorText(?:\.[^.]+)?\.cs$/.test(n))) {
  const text = fs.readFileSync(path.join(ROOT, 'Editor/InspectorUx', name), 'utf8');
  for (const m of text.matchAll(/AddEnumKey\(keys,\s*"([^"]+)",\s*"([^"]+)"\)/g)) ENUM_KEYS.set(m[1], m[2]);
}

function catalogueLabel(key) {
  const r = key && (CATALOGUE.get(key) || CATALOGUE.get(key.replace(/\d\d$/, '')));
  if (!r) return null;
  const t = labelTriple(r.ko, r.en, r.ja);
  return hasText(t) ? t : null;
}
function catalogueTooltip(key) {
  const r = key && (CATALOGUE.get(key) || CATALOGUE.get(key.replace(/\d\d$/, '')));
  if (!r) return null;
  const t = triple(r.tooltip_ko, r.tooltip_en, r.tooltip_ja);
  return hasText(t) ? t : null;
}
function uiLabel(english) {
  const r = english && UI_TEXT.get(english);
  if (!r) return null;
  const t = labelTriple(r.ko, r.en, r.ja);
  return hasText(t) ? t : null;
}

// ------------------------------------------------------------- shader types
const shaderProps = readShaderProperties(path.join(ROOT, 'Shaders/MingToonBRP.shader'));
const furCardProps = readShaderProperties(path.join(ROOT, 'Shaders/MingToonFurCardsBRP.shader'));
const furShellProps = readShaderProperties(path.join(ROOT, 'Shaders/MingToonFurBRPCutout.shader'));
// Layered modules draw one row per layer from a base name plus a two-digit
// suffix ("_MatcapRotation" + "01"), so the base name has no declaration of its
// own. Layer 01 carries the type, range and default for the whole family.
function shaderProp(name) {
  name = name.replace(/\.[xyzw]$/, '');
  if (shaderProps.has(name)) return { decl: shaderProps.get(name) };
  if (shaderProps.has(name + '01')) return { decl: shaderProps.get(name + '01') };
  return null;
}

const HIDDEN_ATTRS = /^(HideInInspector|PerRendererData)$/;
const isHidden = (decl) => decl.attrs.some((a) => HIDDEN_ATTRS.test(a.split('(')[0].trim()));

// [Enum(UnityEngine.Rendering.X)] names a runtime enum instead of listing its
// members, so the members are spelled out here. Without this the Range column
// printed the type name and the Default column printed it again.
const UNITY_ENUMS = {
  'UnityEngine.Rendering.CompareFunction':
    ['Disabled', 'Never', 'Less', 'Equal', 'LessEqual', 'Greater', 'NotEqual', 'GreaterEqual', 'Always'],
  'UnityEngine.Rendering.StencilOp':
    ['Keep', 'Zero', 'Replace', 'IncrementSaturate', 'DecrementSaturate', 'Invert', 'IncrementWrap', 'DecrementWrap'],
  'UnityEngine.Rendering.CullMode': ['Off', 'Front', 'Back'],
  'UnityEngine.Rendering.BlendOp': ['Add', 'Subtract', 'ReverseSubtract', 'Min', 'Max'],
  'UnityEngine.Rendering.BlendMode':
    ['Zero', 'One', 'DstColor', 'SrcColor', 'OneMinusDstColor', 'SrcAlpha', 'OneMinusSrcColor',
     'DstAlpha', 'OneMinusDstAlpha', 'SrcAlphaSaturate', 'OneMinusSrcAlpha'],
};

function enumOptions(decl) {
  const m = decl.attrs.map((a) => a.match(/^(?:Keyword)?Enum\s*\(([^)]*)\)$/)).find(Boolean);
  if (!m) return null;
  const parts = m[1].split(',').map((s) => s.trim()).filter(Boolean);
  if (parts.length === 1 && UNITY_ENUMS[parts[0]]) {
    return UNITY_ENUMS[parts[0]].map((name, value) => ({ name, value }));
  }
  const opts = [];
  if (parts.length >= 2 && /^-?\d+(\.\d+)?$/.test(parts[1])) {
    for (let i = 0; i + 1 < parts.length; i += 2) opts.push({ name: parts[i], value: Number(parts[i + 1]) });
  } else {
    parts.forEach((n, i) => opts.push({ name: n, value: i }));
  }
  return opts;
}

const TOGGLE_ATTR = /^(Toggle|ToggleUI|ToggleOff|MingModuleToggle)\b/;

// The six form names, per locale.
const TYPE_WORDS = {
  toggle: { ko: '켜기/끄기', en: 'Toggle', ja: 'オン/オフ' },
  float: { ko: '실수', en: 'Float', ja: '実数' },
  int: { ko: '정수', en: 'Int', ja: '整数' },
  color: { ko: '색상', en: 'Color', ja: '色' },
  texture: { ko: '텍스처', en: 'Texture', ja: 'テクスチャ' },
  enum: { ko: '선택', en: 'Enum', ja: '選択' },
};
const WORD = {
  on: { ko: '켜짐', en: 'On', ja: 'オン' },
  off: { ko: '꺼짐', en: 'Off', ja: 'オフ' },
  none: { ko: '없음', en: 'None', ja: 'なし' },
  white: { ko: '흰색', en: 'White', ja: '白' },
  black: { ko: '검정', en: 'Black', ja: '黒' },
  fourValues: { ko: '네 값', en: 'Four values', ja: '4つの値' },
};

// Returns { kind, range, def } where each is a locale triple or a plain string.
function describeType(decl) {
  const attrs = decl.attrs.map((a) => a.trim());
  const type = decl.rawType;
  const opts = enumOptions(decl);
  const isToggle = attrs.some((a) => TOGGLE_ATTR.test(a));
  const isIntRange = attrs.some((a) => /^IntRange\b/.test(a));

  if (isToggle) {
    return { kind: TYPE_WORDS.toggle, range: '-', def: numberOr(decl.rawDefault) === 1 ? WORD.on : WORD.off };
  }
  if (opts) {
    const d = numberOr(decl.rawDefault);
    const hit = opts.find((o) => o.value === d);
    return {
      kind: TYPE_WORDS.enum,
      range: Object.fromEntries(LANGS.map((lang) => [lang, opts.map((o) =>
        pick(catalogueLabel(ENUM_KEYS.get(o.name)), lang) || o.name).join(' / ')])),
      def: hit ? catalogueLabel(ENUM_KEYS.get(hit.name)) || hit.name : String(decl.rawDefault),
    };
  }
  if (/^(2D|Cube|3D)$/.test(type)) return { kind: TYPE_WORDS.texture, range: '-', def: WORD.none };
  if (type === 'Color') return { kind: TYPE_WORDS.color, range: '-', def: colorText(decl.rawDefault) };
  if (type === 'Vector') return { kind: TYPE_WORDS.float, range: WORD.fourValues, def: vectorText(decl.rawDefault) };
  const rm = type.match(/^Range\s*\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)$/);
  if (rm) {
    return {
      kind: isIntRange ? TYPE_WORDS.int : TYPE_WORDS.float,
      range: `${trimNum(rm[1])} ~ ${trimNum(rm[2])}`,
      def: trimNum(decl.rawDefault),
    };
  }
  if (/^Int$/i.test(type)) return { kind: TYPE_WORDS.int, range: '-', def: trimNum(decl.rawDefault) };
  return { kind: TYPE_WORDS.float, range: '-', def: trimNum(decl.rawDefault) };
}

function numberOr(s) {
  const n = Number(String(s).trim());
  return Number.isFinite(n) ? n : NaN;
}
function trimNum(s) {
  const n = Number(String(s).trim());
  if (!Number.isFinite(n)) return String(s).trim();
  return String(Number(n.toFixed(4)));
}
function vectorText(s) {
  return String(s).replace(/[()]/g, '').split(',').map((x) => trimNum(x)).join(', ');
}
function colorText(s) {
  const nums = String(s).replace(/[()]/g, '').split(',').map((x) => Number(x));
  if (nums.length >= 3 && nums.slice(0, 3).every((v) => v === 1)) return WORD.white;
  if (nums.length >= 3 && nums.slice(0, 3).every((v) => v === 0)) return WORD.black;
  return vectorText(s);
}

// ------------------------------------------------- draw-site row extraction
const SRC = buildSource(ROOT);

const LOOKUP_CALLS = new Set(['Optional', 'Find', 'FindProperty', 'LayerName', 'Mathf', 'GUIContent']);

// The map/mask slot UI (channel source, remap, feather, mask UV, HSVG) is one
// shared control set drawn inside every texture slot, and the site documents it
// once on its own page.
const SHARED_SLOT_FILE = /(MingTextureModuleGUI|TexturePreview|TextureCards)/;
const sharedHelperCache = new Map();
function isSharedSlotHelper(name) {
  if (sharedHelperCache.has(name)) return sharedHelperCache.get(name);
  const defs = SRC.METHODS.get(name) || [];
  const shared = defs.length > 0 && defs.every((d) => SHARED_SLOT_FILE.test(path.basename(d.file)));
  sharedHelperCache.set(name, shared);
  return shared;
}

// Every call in `text`, including statically qualified ones. The name reported
// is the last segment, so MingInspectorText.GetLabel(...) reads as GetLabel.
const CALL_CACHE = new Map();
function callsIn(text) {
  if (CALL_CACHE.has(text)) return CALL_CACHE.get(text);
  const masked = maskLiteralsAndComments(text);
  const re = /(?<![A-Za-z0-9_])((?:[A-Za-z_][A-Za-z0-9_]*\s*\.\s*)*)([A-Za-z_][A-Za-z0-9_]*)\s*\(/g;
  const out = [];
  let m;
  while ((m = re.exec(masked)) !== null) {
    const open = m.index + m[0].length - 1;
    const parsed = parseArgs(text, open);
    if (!parsed) continue;
    out.push({ name: m[2], at: m.index, open, close: parsed.close, args: parsed.args });
  }
  if (CALL_CACHE.size < 4000) CALL_CACHE.set(text, out);
  return out;
}

function stringLiterals(text) {
  const out = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || ((c === '@' || c === '$') && text[i + 1] === '"')) {
      const end = scanString(text, i);
      if (end === -1) continue;
      out.push({ at: i, value: literalValue(text, i, end) });
      i = end - 1;
    }
  }
  return out;
}

// Every localized string this call passes, in argument order. A row drawer's
// first such string is the label and its second is the tooltip, whether they
// arrive inline, by catalogue key, or through a local declared just above.
function labelSources(callText, localStrings) {
  const found = [];
  for (const c of callsIn(callText)) {
    const a0 = c.args.length ? firstLiteral(c.args[0].raw) : null;
    if (a0 === null) continue;
    if (c.name === 'LocalLabel' && c.args.length === 3) {
      const en = firstLiteral(c.args[1].raw);
      const ja = firstLiteral(c.args[2].raw);
      found.push({ at: c.at, t: labelTriple(a0, en, ja) });
    } else if (c.name === 'LocalUiText') {
      const t = uiLabel(a0);
      if (t) found.push({ at: c.at, t });
    } else if (c.name === 'GetLabel') {
      const t = catalogueLabel(a0);
      if (t) found.push({ at: c.at, t, tip: catalogueTooltip(a0) });
    } else if (c.name === 'GetTooltip') {
      const t = catalogueTooltip(a0);
      if (t) found.push({ at: c.at, t });
    }
  }
  // Some drawers receive a catalogue key as a string parameter and resolve
  // it inside the helper (for example a height-vector component label).
  for (const s of stringLiterals(callText)) {
    if (/^(height\.gradient\.)/.test(s.value) && CATALOGUE.has(s.value))
      found.push({ at: s.at, t: catalogueLabel(s.value), tip: catalogueTooltip(s.value) });
  }
  if (localStrings && localStrings.size) {
    const masked = maskLiteralsAndComments(callText);
    const idRe = /(?<![A-Za-z0-9_.])([A-Za-z_][A-Za-z0-9_]*)(?!\s*[(.])/g;
    let m;
    while ((m = idRe.exec(masked)) !== null) {
      const hit = localStrings.get(m[1]);
      if (hit) found.push({ at: m.index, t: hit });
    }
  }
  return found.filter((f) => hasText(f.t)).sort((a, b) => a.at - b.at);
}

// Rows a single method body draws, in source order. Calls are visited innermost
// first and each claims the span it consumed, so a property named by an inner
// row call is never counted again by the wrapper around it.
function rowsInBody(body) {
  const calls = callsIn(body).slice().sort((a, b) => (a.close - a.open) - (b.close - b.open));

  // Some drawers look a property up into a local and pass the local to the row
  // call, so the row call itself never names the property.
  const locals = new Map();
  {
    const re = /MaterialProperty\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(?:Optional|Find|FindProperty)\s*\(\s*"(_[A-Za-z0-9_]+)"/g;
    let m;
    while ((m = re.exec(body)) !== null) if (!locals.has(m[1])) locals.set(m[1], m[2]);
  }
  // Labels are hoisted into locals the same way.
  const localStrings = new Map();
  {
    const re = /\b(?:string|var)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([A-Za-z_][A-Za-z0-9_.]*)\s*\(/g;
    let m;
    while ((m = re.exec(body)) !== null) {
      if (localStrings.has(m[1])) continue;
      const open = m.index + m[0].length - 1;
      const parsed = parseArgs(body, open);
      if (!parsed || !parsed.args.length) continue;
      const fn = m[2].split('.').pop();
      const a0 = firstLiteral(parsed.args[0].raw);
      if (a0 === null) continue;
      let t = null;
      if (fn === 'LocalLabel' && parsed.args.length === 3) {
        t = labelTriple(a0, firstLiteral(parsed.args[1].raw), firstLiteral(parsed.args[2].raw));
      } else if (fn === 'LocalUiText') t = uiLabel(a0);
      else if (fn === 'GetLabel') t = catalogueLabel(a0);
      if (hasText(t)) localStrings.set(m[1], t);
    }
  }

  const claimed = [];
  const rows = [];
  for (const call of calls) {
    if (LOOKUP_CALLS.has(call.name)) continue;
    const text = body.slice(call.open, call.close + 1);
    const src = labelSources(text, localStrings);
    if (!/^Draw/.test(call.name) && src.length === 0) continue;

    const named = stringLiterals(text).filter((s) => /^_[A-Z][A-Za-z0-9_]*$/.test(s.value));
    if (locals.size) {
      const masked = maskLiteralsAndComments(text);
      const idRe = /(?<![A-Za-z0-9_.])([A-Za-z_][A-Za-z0-9_]*)(?!\s*\()/g;
      let m;
      while ((m = idRe.exec(masked)) !== null) {
        const hit = locals.get(m[1]);
        if (hit) named.push({ at: m.index, value: hit });
      }
      named.sort((a, b) => a.at - b.at);
    }
    const props = named
      .filter((s) => shaderProp(s.value))
      .filter((s) => !claimed.some((r) => call.open + s.at >= r.open && call.open + s.at <= r.close));
    if (props.length === 0) continue;

    const single = props.length === 1;
    // A call drawing several properties pairs its strings with them position by
    // position only when the counts line up; otherwise the strings belong to
    // something else and guessing an index puts the wrong label on the row.
    const paired = single || src.length === props.length;
    const seenHere = new Set();
    for (let i = 0; i < props.length; i++) {
      const p = props[i];
      if (seenHere.has(p.value)) continue;
      seenHere.add(p.value);
      const head = single ? src[0] : (paired ? src[i] : null);
      const label = (head && head.t) || catalogueLabel('prop.' + p.value);
      const tooltip =
        (single && src[1] && src[1].t) ||
        (head && head.tip) ||
        catalogueTooltip('prop.' + p.value) ||
        null;
      if (!hasText(label)) continue;
      rows.push({ prop: p.value, label, tooltip, at: call.open + p.at });
    }
    claimed.push({ open: call.open, close: call.close });
  }
  rows.sort((a, b) => a.at - b.at);
  return rows;
}

// Collects a section's rows by walking its drawer and every helper it calls.
// Rows, group headings and helper calls share one source-ordered stream, so a
// helper's rows land where the call to it sits and the table stays in screen
// order.
function sectionRows(callText, maxDepth = 6) {
  const rows = [];
  const seen = new Set();
  const seenProps = new Set();
  let currentGroup = null;

  function visit(body, depth) {
    const events = rowsInBody(body).map((r) => ({ at: r.at, row: r }));
    for (const c of callsIn(body)) {
      if (c.name !== 'DrawGroupLabel') continue;
      const src = labelSources(body.slice(c.open, c.close + 1));
      if (src.length) events.push({ at: c.at, group: src[0].t });
    }
    if (depth < maxDepth) {
      for (const c of callsIn(body)) {
        const n = c.name;
        if (seen.has(n) || LOOKUP_CALLS.has(n)) continue;
        if (/^Draw(Master|Simple)Section$|^DrawWorkflowGroupHeader$|^DrawFullInspector$|^DrawSimpleInspector$|^DrawModuleBody$|^DrawModuleLayerBody$/.test(n)) continue;
        if (isSharedSlotHelper(n)) continue;
        if (!SRC.methodBody(n)) continue;
        events.push({ at: c.at, helper: n });
      }
    }
    events.sort((a, b) => a.at - b.at);
    for (const ev of events) {
      if (ev.group) { currentGroup = ev.group; continue; }
      if (ev.row) {
        if (seenProps.has(ev.row.prop)) continue;
        seenProps.add(ev.row.prop);
        ev.row.group = currentGroup;
        rows.push(ev.row);
        continue;
      }
      if (seen.has(ev.helper)) continue;
      seen.add(ev.helper);
      const outer = currentGroup;
      visit(SRC.methodBody(ev.helper), depth + 1);
      currentGroup = outer;
    }
  }

  visit(callText, 0);
  return rows;
}

// ------------------------------------------------------- inspector order
const UX = path.join(ROOT, 'Editor/InspectorUx/MingToonShaderGUI.InspectorUx.cs');

// GetSectionTextKey remaps a section key onto its catalogue key ("rim" is drawn
// under section.depth_rim), so read the switch instead of assuming the prefix.
const sectionTextKey = (() => {
  const map = new Map();
  const def = (SRC.METHODS.get('GetSectionTextKey') || [])[0];
  if (def) {
    const text = SRC.src(def.file).slice(def.start, def.end);
    const re = /case\s+"([^"]+)"\s*:\s*return\s+"([^"]+)"\s*;/g;
    let m;
    while ((m = re.exec(text)) !== null) map.set(m[1], m[2]);
  }
  return (key) => map.get(key) || `section.${key}`;
})();

function readOrder() {
  const order = [];
  const visitedHelpers = new Set();
  function walk(file, start, end, depth) {
    const text = SRC.src(file);
    const masked = maskLiteralsAndComments(text);
    const region = masked.slice(start, end);
    const events = [];
    const re = /(?<![A-Za-z0-9_.])(DrawWorkflowGroupHeader|DrawMasterSection|DrawSimpleSection|DrawFullSwitchModule|Draw[A-Za-z0-9_]*WorkflowSections?)\s*\(/g;
    let m;
    while ((m = re.exec(region)) !== null) events.push({ at: start + m.index, name: m[1] });
    for (const ev of events) {
      const open = masked.indexOf('(', ev.at);
      const parsed = parseArgs(text, open);
      if (!parsed) continue;
      const a = parsed.args;
      if (ev.name === 'DrawWorkflowGroupHeader') continue;
      if (['DrawMasterSection', 'DrawSimpleSection', 'DrawFullSwitchModule'].includes(ev.name)) {
        const key = firstLiteral(a[0].raw);
        if (!key || order.some((o) => o.key === key)) continue;
        const master = ev.name === 'DrawFullSwitchModule' && key === 'all_effects' ? '_AllEffectsEnabled'
          : ev.name === 'DrawMasterSection' && a[5] ? firstLiteral(a[5].raw) : null;
        const countProp = ev.name === 'DrawMasterSection' && a[6] ? firstLiteral(a[6].raw) : null;
        order.push({
          key,
          textKey: sectionTextKey(key),
          master,
          countProp,
          callText: text.slice(open, parsed.close + 1),
          source: `${path.relative(ROOT, file).replaceAll('\\', '/')}:${text.slice(0, ev.at).split('\n').length}`,
        });
        continue;
      }
      if (depth < 4 && !visitedHelpers.has(ev.name)) {
        visitedHelpers.add(ev.name);
        for (const def of SRC.METHODS.get(ev.name) || []) walk(def.file, def.start, def.end, depth + 1);
      }
    }
  }
  const full = (SRC.METHODS.get('DrawFullInspector') || []).find((d) => d.file === UX);
  if (!full) throw new Error('DrawFullInspector not found');
  // Since 0.1.12 Full is driven by GroupTable and DrawFullModule. Read the
  // dispatcher's section calls, then retain only the modules the live layout
  // actually places. A registered but unplaced module is not a top-level tab.
  const dispatcher = (SRC.METHODS.get('DrawFullModule') || []).find((d) => d.file === UX);
  if (dispatcher) {
    walk(UX, dispatcher.start, dispatcher.end, 0);
    const layoutFile = path.join(ROOT, 'Editor/InspectorUx/MingFullInspectorLayout.cs');
    const layout = SRC.src(layoutFile);
    const constants = new Map([...layout.matchAll(/const string (\w+)\s*=\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));
    const groupRegion = layout.slice(layout.indexOf('GroupTable ='), layout.indexOf('DepthDependentTable ='));
    const keys = [];
    for (const m of groupRegion.matchAll(/Modules\s*=\s*new\[\]\s*\{([^}]+)\}/g)) {
      for (const part of m[1].split(',')) {
        const value = firstLiteral(part) || constants.get(part.trim());
        if (value) keys.push(value);
      }
    }
    const byKey = new Map(order.map((s) => [s.key, s]));
    return keys.filter((k) => byKey.has(k) && k !== 'technical').map((k) => byKey.get(k));
  }
  walk(UX, full.start, full.end, 0);
  return order;
}

const sourceLocation = (file, text, at) =>
  `${path.relative(ROOT, file).replaceAll('\\', '/')}:${text.slice(0, at).split('\n').length}`;

// Read the same row registries as DrawModuleBody. The properties list gives
// ownership and environment gates even when a drawer consumes row.Properties
// or is passed as a delegate rather than called by name.
function readBodyTables() {
  const tables = new Map();
  for (const file of SRC.files.filter((f) => /^MingFullModuleBody(?:\.[^.]+)?\.cs$/.test(path.basename(f)))) {
    const text = SRC.src(file), masked = maskLiteralsAndComments(text);
    const re = /table\s*\[\s*"([^"]+)"\s*\]\s*=\s*new\[\]\s*\{/g;
    let m;
    while ((m = re.exec(text))) {
      const open = text.indexOf('{', m.index), start = open + 1;
      let depth = 1, end = start;
      while (end < masked.length && depth) {
        if (masked[end] === '{') depth++;
        if (masked[end] === '}') depth--;
        end++;
      }
      const body = text.slice(start, end - 1), rows = [];
      let claimedTo = -1;
      for (const c of callsIn(body)) {
        if (!['R', 'G', 'D', 'Gated'].includes(c.name) || c.at < claimedTo) continue;
        claimedTo = c.close + 1;
        const outer = c;
        const inner = c.name === 'Gated'
          ? callsIn(c.args[1].raw).find((x) => ['R', 'G', 'D'].includes(x.name)) : c;
        if (!inner) continue;
        const a = inner.args, offset = inner.name === 'G' ? 1 : 0;
        const id = firstLiteral(a[offset].raw);
        const propStart = inner.name === 'D' ? 1 : offset + 2;
        const props = a.slice(propStart).map((x) => firstLiteral(x.raw)).filter(Boolean);
        const gateRaw = outer.name === 'Gated' ? outer.args[0].raw.trim() : null;
        const gate = gateRaw && (firstLiteral(gateRaw) || ({ GateMlc: 'mlc', GateLightVolumes: 'light_volumes', GateUnifiedShadowOff: 'unified_shadow_off' })[gateRaw] || gateRaw);
        rows.push({ id, props, gate, group: inner.name === 'G' ? firstLiteral(a[0].raw) : null,
          role: inner.name === 'D' ? 'Detail' : a[offset + 1].raw.trim().split('.').pop(),
          source: sourceLocation(file, text, start + c.at) });
      }
      tables.set(m[1], rows);
    }
  }
  // The NMS partial prepends a child module inside Normal and appends two
  // per-layer influences. Read its rows.Add expressions, not copied UI names.
  const file = path.join(ROOT, 'Editor/InspectorUx/MingFullModuleBody.NormalMapShadow.cs');
  if (fs.existsSync(file)) {
    const text = SRC.src(file);
    for (const c of callsIn(text).filter((x) => x.name === 'R')) {
      const id = firstLiteral(c.args[0].raw);
      if (!['normal_map_shadow_settings', 'normal_shadow_influence'].includes(id)) continue;
      const row = { id, props: c.args.slice(2).map((a) => firstLiteral(a.raw)).filter(Boolean),
        gate: id === 'normal_shadow_influence' ? '_NormalMapShadowEnabled' : null,
        group: null, role: 'Response', source: sourceLocation(file, text, c.at) };
      const key = id === 'normal_shadow_influence' ? 'normal_layers.layer' : 'normal_layers';
      const rows = tables.get(key) || [];
      if (id === 'normal_shadow_influence') rows.push(row); else rows.unshift(row);
      tables.set(key, rows);
    }
  }
  return tables;
}
const BODY_TABLES = readBodyTables();

const PURPOSE_SECTIONS = (() => {
  const sections = new Map();
  for (const file of SRC.files.filter((f) => /^MingFullBodySections\.[^.]+\.cs$/.test(path.basename(f)))) {
    const text = SRC.src(file);
    const assignments = [...text.matchAll(/table\["([^"]+)"\]\s*=\s*new\[\]/g)];
    assignments.forEach((m, i) => {
      const body = text.slice(m.index, assignments[i + 1]?.index || text.length);
      sections.set(m[1], callsIn(body).filter((c) => c.name === 'Section').map((c) => ({
        key: firstLiteral(c.args[0].raw),
        label: labelTriple(...c.args.slice(1, 4).map((a) => firstLiteral(a.raw))),
        rows: stringLiterals(c.args[5]?.raw || '').map((s) => s.value),
        alwaysRows: c.args.slice(6).flatMap((a) => stringLiterals(a.raw).map((s) => s.value)),
        alwaysVisible: c.args[4]?.raw.trim() === 'true', source: sourceLocation(file, text, m.index + c.at),
      })));
    });
  }
  const exposedFile = path.join(ROOT, 'Editor/InspectorUx/MingFullBodySections.cs');
  const exposedBody = SRC.src(exposedFile).match(/ExposedMaskRows\s*=\s*\{([\s\S]*?)\}/)?.[1] || '';
  const exposed = new Set(stringLiterals(exposedBody).map((s) => s.value));
  for (const list of sections.values()) for (const section of list) {
    section.alwaysRows = [...new Set([...section.alwaysRows, ...section.rows.filter((id) => exposed.has(id))])];
    if (section.alwaysRows.length === section.rows.length) section.alwaysVisible = true;
  }
  return sections;
})();

const PROPERTY_OWNERS = new Map();
for (const [key, rows] of BODY_TABLES) for (const row of rows) for (const prop of row.props)
  PROPERTY_OWNERS.set(prop.replaceAll('##', '01'), key.replace(/\.layer$/, ''));

const canonicalProp = (prop) => !shaderProps.has(prop) && shaderProps.has(prop + '01') ? prop + '01' : prop;

const MASK_TOGGLES = (() => {
  const file = path.join(ROOT, 'Editor/InspectorUx/MingMaskToggleCatalog.cs');
  const text = SRC.src(file), map = new Map();
  const fixed = text.match(/foreach \(string texture in new\[\]\s*\{([\s\S]*?)\}/)?.[1] || '';
  for (const s of stringLiterals(fixed)) map.set(s.value, s.value + 'Enabled');
  for (const m of text.matchAll(/result\.Add\("([^"]+)",\s*"([^"]+)"\)/g)) map.set(m[1], m[2]);
  const families = text.match(/foreach \(string family in new\[\]\s*\{([^}]+)\}/)?.[1] || '';
  for (const s of stringLiterals(families)) map.set(s.value + 'Mask01', s.value + 'MaskEnabled01');
  return { map, source: sourceLocation(file, text, text.indexOf('private static Dictionary')) };
})();

function drawPropertyLocation(prop) {
  const needle = `"${prop}"`;
  for (const file of SRC.files.filter((f) => /^MingToonShaderGUI.*\.cs$/.test(path.basename(f)))) {
    const text = SRC.src(file), at = text.indexOf(needle);
    if (at !== -1) return sourceLocation(file, text, at);
  }
  return null;
}

const DRAWER_CASES = new Map();
for (const [name, defs] of SRC.METHODS) {
  if (!/BodyRow$/.test(name)) continue;
  for (const def of defs) {
    const fullText = SRC.src(def.file), body = fullText.slice(def.start, def.end);
    const cases = [...body.matchAll(/case\s+"([^"]+)"\s*:/g)];
    for (let i = 0; i < cases.length; i++) {
      const from = cases[i].index + cases[i][0].length;
      let j = i + 1;
      while (j < cases.length && !maskLiteralsAndComments(body.slice(from, cases[j].index)).trim()) j++;
      const to = j < cases.length ? cases[j].index : body.indexOf('default:', from) > -1 ? body.indexOf('default:', from) : body.length;
      if (!DRAWER_CASES.has(cases[i][1])) DRAWER_CASES.set(cases[i][1], {
        body: body.slice(from, to), source: sourceLocation(def.file, fullText, def.start + from) });
    }
  }
}

const SIMPLE_NAMES = (() => {
  const names = new Map();
  const file = path.join(ROOT, 'Editor/InspectorUx/MingSimpleInspectorLayout.cs');
  for (const c of callsIn(SRC.src(file))) {
    if (c.name !== 'Module' || c.args.length < 4) continue;
    const easy = firstLiteral(c.args[1].raw), master = firstLiteral(c.args[3].raw);
    if (easy && master && !names.has(master)) names.set(master, catalogueLabel(easy));
  }
  return names;
})();

function tableRows(key) {
  const rows = [];
  for (const tableKey of [key, `${key}.layer`]) {
    const registryRows = (BODY_TABLES.get(tableKey) || []).flatMap((r) => r.id === 'normal_map_shadow_settings'
      ? [{ ...r, props: ['_NormalMapShadowEnabled'] }, ...(BODY_TABLES.get('normal_map_shadow') || [])] : [r]);
    for (const r of registryRows) {
      let props = r.props.map((p) => p.replaceAll('##', '01'));
      // These two input rows deliberately use the shared slot drawer rather
      // than a literal properties list. Layer 01 is the representative row.
      if (tableKey === 'normal_layers.layer' && r.id === 'normal_map') props = ['_BumpMap', '_BumpScale'];
      if (tableKey === 'normal_layers.layer' && r.id === 'normal_mask') props = ['_NormalMask01'];
      const drawer = DRAWER_CASES.get(r.id);
      const drawn = drawer ? sectionRows(drawer.body).map((x) => ({ ...x, prop: canonicalProp(x.prop) })) : [];
      if (!props.length) props = drawn.map((x) => x.prop);
      const direct = new Map(drawn.map((x) => [x.prop, x]));
      if (drawer) {
        for (const c of callsIn(drawer.body).filter((c) => c.name === 'DrawCharacterHeightComponent')) {
          const prop = firstLiteral(c.args[1].raw.match(/Optional\(([\s\S]*)/)?.[1] || '');
          const component = Number(c.args[2].raw), textKey = firstLiteral(c.args[3].raw);
          const decl = shaderProp(prop)?.decl;
          if (!decl) continue;
          rows.push({ prop: `${prop}.${'xyzw'[component]}`, label: catalogueLabel(textKey), tooltip: catalogueTooltip(textKey),
            source: drawer.source, rowId: r.id, gate: r.gate, role: r.role, tableKey,
            typeOverride: { kind: TYPE_WORDS.float, range: `${Number(c.args[4].raw.replace(/f$/, ''))} ~ ${Number(c.args[5].raw.replace(/f$/, ''))}`,
              def: vectorText(decl.rawDefault).split(', ')[component] }, group: null });
          props = props.filter((p) => p !== prop);
        }
      }
      for (const prop of props) {
        const label = catalogueLabel('prop.' + prop)
          || (prop === '_StackTexture01' ? uiLabel('Layer Texture')
            : /_(Normal|Stack|Matcap)Mask01$/.test(prop) ? catalogueLabel('texture_module.mask.map') : null);
        const purpose = (PURPOSE_SECTIONS.get(key) || []).find((s) => s.rows.includes(r.id));
        rows.push({ prop, label: direct.get(prop)?.label || label, tooltip: direct.get(prop)?.tooltip || catalogueTooltip('prop.' + prop), group: null,
          rowId: r.id, gate: r.gate, role: r.role, source: r.source, tableKey,
          purposeKey: purpose?.key || null, purposeLabel: purpose?.label || null });
        const maskToggle = MASK_TOGGLES.map.get(prop);
        if (maskToggle && shaderProp(maskToggle)) rows.push({ prop: maskToggle,
          label: catalogueLabel('prop.' + maskToggle) || label,
          tooltip: catalogueTooltip('prop.' + maskToggle), source: MASK_TOGGLES.source,
          rowId: r.id, gate: r.gate, role: r.role, tableKey,
          purposeKey: purpose?.key || null, purposeLabel: purpose?.label || null, group: null });
      }
    }
  }
  return rows;
}

// -------------------------------------------------------------- page layout
const PAGES = [
  { file: 'reference/basics.md', sections: ['surface', 'surface_rendering', 'surface_alpha', 'stencil', 'rendering', 'technical', 'all_effects', 'render_disable'] },
  { file: 'reference/light-and-shadow.md', sections: ['master_adjust', 'lighting', 'shadow_color_hub', 'form_shadow', 'cast_shadow', 'shadow_pattern'] },
  { file: 'reference/rim.md', sections: ['rim_shade', 'fresnel_rim', 'edge_rim', 'front_light', 'backlight', 'shadow_reflection'] },
  { file: 'reference/depth-effects.md', sections: ['depth', 'rim', 'depth_shadow', 'ssao', 'inner_outline', 'translucency'] },
  { file: 'reference/detail-maps.md', sections: ['stack', 'normal_layers', 'matcap_layers', 'pbr', 'reflection', 'toon_specular', 'emission', 'occlusion', 'glitter'] },
  { file: 'reference/character.md', sections: ['face', 'character_height'] },
  { file: 'reference/outline.md', sections: ['normal_outline'] },
  { file: 'reference/fur.md', sections: ['fur'] },
];

// Layered modules repeat one row set per layer. The table lists the set once.
const LAYERED = {
  stack: { count: 10, noun: { ko: '표면 레이어', en: 'surface layers', ja: 'サーフェスレイヤー' } },
  normal_layers: { count: 5, noun: { ko: '노멀 레이어', en: 'normal layers', ja: 'ノーマルレイヤー' } },
  matcap_layers: { count: 5, noun: { ko: '매트캡 레이어', en: 'matcap layers', ja: 'マットキャップレイヤー' } },
};
const layeredNote = {
  ko: (n, c) => `${n}는 최대 ${c}장입니다. 레이어를 늘리면 아래 항목이 장마다 같은 모양으로 반복됩니다.`,
  en: (n, c) => `Up to ${c} ${n}. Adding a layer repeats the fields below once per layer.`,
  ja: (n, c) => `${n}は最大${c}枚です。レイヤーを増やすと、下の項目が1枚ごとに同じ形で繰り返されます。`,
};

const HEADERS = {
  ko: '| 인스펙터 라벨 | 형식 | 범위 | 기본값 | 하는 일 |',
  en: '| Inspector label | Type | Range | Default | What it does |',
  ja: '| インスペクターのラベル | 形式 | 範囲 | 既定値 | 役割 |',
};

const DOCS_DIR = {
  ko: path.join(SITE, 'docs'),
  en: path.join(SITE, 'i18n/en/docusaurus-plugin-content-docs/current'),
  ja: path.join(SITE, 'i18n/ja/docusaurus-plugin-content-docs/current'),
};

// ------------------------------------------------------------------ writing
function cell(s) {
  return String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\s+/g, ' ').replace(/</g, '&lt;').trim();
}
const pick = (v, lang) => (v && typeof v === 'object' ? (v[lang] || v.en || v.ko || '') : v);

// A sentence that only restates the range and the default says nothing the
// Range / Default columns do not, so it is skipped for the next sentence.
const BOILER = {
  ko: /범위|기본값|꺼짐|켜짐|없음|입니다|이다|도|[은는이가]/g,
  en: /range|default|none|\bon\b|\boff\b|is|the|deg|px/gi,
  ja: /範囲|既定値|デフォルト|オン|オフ|なし|です|度|px|[はがをにでとのも]/g,
};
function isBoilerplate(s, lang) {
  const left = s.replace(BOILER[lang], '').replace(/[-~\d.,、。·・\s()%mM]/g, '');
  return left.length === 0;
}

// Preserve labels and tooltip wording exactly as registered by the product.
const loc = (v, lang) => pick(v, lang);

// Sentence enders: "...다." and "." need whitespace or end after them, "。" does
// not, because Japanese does not space its sentences.
const SENTENCE_RE = /[\s\S]*?(?:。|(?:다\.|\.)(?=\s|$))/g;
const BREAKERS = [' ', ',', '·', '、', '・', '。', '.'];
// English spends more characters on the same sentence than Korean or Japanese,
// so it gets a wider cell before anything is cut.
const LIMIT = { ko: 60, en: 80, ja: 60 };
const MIN_KEEP = 20;

// "What it does" is the tooltip's first informative sentence. It is kept whole
// up to LIMIT characters; past that it is cut at the last breaker before the
// limit and marked with an ellipsis, never inside a word.
// The rule this replaced cut every cell at 40 characters and appended nothing,
// so any sentence longer than that lost its ending silently. LEGACY_LIMIT is
// kept only to count how many cells that was.
const LEGACY_LIMIT = 40;

function summarize(tooltip, lang, onHardCut, onLegacyCut, onOverLong) {
  const raw = tooltip && loc(tooltip, lang);
  if (!raw) return '-';
  const flat = String(raw).replace(/\s+/g, ' ').trim();

  const sentences = [];
  {
    SENTENCE_RE.lastIndex = 0;
    let m, last = 0;
    while ((m = SENTENCE_RE.exec(flat)) !== null) { sentences.push(m[0]); last = SENTENCE_RE.lastIndex; }
    if (last < flat.length) sentences.push(flat.slice(last));
  }
  let s = '';
  for (const part of sentences) {
    const cand = part.replace(/[.。]+$/, '').trim();
    if (!cand || isBoilerplate(cand, lang)) continue;
    s = cand;
    break;
  }
  if (!s) return '-';
  s = s.replace(/[,、·・\s]+$/, '');
  if (s.length > LEGACY_LIMIT && onLegacyCut) onLegacyCut(s);
  const limit = LIMIT[lang];
  if (s.length <= limit) return s;

  let cut = -1;
  for (const b of BREAKERS) {
    const i = s.lastIndexOf(b, limit);
    if (i > cut) cut = i;
  }
  if (cut < MIN_KEEP) {
    // Nothing to cut at inside the limit. Japanese runs whole clauses without
    // a space or a comma, so cutting at the limit would land inside a word.
    // Take the first breaker past the limit instead; if the sentence has none
    // at all, keep it whole and let the cell be long.
    let after = -1;
    for (const b of BREAKERS) {
      const i = s.indexOf(b, limit);
      if (i !== -1 && (after === -1 || i < after)) after = i;
    }
    if (after === -1) {
      if (onOverLong) onOverLong(s);
      return s;
    }
    cut = after;
  }
  const kept = s.slice(0, cut).replace(/[,、·・\s]+$/, '');
  // Post-condition: the cut lands on a breaker, never inside a word.
  if (!BREAKERS.includes(s[cut]) && onHardCut) onHardCut(`${kept} ][ ${s.slice(cut, cut + 10)}`);
  return kept + '…';
}

// Docusaurus slug for a heading. The anchor is always built from the Korean
// label so the three locales share one anchor string.
function anchor(label) {
  return label
    .toLowerCase()
    .replace(/[()[\]{}.,:;!?'"`/\\]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// The parts of a page that are not generated: everything before the first
// section heading, and the trailing section that has no {#anchor} (the related
// pages list). Both belong to whoever wrote the page in that language.
function pageShell(abs) {
  if (!fs.existsSync(abs)) return null;
  const lines = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const firstSection = lines.findIndex((l) => /^## /.test(l));
  if (firstSection === -1) return null;
  let tailStart = lines.findIndex((l, i) => i >= firstSection && /^## /.test(l) && !l.includes('{#'));
  if (tailStart === -1) tailStart = lines.length;
  return {
    head: lines.slice(0, firstSection).join('\n').trimEnd(),
    tail: lines.slice(tailStart).join('\n').trim(),
    anchors: lines.slice(firstSection, tailStart).filter((l) => /^## /.test(l))
      .flatMap((l) => [...l.matchAll(/\{#([^}]+)\}/g)].map((m) => m[1])),
  };
}

// Existing Korean ids are a public link contract, independent of current UI
// wording. Keep the old ids for renamed sections and add aliases for merged
// shadow controls instead of deleting incoming links.
const LEGACY_ANCHORS = {
  surface: '기본-표면', surface_rendering: '표면-렌더링', surface_alpha: '알파와-컷아웃', stencil: '스텐실-설정',
  master_adjust: '마스터-조정', lighting: '라이팅', form_shadow: '형태-그림자', cast_shadow: '그림자-투영',
  shadow_color_hub: '그림자-컬러-종합',
  shadow_pattern: '그림자-패턴-스크린톤', rim_shade: '림-셰이드', fresnel_rim: '림-라이트',
  front_light: '프런트-라이트', edge_rim: '엣지-림', backlight: '백라이트', shadow_reflection: '그림자-내부-반사',
  depth: '깊이-효과-마스터', rim: '뎁스-림라이트', depth_shadow: '뎁스-그림자', ssao: 'ssao-화면-공간-차폐',
  inner_outline: '이너-아웃라인', translucency: 'sssss-실험적', stack: '추가-텍스처-최대-10장',
  normal_layers: '노말맵-최대-5장', matcap_layers: '매트캡-최대-5장', pbr: 'pbr-표면', reflection: '반사',
  toon_specular: '툰-스페큘러', emission: '이미션', occlusion: '오클루전', glitter: '글리터',
  face: '페이스헤어-셰이딩', character_height: '캐릭터-높이-그라데이션', normal_outline: '노멀-아웃라인',
  fur: '털-퍼',
};

function sectionTitle(sec, lang) {
  const full = pick(sec.label, lang), simple = pick(sec.simple, lang);
  return simple && simple !== full ? `${simple} (${full})` : full;
}

const GATE_NOTES = {
  mlc: triple('Ming Light Controller를 설치했을 때 표시됩니다.', 'Shown when Ming Light Controller is installed.', 'Ming Light Controllerをインストールすると表示されます。'),
  light_volumes: triple('BRP 또는 URP 재질에서 표시됩니다.', 'Shown for BRP or URP materials.', 'BRPまたはURPマテリアルで表示されます。'),
  unified_shadow_off: triple('통합 그림자 사용을 껐을 때 표시됩니다.', 'Shown while Unified Shadow is off.', '統合シャドウがオフの場合に表示されます。'),
};

function rowCondition(gate, lang) {
  if (!gate) return '';
  const note = GATE_NOTES[gate] || (gate.startsWith('_') && catalogueLabel('prop.' + gate)
    ? triple(`${catalogueLabel('prop.' + gate).ko}: 켜졌을 때 표시됩니다.`,
      `Shown when ${catalogueLabel('prop.' + gate).en} is on.`,
      `${catalogueLabel('prop.' + gate).ja}をオンにすると表示されます。`) : null);
  return note ? `${{ ko: '표시 조건: ', en: 'Visibility: ', ja: '表示条件：' }[lang]}${pick(note, lang)}` : '';
}


function collectFurRows(secSource) {
  const furFile = 'Editor/InspectorUx/MingToonShaderGUI.Fur.cs';
  const furText = SRC.src(path.join(ROOT, furFile));
  const lineOf = (needle) => {
    const idx = furText.indexOf(needle);
    return idx >= 0 ? `${furFile}:${furText.slice(0, idx).split('\n').length}` : secSource;
  };
  const enumType = (keys, defKey) => ({
    kind: TYPE_WORDS.enum,
    range: Object.fromEntries(LANGS.map((l) => [l, keys.map((k) => pick(catalogueLabel(k), l)).join(' / ')])),
    def: catalogueLabel(defKey),
  });
  const cardLabel = triple('입체 털 (카드 코트)', '3D Card Coat Fur', '立体ファー（カードコート）');
  const shellLabel = triple('쉘 털 (실시간 셰이더)', 'Shell Fur (Real-Time Shader)', 'シェルファー（リアルタイムシェーダー）');
  const makeRow = (purposeKey, purposeLabel, prop, key, propsMap, typeOverride, needle) => ({
    prop,
    label: catalogueLabel(key),
    tooltip: catalogueTooltip(key),
    group: null,
    purposeKey,
    purposeLabel,
    source: lineOf(needle || prop),
    typeOverride: typeOverride || (propsMap && propsMap.has(prop) ? describeType(propsMap.get(prop)) : null),
  });

  const rows = [
    // Card Coat (DrawFurBody)
    makeRow('card_coat', cardLabel, '_FurBakeLength', 'fur.length', furCardProps, {
      kind: TYPE_WORDS.float,
      range: { ko: '룩 기본값 × 0.4 ~ 2.2 cm (고급 × 0.1 ~ 5)', en: '0.4× ~ 2.2× look default cm (Advanced 0.1× ~ 5×)', ja: 'ルック基準 × 0.4 ~ 2.2 cm (詳細 × 0.1 ~ 5)' },
      def: { ko: '룩 기본값', en: 'Look default', ja: 'ルック既定値' },
    }, 'case "fur_length"'),
    makeRow('card_coat', cardLabel, '_FurBakeDensity', 'fur.density', furCardProps, {
      kind: TYPE_WORDS.float,
      range: { ko: '0.45 ~ 1.6 (고급 0.15 ~ 3)', en: '0.45 ~ 1.6 (Advanced 0.15 ~ 3)', ja: '0.45 ~ 1.6 (詳細 0.15 ~ 3)' },
      def: '1',
    }, 'case "fur_density"'),
    makeRow('card_coat', cardLabel, '_FurBakeThick', 'fur.thickness', furCardProps, {
      kind: TYPE_WORDS.float,
      range: { ko: '0.7 ~ 1.6 (고급 0.4 ~ 2.5)', en: '0.7 ~ 1.6 (Advanced 0.4 ~ 2.5)', ja: '0.7 ~ 1.6 (詳細 0.4 ~ 2.5)' },
      def: '1',
    }, '_FurBakeThick'),
    makeRow('card_coat', cardLabel, '_FurLengthMask', 'fur.length_mask', furCardProps, null, 'DrawFurLengthMaskRow'),
    makeRow('card_coat', cardLabel, '_FurToonShapeA', 'fur.shape', furCardProps,
      enumType(['fur.shape.round', 'fur.shape.spiky', 'fur.shape.flame', 'fur.shape.stubby', 'fur.shape.pompom'], 'fur.shape.round'), 'DrawFurShapeRow'),
    makeRow('card_coat', cardLabel, '_FurToonShapeRatio', 'fur.shape_mix', furCardProps, null, '_FurToonShapeRatio'),
    makeRow('card_coat', cardLabel, '_FurShadeFollow', 'fur.shade_follow', furCardProps, null, '_FurShadeFollow'),
    makeRow('card_coat', cardLabel, '_FurAO', 'fur.root_dark', furCardProps, null, '_FurAO'),
    makeRow('card_coat', cardLabel, '_FurVariation', 'fur.variation', furCardProps, null, '_FurVariation'),
    makeRow('card_coat', cardLabel, '_FurGradientOn', 'fur.gradient', furCardProps, null, 'DrawFurGradientRows'),
    makeRow('card_coat', cardLabel, '_FurGradStrength', 'fur.gradient_amount', furCardProps, null, '_FurGradStrength'),
    makeRow('card_coat', cardLabel, '_FurRootDark', 'fur.root_level', furCardProps, null, '_FurRootDark'),
    makeRow('card_coat', cardLabel, '_FurSheen', 'fur.sheen', furCardProps, null, '_FurSheen'),
    makeRow('card_coat', cardLabel, '_FurTipDitherStrength', 'fur.soft_tip', furCardProps, null, 'DrawFurSoftTipRow'),
    makeRow('card_coat', cardLabel, '_FurQuality', 'fur.quality', furCardProps,
      enumType(['fur.quality.high', 'fur.quality.medium', 'fur.quality.low'], 'fur.quality.high'), 'DrawFurQualityRow'),

    // Shell Fur (DrawShellFurBody)
    makeRow('shell', shellLabel, '_FurVector.w', 'fur.shell.length', furShellProps, {
      kind: TYPE_WORDS.float,
      range: '0 ~ 30',
      def: '1',
    }, 'DrawShellLengthRow'),
    makeRow('shell', shellLabel, '_FurLayerNum', 'fur.shell.layers', furShellProps,
      enumType(['fur.shell.layers.1', 'fur.shell.layers.2', 'fur.shell.layers.3'], 'fur.shell.layers.2'), 'DrawShellLayerCountRow'),
    makeRow('shell', shellLabel, '_FurAO', 'fur.root_dark', furShellProps, null, 'DrawShellFloatRow(editor, ps, "_FurAO"'),
    makeRow('shell', shellLabel, '_FurGravity', 'fur.shell.gravity', furShellProps, null, '_FurGravity'),
    makeRow('shell', shellLabel, '_FurRandomize', 'fur.shell.randomize', furShellProps, null, '_FurRandomize'),
    makeRow('shell', shellLabel, '_FurCutoutLength', 'fur.shell.cutout_length', furShellProps, null, '_FurCutoutLength'),
    makeRow('shell', shellLabel, '_FurLengthMask', 'fur.length_mask', furShellProps, null, 'DrawShellTextureRow(editor, ps, "_FurLengthMask"'),
    makeRow('shell', shellLabel, '_FurMask', 'fur.shell.mask', furShellProps, null, '_FurMask'),
    makeRow('shell', shellLabel, '_FurNoiseMask', 'fur.shell.noise_mask', furShellProps, null, '_FurNoiseMask'),
    makeRow('shell', shellLabel, '_FurNoiseScale', 'fur.shell.noise_scale', furShellProps, null, '_FurNoiseScale'),
    makeRow('shell', shellLabel, '_FurVector', 'fur.shell.direction', furShellProps, null, 'DrawShellDirectionRow'),
    makeRow('shell', shellLabel, '_FurVectorTex', 'fur.shell.vector_map', furShellProps, null, '_FurVectorTex'),
    makeRow('shell', shellLabel, '_FurVectorScale', 'fur.shell.vector_scale', furShellProps, null, '_FurVectorScale'),
    makeRow('shell', shellLabel, '_FurVertexColorVector', 'fur.shell.vertex_dir', furShellProps, null, '_FurVertexColorVector'),
    makeRow('shell', shellLabel, '_FurRootOffset', 'fur.shell.root_offset', furShellProps, null, '_FurRootOffset'),
    makeRow('shell', shellLabel, '_FurShellCull', 'fur.shell.cull', furShellProps,
      enumType(['fur.shell.cull.off', 'fur.shell.cull.front', 'fur.shell.cull.back'], 'fur.shell.cull.back'), 'DrawShellCullRow'),
    makeRow('shell', shellLabel, '_FurAlphaToCoverage', 'fur.shell.a2c', furShellProps, null, '_FurAlphaToCoverage'),
  ];
  return rows.filter((r) => hasText(r.label));
}

function run() {
  const order = readOrder();
  const orderByKey = new Map(order.map((o) => [o.key, o]));
  const report = {
    locales: {}, excluded: [], unmapped: [], noSummary: [], ambiguous: [],
    hardCuts: [], overLong: [], missingShell: [], legacyCuts: {}, ellipsis: {}, sourceMap: [], unplaced: [],
  };
  report.bodySections = Object.fromEntries(PURPOSE_SECTIONS);
  report.layerOwnedTables = [...BODY_TABLES.keys()].filter((key) => key.endsWith('.layer'));
  report.conditionalRows = [{ row: 'normal_map_shadow_highlight',
    condition: '_NormalMapShadowMode missing, mixed, or < 0.5; Light-based mode only',
    source: 'Editor/InspectorUx/MingToonShaderGUI.ModuleBody.cs:1288',
    conditionSource: 'Editor/InspectorUx/MingToonShaderGUI.NormalMapShadow.cs:18' }];

  const mapped = new Set(PAGES.flatMap((p) => p.sections));
  for (const o of order) if (!mapped.has(o.key)) report.unmapped.push(o.key);

  // ---- collect once, locale neutral
  const built = [];
  for (const page of PAGES) {
    const sections = [];
    for (const key of page.sections.slice().sort((a, b) => order.findIndex((o) => o.key === a) - order.findIndex((o) => o.key === b))) {
      const sec = orderByKey.get(key);
      if (!sec) { report.excluded.push({ prop: '(section)', why: `section ${key}: not in DrawFullInspector` }); continue; }
      const label = catalogueLabel(sec.textKey) || triple(key, key, key);
      const rows = [];
      const seen = new Set();

      for (const head of [sec.master, sec.countProp]) {
        if (!head) continue;
        const sp = shaderProp(head);
        if (!sp) continue;
        const l = catalogueLabel('prop.' + head) || label;
        if (!l) continue;
        seen.add(head);
        rows.push({ prop: head, label: l, tooltip: catalogueTooltip('prop.' + head), group: null, source: sec.source });
      }
      if (key === 'fur') {
        for (const r of collectFurRows(sec.source)) {
          rows.push(r);
          report.sourceMap.push({ page: page.file, section: key, prop: r.prop,
            label: r.label, rowId: null, gate: null, role: null, source: r.source });
        }
        sections.push({ key, label, simple: SIMPLE_NAMES.get(sec.master), rows, layered: null });
        continue;
      }
      const drawRows = sectionRows(sec.callText).map((r) => ({ ...r, prop: canonicalProp(r.prop) }))
        .filter((r) => !PROPERTY_OWNERS.has(r.prop) || PROPERTY_OWNERS.get(r.prop) === key);
      const table = tableRows(key);
      const direct = new Map(drawRows.map((r) => [r.prop, r]));
      for (const r of [...table.map((r) => ({ ...r, ...(direct.get(r.prop) || {}) })), ...drawRows]) {
        if (seen.has(r.prop)) continue;
        if (/HSVG(\d\d)?$/.test(r.prop)) { report.excluded.push({ prop: r.prop, why: 'shared texture-slot HSVG' }); continue; }
        const sp = shaderProp(r.prop);
        if (!sp) { report.excluded.push({ prop: r.prop, why: 'not declared in shader Properties' }); continue; }
        if (!hasText(r.label)) { report.excluded.push({ prop: r.prop, why: 'no localized label' }); continue; }
        seen.add(r.prop);
        // The stock shader still declares the old per-color blend opacity,
        // but Base Surface now draws its whole-map opacity instead.
      if (key === 'surface' && r.prop === '_ColorBlendOpacity') {
          report.excluded.push({ prop: r.prop, why: 'declared compatibility value; current Base Surface drawer omits it' }); continue;
        }
        rows.push(r);
      }
      for (const r of rows) report.sourceMap.push({ page: page.file, section: key, prop: r.prop,
        label: r.label, rowId: r.rowId || null, gate: r.gate || null, role: r.role || null,
        source: r.source || ((CATALOGUE.get('prop.' + r.prop) || CATALOGUE.get(('prop.' + r.prop).replace(/\d\d$/, ''))) || {}).source || drawPropertyLocation(r.prop) });
      if (rows.length === 0 && !['rendering', 'render_disable'].includes(key)) continue;
      const purposeRows = (PURPOSE_SECTIONS.get(key) || []).flatMap((p) => p.rows);
      if (purposeRows.length) rows.sort((a, b) => {
        const rank = (r) => r.prop === sec.master || r.prop === sec.countProp ? -1
          : purposeRows.includes(r.rowId) ? purposeRows.indexOf(r.rowId) : purposeRows.length;
        return rank(a) - rank(b);
      });

      // Two rows with the same label in one table cannot be told apart. The
      // inspector separates them with a group heading, so the heading goes in
      // front of the repeated label. Korean decides, and all three locales get
      // the same treatment so the tables stay row-for-row aligned.
      // Keep literal UI labels even where different controls share a name.
      // The property column disambiguates them without inventing a label.
      const after = new Map();
      for (const r of rows) after.set(r.label.ko, (after.get(r.label.ko) || 0) + 1);
      for (const [l, n] of after) if (n > 1) report.ambiguous.push(`${page.file} ${key} ${l} (${n} distinct properties; Property column disambiguates)`);

      sections.push({ key, label, simple: SIMPLE_NAMES.get(sec.master), rows, layered: LAYERED[key] || null });
    }
    built.push({ page, sections });
  }

  if (!built.some((p) => p.sections.some((s) => s.rows.length)))
    throw new Error('No current Inspector property rows collected; refusing to overwrite reference pages');

  // ---- render per locale
  for (const lang of LANGS) {
    const pages = [];
    for (const { page, sections } of built) {
      const abs = path.join(DOCS_DIR[lang], page.file);
      const shell = pageShell(abs);
      if (!shell) { report.missingShell.push(`${lang} ${page.file}`); continue; }

      const out = [shell.head, ''];
      let rowTotal = 0;
      const perSection = [];
      for (const sec of sections) {
        out.push(`## ${sectionTitle(sec, lang)} {#${LEGACY_ANCHORS[sec.key] || anchor(sec.label.ko)}}`, '');
        if (sec.key === 'form_shadow') out.push('<span id="그림자-색상"></span>', '');
        if (sec.key === 'render_disable') out.push(pick(triple(
          '재질의 렌더 패스를 켜고 끄는 설정입니다. 셰이더 숫자 프로퍼티가 아닌 재질의 패스 상태로 저장됩니다.',
          'Toggles the material render passes. It is stored as material pass state, not a shader numeric property.',
          'マテリアルの描画パスを切り替えます。シェーダーの数値プロパティではなく、マテリアルのパス状態として保存されます。'), lang), '');
        if (sec.key === 'rendering') out.push(pick(triple(
          'Unity 재질의 GPU Instancing과 Double Sided Global Illumination 설정이 표시됩니다.',
          'Shows the Unity material GPU Instancing and Double Sided Global Illumination settings.',
          'UnityマテリアルのGPU InstancingとDouble Sided Global Illumination設定を表示します。'), lang), '');
        if (sec.key === 'normal_layers') out.push(pick(triple(
          '노멀맵 그림자는 이 노멀맵 설정 안에서 켭니다. 돌출부 밝게는 빛 기준 방식에서만 표시되며, 레이어의 두 영향 항목은 노멀맵 그림자를 켰을 때 표시됩니다.',
          'Enable Normal Map Shadow inside these normal-map settings. Brighten Raised Relief appears only in Light mode; the two layer influence fields appear when Normal Map Shadow is enabled.',
          'ノーマルマップの影はこのノーマルマップ設定内で有効にします。突出部を明るくは光基準方式でのみ表示され、レイヤーの2つの影響項目はノーマルマップの影がオンの場合に表示されます。'), lang), '');
        if (sec.key === 'normal_outline') out.push(pick(triple(
          '기존 아웃라인 호환 게이트가 꺼져 있으면 아웃라인 호환 게이트 켜기로 복구한 뒤 굵기를 조절합니다.',
          'If the legacy outline compatibility gate is off, use Enable Outline Compatibility Gate before adjusting the width.',
          '以前のアウトライン互換ゲートがオフなら、「アウトライン互換ゲートを有効化」で戻してから幅を調整します。'), lang), '');
        if (sec.layered) {
          out.push(layeredNote[lang](pick(sec.layered.noun, lang), sec.layered.count), '');
        }
        let previousPurpose = null;
        const propertyHeader = HEADERS[lang].replace(' |', ` | ${{ ko: '프로퍼티', en: 'Property', ja: 'プロパティ' }[lang]} |`);
        if (sec.rows.length && !sec.rows[0].purposeKey) out.push(propertyHeader, '|---|---|---|---|---|---|');
        for (const r of sec.rows) {
          if (r.purposeKey && r.purposeKey !== previousPurpose) {
            out.push('', `### ${pick(r.purposeLabel, lang)} {#${LEGACY_ANCHORS[sec.key] || anchor(sec.label.ko)}-${r.purposeKey}}`, '',
              propertyHeader, '|---|---|---|---|---|---|');
            previousPurpose = r.purposeKey;
          }
          const t = r.typeOverride || describeType(shaderProp(r.prop).decl);
          const does = summarize(
            r.tooltip,
            lang,
            (s) => report.hardCuts.push(`${lang} ${page.file} ${sec.key} ${r.prop}: ${s.slice(0, 80)}`),
            () => { report.legacyCuts[lang] = (report.legacyCuts[lang] || 0) + 1; },
            (s) => report.overLong.push(`${lang} ${page.file} ${sec.key} ${r.prop} (${s.length}): ${s}`),
          );
          if (does.endsWith('…')) report.ellipsis[lang] = (report.ellipsis[lang] || 0) + 1;
          if (does === '-' && lang === 'ko') {
            report.noSummary.push(`${page.file} ${sec.key} ${r.prop} (${r.label.ko})`);
          }
          // A gate is owned by this row, never by every row of its module.
          const condition = rowCondition(r.gate, lang);
          const description = condition ? `${does === '-' ? '' : does + ' '}${condition}` : does;
          out.push(
            `| **${cell(loc(r.label, lang))}** | \`${r.prop}\` | ${pick(t.kind, lang)} | ${cell(pick(t.range, lang))} | ${cell(pick(t.def, lang))} | ${cell(description)} |`,
          );
        }
        out.push('');
        rowTotal += sec.rows.length;
        perSection.push({ key: sec.key, rows: sec.rows.length });
      }
      const emitted = new Set(sections.map((s) => LEGACY_ANCHORS[s.key] || anchor(s.label.ko)));
      emitted.add('그림자-색상');
      if (page.file === 'reference/detail-maps.md') emitted.add('마스크-팩');
      for (const id of shell.anchors) if (!emitted.has(id)) out.push(`<span id="${id}"></span>`, '');
      if (page.file === 'reference/detail-maps.md') {
        const file = path.join(ROOT, 'Editor/MingAuthoringMaskPacks.cs'), text = SRC.src(file);
        const packConsts = new Map([...text.matchAll(/const\s+string\s+(\w+)\s*=\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));
        const resolvePackArg = (raw) => firstLiteral(raw) || packConsts.get((raw || '').trim()) || '';
        const packs = callsIn(text).filter((c) => c.name === 'Pack' && /^_Ming/.test(resolvePackArg(c.args[0]?.raw || '')));
        out.push(`## ${pick(triple('마스크 팩', 'Mask Packs', 'マスクパック'), lang)} {#마스크-팩}`, '',
          pick(triple('레이어·뎁스·림의 30개 마스크 슬롯은 최대 10개의 RGB 팩에 저장됩니다. A 채널은 사용하지 않습니다. 편집용 셰이더와 베이크된 셰이더가 같은 팩을 읽으며, 활성 입력이 없는 팩은 만들지 않습니다. 팩은 PNG로 저장하고 BC7·밉맵 설정으로 임포트합니다.',
            'The 30 layer, depth and rim mask slots are stored in up to ten RGB packs, without an alpha channel. Editable and baked shaders read the same packs; packs with no active input are not generated. Packs are saved as PNG and imported as BC7 with mipmaps.',
            'レイヤー・デプス・リムの30マスクスロットを最大10個のRGBパックに保存し、Aチャンネルは使いません。編集用とベイク済みシェーダーは同じパックを読み、有効な入力のないパックは生成しません。PNGで保存し、BC7・ミップマップ設定でインポートします。'), lang), '',
          `| ${{ ko: '팩', en: 'Pack', ja: 'パック' }[lang]} | R | G | B |`, '|---|---|---|---|');
        for (const c of packs) out.push(`| ${c.args.map((a) => `\`${resolvePackArg(a.raw)}\``).join(' | ')} |`);
        out.push('');
        report.maskPacks = packs.map((c) => ({ property: resolvePackArg(c.args[0].raw), slots: c.args.slice(1).map((a) => resolvePackArg(a.raw)), source: sourceLocation(file, text, c.at) }));
      }
      out.push(shell.tail, '');

      fs.writeFileSync(abs, out.join('\n'), 'utf8');
      pages.push({ file: page.file, rows: rowTotal, lines: out.length, sections: perSection });
    }
    report.locales[lang] = pages;
  }

  const placed = new Set(report.sourceMap.map((r) => r.prop.replace(/\.[xyzw]$/, '')));
  for (const [prop, decl] of shaderProps) {
    if (placed.has(prop)) continue;
    const representative = /^_NormalMap0[2-5]$/.test(prop) ? '_BumpMap'
      : /^_NormalStrength0[2-5]$/.test(prop) ? '_BumpScale'
      : /\d\d$/.test(prop) ? prop.replace(/\d\d$/, '01') : prop;
    const why = placed.has(representative) ? 'repeated layer represented by 01'
      : /HSVG(\d\d)?$|_UVMode$|_ScrollRotate$|_Atlas(Animation|SubParam)$|Mask(Channel|Invert|RemapStart|RemapEnd|Feather|Gradient.*|Strength)?(\d\d)?$|(?:ChannelMode|Invert|HueColorSpace|TintAfterAdjust|Gradient\w*|Grayscale|Contrast)(\d\d)?$|^_StackTexture\d\d(?:Is|Should)|^_StackAlphaMode\d\d$/.test(prop) ? 'shared texture/mask slot controls'
      : isHidden(decl) ? 'hidden backing/provider/compatibility property'
      : prop === '_ColorBlendOpacity' ? 'compatibility declaration; current Base Surface drawer omits it'
      : /^_Matcap(?:ProjectionParams|UV1Blend|SurfaceParams)\d\d$/.test(prop) ? 'conversion/bake compatibility storage; absent from current Full row registry'
      : /^_Outline(?:Enabled|LitThreshold|LitSoftness|LitColorBlendMode|LitColorBlendOpacity|PatternEnabled)$/.test(prop) ? 'legacy outline gate or legacy look storage; current Full rows omit numeric editor'
      : prop === '_DepthShadowDepthCueEnabled' ? 'declaration retained; no current Full row or Inspector drawer'
      : 'not collected from current module rows; review drawer';
    report.unplaced.push({ prop, why });
  }

  // ---- leftover "2D" check, excluding shader enum option names
  const leftover2D = [];
  for (const lang of LANGS) {
    for (const p of PAGES) {
      const abs = path.join(DOCS_DIR[lang], p.file);
      if (!fs.existsSync(abs)) continue;
      fs.readFileSync(abs, 'utf8').split('\n').forEach((line, i) => {
        if (!/2D/.test(line)) return;
        // The Range column prints shader enum option names verbatim.
        const cells = line.split('|');
        const outsideRange = cells.filter((_, idx) => idx !== 3).join('|');
        if (/2D/.test(outsideRange)) leftover2D.push(`${lang} ${p.file}:${i + 1} ${line.trim().slice(0, 90)}`);
      });
    }
  }

  // ---- Source-owned English spelling, informational only. The site must not
  // silently rename a live UI label for a different spelling convention.
  const britishLeft = [];
  for (const p of PAGES) {
    const abs = path.join(DOCS_DIR.en, p.file);
    if (!fs.existsSync(abs)) continue;
    fs.readFileSync(abs, 'utf8').split('\n').forEach((line, i) => {
      if (!/^[|#]/.test(line)) return;
      const m = line.match(
        /(?<![A-Za-z])(colours?|behaviours?|centres?|metres?|greys?|artefacts?|catalogues?|dialogues?|licences?)(?![A-Za-z])/i,
      );
      if (m) britishLeft.push(`en ${p.file}:${i + 1} ${m[0]} — ${line.trim().slice(0, 90)}`);
    });
  }

  // ---- console report
  for (const lang of LANGS) {
    console.log(`\n== ${lang} ==`);
    let total = 0;
    for (const p of report.locales[lang] || []) {
      console.log(`${p.file.padEnd(34)} rows=${String(p.rows).padStart(4)}  lines=${String(p.lines).padStart(4)}`);
      total += p.rows;
    }
    console.log(`${'TOTAL'.padEnd(34)} rows=${String(total).padStart(4)}`);
  }

  console.log(`\ncatalogue: ${CATALOGUE.size} keys, ${UI_TEXT.size} LocalUiText cases, ` +
    `${catalogueSkipped} registrations not resolvable as compile-time strings`);

  const byWhy = new Map();
  for (const e of report.excluded) byWhy.set(e.why, (byWhy.get(e.why) || 0) + 1);
  console.log('\nexcluded:');
  for (const [why, n] of [...byWhy].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${why}`);
  if (report.unmapped.length) console.log('\nsections not on any page:', report.unmapped.join(', '));
  if (report.missingShell.length) console.log('\nmissing page shell:', report.missingShell.join(', '));

  console.log('\ntruncation, before -> after (cells):');
  for (const lang of LANGS) {
    console.log(`  ${lang}  cut by the old 40-char rule: ${report.legacyCuts[lang] || 0}` +
      `   now shortened with an ellipsis: ${report.ellipsis[lang] || 0}`);
  }
  console.log(`\nCHECK mid-word truncations: ${report.hardCuts.length}`);
  for (const x of report.hardCuts) console.log('  ' + x);
  // Not a failure: a sentence with no space or comma past the limit is kept
  // whole, because cutting it would land inside a word.
  console.log(`kept whole, over the limit (no breaker): ${report.overLong.length}`);
  for (const x of report.overLong) console.log('  ' + x);
  console.log(`INFO repeated live UI labels (distinct Property ids): ${report.ambiguous.length}`);
  for (const x of report.ambiguous) console.log('  ' + x);
  console.log(`INFO source-owned "2D" strings outside the Range column: ${leftover2D.length}`);
  for (const x of leftover2D) console.log('  ' + x);
  console.log(`INFO source-owned British spelling in generated EN tables: ${britishLeft.length}`);
  for (const x of britishLeft) console.log('  ' + x);
  console.log(`\nKO cells with no tooltip (-): ${report.noSummary.length}`);
  for (const x of report.noSummary) console.log('  ' + x);

  // The console output above is the report. The JSON dump is for debugging and
  // is written only when a path is asked for, so a normal run leaves no file
  // behind in the repository.
  if (process.env.MINGTOON_GEN_REPORT) {
    fs.writeFileSync(process.env.MINGTOON_GEN_REPORT, JSON.stringify(report, null, 2), 'utf8');
  }
}

run();
