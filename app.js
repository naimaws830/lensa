/* =====================================================================
   Wildlife Photo Coach – realme 16 Pro+ 5G
   Tutorial + checklist + EXIF reader + AI photo checker (OpenRouter / Gemini)
   ===================================================================== */

// The API key is NOT stored in this file. Each user pastes their own OpenRouter API key
// in the app (⚙ Settings). It is saved only in that browser (localStorage).
const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_MODEL = "google/gemini-3.5-flash";   // via OpenRouter
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const getKey = () => (localStorage.getItem("wp_or_key") || "").trim().replace(/^bearer\s+/i, "").replace(/^["']|["']$/g, "");
const getModel = () => (localStorage.getItem("wp_or_model") || DEFAULT_MODEL).trim();

/* ---------------------------- content ---------------------------- */
const fig = (k, cap, wide) => `<figure>${ILL[k].replace('class="ill', wide ? 'class="ill wide' : 'class="ill')}<figcaption>${cap}</figcaption></figure>`;

const HOWTO_FILES = [
  "<b>For checking in this app, any copy of the photo works.</b> You can send it to your laptop by WhatsApp, Telegram, email or Drive. Camera data (EXIF) is <b>not required</b> here.",
  "<b>Easiest:</b> open this website on your phone and pick the photo straight from the Gallery. No transfer needed.",
  "<b>For your real submission</b>, the course needs the <b>original, unedited JPEG from the camera</b> with its metadata. Keep that original file safe (copy it by USB cable or Files). Do not submit the chat-app copy, a screenshot or an edited version."
];

const TASKS = {
  a1: {
    nav: "1 · Field of View", title: "Assignment 1: Field of View", marks: "2 photos",
    goal: "Two focal lengths, similar subject size, clearly different backgrounds.",
    illustrations: [["fov", "Same subject size at two focal lengths: the background changes", true]],
    steps: [
      "Pick a slow <b>wild</b> animal with something clear far behind it (a tree, a bright object).",
      "<b>Photo A (wide):</b> tap <b>1x</b>. Get close (about 30 cm). Tap the animal to focus. Shoot.",
      "<b>Photo B (narrow):</b> tap <b>3.5x</b>. Step back about <b>3.5 times as far</b> (about 1 m) until the animal is the same size in the frame. Shoot.",
      "Keep the same camera height. Do not use in-between zoom (2x, 5x…) because that is a digital crop.",
      "Open each photo ▸ Details and check that the two focal lengths are clearly different (about 23 mm and 80 mm equivalent)."
    ],
    note: "The tele lens may not focus very close. Test first and use a bigger subject if it keeps hunting.",
    checklist: ["Wild animal (not a pet or zoo animal)", "Photo A on 1x, Photo B on 3.5x", "Subject is roughly the same size in both", "Background clearly looks different", "EXIF shows two different focal lengths", "Wrote down both distances"],
    reqs: ["The two photos were taken at two clearly different Field of View (different focal length).", "The subject in focus stays roughly the same size in both photos.", "The background elements look clearly different in size/amount (wide = smaller and more visible, narrow = larger and more compressed), showing control of the background.", "The subject is a genuine wild animal in focus."],
    slots: [{ id: "wide", label: "Photo A – wide (shorter focal length)", hint: "On the phone: 1x, close to the animal" }, { id: "tele", label: "Photo B – narrow (longer focal length)", hint: "On the phone: 3.5x, further from the animal" }],
    upload: {
      files: "2 original JPEG files from the camera (A and B).",
      settings: ["A taken on 1x, B taken on 3.5x", "Same animal, same camera height", "No filters, no portrait mode, no watermark"],
      expect: "EXIF focal length of the two photos differs by about 3x. The animal is about the same size in both."
    },
    rubric: `Assignment 1 – Field of View. Two photos: Photo A is meant to be the WIDE focal length (shot closer), Photo B the NARROW/longer focal length (shot further back). Check: (1) do they clearly look like different fields of view; (2) is the main animal roughly the same size in the frame in both; (3) does the background look clearly different (larger/more compressed in the long one, smaller/wider in the wide one); (4) is the subject in focus; (5) is the subject a genuine wild animal (not captive/domestic).`
  },
  a2: {
    nav: "2 · Exposure", title: "Assignment 2: Exposure", marks: "3 photos",
    goal: "Under, correct and over exposed. Same subject and same composition.",
    illustrations: [["exposure", "Aim for steps of about 2 stops", true], ["pro", "Pro mode: ISO, S (shutter) and EV"], ["steady", "Keep the phone steady", false]],
    steps: [
      "Use a <b>still</b> wild animal. Rest the phone on the ground or a bag, or use the 2-second timer.",
      "Open <b>Pro mode</b>. Set <b>ISO 100–200</b> and keep it fixed. Tap to focus.",
      "<b>Well exposed:</b> change the shutter speed until the exposure meter reads <b>0</b>. Shoot.",
      "<b>Underexposed:</b> make the shutter <b>2 steps faster</b> (e.g. 1/60 → 1/250). Shoot.",
      "<b>Overexposed:</b> make it <b>2 steps slower</b> than the correct one (e.g. 1/60 → 1/15). Shoot.",
      "Do not move the phone or the animal between the three shots."
    ],
    note: "Alternative: if Pro mode has an EV slider, use −2, 0 and +2 with the same ISO. Write down which method you used.",
    checklist: ["Subject is a still wild animal", "Same position, angle and framing in all 3", "ISO is the same in all 3", "Dark, correct and bright are clearly different (about 2 stops)", "Overexposed shot really has washed-out highlights", "EXIF confirms three different shutter speeds or EV"],
    reqs: ["The three photos show three different exposure levels: underexposed, well-exposed, overexposed.", "The subject and composition stay the same in all three.", "The exposure differences look deliberate and clear (about 2 stops apart), showing control of exposure.", "The subject is a genuine wild animal."],
    slots: [{ id: "under", label: "Underexposed", hint: "About −2 stops" }, { id: "correct", label: "Well exposed", hint: "Meter at 0" }, { id: "over", label: "Overexposed", hint: "About +2 stops" }],
    upload: {
      files: "3 original JPEG files, taken one after another without moving.",
      settings: ["Pro mode, same ISO (100–200) for all three", "Only shutter speed (or EV) changed", "Phone steady or on the 2 s timer"],
      expect: "Three clearly different brightness levels. Same animal in the same place."
    },
    rubric: `Assignment 2 – Exposure. Three photos: Photo 1 should be UNDEREXPOSED, Photo 2 WELL-EXPOSED, Photo 3 OVEREXPOSED. Check: (1) is each one clearly the exposure level it claims, with a visible deliberate step (about 2 stops) between them; (2) underexposed shows lost shadow detail, overexposed shows blown highlights, the middle one is balanced; (3) same subject, position and composition in all three; (4) is the subject a genuine wild animal.`
  },
  a3: {
    nav: "3 · Lighting", title: "Assignment 3: Lighting", marks: "2 photos",
    goal: "Hard light and soft light on a live animal, with roughly the same brightness.",
    illustrations: [["light", "Small source = hard, large / diffused source = soft", true]],
    steps: [
      "<b>Hard light:</b> hold the phone torch (or a small LED) <b>10–20 cm</b> from the animal at a side angle, with nothing over it. Direct midday sun also works.",
      "<b>Soft light:</b> use the same torch with a <b>white tissue or cloth</b> over it, or shoot in open shade or overcast light.",
      "In <b>Pro mode</b>, adjust ISO / shutter / EV until both photos <b>look equally bright</b>.",
      "Keep the same pose, angle and framing."
    ],
    note: "Never shine light into the animal's eyes, and avoid very bright light on sensitive or nocturnal animals.",
    warn: true,
    checklist: ["Live wild animal", "One photo has sharp, dark shadows (hard)", "One photo has gentle, blurry shadows (soft)", "Both photos are roughly the same brightness", "Same subject, angle and framing", "Wrote down the light source and diffuser used"],
    reqs: ["The two photos show two different lighting conditions: one hard light, one soft light.", "The overall exposure of the two photos is roughly the same.", "The subject is a live animal (wild).", "The shadow/lighting characteristics clearly differ, showing control of the lighting."],
    slots: [{ id: "hard", label: "Hard light", hint: "Bare torch / direct sun" }, { id: "soft", label: "Soft light", hint: "Diffused / shade" }],
    upload: {
      files: "2 original JPEG files of the same live animal.",
      settings: ["Say how you made the hard light and the soft light", "Similar brightness (adjust ISO / shutter / EV)", "Same angle and framing"],
      expect: "Hard: crisp dark shadows, strong highlights. Soft: gentle shadows. Equal overall brightness."
    },
    rubric: `Assignment 3 – Lighting. Two photos: Photo 1 should show HARD light (small source, sharp-edged dark shadows, strong contrast, specular highlights); Photo 2 should show SOFT light (large/diffused source, gentle blurry shadows, low contrast). Check: (1) is each clearly the lighting type it claims; (2) are the overall exposure levels roughly the same (this is a course requirement); (3) same subject and similar framing; (4) is the subject a live, genuine wild animal.`
  },
  a4: {
    nav: "4 · Composition", title: "Assignment 4: Composition", marks: "3 photos",
    goal: "Three different compositional rules, each easy to recognise.",
    illustrations: [["comp", "Four of the rules from the lecture", true]],
    steps: [
      "Use <b>1x</b>, the grid on and a low camera angle.",
      "<b>Rule of thirds:</b> put the animal on one of the four grid intersections.",
      "<b>Rule of space:</b> place it on one side, facing the empty side of the frame.",
      "A third rule: <b>leading lines</b> (a branch or path pointing at it), <b>framing</b> (leaves around it) or <b>contrast</b> (a pale animal on a dark background).",
      "Tap the animal to focus. Take 3–5 shots of each and keep the best. Do not crop afterwards."
    ],
    note: "The lecture also lists rule of odds, golden ratio, texture, patterns, perspective and point of view.",
    checklist: ["Wild animal in all 3", "Three different rules", "The rule is obvious at a glance", "Animal is big enough and in focus", "No distracting clutter", "Rule name written for each photo"],
    reqs: ["Each photo clearly represents at least one compositional rule/guideline.", "The rule the student states is really the one used, and is intentionally applied.", "The three photos are not just the same rule repeated.", "The subject is a genuine wild animal, sharp and large enough."],
    slots: [{ id: "p1", label: "Photo 1", hint: "Pick the rule you aimed for", rule: true }, { id: "p2", label: "Photo 2", hint: "Pick a different rule", rule: true }, { id: "p3", label: "Photo 3", hint: "Pick a third rule", rule: true }],
    upload: {
      files: "3 original JPEG files, one for each rule.",
      settings: ["Grid turned on", "Choose below which rule you meant for each photo", "No cropping afterwards"],
      expect: "The chosen rule is obvious, the animal is in focus and the frame is not cluttered."
    },
    rubric: `Assignment 4 – Composition. Three photos, each should demonstrate a recognisable compositional rule/guideline (the student states the intended rule for each). Check for each: (1) is the stated rule clearly and intentionally applied; (2) is the composition effective and visually strong; (3) is the subject sharp and large enough; (4) is the subject a genuine wild animal. Also say whether the three photos use three different rules. Name the rule you actually see.`
  }
};

const RULES = ["Rule of thirds", "Rule of space", "Leading lines", "Framing", "Negative space", "Fill the frame", "Symmetry", "Patterns / repetition", "Diagonal", "Foreground / background", "Contrast", "Texture", "Rule of odds", "Golden ratio", "Perspective / point of view"];

/* ---------------------------- state ---------------------------- */
const slotData = {};            // slotData[taskId][slotId] = {file, exif, stats, url}
const portfolio = [];           // [{file, exif, stats, url, result}]
const store = {
  get: k => localStorage.getItem("wp-" + k) === "1",
  set: (k, v) => localStorage.setItem("wp-" + k, v ? "1" : "0")
};

/* ---------------------------- EXIF reader ---------------------------- */
async function readExif(file) {
  const out = { ok: false };
  try {
    const buf = await file.arrayBuffer();
    const v = new DataView(buf);
    if (v.getUint16(0) !== 0xFFD8) { out.notJpeg = true; return out; }
    out.isJpeg = true;
    let off = 2;
    while (off < v.byteLength - 4) {
      if (v.getUint8(off) !== 0xFF) break;
      const marker = v.getUint8(off + 1);
      const len = v.getUint16(off + 2);
      if (marker === 0xE1 && v.getUint32(off + 4) === 0x45786966) { parseTiff(v, off + 10, out); break; }
      if (marker === 0xDA) break;
      off += 2 + len;
    }
  } catch (e) { out.error = String(e); }
  return out;
}
function parseTiff(v, base, out) {
  const le = v.getUint16(base) === 0x4949;
  const u16 = o => v.getUint16(base + o, le), u32 = o => v.getUint32(base + o, le);
  const i32 = o => v.getInt32(base + o, le);
  const str = (o, n) => { let s = ""; for (let i = 0; i < n; i++) { const c = v.getUint8(base + o + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const val = (type, count, vo) => {
    const sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
    const total = (sizes[type] || 1) * count;
    const p = total <= 4 ? vo : u32(vo);
    if (type === 2) return str(p, count);
    if (type === 3) return count === 1 ? u16(p) : null;
    if (type === 4) return u32(p);
    if (type === 5) return u32(p + 4) ? u32(p) / u32(p + 4) : null;
    if (type === 10) return u32(p + 4) ? i32(p) / i32(p + 4) : null;
    return null;
  };
  const readIfd = (ioff, fn) => {
    const n = u16(ioff);
    for (let i = 0; i < n; i++) {
      const e = ioff + 2 + i * 12;
      fn(u16(e), val(u16(e + 2), u32(e + 4), e + 8));
    }
  };
  let exifPtr = 0;
  readIfd(u32(4), (tag, x) => {
    if (tag === 0x010F) out.make = x; else if (tag === 0x0110) out.model = x;
    else if (tag === 0x0131) out.software = x; else if (tag === 0x0132) out.dateTime = x;
    else if (tag === 0x8769) exifPtr = x;
  });
  if (exifPtr) readIfd(exifPtr, (tag, x) => {
    if (tag === 0x829A) out.exposure = x; else if (tag === 0x829D) out.fnumber = x;
    else if (tag === 0x8827) out.iso = x; else if (tag === 0x9003) out.dateOriginal = x;
    else if (tag === 0x920A) out.focal = x; else if (tag === 0xA405) out.focal35 = x;
    else if (tag === 0x9204) out.bias = x; else if (tag === 0xA002) out.w = x; else if (tag === 0xA003) out.h = x;
  });
  out.ok = !!(out.exposure || out.fnumber || out.iso || out.focal || out.model);
}
const fmtShutter = t => t == null ? "–" : t >= 1 ? `${+t.toFixed(1)} s` : `1/${Math.round(1 / t)}`;
const fmtF = f => f == null ? "–" : `f/${+f.toFixed(1)}`;
const fmtFocal = e => e.focal == null ? "–" : `${+e.focal.toFixed(1)} mm` + (e.focal35 ? ` (35 mm equiv. ${e.focal35} mm)` : "");
function paramsText(name, e) {
  if (!e.ok) return `${name}
(no EXIF in this copy: read focal length, ISO, shutter and aperture from the phone's Gallery ▸ Details of the original photo)`;
  return `${name}\nCam model\t\t: ${[e.make, e.model].filter(Boolean).join(" ") || "?"}\nFocal Length\t\t: ${fmtFocal(e)}\nISO sensitivity\t: ${e.iso ?? "?"}\nShutter speed\t\t: ${fmtShutter(e.exposure)}\nAperture no.\t\t: ${fmtF(e.fnumber)}`;
}

/* ---------------------------- image helpers ---------------------------- */
function loadImg(url) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; }); }
async function prepImage(file) {
  const objUrl = URL.createObjectURL(file);
  const img = await loadImg(objUrl);
  // luminance stats on a small copy
  const c = document.createElement("canvas"), sw = 160, sh = Math.max(1, Math.round(160 * img.naturalHeight / img.naturalWidth));
  c.width = sw; c.height = sh;
  const cx = c.getContext("2d", { willReadFrequently: true }); cx.drawImage(img, 0, 0, sw, sh);
  const d = cx.getImageData(0, 0, sw, sh).data;
  let sum = 0, lo = 0, hi = 0, n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) { const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += y; if (y < 25) lo++; if (y > 235) hi++; }
  const stats = { mean: sum / n, shadowClip: 100 * lo / n, highlightClip: 100 * hi / n };
  // downscaled copy for the AI (original file is never changed)
  const max = 1600, sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c2 = document.createElement("canvas"); c2.width = Math.round(img.naturalWidth * sc); c2.height = Math.round(img.naturalHeight * sc);
  c2.getContext("2d").drawImage(img, 0, 0, c2.width, c2.height);
  return { url: objUrl, stats, ai: c2.toDataURL("image/jpeg", 0.85), width: img.naturalWidth, height: img.naturalHeight };
}
async function loadFile(file) {
  const [exif, img] = await Promise.all([readExif(file), prepImage(file)]);
  return { file, exif, ...img };
}

/* ---------------------------- local checks ---------------------------- */
const EDITORS = /photoshop|lightroom|snapseed|picsart|canva|gimp|photoscape|instagram|vsco|adobe|capcut|meitu|pixlr|facetune|remini|picsay/i;
function commonChecks(d) {
  const r = [], e = d.exif;
  if (!e.isJpeg) r.push(["warn", "This does not look like a JPEG. The AI can still look at it, but the course only accepts original camera JPEGs."]);
  else r.push(["ok", "File is a JPEG."]);
  if (!e.ok) r.push(["warn", "No camera data (EXIF) in this copy. That is fine for checking here: the AI will judge from the picture only. For your submission, use the original file from the phone, which keeps its EXIF."]);
  else r.push(["ok", `EXIF found: ${[e.make, e.model].filter(Boolean).join(" ") || "camera"}.`]);
  if (e.software && EDITORS.test(e.software)) r.push(["bad", `Editing software is recorded in the file (“${e.software}”). The photo must be straight out of camera.`]);
  if (e.ok && e.make && !/realme|oppo/i.test(e.make)) r.push(["warn", `Camera make is “${e.make}”, not realme. Is this your own phone?`]);
  if (e.ok && (e.exposure == null || e.iso == null || e.fnumber == null || e.focal == null)) r.push(["warn", "Some camera parameters (focal length, ISO, shutter or aperture) are missing from the EXIF."]);
  return r;
}
function localChecks(taskId, S) {
  const out = {};
  for (const k in S) out[k] = commonChecks(S[k]);
  const g = [];
  if (taskId === "a1" && S.wide && S.tele) {
    const a = S.wide.exif.focal35, b = S.tele.exif.focal35;
    if (a && b) {
      const ratio = b / a;
      g.push([ratio >= 1.8 ? "ok" : "bad", `Focal length (35 mm equiv.): A = ${a} mm, B = ${b} mm (B is ${ratio.toFixed(1)}× A). ${ratio >= 1.8 ? "Clearly different." : "Too similar. Use 1x and 3.5x."}`]);
      if (a > b) g.push(["warn", "Photo A (wide) has a longer focal length than B. Did you swap the two slots?"]);
    } else g.push(["warn", "Focal lengths not compared (no EXIF in one or both files). The AI will judge the field of view from the pictures."]);
  }
  if (taskId === "a2" && S.under && S.correct && S.over) {
    const u = S.under.stats.mean, c = S.correct.stats.mean, o = S.over.stats.mean;
    g.push([u < c - 12 && c < o - 12 ? "ok" : "bad", `Average brightness (0–255): under ${u.toFixed(0)}, correct ${c.toFixed(0)}, over ${o.toFixed(0)}. ${u < c - 12 && c < o - 12 ? "Clear steps." : "They are not in clear dark → medium → bright order."}`]);
    g.push([S.over.stats.highlightClip > S.correct.stats.highlightClip + 1 ? "ok" : "warn", `Blown highlights: correct ${S.correct.stats.highlightClip.toFixed(1)}%, over ${S.over.stats.highlightClip.toFixed(1)}%. ${S.over.stats.highlightClip > S.correct.stats.highlightClip + 1 ? "" : "The over shot needs visibly washed-out highlights."}`]);
    g.push([S.under.stats.shadowClip > S.correct.stats.shadowClip + 1 ? "ok" : "warn", `Crushed shadows: correct ${S.correct.stats.shadowClip.toFixed(1)}%, under ${S.under.stats.shadowClip.toFixed(1)}%.`]);
    const isos = [S.under, S.correct, S.over].map(x => x.exif.iso);
    if (isos.every(x => x != null)) g.push([new Set(isos).size === 1 ? "ok" : "warn", `ISO values: ${isos.join(", ")}. ${new Set(isos).size === 1 ? "Same ISO, good." : "ISO differs. That is allowed, but say in your description which setting you changed."}`]);
    const ex = [S.under, S.correct, S.over].map(x => x.exif.exposure);
    if (ex.every(x => x != null)) g.push([new Set(ex).size > 1 ? "ok" : "warn", `Shutter speeds: ${ex.map(fmtShutter).join(", ")}. ${new Set(ex).size > 1 ? "" : "All equal, so you probably used EV compensation."}`]);
  }
  if (taskId === "a3" && S.hard && S.soft) {
    const d = Math.abs(S.hard.stats.mean - S.soft.stats.mean);
    g.push([d <= 15 ? "ok" : d <= 25 ? "warn" : "bad", `Average brightness: hard ${S.hard.stats.mean.toFixed(0)}, soft ${S.soft.stats.mean.toFixed(0)} (difference ${d.toFixed(0)}). ${d <= 15 ? "Roughly the same exposure." : "The course wants roughly equal exposure. Re-shoot or adjust ISO / shutter."}`]);
  }
  return { perSlot: out, general: g };
}

/* ---------------------------- AI call ---------------------------- */
function exifLine(e) {
  if (!e.ok) return "EXIF: not available (this copy has no camera data). Judge only from the picture, and do not penalise the student for missing metadata";
  return `EXIF: camera ${[e.make, e.model].filter(Boolean).join(" ") || "?"}; focal ${fmtFocal(e)}; ISO ${e.iso ?? "?"}; shutter ${fmtShutter(e.exposure)}; aperture ${fmtF(e.fnumber)}; exposure bias ${e.bias ?? "?"}; software ${e.software || "none"}`;
}
const RATING_GUIDE = `RATING SCALE (be honest): 9-10 excellent, would score full marks; 7-8 good, meets the requirement with small flaws; 5-6 passable but a requirement is weak or unclear; 3-4 does not really meet the requirement; 0-2 fails / not usable. Give one rating per photo and one overall rating for the set. RETAKE SETTINGS: also fill "retake_settings" with the exact realme 16 Pro+ camera settings to use for a re-shoot, one item per setting, only the settings that matter for the problem (examples: Lens (1x or 3.5x only), Mode (Pro), ISO, Shutter speed, EV, Focus (tap or MF), White balance, Torch/flash, Distance and angle, Grid). Give a concrete value for each (for example ISO "100", Shutter "1/250", EV "-2") and a "why" of ONE short line. Remember: in Pro mode the EV slider only works when ISO or shutter is on AUTO; if both are manual, change the shutter speed instead. If no re-shoot is needed, return an empty list.`;
const SCHEMA = `${RATING_GUIDE}
Reply with ONLY one JSON object (no markdown) in this exact shape:
{
 "verdict": "meets | partly | not_yet",
 "verdict_reason": "one or two sentences: does the set do what the assignment asks, yes or no, and why",
 "requirements": [{"requirement": "copy each numbered requirement text", "met": "yes|partly|no|unsure", "evidence": "what you can see that proves it"}],
 "overall_rating_out_of_10": 0,
 "photo_ratings": [{"photo": "the photo label", "rating_out_of_10": 0, "comment": "one sentence: why this rating"}],
 "technique_name": "short name of the technique/rule you see",
 "wildlife_subject": {"pass": true, "comment": "what animal; wild vs domestic/captive"},
 "criteria": [{"name": "…", "status": "pass|warn|fail", "comment": "specific, visible evidence"}],
 "estimated_marks": {"technique_out_of_3": 0, "wildlife_out_of_1": 0, "note": "description mark (1) is judged separately from the student's own text"},
 "problems": ["what would lose marks"],
 "how_to_fix": ["concrete re-shoot instructions for a realme 16 Pro+ phone"],
 "retake_settings": [{"setting": "ISO", "value": "100", "why": "one short line"}],
 "draft_description": "3–4 sentence description the student can adapt: subject, challenge, technique, camera settings from the EXIF"
}`;

const TECH_LIST = `ONLY these techniques from the lecture notes (never name anything else): Field of view (wide angle vs narrow/tele, background compression); Exposure (well exposed, under exposed, over exposed); Aperture / depth of field (wide aperture isolating the subject from the background, small aperture keeping everything in focus); Shutter speed (fast = freezing motion, slow = motion blur / panning); Lighting (hard light, soft light, ambient light, artificial light / flash, fill-flash, diffused or reflected light, light direction: front / side / back, warm vs cool colour temperature); Composition (rule of thirds, rule of odds, rule of space, golden ratio, framing, contrast - colour or luminance, texture, shapes and patterns, leading lines, perspective, point of view, subject-foreground-background)`;
const PORT_SCHEMA = `${RATING_GUIDE}
Reply with ONLY one JSON object (no markdown) in this exact shape:
{
 "title": "short caption for the photo",
 "score_out_of_10": 0,
 "verdict": "meets | partly | not_yet",
 "verdict_reason": "is this portfolio-worthy, and why (1-2 sentences)",
 "wildlife_subject": {"pass": true, "comment": "what animal; wild vs domestic/captive"},
 "techniques": [{"name": "technique name from the list", "fit_out_of_100": 0, "evidence": "what in the photo shows it"}],
 "best_technique": "name of the number 1 technique, or null",
 "no_technique": false,
 "criteria": [{"name": "Focus & sharpness / Exposure / Composition / Subject & story / Background", "status": "pass|warn|fail", "comment": "specific evidence"}],
 "problems": ["what weakens the photo"],
 "how_to_fix": ["how to shoot it better next time"],
 "retake_settings": [{"setting": "ISO", "value": "100", "why": "one short line"}],
 "draft_description": "3-5 sentences ready to paste into the portfolio template: the subject, one realistic challenge, the technique(s) used and the camera settings from the EXIF if given"
}
Rules for "techniques": list up to 3 that are REALLY visible, best first (fit_out_of_100 = how clearly it is used). If fewer than 3 are clear, list fewer. If no technique is clearly used, return an empty list, set best_technique to null and no_technique to true, and say so honestly in draft_description.`;

async function callAI(userContent, systemExtra = "", maxTokens = 8000) {
  const key = getKey();
  if (!key) throw new Error("No API key yet. Tap ⚙ (top right), paste your OpenRouter API key, press Save, then try again.");
  if (!key.startsWith("sk-or-")) throw new Error("That does not look like an OpenRouter key. OpenRouter keys start with sk-or-. Paste it again in ⚙.");
  const headers = { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "X-Title": "Wildlife Photo Coach" };
  let res;
  try {
    res = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: getModel(), max_tokens: maxTokens, response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are a strict but encouraging marker for a university wildlife photography course (STU1023), photos taken on a smartphone. Judge only what you can see plus the metadata given. Be specific and honest, do not flatter. You cannot verify authenticity, so never claim a photo is original or AI-free. The phone is a realme 16 Pro+ 5G: main lens 1x (~23 mm equiv.), periscope tele 3.5x (~80 mm equiv.), fixed apertures. Judge focal length from the EXIF numbers when they are given, otherwise from the pictures themselves (never penalise missing EXIF), and when you suggest re-shoots only mention the 1x and 3.5x lenses. " + systemExtra },
        { role: "user", content: userContent }
      ]
    })
  });
  } catch (e) { throw new Error("Could not reach OpenRouter. Check your internet connection. " + e.message); }
  const txt = await res.text();
  let j; try { j = JSON.parse(txt); } catch { throw new Error(`Unexpected reply (HTTP ${res.status}): ${txt.slice(0, 200)}`); }
  if (!res.ok) {
    const m = j.error?.message || txt.slice(0, 200);
    if (res.status === 401) throw new Error("API key rejected (401). Check the key in ⚙ Settings. " + m);
    const afford = /afford (\d+)/i.exec(m);
    if (res.status === 402 && afford && maxTokens > 1500) return callAI(userContent, systemExtra, Math.max(1200, Number(afford[1]) - 150));
    if (res.status === 402 || /credit/i.test(m)) throw new Error(`OpenRouter says: ${m} (HTTP ${res.status}). Your OpenRouter credits are used up. Add credits at openrouter.ai/credits.`);
    if (res.status === 429 || /overload|rate/i.test(m)) throw new Error(`OpenRouter says: ${m} (HTTP ${res.status}). Too many requests or the server is busy. Wait a minute and try again.`);
    if (res.status === 404 || /model/i.test(m)) throw new Error(`Model problem: ${m}. Current model: ${getModel()}. Change it in ⚙ Settings.`);
    throw new Error(`HTTP ${res.status}: ${m}`);
  }
  const content = j.choices?.[0]?.message?.content;
  if (!content) throw new Error("The model returned an empty answer.");
  const text = Array.isArray(content) ? content.map(c => c.text || "").join("") : content;
  const a = text.indexOf("{");
  if (a < 0) throw new Error("The model did not return JSON: " + text.slice(0, 200));
  const raw = text.slice(a);
  try { return JSON.parse(raw.slice(0, raw.lastIndexOf("}") + 1)); } catch (e) { /* maybe cut off: try to repair */ }
  const fixed = repairJson(raw);
  if (fixed) return fixed;
  throw new Error("The AI's answer was cut off or malformed. Tap Check again. Start of answer: " + text.slice(0, 120));
}
// Closes a JSON answer that was cut off in the middle, keeping what was written.
function repairJson(raw) {
  let piece = raw;
  for (let tries = 0; tries < 40 && piece.length > 1; tries++) {
    const stack = []; let inStr = false, isEsc = false;
    for (const ch of piece) {
      if (inStr) { if (isEsc) isEsc = false; else if (ch === "\\") isEsc = true; else if (ch === '"') inStr = false; continue; }
      if (ch === '"') inStr = true; else if (ch === "{") stack.push("}"); else if (ch === "[") stack.push("]"); else if (ch === "}" || ch === "]") stack.pop();
    }
    let t = piece;
    if (inStr) t += '"';
    t = t.replace(/[,\s]+$/, "");
    if (/:$/.test(t)) t += "null";
    try { return JSON.parse(t + stack.reverse().join("")); } catch (e) { /* cut further back */ }
    const c = piece.lastIndexOf(",");
    if (c < 0) return null;
    piece = piece.slice(0, c);
  }
  return null;
}

/* ---------------------------- rendering ---------------------------- */
const view = $("#view"), nav = $("#nav");
const ROUTES = [["home", "🏠 Start here"], ["setup", "🔧 Phone setup"], ["exif", "🔍 Check my photo data"], ["a1", "📐 " + TASKS.a1.nav], ["a2", "☀ " + TASKS.a2.nav], ["a3", "💡 " + TASKS.a3.nav], ["a4", "🖼 " + TASKS.a4.nav], ["comp", "🎯 Composition check"], ["portfolio", "📁 Portfolio"]];

function progress(id) {
  const t = TASKS[id]; const items = id === "setup" ? SETUP_CHECK : t?.checklist;
  if (!items) return "";
  const n = items.filter((_, i) => store.get(`${id}-${i}`)).length;
  return `${n}/${items.length}`;
}
function renderNav(active) {
  nav.innerHTML = ROUTES.map(([id, label]) => `<a href="#/${id}" class="${id === active ? "active" : ""}">${label}<span class="prog">${progress(id)}</span></a>`).join("");
}
const SETUP_CHECK = ["Photos save as JPEG (HEIF is off)", "Watermark is off", "AI enhancement and filters are off", "Grid is on", "I found Pro mode", "Lens buttons 1x and 3.5x both work"];

function checklistHtml(id, items, title = "Checklist") {
  return `<div class="card checklist"><h2>✔ ${title}</h2><div class="bar"><i id="bar-${id}"></i></div><ul>${items.map((t, i) => `<li><label><input type="checkbox" data-k="${id}-${i}" ${store.get(`${id}-${i}`) ? "checked" : ""}> ${t}</label></li>`).join("")}</ul></div>`;
}
function bindChecklist(id, items) {
  const upd = () => { const n = items.filter((_, i) => store.get(`${id}-${i}`)).length; const b = $("#bar-" + id); if (b) b.style.width = (100 * n / items.length) + "%"; renderNav(id); };
  $$(`input[data-k^="${id}-"]`).forEach(el => el.addEventListener("change", () => { store.set(el.dataset.k, el.checked); upd(); }));
  upd();
}

function renderHome() {
  view.innerHTML = `
  <div class="card"><h1>Wildlife Photo Coach</h1><p class="sub">Step-by-step help for Assignments 1–4 and the portfolio, with an AI checker that looks at your photos <i>before</i> you submit them.</p>
    <div class="chips"><span class="chip">realme 16 Pro+ 5G</span><span class="chip">JPEG straight out of camera</span><span class="chip gray">AI: ${esc(getModel())}</span></div></div>
  <div class="card"><h2>How to use this app</h2><ol>
   <li><b>Phone setup</b>: do it once (JPEG, no watermark, grid on).</li>
   <li>Open an assignment, read the <b>tutorial</b> and take the photos.</li>
   <li>Upload the photos (any copy works for checking; open the site on your phone to pick them straight from the Gallery).</li>
   <li>Upload them in the assignment page and tap <b>Check my photos</b>. You get instant checks from the EXIF and brightness, then the AI's opinion with fixes.</li>
   <li>Tick the checklist, then copy the <b>camera parameters</b> into your portfolio template.</li></ol>
   <div class="row"><a class="btn gold" href="#/setup" style="text-decoration:none">Start with phone setup →</a></div></div>
  <div class="card"><h2>Rules reminder</h2><ul>
   <li>Take the photos yourself. No downloaded or AI-generated photos.</li>
   <li>Shoot JPEG and submit the <b>original</b> file. No editing, cropping, resizing, filters or converting.</li>
   <li>For the <b>submission</b>, keep the original file with its metadata (EXIF). A photo with no verifiable EXIF gets no marks. This app does <b>not</b> need EXIF to check a photo, so you can use any copy here.</li>
   <li>Subjects must be <b>wild</b> animals (not pets, farm or zoo animals).</li></ul>
   <div class="okbox"><b>First time?</b> Tap <b>⚙</b> (top right), paste your own OpenRouter API key (from openrouter.ai/keys) and press Save. The key stays in this browser only. The tutorials and instant checks work without it.</div>
   <div class="warnbox"><b>About the AI checker:</b> it is a second opinion, not the marker. It cannot prove a photo is original, and it can be wrong. Your lecturer's rubric decides. Photos are sent (downsized) to OpenRouter (Google Gemini) when you tap Check.</div>
   <div class="note">The phone screens in the tutorials are my drawings, not screenshots. Your menus may look a little different.</div></div>`;
}

function renderSetup() {
  view.innerHTML = `
  <div class="card"><h1>Phone setup (do this once)</h1><p class="sub">Camera app ▸ ⚙ Settings. Names may differ slightly on your phone.</p>
   <div class="figs">${fig("settings", "Camera ▸ Settings")}${fig("modebar", "Mode bar and lens buttons")}${fig("pro", "Pro mode controls")}</div>
   <table class="t"><tr><th>Lens</th><th>Button</th><th>35 mm equiv.</th><th>Aperture</th><th>Use for</th></tr>
    <tr><td>Main 200 MP</td><td>1x</td><td>~23 mm</td><td>f/1.8</td><td>Wide, close-ups</td></tr>
    <tr><td>Periscope tele 50 MP</td><td>3.5x</td><td>~80 mm</td><td>f/2.8</td><td>Narrow view, shy animals</td></tr>
    <tr><td>Ultrawide 8 MP</td><td>0.6x</td><td>~14 mm (estimate)</td><td>f/2.2</td><td>Avoid</td></tr></table>
   <p class="hint">Aperture is fixed on the phone, so you control shutter speed, ISO and EV. In-between zoom levels are digital crops: use 1x or 3.5x only.</p>
   <ol><li><b>Picture format:</b> turn <b>off</b> “High-efficiency picture format” / HEIF so photos save as <b>JPEG</b>.</li><li><b>Watermark:</b> turn <b>off</b> device and time watermark.</li><li>Turn off AI beautify / AI enhance and filters.</li><li>Turn <b>on</b> the grid.</li><li>Keep the default resolution (50 MP). Do not use 200 MP.</li><li>Never use Portrait mode for assignments.</li><li>Find <b>Pro mode</b> (swipe the mode bar, or More ▸ Pro).</li></ol></div>
  <div class="card"><h2>How to check a photo on the phone / PC</h2><div class="figs">${fig("gallery", "Gallery ▸ swipe up (or ⋮ ▸ Details)")}</div>${fig("windows", "Windows: right-click the file ▸ Properties ▸ Details", true)}
   <p>Or use <a href="#/exif">Check my photo data</a> in this app: it reads the EXIF from your original JPEG.</p>
   <div class="note">The plain “focal length” is a small real number (a few mm). The 35 mm equivalent (23 or 80) is the one that matches the lens. Write <b>both</b> in your template.</div></div>
  ${checklistHtml("setup", SETUP_CHECK, "Setup checklist")}`;
  bindChecklist("setup", SETUP_CHECK);
}

function exifTable(e) {
  if (e.notJpeg) return `<p class="hint">Not a JPEG.</p>`;
  if (!e.ok) return `<div class="note" style="margin:6px 0">No camera data (EXIF) in this copy. Optional here.</div>`;
  const rows = [["Camera", [e.make, e.model].filter(Boolean).join(" ")], ["Focal length", fmtFocal(e)], ["ISO", e.iso], ["Shutter", fmtShutter(e.exposure)], ["Aperture", fmtF(e.fnumber)], ["Exposure bias", e.bias], ["Taken", e.dateOriginal || e.dateTime], ["Size", e.w ? `${e.w}×${e.h}` : null], ["Software", e.software]];
  return `<table class="exif">${rows.filter(r => r[1] != null && r[1] !== "").map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join("")}</table>`;
}
const chipFor = st => `<span class="st ${st}">${st === "ok" ? "✓" : st === "bad" ? "✕" : "!"}</span>`;
const checkList = arr => arr.map(([st, t]) => `<div class="crit">${chipFor(st)}<div>${esc(t)}</div></div>`).join("");

function renderTask(id) {
  const t = TASKS[id];
  slotData[id] = slotData[id] || {};
  view.innerHTML = `
  <div class="card"><h1>${t.title}</h1><div class="chips"><span class="chip">${t.marks}</span></div><p class="sub">${t.goal}</p>
    ${t.illustrations.filter(i => i[2]).map(([k, c, w]) => fig(k, c, w)).join("")}<div class="figs">${t.illustrations.filter(i => !i[2]).map(([k, c, w]) => fig(k, c, w)).join("")}</div>
    <h3>How to take the photos</h3><ol>${t.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    <div class="${t.warn ? "warnbox" : "note"}">${t.note}</div></div>
  ${checklistHtml(id, t.checklist)}
  <div class="card"><h2>📤 Before you upload: what the AI needs</h2>
   <p><b>Files:</b> ${t.upload.files}</p>
   <h3>Settings I expect you used</h3><ul>${t.upload.settings.map(s => `<li>${s}</li>`).join("")}</ul>
   <p><b>What a good result looks like:</b> ${t.upload.expect}</p>
   <h3>How to get the original files</h3><ul>${HOWTO_FILES.map(s => `<li>${s}</li>`).join("")}</ul></div>
  <div class="card"><h2>🤖 Check my photos</h2>
   <div class="upload"><div class="slots">${t.slots.map(s => `
     <div class="slot" data-slot="${s.id}"><h4>${s.label}</h4><p class="hint">${s.hint}</p>
      <input type="file" accept="image/jpeg,image/*" data-file="${s.id}">
      ${s.rule ? `<select data-rule="${s.id}" style="margin-top:6px;width:100%;padding:6px">${RULES.map(r => `<option>${r}</option>`).join("")}</select>` : ""}
      <div class="pv-box"></div></div>`).join("")}</div></div>
   <div class="row"><button class="btn gold" id="runBtn" disabled>Check my photos</button><span class="hint" id="runHint">Add all ${t.slots.length} photos first.</span></div>
   <div id="out"></div></div>`;
  bindChecklist(id, t.checklist);
  $$("input[data-file]").forEach(inp => inp.addEventListener("change", async () => {
    const sid = inp.dataset.file, box = inp.parentElement.querySelector(".pv-box");
    const f = inp.files[0]; if (!f) { delete slotData[id][sid]; box.innerHTML = ""; refreshRun(id); return; }
    box.innerHTML = `<p class="hint">Reading…</p>`;
    try {
      const d = await loadFile(f); slotData[id][sid] = d;
      box.innerHTML = `<div class="pv"><img src="${d.url}" alt="preview">${id === "a4" ? '<div class="grid"></div>' : ""}</div>${exifTable(d.exif)}<p class="hint">${(f.size / 1048576).toFixed(1)} MB · ${d.width}×${d.height} · brightness ${d.stats.mean.toFixed(0)}/255</p>`;
    } catch (e) { box.innerHTML = `<div class="warnbox">Could not read this image.</div>`; }
    refreshRun(id);
  }));
  $("#runBtn").addEventListener("click", () => runTask(id));
}
function refreshRun(id) {
  const t = TASKS[id], n = Object.keys(slotData[id] || {}).length;
  $("#runBtn").disabled = n < t.slots.length;
  $("#runHint").textContent = n < t.slots.length ? `Add all ${t.slots.length} photos first (${n}/${t.slots.length}).` : "Ready.";
}

function assignContent(id, S, ruleOf, lc) {
  const t = TASKS[id];
  const content = [{ type: "text", text:
`${t.rubric}

ASSIGNMENT REQUIREMENTS. Decide for EACH one whether the photos meet it (this is the main purpose of your answer):
${t.reqs.map((r, i) => `${i + 1}. ${r}`).join("\n")}

The photos below are in this order. Each has the student's label and metadata.
${t.slots.map((s, i) => `Photo ${i + 1} = "${s.label}". ${s.rule ? `Student says they used: ${ruleOf(s)}. ` : ""}${exifLine(S[s.id].exif)}. Average brightness ${S[s.id].stats.mean.toFixed(0)}/255.`).join("\n")}

Give each photo a rating_out_of_10 in "photo_ratings" (use the exact photo labels above) and an overall_rating_out_of_10 for how well the set meets the assignment.

Local checks already found: ${lc.general.map(g => g[1]).join(" | ") || "none"}

${SCHEMA}` }];
  t.slots.forEach(s => content.push({ type: "image_url", image_url: { url: S[s.id].ai } }));
  return content;
}

async function runTask(id) {
  const t = TASKS[id], S = slotData[id], out = $("#out"), btn = $("#runBtn");
  btn.disabled = true; btn.innerHTML = `<span class="spin"></span>Checking…`;
  const lc = localChecks(id, S);
  let html = `<h3>⚡ Instant checks (from your files)</h3>`;
  t.slots.forEach(s => { html += `<p><b>${s.label}</b></p>${checkList(lc.perSlot[s.id])}`; });
  if (lc.general.length) html += `<p><b>Comparing the photos</b></p>${checkList(lc.general)}`;
  html += `<h3>🤖 AI opinion</h3><div id="aiOut"><p class="hint"><span class="spin" style="border-color:#0003;border-top-color:#000"></span>Asking ${esc(getModel())}…</p></div>
    <h3>📋 Camera parameters for your template</h3><pre class="copy" id="params">${esc(t.slots.map(s => paramsText(s.label, S[s.id].exif)).join("\n\n"))}</pre><button class="btn ghost" id="copyBtn">Copy</button>`;
  out.innerHTML = html;
  $("#copyBtn").onclick = () => { navigator.clipboard?.writeText($("#params").textContent); $("#copyBtn").textContent = "Copied ✓"; };
  try {
    const content = assignContent(id, S, s => (s.rule ? $(`select[data-rule="${s.id}"]`).value : ""), lc);
    const r = await callAI(content);
    $("#aiOut").innerHTML = renderAI(r);
  } catch (e) {
    $("#aiOut").innerHTML = `<div class="warnbox"><b>AI check failed.</b> ${esc(e.message)}<br>The instant checks above still work.</div>`;
  }
  btn.disabled = false; btn.textContent = "Check again";
}

const retakeHtml = r => (r.retake_settings || []).length ? `<h3>⚙ Re-shoot settings (Pro mode)</h3><ul class="retake">${r.retake_settings.map(x => `<li><b>${esc(x.setting)}:</b> ${esc(x.value)}<br><span class="hint">${esc(x.why)}</span></li>`).join("")}</ul>` : "";
const rateWord = n => { n = Number(n); return isNaN(n) ? "" : n >= 9 ? "Excellent" : n >= 7 ? "Good" : n >= 5 ? "Passable" : n >= 3 ? "Weak" : "Not usable"; };
const copyBlock = t => `<pre class="copy">${esc(t)}</pre><button class="btn ghost" data-copy="1">Copy</button>`;
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-copy]"); if (!b) return;
  const pre = b.previousElementSibling; if (!pre) return;
  navigator.clipboard?.writeText(pre.textContent).then(() => { b.textContent = "Copied ✓"; setTimeout(() => b.textContent = "Copy", 1500); });
});

function renderPort(r) {
  const list = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  const vmap = { meets: ["okbox", "✅ Portfolio-worthy"], partly: ["note", "⚠ Okay, could be stronger"], not_yet: ["warnbox", "❌ Probably not one of your best"] };
  const v = vmap[r.verdict] || ["note", ""];
  const techs = (r.techniques || []).slice(0, 3);
  const medals = ["🥇", "🥈", "🥉"];
  const techHtml = (r.no_technique || !techs.length)
    ? `<div class="warnbox"><b>No clear technique used in this photo.</b> It is fine as a record shot, but it will not show a lecture technique.</div>`
    : `<h3>Techniques in this photo (best fit first)</h3>` + techs.map((t, i) => `<div class="crit"><div style="font-size:22px">${medals[i]}</div><div><b>${esc(t.name)}</b> <span class="chip ${i === 0 ? "ok" : "gray"}">${esc(t.fit_out_of_100)}/100</span><br>${esc(t.evidence)}</div></div>`).join("") + (r.best_technique ? `<div class="okbox"><b>Best fit (#1):</b> ${esc(r.best_technique)}</div>` : "");
  return `<div class="result">
   ${v[1] ? `<div class="${v[0]}"><b>${v[1]}</b>${r.verdict_reason ? `<br>${esc(r.verdict_reason)}` : ""}</div>` : ""}
   <div class="row"><div class="score">${esc(r.score_out_of_10 ?? "?")}/10</div><div><b>${rateWord(r.score_out_of_10)}</b>${r.title ? `<div class="hint">Suggested title: ${esc(r.title)}</div>` : ""}</div></div>
   ${r.wildlife_subject ? `<div class="crit">${chipFor(r.wildlife_subject.pass ? "ok" : "bad")}<div><b>Wildlife subject:</b> ${esc(r.wildlife_subject.comment)}</div></div>` : ""}
   ${techHtml}
   ${(r.criteria || []).map(c => `<div class="crit">${chipFor(c.status === "pass" ? "ok" : c.status === "fail" ? "bad" : "warn")}<div><b>${esc(c.name)}</b><br>${esc(c.comment)}</div></div>`).join("")}
   ${(r.problems || []).length ? `<h3>Could be better</h3><ul>${list(r.problems)}</ul>` : ""}
   ${(r.how_to_fix || []).length ? `<h3>Next time</h3><ul>${list(r.how_to_fix)}</ul>` : ""}
   ${retakeHtml(r)}
   ${r.draft_description ? `<h3>Description to copy</h3>${copyBlock(r.draft_description)}` : ""}
  </div>`;
}

function renderAI(r) {
  const m = r.estimated_marks || {};
  const total = (Number(m.technique_out_of_3) || 0) + (Number(m.wildlife_out_of_1) || 0);
  const list = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  const vmap = { meets: ["okbox", "✅ MEETS the assignment"], partly: ["note", "⚠ PARTLY meets the assignment"], not_yet: ["warnbox", "❌ NOT YET: re-take needed"] };
  const v = vmap[r.verdict] || ["note", "Verdict unclear"];
  const reqIcon = x => x === "yes" ? "ok" : x === "no" ? "bad" : "warn";
  return `<div class="result">
   <div class="${v[0]}" style="font-size:16px"><b>${v[1]}</b>${r.verdict_reason ? `<br>${esc(r.verdict_reason)}` : ""}</div>
   ${(r.requirements || []).length ? `<h3>Assignment requirements</h3>${r.requirements.map(q => `<div class="crit">${chipFor(reqIcon(q.met))}<div><b>${esc(q.requirement)}</b><br><span class="hint">${esc(q.met)}</span> ${esc(q.evidence)}</div></div>`).join("")}` : ""}
   ${r.overall_rating_out_of_10 != null ? `<div class="row"><div class="score">${esc(r.overall_rating_out_of_10)}/10</div><div><b>${rateWord(r.overall_rating_out_of_10)}</b><div class="hint">overall rating of this set</div></div></div>` : ""}
   ${(r.photo_ratings || []).length ? `<h3>Rating per photo</h3><table class="t"><tr><th>Photo</th><th>Rating</th><th>Why</th></tr>${r.photo_ratings.map(q => `<tr><td>${esc(q.photo)}</td><td><b>${esc(q.rating_out_of_10)}/10</b><br><span class="hint">${rateWord(q.rating_out_of_10)}</span></td><td>${esc(q.comment)}</td></tr>`).join("")}</table>` : ""}
   <div class="row"><div class="score">${total}/4</div><div class="hint">estimated technique (${esc(m.technique_out_of_3 ?? "?")}/3) + wildlife (${esc(m.wildlife_out_of_1 ?? "?")}/1). The description mark (+1) comes from your own text.</div></div>
   ${r.technique_name ? `<p><b>Technique seen:</b> ${esc(r.technique_name)}</p>` : ""}
   ${r.wildlife_subject ? `<div class="crit">${chipFor(r.wildlife_subject.pass ? "ok" : "bad")}<div><b>Wildlife subject:</b> ${esc(r.wildlife_subject.comment)}</div></div>` : ""}
   ${(r.criteria || []).map(c => `<div class="crit">${chipFor(c.status === "pass" ? "ok" : c.status === "fail" ? "bad" : "warn")}<div><b>${esc(c.name)}</b><br>${esc(c.comment)}</div></div>`).join("")}
   ${(r.problems || []).length ? `<h3>Could lose marks</h3><ul>${list(r.problems)}</ul>` : ""}
   ${(r.how_to_fix || []).length ? `<h3>How to fix</h3><ul>${list(r.how_to_fix)}</ul>` : ""}
   ${retakeHtml(r)}
   ${r.draft_description ? `<h3>Description to copy (edit it into your own words)</h3>${copyBlock(r.draft_description)}` : ""}
   <p class="hint">AI opinions can be wrong. Treat this as advice, not a grade.</p></div>`;
}

/* ---------------- EXIF tool ---------------- */
function renderExifTool() {
  view.innerHTML = `
  <div class="card"><h1>Check my photo data</h1><p class="sub">Pick original JPEG files. Nothing is uploaded: your browser reads the EXIF locally.</p>
   <input type="file" id="exifFiles" accept="image/jpeg,image/*" multiple>
   <div id="exifOut"></div></div>
  <div class="card"><h2>What to look for</h2><ul><li>Camera model shows your realme.</li><li>Focal length / ISO / shutter / aperture are all filled in.</li><li>No “Software” from an editing app.</li><li>If everything is empty, this copy lost its EXIF (chat app, screenshot, export). That is fine for checking, but submit the original file from the phone.</li></ul></div>`;
  $("#exifFiles").addEventListener("change", async e => {
    const out = $("#exifOut"); out.innerHTML = "";
    for (const f of e.target.files) {
      const d = await loadFile(f);
      const div = document.createElement("div"); div.className = "slot"; div.style.marginTop = "10px";
      div.innerHTML = `<h4>${esc(f.name)}</h4>${exifTable(d.exif)}${checkList(commonChecks(d))}<pre class="copy">${esc(paramsText(f.name, d.exif))}</pre>`;
      out.appendChild(div);
    }
  });
}

/* ---------------- Portfolio ---------------- */
function renderPortfolio() {
  view.innerHTML = `
  <div class="card"><h1>Portfolio</h1><div class="chips"><span class="chip">10+ best photos</span><span class="chip">1 best photo</span></div>
   <ul><li>Go out in the early morning or late afternoon: soft light and active animals.</li><li>Use <b>3.5x</b> for shy animals and <b>1x</b> for close subjects.</li><li>Tap to focus, hold with both hands, elbows against your body. Take several shots of each.</li><li>Vary the subjects and techniques: close-up, habitat shot, low angle, backlit.</li><li>For each photo write: the subject, one challenge, and which lecture technique you used.</li><li>Wild animals only. Do not touch, bait or chase them.</li></ul>
   <div class="note">The portfolio also needs <b>all the photos from Assignments 1–4</b>. Final file: PDF named <code>MatricNo_Wildlife Photo Portfolio.pdf</code>.</div></div>
  ${checklistHtml("portfolio", PORT_CHECK)}
  <div class="card"><h2>📤 Before you upload</h2><p><b>Files:</b> up to 12 original JPEGs, your best ones.</p><ul>${HOWTO_FILES.map(s => `<li>${s}</li>`).join("")}</ul></div>
  <div class="card"><h2>🤖 Rate my portfolio photos</h2><div class="upload"><input type="file" id="pFiles" accept="image/jpeg,image/*" multiple></div>
   <div class="row"><button class="btn gold" id="pRun" disabled>Check photos</button><span class="hint" id="pHint">Choose photos first.</span></div><div id="pOut"></div></div>`;
  bindChecklist("portfolio", PORT_CHECK);
  portfolio.length = 0;
  $("#pFiles").addEventListener("change", async e => {
    portfolio.length = 0; $("#pOut").innerHTML = ""; $("#pHint").textContent = "Reading…";
    for (const f of [...e.target.files].slice(0, 12)) portfolio.push(await loadFile(f));
    $("#pRun").disabled = !portfolio.length; $("#pHint").textContent = `${portfolio.length} photo(s) ready.`;
  });
  $("#pRun").addEventListener("click", runPortfolio);
}
const PORT_CHECK = ["At least 10 portfolio photos, all wild animals", "Good variety of subjects and techniques", "All are original JPEGs with EXIF", "Camera parameters copied into the template", "Description written for each (subject, challenge, technique)", "Best photo chosen and explained", "Final PDF named MatricNo_Wildlife Photo Portfolio.pdf"];

function portContent(d) {
  return [{ type: "text", text:
`Portfolio photo for a university wildlife photography course. Judge: genuine wild animal (not pet/zoo), sharp subject, exposure, composition, and which lecture techniques are actually used. ${exifLine(d.exif)}. Average brightness ${d.stats.mean.toFixed(0)}/255.
Techniques to choose from: ${TECH_LIST}.
Be strict: only list a technique if you can really see it.

${PORT_SCHEMA}` }, { type: "image_url", image_url: { url: d.ai } }];
}

async function runPortfolio() {
  const out = $("#pOut"), btn = $("#pRun"); btn.disabled = true; out.innerHTML = "";
  for (let i = 0; i < portfolio.length; i++) {
    const d = portfolio[i];
    const div = document.createElement("div"); div.className = "slot"; div.style.marginTop = "12px";
    div.innerHTML = `<h4>#${i + 1} ${esc(d.file.name)}</h4><div class="pv"><img src="${d.url}" alt=""></div>${exifTable(d.exif)}${checkList(commonChecks(d))}<div class="ai"><p class="hint"><span class="spin" style="border-color:#0003;border-top-color:#000"></span>Asking the AI…</p></div>`;
    out.appendChild(div);
    try {
      const r = await callAI(portContent(d));
      portfolio[i].result = r;
      div.querySelector(".ai").innerHTML = `${renderPort(r)}<h3>Camera parameters for the template</h3><pre class="copy">${esc(paramsText("#" + (i + 1), d.exif))}</pre>`;
    } catch (e) {
      div.querySelector(".ai").innerHTML = `<div class="warnbox">${esc(e.message)}</div>`;
      if (/401|credits|API key/i.test(e.message)) break;
    }
  }
  const ranked = portfolio.map((d, i) => [i + 1, Number(d.result?.score_out_of_10)]).filter(x => !isNaN(x[1])).sort((a, b) => b[1] - a[1]);
  if (ranked.length) out.insertAdjacentHTML("afterbegin", `<div class="okbox"><b>Best photo candidates (AI score):</b> ${ranked.slice(0, 3).map(r => `#${r[0]} (${r[1]}/10)`).join(", ")}</div>`);
  btn.disabled = false;
}

/* ---------------- Composition check (one photo, one rule; separate from Assignment 4) ---------------- */
const COMP_INFO = {
  "Leading lines": "Lines in the scene (a branch, a leaf vein, a path, a log edge) that point the viewer's eye towards the animal.",
  "Framing": "Natural frames around the animal (leaves, branches, a hole in foliage) that enclose it and focus attention on it.",
  "Contrast": "A clear difference in colour or brightness between the animal and its background (pale on dark, bright on dull, or complementary colours) so it stands out.",
  "Rule of thirds": "The animal (or its eye) sits on or near one of the four points where the thirds grid lines cross, not in the dead centre.",
  "Rule of space": "The animal faces or moves into empty space in the frame, rather than looking out of the picture or being squeezed against the edge.",
  "Rule of odds": "An odd number of subjects (1, 3, 5) arranged so the picture feels natural and balanced.",
  "Golden ratio": "The main subject is placed along the golden ratio / spiral proportions (close to the thirds points, slightly nearer the centre).",
  "Texture": "Surface detail (shell, bark, skin, scales) is sharp and made a main feature of the picture.",
  "Shapes and patterns": "Repeated or strong shapes and patterns (rings of a shell, leaf veins, rows of legs) form the picture.",
  "Perspective": "The camera position and angle (low, high, close) give a clear sense of depth or scale.",
  "Point of view": "An unusual or deliberate viewpoint (eye level with the animal, from below or above) that shows it in a fresh way.",
  "Subject-foreground-background": "A clear separation of subject, foreground and background, giving layers and depth, usually with a clean background."
};
const COMP_RULE_LIST = Object.keys(COMP_INFO);
const COMP_SCHEMA = `${RATING_GUIDE}
Reply with ONLY one JSON object (no markdown) in this exact shape:
{
 "verdict": "meets | partly | not_yet",
 "verdict_reason": "one or two sentences: does this photo clearly show the chosen rule, yes or no, and why",
 "rule_checked": "the rule the student chose",
 "rule_clearly_visible": true,
 "rating_out_of_10": 0,
 "strongest_rule_seen": "the rule (from the list) that is actually strongest in this photo, even if it is not the chosen one",
 "wildlife_subject": {"pass": true, "comment": "what animal; wild vs domestic/captive"},
 "criteria": [{"name": "Rule clearly shown / Intentional / Subject sharp and big enough / Background and clutter", "status": "pass|warn|fail", "comment": "specific visible evidence"}],
 "estimated_marks": {"technique_out_of_3": 0, "wildlife_out_of_1": 0, "note": "description mark (1) is judged separately from the student's own text"},
 "problems": ["what weakens this composition"],
 "how_to_fix": ["concrete re-shoot instructions for a realme 16 Pro+ phone"],
 "retake_settings": [{"setting": "ISO", "value": "100", "why": "one short line"}],
 "draft_description": "2-3 sentences the student can adapt: the animal, where the rule is used (say exactly where the lines/frame/contrast are), and the camera settings from the EXIF if given"
}`;

function renderComp() {
  view.innerHTML = `
  <div class="card"><h1>🎯 Composition check</h1><div class="chips"><span class="chip">any number of photos</span><span class="chip">you choose the rule</span></div>
   <p class="sub">Check <b>one photo at a time</b> against <b>one composition rule</b> you choose, such as leading lines, framing or contrast. You do not need a full set of photos, and this does not change Assignment 4.</p>
   <ol><li>Choose one or more photos. Each one gets its own row.</li><li>Pick the rule you aimed for in that row.</li><li>Tap <b>Check this photo</b> for a verdict, a rating out of 10, estimated marks, fixes and a description you can copy.</li></ol>
   <div class="note">Rules offered are the ones from your lecture notes. Tip: the rule must be easy to see at a glance, with the animal sharp and big enough in the frame.</div></div>
  <div class="card"><h2>📤 Your photos</h2><input type="file" id="cFiles" accept="image/jpeg,image/*" multiple><div id="cRows"></div></div>`;
  $("#cFiles").addEventListener("change", async e => {
    const box = $("#cRows"); box.innerHTML = "";
    for (const f of [...e.target.files].slice(0, 12)) {
      const row = document.createElement("div"); row.className = "slot"; row.style.marginTop = "12px";
      row.innerHTML = `<h4>${esc(f.name)}</h4><p class="hint">Reading…</p>`; box.appendChild(row);
      try {
        const d = await loadFile(f);
        row.innerHTML = `<h4>${esc(f.name)}</h4><div class="pv"><img src="${d.url}" alt="">${""}</div>${exifTable(d.exif)}
          <label class="hint" style="display:block;margin-top:8px"><b>Which rule did you aim for?</b></label>
          <select class="cRule" style="width:100%;padding:6px">${COMP_RULE_LIST.map(r => `<option>${r}</option>`).join("")}</select>
          <p class="hint cInfo" style="margin:6px 0"></p>
          <div class="row"><button class="btn gold cGo">Check this photo</button></div><div class="cOut"></div>`;
        const sel = row.querySelector(".cRule"), info = row.querySelector(".cInfo");
        const upd = () => { info.textContent = COMP_INFO[sel.value]; }; sel.addEventListener("change", upd); upd();
        row.querySelector(".cGo").addEventListener("click", () => runComp(d, sel.value, row));
      } catch (err) { row.innerHTML = `<h4>${esc(f.name)}</h4><div class="warnbox">Could not read this image.</div>`; }
    }
  });
}
async function runComp(d, rule, row) {
  const btn = row.querySelector(".cGo"), out = row.querySelector(".cOut");
  btn.disabled = true; btn.innerHTML = `<span class="spin"></span>Checking…`;
  out.innerHTML = `<p class="hint">Asking ${esc(getModel())}…</p>`;
  try {
    const r = await callAI([{ type: "text", text:
`Composition check for a university wildlife photography course (Assignment 4 style, but for ONE photo). The student says this photo demonstrates the rule: "${rule}". Meaning of that rule: ${COMP_INFO[rule]}
Check: (1) is "${rule}" clearly and intentionally applied, and easy to see at a glance; (2) is the composition effective and visually strong; (3) is the animal sharp and large enough; (4) is it a genuine wild animal. Be strict: if the chosen rule is not really there, say so and name the rule that IS strongest, choosing only from: ${COMP_RULE_LIST.join(", ")}.
${exifLine(d.exif)}. Average brightness ${d.stats.mean.toFixed(0)}/255.

${COMP_SCHEMA}` }, { type: "image_url", image_url: { url: d.ai } }]);
    out.innerHTML = renderCompResult(r);
  } catch (e) { out.innerHTML = `<div class="warnbox"><b>AI check failed.</b> ${esc(e.message)}</div>`; }
  btn.disabled = false; btn.textContent = "Check again";
}
function renderCompResult(r) {
  const m = r.estimated_marks || {}, total = (Number(m.technique_out_of_3) || 0) + (Number(m.wildlife_out_of_1) || 0);
  const list = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  const vmap = { meets: ["okbox", "✅ The rule is clearly shown"], partly: ["note", "⚠ The rule is only partly shown"], not_yet: ["warnbox", "❌ The rule is not clearly shown"] };
  const v = vmap[r.verdict] || ["note", "Verdict unclear"];
  const other = r.strongest_rule_seen && r.rule_checked && r.strongest_rule_seen.toLowerCase() !== String(r.rule_checked).toLowerCase();
  return `<div class="result"><div class="${v[0]}" style="font-size:16px"><b>${v[1]}</b>${r.verdict_reason ? `<br>${esc(r.verdict_reason)}` : ""}</div>
   <div class="row"><div class="score">${esc(r.rating_out_of_10 ?? "?")}/10</div><div><b>${rateWord(r.rating_out_of_10)}</b><div class="hint">rating for “${esc(r.rule_checked || "")}”</div></div></div>
   ${other ? `<p><b>Strongest rule actually seen:</b> ${esc(r.strongest_rule_seen)}</p>` : ""}
   <div class="row"><div class="score">${total}/4</div><div class="hint">estimated technique (${esc(m.technique_out_of_3 ?? "?")}/3) + wildlife (${esc(m.wildlife_out_of_1 ?? "?")}/1). The description mark (+1) comes from your own text.</div></div>
   ${r.wildlife_subject ? `<div class="crit">${chipFor(r.wildlife_subject.pass ? "ok" : "bad")}<div><b>Wildlife subject:</b> ${esc(r.wildlife_subject.comment)}</div></div>` : ""}
   ${(r.criteria || []).map(c => `<div class="crit">${chipFor(c.status === "pass" ? "ok" : c.status === "fail" ? "bad" : "warn")}<div><b>${esc(c.name)}</b><br>${esc(c.comment)}</div></div>`).join("")}
   ${(r.problems || []).length ? `<h3>Could be better</h3><ul>${list(r.problems)}</ul>` : ""}
   ${(r.how_to_fix || []).length ? `<h3>How to fix</h3><ul>${list(r.how_to_fix)}</ul>` : ""}
   ${retakeHtml(r)}
   ${r.draft_description ? `<h3>Description to copy</h3>${copyBlock(r.draft_description)}` : ""}
   <p class="hint">AI opinions can be wrong. Treat this as advice, not a grade.</p></div>`;
}

/* ---------------- router + settings ---------------- */
function route() {
  const id = (location.hash.replace(/^#\/?/, "") || "home");
  nav.classList.remove("open");
  renderNav(id);
  if (id === "home") renderHome(); else if (id === "setup") renderSetup(); else if (id === "exif") renderExifTool();
  else if (id === "comp") renderComp(); else if (id === "portfolio") renderPortfolio(); else if (TASKS[id]) renderTask(id); else renderHome();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
$("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
$("#settingsBtn").addEventListener("click", () => { $("#keyInput").value = localStorage.getItem("wp_or_key") || ""; $("#modelInput").value = localStorage.getItem("wp_or_model") || ""; $("#settingsDlg").showModal(); });
$("#saveSettings").addEventListener("click", () => {
  const k = $("#keyInput").value.trim(), m = $("#modelInput").value.trim();
  k ? localStorage.setItem("wp_or_key", k) : localStorage.removeItem("wp_or_key");
  m ? localStorage.setItem("wp_or_model", m) : localStorage.removeItem("wp_or_model");
});
route();
