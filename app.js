/* =========================================================
   נתוני בסיס: קריטריונים, מדורים ותנאי סף
   THRESHOLDS[קריטריון][עמודת מדור] - null = אין תנאי סף
   ========================================================= */
const CRITERIA = [
  'סמכותיות', 'עבודת צוות', 'רצינות והשקעה', 'ניסוח', 'יחסי אנוש',
  'יכולת למידה גבוהה', 'עמידה בתנאי לחץ', 'ורסטיליות', 'חיבור לשטח',
  'סבלנות', 'להט בעשייה', 'עמידה מול קצינים', 'שינוי גישת הדרכה',
  'עצמאות', 'זיכרון',
];

const DEPARTMENTS = [
  'צפ"ה', 'רקטי', 'חק"א', 'נט"ר', 'תותחן', 'ניהו"ש', 'איכון',
  'רועם', 'הפעל"ש צאלים', 'הפעל"ש שבטה', 'מורן', 'רוכש', 'מיתר', 'fp',
];

const N = null;
const BASE_THRESHOLDS = [
  [5, 2, 2, 1, 2, 5, 2, 5, 5, 5, 5, 5, 4],
  [2, 3, 5, 5, 4, 3, 2, 5, 5, 4, 5, 5, 4],
  [5, 4, 5, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5],
  [2, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3],
  [5, 5, 5, 5, 5, 4, 5, 5, 3, 3, 5, 5, 4],
  [4, 4, 5, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5],
  [1, 2, 2, 5, 4, 2, 2, 5, 4, 4, 5, 5, 4],
  [1, 1, 2, 4, 2, 5, 1, 5, 5, 5, 5, 5, 5],
  [1, 1, 1, 5, 3, 1, 1, 3, 1, 1, 4, 4, 3],
  [1, 5, 5, 4, 5, 5, 5, 3, 3, 3, 5, 5, 3],
  [5, 4, 5, 5, 5, 4, 5, 5, 5, 5, 5, 5, 4],
  [5, 2, N, 1, 3, 5, 4, 5, 5, 5, 5, 5, 5],
  [5, 3, N, 4, 5, 5, 4, 5, 5, 5, 5, 5, 4],
  [5, 5, N, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5],
  [1, 5, N, 5, 5, 5, 4, 5, 5, 5, 5, 5, 3],
];

/* עמודת מדור fp - לפי סדר הקריטריונים למעלה */
const FP_THRESHOLDS = [4, 5, 5, 5, 5, 5, 3, 4, 4, 5, 5, 3, 4, 5, 5];
const THRESHOLDS = BASE_THRESHOLDS.map((row, i) => [...row, FP_THRESHOLDS[i]]);

const FAM_LABELS = ['מכירה בקושי', 'מכירה מעט', 'מכירה סביר', 'מכירה טוב', 'מכירה היטב'];
const DEFAULT_FAM = 3; // משקל למילוי ישן שאין בו מדד היכרות

const STEPS = [
  { title: 'הגדרות', icon: 'users' },
  { title: 'מילוי ציונים', icon: 'pen' },
  { title: 'סיכום', icon: 'table' },
  { title: 'שלישונים', icon: 'layers' },
  { title: 'כללים', icon: 'sliders' },
  { title: 'תוצאות', icon: 'flag' },
];
const TIERS = [
  { key: 'top', name: 'שליש עליון' },
  { key: 'mid', name: 'שליש אמצעי' },
  { key: 'low', name: 'שליש תחתון' },
];
const STORAGE_KEY = 'placementApp.v3';
const OLD_STORAGE_KEY = 'placementApp.v2';

/* =========================================================
   אייקונים (SVG) - בלי אימוג'ים
   ========================================================= */
const ICON_PATHS = {
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  table: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  star: '<path d="m12 2 3 7 7 .6-5.3 4.7L18.2 22 12 18l-6.2 4 1.5-7.7L2 9.6 9 9Z"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  next: '<path d="m15 18-6-6 6-6"/>',
  prev: '<path d="m9 18 6-6-6-6"/>',
  play: '<path d="M5 3 19 12 5 21Z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
};

const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

/* דרגות (שברונים) - מייצגות את מדד ההיכרות */
const chevrons = (n) =>
  `<svg class="chev" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<path d="M5 ${(21 - i * 3.6).toFixed(1)}l7-5 7 5"/>`).join('')}</svg>`;

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

const vibe = (ms = 10) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ } };

/* =========================================================
   ניהול מצב (state) ושמירה
   מדור = { id, name, col }  (col = עמודה בטבלת תנאי הסף, null = מדור חדש בלי תנאי סף)
   חניכה = { uid, name, ratings: { [מזהה מפקדת]: { fam, scores, at } } }
   ========================================================= */
const defaultDepts = () => DEPARTMENTS.map((name, i) => ({ id: i, name, col: i }));

const defaultState = () => ({
  step: 0,
  current: null,        // null = רשימת החניכות, מספר = טופס מילוי
  me: null,             // מזהה המפקדת שממלאת במכשיר הזה
  commanders: {},       // מזהה -> שם
  soldiers: [],
  thirds: { top: [], mid: [], low: [] },
  depts: defaultDepts(),
  rules: {},
  results: null,
  approved: false,
});

/* מעבר ממבנה ישן (גרסה 2): הציונים הקיימים עוברים למפקדת אחת */
const migrateV2 = (old) => {
  const cid = uid();
  const soldiers = (old.soldiers || []).map((s) => ({
    uid: uid(),
    name: s.name || '',
    ratings: Object.keys(s.scores || {}).length ? { [cid]: { fam: 0, scores: s.scores, at: Date.now() } } : {},
  }));
  const depts = old.depts || defaultDepts();
  const fpCol = DEPARTMENTS.length - 1;
  if (!depts.some((d) => d.col === fpCol)) {
    depts.push({ id: Math.max(-1, ...depts.map((d) => d.id)) + 1, name: 'fp', col: fpCol });
  }
  return { ...defaultState(), ...old, soldiers, commanders: { [cid]: 'מפקדת 1' }, me: soldiers.length ? cid : null, depts, current: null };
};

const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) return { ...defaultState(), ...saved };
    const old = JSON.parse(localStorage.getItem(OLD_STORAGE_KEY));
    return old ? migrateV2(old) : defaultState();
  } catch (e) {
    return defaultState();
  }
};

let state = loadState();
let splashOpen = true;

const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

let toastTimer;
const toast = (msg) => {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
};

/* =========================================================
   עזרים: שמות, ציונים משוקללים, שלישונים
   ========================================================= */
const nameOf = (id) => esc(state.soldiers[id].name || `חניכה ${id + 1}`);
const cname = (cid) => esc(state.commanders[cid] || 'מפקדת');

const average = (nums) => nums.reduce((a, b) => a + b, 0) / (nums.length || 1);

/* המילוי של המפקדת שמחוברת עכשיו */
const mine = (id) => state.soldiers[id].ratings[state.me] || { fam: 0, scores: {} };
const ensureMine = (id) => {
  const ratings = state.soldiers[id].ratings;
  if (!ratings[state.me]) ratings[state.me] = { fam: 0, scores: {}, at: 0 };
  return ratings[state.me];
};
const myRated = (id) => Object.keys(mine(id).scores).length;
const myAverage = (id) => average(Object.values(mine(id).scores));

/* מי מילאה על החניכה */
const hasContent = (r) => r && (r.fam || Object.keys(r.scores || {}).length);
const raterList = (id) => Object.entries(state.soldiers[id].ratings).filter(([, r]) => hasContent(r));

/* ציון משותף: ממוצע משוקלל של המפקדות לפי מדד ההיכרות שלהן */
const scoreOf = (id, c) => {
  let sum = 0;
  let weight = 0;
  Object.values(state.soldiers[id].ratings).forEach((r) => {
    const v = r.scores && r.scores[c];
    if (v) {
      const w = r.fam || DEFAULT_FAM;
      sum += v * w;
      weight += w;
    }
  });
  return weight ? Math.round((sum / weight) * 100) / 100 : 0;
};

const soldierAverage = (id) => average(CRITERIA.map((_, c) => scoreOf(id, c)));

const fmt = (v) => (v ? (Number.isInteger(v) ? String(v) : v.toFixed(1)) : '–');

const thirdOf = (id) => TIERS.map((t) => t.key).find((k) => state.thirds[k].includes(id));

const unplacedIds = () => state.soldiers.map((_, i) => i).filter((i) => !thirdOf(i));

const getRule = (d) => ({ top: 0, mid: 0, low: 0, ...state.rules[d] });

const requestedTotal = () =>
  state.depts.reduce((sum, d) => sum + TIERS.reduce((s, t) => s + getRule(d.id)[t.key], 0), 0);

const invalidateResults = () => { state.results = null; state.approved = false; };

/* =========================================================
   עריכת שלישונים על ידי המ"פ
   ========================================================= */
const removeFromThirds = (id) =>
  TIERS.forEach(({ key }) => { state.thirds[key] = state.thirds[key].filter((x) => x !== id); });

const putInThird = (id, key) => {
  removeFromThirds(id);
  state.thirds[key].push(id);
};

const moveInThird = (key, index, delta) => {
  const list = state.thirds[key];
  const target = index + delta;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
};

/* =========================================================
   לוגיקת השיבוץ (מדור חדש בלי תנאי סף: כולן מתאימות, ההתאמה היא הממוצע הכללי)
   ========================================================= */
const meetsThresholds = (id, dept) =>
  dept.col === null || THRESHOLDS.every((row, c) => row[dept.col] === null || scoreOf(id, c) >= row[dept.col]);

const fitScore = (id, dept) => {
  if (dept.col === null) return soldierAverage(id);
  const relevant = THRESHOLDS
    .map((row, c) => (row[dept.col] === null ? null : scoreOf(id, c)))
    .filter((v) => v !== null);
  return average(relevant);
};

const pickForThird = (dept, key, count, taken) =>
  state.thirds[key]
    .map((id, pos) => ({ id, pos }))
    .filter(({ id }) => !taken.has(id) && meetsThresholds(id, dept))
    .sort((a, b) => fitScore(b.id, dept) - fitScore(a.id, dept) || a.pos - b.pos)
    .slice(0, count);

const runPlacement = () => {
  const taken = new Set();
  const results = {};

  state.depts.forEach((dept) => {
    const rule = getRule(dept.id);
    const picked = [];
    let missing = 0;

    TIERS.forEach(({ key }) => {
      const chosen = pickForThird(dept, key, rule[key], taken);
      chosen.forEach(({ id }) => taken.add(id));
      missing += rule[key] - chosen.length;
      picked.push(...chosen.map(({ id }) => ({ id, third: key, fit: fitScore(id, dept) })));
    });

    results[dept.id] = { picked, missing };
  });

  state.results = results;
  state.approved = false;
  saveState();
};

/* =========================================================
   שיתוף בין מפקדות: ייצוא וייבוא קובץ, עם מיזוג
   ========================================================= */
const exportFile = async () => {
  if (!state.soldiers.length) return toast('אין עדיין רשימת חניכות לייצוא');
  const who = (state.commanders[state.me] || 'ציונים').replace(/\s+/g, '-');
  const payload = JSON.stringify({ kind: 'placement-ratings', v: 3, commanders: state.commanders, soldiers: state.soldiers });
  const file = new File([payload], `שיבוץ-${who}.json`, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'ציוני חניכות' });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast('הקובץ נשמר במכשיר');
};

const importData = (text) => {
  let data;
  try { data = JSON.parse(text); } catch (e) { return toast('הקובץ לא תקין'); }
  if (!data || data.kind !== 'placement-ratings' || !Array.isArray(data.soldiers)) {
    return toast('זה לא קובץ של האפליקציה');
  }

  const myName = state.me ? state.commanders[state.me] : null;
  const sameList = state.soldiers.some((l) => data.soldiers.some((s) => s.uid === l.uid));
  let updated = 0;

  if (!state.soldiers.length || !sameList) {
    if (state.soldiers.length && !confirm('הקובץ שייך לרשימת חניכות אחרת. להחליף את הרשימה הקיימת ואת כל הציונים במכשיר?')) return;
    state.soldiers = data.soldiers;
    state.thirds = { top: [], mid: [], low: [] };
    state.current = null;
    state.commanders = { ...(data.commanders || {}) };
    if (state.me && myName) state.commanders[state.me] = myName;
    updated = state.soldiers.reduce((n, s) => n + Object.values(s.ratings || {}).filter(hasContent).length, 0);
  } else {
    data.soldiers.forEach((inc) => {
      const local = state.soldiers.find((l) => l.uid === inc.uid);
      if (!local) { state.soldiers.push(inc); return; }
      if (!local.name && inc.name) local.name = inc.name;
      Object.entries(inc.ratings || {}).forEach(([cid, r]) => {
        if (cid === state.me && (local.ratings[cid]?.at || 0) >= (r.at || 0)) return;
        const mineNow = local.ratings[cid];
        if (!mineNow || (r.at || 0) > (mineNow.at || 0)) { local.ratings[cid] = r; updated += 1; }
      });
    });
    Object.entries(data.commanders || {}).forEach(([cid, name]) => {
      if (!state.commanders[cid] || cid !== state.me) state.commanders[cid] = name;
    });
  }

  invalidateResults();
  saveState();
  render(true);
  toast(updated ? `נטענו ${updated} מילויים` : 'אין בקובץ מילויים חדשים');
};

/* =========================================================
   מסך פתיחה - מכ"ם
   ========================================================= */
const STEP_INFO = [
  { t: 'מילוי ציונים', d: 'כל מפקדת ממלאת ציונים ומדד היכרות על כל חניכה, גם במקביל לאחרות.' },
  { t: 'שלישונים', d: 'המ"פ מסדרת את החניכות בשלושה שלישים, מהגבוהה לנמוכה.' },
  { t: 'שיבוץ', d: 'המערכת בוחרת לכל מדור את החניכות שעומדות בתנאי הסף שלו.' },
];

const COMPASS_SVG = `
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <circle class="cp-ring" cx="40" cy="40" r="36"/>
    <path class="cp-tick" d="M40 6v5M40 69v5M6 40h5M69 40h5"/>
    <text class="cp-n" x="40" y="21">N</text>
    <g class="needle idle" id="needle">
      <path d="M40 14 L46 40 L40 36 L34 40Z" fill="#c9705a"/>
      <path d="M40 66 L46 40 L40 44 L34 40Z" fill="#f5ead9"/>
    </g>
    <circle cx="40" cy="40" r="3" fill="#5e4a3c"/>
  </svg>`;

let splashTimer;

const renderSplash = () => {
  const hasData = state.soldiers.length > 0;
  document.getElementById('splash').innerHTML = `
    <div class="sp-photo blur"></div><div class="sp-photo clear"></div><div class="sp-shade"></div>
    <img class="sp-logo" src="logo.png" alt="">
    <button class="sp-compass" id="compass" aria-label="מצפן">${COMPASS_SVG}</button>
    <div class="splash-inner">
      <span class="eyebrow">ברוכות הבאות</span>
      <h1>שיבוץ חניכות<br>למדורים</h1>
      <div class="how">${STEP_INFO.map((s, i) => `<button class="s${i + 1}" data-step="${i}"><b>${i + 1}</b>${s.t}</button>`).join('')}</div>
      <p class="how-text" id="howText"></p>
      <div class="slide" id="slide">
        <div class="slide-fill" id="slideFill"></div>
        <span class="slide-label" id="slideLabel">${hasData ? 'החליקי כדי להמשיך' : 'החליקי כדי להתחיל'}</span>
        <button class="slide-handle" id="slideHandle" aria-label="${hasData ? 'המשך מאיפה שעצרתי' : 'כניסה למערכת'}">${icon('next')}</button>
      </div>
      ${hasData ? '<button class="btn block" data-action="enter">התחלה מחדש</button>' : ''}
    </div>
    <div class="credit">פותח ע"י סמל נוגה בר-לב</div>`;
};

const setSplashStep = (i) => {
  document.querySelectorAll('.how button').forEach((b, k) => b.classList.toggle('active', k === i));
  const box = document.getElementById('howText');
  if (!box) return;
  box.classList.remove('show');
  void box.offsetWidth;
  box.textContent = STEP_INFO[i].d;
  box.classList.add('show');
};

const initSplash = () => {
  const splash = document.getElementById('splash');
  const hasData = state.soldiers.length > 0;

  /* שלבים: מתחלפים לבד, ולחיצה בוחרת שלב */
  let cur = 0;
  setSplashStep(0);
  splashTimer = setInterval(() => { cur = (cur + 1) % STEP_INFO.length; setSplashStep(cur); }, 3200);
  splash.querySelectorAll('.how button').forEach((b) => b.addEventListener('click', () => {
    clearInterval(splashTimer);
    cur = +b.dataset.step;
    setSplashStep(cur);
    vibe(8);
  }));

  /* פרלקסה של התמונה + מחט המצפן עוקבת אחרי האצבע/העכבר */
  const compass = document.getElementById('compass');
  const needle = document.getElementById('needle');
  let angle = 0;
  splash.addEventListener('pointermove', (e) => {
    splash.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
    splash.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
    const r = compass.getBoundingClientRect();
    angle = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    needle.classList.remove('idle', 'spin');
    needle.style.transform = `rotate(${angle}deg)`;
  });
  compass.addEventListener('click', () => {
    needle.classList.remove('idle');
    needle.classList.add('spin');
    angle += 720 + Math.random() * 180;
    needle.style.transform = `rotate(${angle}deg)`;
    vibe(15);
    setTimeout(() => {
      needle.classList.remove('spin');
      needle.style.transition = 'none';
      angle %= 360;
      needle.style.transform = `rotate(${angle}deg)`;
      void needle.getBoundingClientRect();
      needle.style.transition = '';
    }, 1050);
  });

  /* החלקה לכניסה (גם לחיצה רגילה או מקלדת עובדות) */
  const slide = document.getElementById('slide');
  const handle = document.getElementById('slideHandle');
  const fill = document.getElementById('slideFill');
  const label = document.getElementById('slideLabel');
  let startX = 0;
  let dx = 0;
  let max = 0;
  let dragging = false;
  let moved = false;
  const go = () => ACTIONS[hasData ? 'resume' : 'enter']();

  handle.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    max = slide.clientWidth - handle.offsetWidth - 8;
    handle.setPointerCapture(e.pointerId);
    handle.classList.add('drag');
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dx = Math.max(0, Math.min(max, startX - e.clientX));
    if (dx > 5) moved = true;
    handle.style.transform = `translateX(${-dx}px)`;
    fill.style.width = `${dx + handle.offsetWidth + 8}px`;
    label.style.opacity = String(1 - dx / max);
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('drag');
    if (moved && dx > max * 0.8) {
      vibe(25);
      go();
    } else {
      handle.style.transform = '';
      fill.style.width = '0';
      label.style.opacity = '1';
    }
    dx = 0;
    setTimeout(() => { moved = false; }, 60);
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
  handle.addEventListener('click', () => { if (!moved) go(); });
};

const closeSplash = () => {
  splashOpen = false;
  clearInterval(splashTimer);
  const el = document.getElementById('splash');
  el.classList.add('out');
  setTimeout(() => { el.hidden = true; }, 450);
};

/* =========================================================
   תבניות תצוגה לכל שלב
   ========================================================= */
const viewSetup = () => {
  const others = Object.entries(state.commanders).filter(([cid]) => cid !== state.me);
  const hasList = state.soldiers.length > 0;
  return `
  <div class="card rv">
    <h2>${icon('user')} מי ממלאת?</h2>
    <p class="muted">כל מפקדת ממלאת בשם שלה, והציונים נשמרים לפי השם. כך אפשר למלא על אותה חניכה בכמה מפקדות.</p>
    <input type="text" id="meName" value="${state.me ? esc(state.commanders[state.me]) : ''}" placeholder="שם המפקדת">
    <button class="btn signal block" data-action="saveMe">${icon('check')} ${state.me ? 'עדכון שם' : 'כניסה'}</button>
    ${others.length ? `<p class="muted tight">מפקדות נוספות במכשיר הזה, להחלפה:</p>
      <div class="chips">${others.map(([cid, n]) => `<button class="mk pick-me" data-action="switchMe" data-c="${cid}">${esc(n)}</button>`).join('')}</div>` : ''}
  </div>

  <div class="card rv">
    <h2>${icon('users')} ${hasList ? `רשימת חניכות (${state.soldiers.length})` : 'רשימת החניכות'}</h2>
    <p class="muted">${hasList
      ? 'יצירת רשימה חדשה מוחקת את כל הציונים והשלישונים הקיימים.'
      : 'מדביקות שמות, שם בכל שורה, או מזינות רק כמה חניכות יש. מפקדת שקיבלה קובץ מהמפקדת שיצרה את הרשימה לא יוצרת כאן כלום, רק מייבאת את הקובץ למטה.'}</p>
    <textarea id="names" rows="4" placeholder="שם בכל שורה"></textarea>
    <input type="number" id="count" min="3" max="80" placeholder="או: מספר חניכות, לדוגמה 24">
    <button class="btn signal block" data-action="start">${icon('play')} ${hasList ? 'יצירת רשימה חדשה' : 'יצירת הרשימה'}</button>
  </div>

  <div class="card rv">
    <h2>${icon('download')} מילוי במקביל עם מפקדות אחרות</h2>
    <p class="muted">כל מפקדת ממלאת במכשיר שלה. בסוף שולחות זו לזו את הקובץ (בווטסאפ, למשל) ומייבאות. הייבוא ממזג את המילויים ולא דורס מילויים של אחרות. כשכמה מפקדות מילאו על אותה חניכה, הציון הסופי הוא ממוצע משוקלל לפי מדד ההיכרות של כל אחת.</p>
    <div class="row">
      <button class="btn signal" data-action="exportFile">${icon('download')} ייצוא המילוי</button>
      <button class="btn" data-action="importPick">${icon('upload')} ייבוא קובץ</button>
    </div>
  </div>`;
};

const needSetup = () => `
  <div class="card rv">
    <h2>${icon('alert')} צריך להגדיר לפני שממלאים</h2>
    <p class="muted">${!state.me ? 'בחרי מי ממלאת.' : ''} ${!state.soldiers.length ? 'צרי רשימת חניכות או ייבאי קובץ.' : ''}</p>
    <button class="btn signal block" data-action="goTo" data-step="0">${icon('users')} להגדרות</button>
  </div>`;

const scaleButtons = (value, c) =>
  [1, 2, 3, 4, 5]
    .map((n) => `<button class="${value === n ? 'on' : ''}" data-action="score" data-c="${c}" data-v="${n}" aria-label="ציון ${n}">${n}</button>`)
    .join('');

const famButtons = (value) =>
  [1, 2, 3, 4, 5]
    .map((n) => `<button class="${value === n ? 'on' : ''}" data-action="fam" data-v="${n}" aria-label="היכרות ${n}">${chevrons(n)}<span>${n}</span></button>`)
    .join('');

const formMeter = () =>
  `<div class="meter">${state.soldiers.map((_, i) => `<span class="${i < state.current ? 'on' : i === state.current ? 'cur' : ''}"></span>`).join('')}</div>`;

const rosterMeter = () =>
  `<div class="meter">${state.soldiers.map((_, i) => `<span class="${myRated(i) === CRITERIA.length && mine(i).fam ? 'on' : myRated(i) || mine(i).fam ? 'cur' : ''}"></span>`).join('')}</div>`;

const rosterRow = (id) => {
  const r = mine(id);
  const done = myRated(id) === CRITERIA.length && r.fam;
  const started = myRated(id) > 0 || r.fam;
  const others = raterList(id).filter(([cid]) => cid !== state.me);
  return `
    <button class="soldier ${done ? 'done' : started ? 'part' : ''}" data-action="open" data-id="${id}">
      <span class="state">${done ? icon('check') : `<b>${id + 1}</b>`}</span>
      <span class="sd-main">
        <span class="sd-name">${nameOf(id)}</span>
        <span class="sd-sub">${started ? `מילאת ${myRated(id)} מתוך ${CRITERIA.length}${r.fam ? '' : ', חסר מדד היכרות'}` : 'עוד לא מילאת'}</span>
      </span>
      <span class="chips">${others.map(([cid, o]) => `<span class="mk"><b>${o.fam || '–'}</b>${cname(cid)}</span>`).join('')}</span>
    </button>`;
};

const viewRoster = () => {
  const doneCount = state.soldiers.filter((_, i) => myRated(i) === CRITERIA.length && mine(i).fam).length;
  return `
    <div class="card rv">
      <h2>${icon('list')} ${esc(state.commanders[state.me])}, מילוי על חניכות</h2>
      <p class="muted">בחרי חניכה כדי למלא. אפשר למלא בכל סדר, וגם על חניכה שמפקדת אחרת כבר מילאה עליה. המספר ליד שם מפקדת הוא מדד ההיכרות שלה.</p>
      ${rosterMeter()}
      <div class="live"><span>הושלמו <b>${doneCount}</b> מתוך ${state.soldiers.length}</span></div>
    </div>
    <div class="roster">${state.soldiers.map((_, i) => rosterRow(i)).join('')}</div>
    <button class="btn signal block" data-action="goTo" data-step="2">${icon('table')} לסיכום ${icon('next')}</button>`;
};

const viewForm = () => {
  const id = state.current;
  const s = state.soldiers[id];
  const r = mine(id);
  const last = id === state.soldiers.length - 1;
  const others = raterList(id).filter(([cid]) => cid !== state.me);
  return `
    <button class="btn ghost" data-action="backRoster">${icon('list')} חזרה לרשימה</button>
    <div class="card rv">
      <h2>חניכה ${id + 1} מתוך ${state.soldiers.length}</h2>
      ${formMeter()}
      <input type="text" id="name" value="${esc(s.name)}" placeholder="שם החניכה">
      ${others.length ? `<div class="chips tight">${others.map(([cid, o]) => `<span class="mk"><b>${o.fam || '–'}</b>${cname(cid)} כבר מילאה</span>`).join('')}</div>` : ''}
    </div>

    <div class="card rv fam">
      <h3>מדד היכרות</h3>
      <p class="muted">כמה את מכירה את החניכה הזו? ככל שההיכרות גבוהה יותר, הציונים שלך שוקלים יותר בחישוב.</p>
      <div class="fam-scale">${famButtons(r.fam)}</div>
      <div class="fam-label ${r.fam ? '' : 'none'}">${r.fam ? FAM_LABELS[r.fam - 1] : 'עוד לא נבחר מדד'}</div>
    </div>

    <div class="card rv">
      <div class="live"><span>דורגו <b>${myRated(id)}</b> מתוך ${CRITERIA.length}</span><span>הממוצע שלך <b>${myRated(id) ? myAverage(id).toFixed(2) : '–'}</b></span></div>
      ${CRITERIA.map((c, i) => `<div class="crit"><b>${c}</b><div class="scale">${scaleButtons(r.scores[i], i)}</div></div>`).join('')}
      <div class="row">
        <button class="btn" data-action="prevSoldier">${icon('prev')} קודמת</button>
        <button class="btn signal" data-action="nextSoldier">${last ? `לסיכום ${icon('check')}` : `הבאה ${icon('next')}`}</button>
      </div>
    </div>`;
};

const viewScores = () => {
  if (!state.me || !state.soldiers.length) return needSetup();
  return state.current === null || !state.soldiers[state.current] ? viewRoster() : viewForm();
};

const commanderCoverage = () =>
  Object.entries(state.commanders)
    .map(([cid, name]) => ({ cid, name, count: state.soldiers.filter((s) => hasContent(s.ratings[cid])).length }))
    .filter((c) => c.count > 0);

const viewSummary = () => {
  if (!state.soldiers.length) return needSetup();
  const cover = commanderCoverage();
  const empty = state.soldiers.map((_, i) => i).filter((i) => !raterList(i).length);
  return `
  <div class="card rv">
    <h2>${icon('users')} מי מילאה</h2>
    <div class="chips">${cover.map((c) => `<span class="mk"><b>${c.count}</b>${esc(c.name)}</span>`).join('') || '<span class="muted">עוד אין מילויים</span>'}</div>
    ${empty.length ? `<div class="warn">${icon('alert')} אין עדיין מילוי על ${empty.length} חניכות</div>` : ''}
  </div>
  <div class="card rv">
    <h2>${icon('table')} הציונים המשותפים</h2>
    <p class="muted">ממוצע משוקלל לפי מדד ההיכרות של כל מפקדת.</p>
    <div class="table-wrap"><table>
      <tr><th>שם</th><th>מילאו</th>${CRITERIA.map((c) => `<th>${c}</th>`).join('')}<th>ממוצע</th></tr>
      ${state.soldiers.map((s, id) => `
        <tr><td><b>${nameOf(id)}</b></td><td>${raterList(id).length}</td>
        ${CRITERIA.map((_, c) => `<td>${fmt(scoreOf(id, c))}</td>`).join('')}
        <td><b>${soldierAverage(id).toFixed(2)}</b></td></tr>`).join('')}
    </table></div>
    <button class="btn signal block" data-action="goTo" data-step="3">שלב הבא: שלישונים ${icon('next')}</button>
  </div>`;
};

const poolSlot = (id) => `
  <div class="slot">
    <span class="name">${nameOf(id)}</span>
    <span class="pick">${TIERS.map((t) => `<button class="${t.key}" data-action="toThird" data-id="${id}" data-k="${t.key}">${t.name.replace('שליש ', '')}</button>`).join('')}</span>
  </div>`;

const tierSlot = (key, id, index) => `
  <div class="slot">
    <span class="rank">${key === 'top' && index === 0 ? icon('star') : index + 1}</span>
    <span class="name">${nameOf(id)}</span>
    <button class="icon-btn" data-action="moveUp" data-k="${key}" data-i="${index}" aria-label="למעלה">${icon('up')}</button>
    <button class="icon-btn" data-action="moveDown" data-k="${key}" data-i="${index}" aria-label="למטה">${icon('down')}</button>
    <button class="icon-btn" data-action="unplace" data-id="${id}" aria-label="הסרה">${icon('x')}</button>
  </div>`;

const tierBlock = ({ key, name }) => `
  <div class="tier ${key}">
    <div class="tier-head">${name}<small>${state.thirds[key].length} חניכות</small></div>
    ${state.thirds[key].map((id, i) => tierSlot(key, id, i)).join('') || '<div class="empty">עדיין ריק. שבצי חניכות מהרשימה למעלה.</div>'}
  </div>`;

const viewThirds = () => {
  if (!state.soldiers.length) return needSetup();
  const pool = unplacedIds();
  return `
    <div class="card rv">
      <h2>${icon('layers')} השלישונים של המ"פ</h2>
      <p class="muted">שבצי כל חניכה בשליש, וסדרי אותן מהגבוהה לנמוכה. הראשונה בשליש העליון היא המצטיינת.</p>
      <b>ממתינות לשיבוץ (${pool.length})</b>
      ${pool.map(poolSlot).join('') || '<div class="empty">כל החניכות שובצו. אפשר להמשיך לכללים.</div>'}
    </div>
    ${TIERS.map(tierBlock).join('')}`;
};

const ruleCell = (d, { key, name }) => `
  <div class="rule-cell ${key}">
    <div class="lbl">${name}</div>
    <div class="stepper">
      <button data-action="rule" data-d="${d}" data-k="${key}" data-delta="-1" aria-label="פחות">${icon('minus')}</button>
      <b>${getRule(d)[key]}</b>
      <button data-action="rule" data-d="${d}" data-k="${key}" data-delta="1" aria-label="יותר">${icon('plus')}</button>
    </div>
  </div>`;

const deptCard = (dept) => `
  <div class="card rv">
    <div class="dept-head">
      <h3>${esc(dept.name)}</h3>
      <button class="icon-btn del" data-action="delDept" data-d="${dept.id}" aria-label="מחיקת המדור ${esc(dept.name)}">${icon('trash')}</button>
    </div>
    <div class="rule-grid">${TIERS.map((t) => ruleCell(dept.id, t)).join('')}</div>
  </div>`;

const viewRules = () => {
  const total = requestedTotal();
  const have = state.soldiers.length;
  return `
  <div class="card rv">
    <h2>${icon('sliders')} כמה חניכות מכל שליש בכל מדור</h2>
    <p class="muted">אפשר להוסיף מדור חדש או למחוק מדור שלא צריך. אפשר לחזור ולשנות בכל רגע, ואז לשבץ מחדש.</p>
    <div class="add-dept">
      <input type="text" id="deptName" placeholder="שם מדור חדש">
      <button class="btn signal" data-action="addDept">${icon('plus')} הוספה</button>
    </div>
    <div class="tally ${total > have ? 'over' : ''}">מבוקשות ${total} חניכות, בקורס ${have}${total > have ? ' (מבוקשות יותר ממה שיש)' : ''}</div>
  </div>
  ${state.depts.map(deptCard).join('') || '<div class="card empty">אין מדורים. הוסיפי מדור כדי להתחיל.</div>'}
  <button class="btn signal block" data-action="place">${icon('play')} שבצי לפי הכללים</button>`;
};

const chipFor = ({ id, third, fit }) => `<span class="chip ${third}">${nameOf(id)} (${fit.toFixed(1)})</span>`;

const resultCard = (dept) => {
  const { picked, missing } = state.results[dept.id] || { picked: [], missing: 0 };
  return `
    <div class="card rv"><h3>${esc(dept.name)}</h3>
      ${picked.map(chipFor).join('') || '<span class="muted">לא הוגדרו חניכות למדור</span>'}
      ${missing ? `<div class="warn">${icon('alert')} חסרות ${missing} חניכות שעומדות בתנאי הסף</div>` : ''}
    </div>`;
};

const viewResults = () => {
  if (!state.results) return `<div class="card rv"><p class="muted">עוד לא בוצע שיבוץ.</p><button class="btn signal block" data-action="goRules">${icon('sliders')} לכללים</button></div>`;
  const assigned = new Set(Object.values(state.results).flatMap((r) => r.picked.map((p) => p.id)));
  const free = state.soldiers.map((_, i) => i).filter((i) => !assigned.has(i));
  return `
    <div class="card rv">
      <h2>${icon('flag')} החלוקה למדורים</h2>
      ${state.approved
        ? `<div class="stamp-big">${icon('shield')} אושר על ידי המ"פ</div>`
        : '<p class="muted">בדקי את החלוקה. אם משהו לא מתאים, ערכי את הכללים ושבצי שוב.</p>'}
    </div>
    ${state.depts.map(resultCard).join('')}
    <div class="card rv"><h3>ללא שיבוץ</h3>${free.map((i) => `<span class="chip">${nameOf(i)}</span>`).join('') || 'אין'}</div>
    <div class="no-print">
      ${state.approved
        ? `<button class="btn signal block" data-action="pdf">${icon('download')} ייצוא ל-PDF</button>`
        : `<button class="btn signal block" data-action="approve">${icon('shield')} אישור המ"פ</button>`}
      <button class="btn block" data-action="goRules">${icon('sliders')} עריכת כללים</button>
    </div>`;
};

const VIEWS = [viewSetup, viewScores, viewSummary, viewThirds, viewRules, viewResults];

/* =========================================================
   ציור המסך
   ========================================================= */
const renderTabs = () => {
  document.getElementById('tabs').innerHTML = STEPS
    .map((s, i) => `<button class="tab ${i === state.step ? 'active' : i < state.step ? 'done' : ''}" data-action="goTo" data-step="${i}">${icon(s.icon)}${s.title}</button>`)
    .join('');
};

const render = (keepScroll = false) => {
  const scrollY = window.scrollY;
  document.getElementById('title').textContent = STEPS[state.step].title;
  document.getElementById('who').innerHTML = `${icon('user')} ${state.me ? cname(state.me) : 'בחרי מפקדת'}`;
  renderTabs();
  const view = document.getElementById('view');
  view.classList.toggle('enter', !keepScroll);
  view.innerHTML = VIEWS[state.step]();
  window.scrollTo(0, keepScroll ? scrollY : 0);
};

const goToStep = (step) => {
  state.step = step;
  saveState();
  render();
};

/* =========================================================
   פעולות המשתמשת
   ========================================================= */
const saveCurrentName = () => {
  const input = document.getElementById('name');
  if (input && state.current !== null && state.soldiers[state.current]) state.soldiers[state.current].name = input.value.trim();
};

const saveMe = () => {
  const name = document.getElementById('meName').value.trim();
  if (!name) return toast('כתבי שם מפקדת');
  if (state.me) {
    state.commanders[state.me] = name;
  } else {
    const cid = uid();
    state.commanders[cid] = name;
    state.me = cid;
  }
  saveState();
  render(true);
  toast(`שלום ${name}`);
};

const switchMe = (cid) => {
  state.me = cid;
  state.current = null;
  saveState();
  render(true);
  toast(`מילוי בשם ${state.commanders[cid]}`);
};

const startList = () => {
  if (!state.me) return toast('קודם כותבים מי ממלאת, למעלה');
  const lines = document.getElementById('names').value.split('\n').map((s) => s.trim()).filter(Boolean);
  const count = lines.length || parseInt(document.getElementById('count').value, 10);
  if (!count || count < 3) return alert('נא להזין לפחות 3 חניכות');
  if (state.soldiers.length && !confirm('זה ימחק את הציונים והשלישונים הקיימים. להמשיך?')) return;
  const { depts, rules, commanders, me } = state;
  state = {
    ...defaultState(), depts, rules, commanders, me,
    soldiers: Array.from({ length: count }, (_, i) => ({ uid: uid(), name: lines[i] || '', ratings: {} })),
  };
  goToStep(1);
};

const setScore = (criterion, value) => {
  saveCurrentName();
  const r = ensureMine(state.current);
  if (r.scores[criterion] === value) delete r.scores[criterion];
  else r.scores[criterion] = value;
  r.at = Date.now();
  invalidateResults();
  saveState();
  vibe();
  render(true);
};

const setFam = (value) => {
  saveCurrentName();
  const r = ensureMine(state.current);
  r.fam = r.fam === value ? 0 : value;
  r.at = Date.now();
  invalidateResults();
  saveState();
  vibe(14);
  render(true);
};

const moveSoldier = (delta) => {
  saveCurrentName();
  const next = state.current + delta;
  if (next >= state.soldiers.length) { state.current = null; return goToStep(2); }
  state.current = Math.max(0, next);
  saveState();
  render();
};

const changeThirds = (change) => {
  change();
  saveState();
  render(true);
};

const changeRule = (d, key, delta) => {
  const rule = getRule(d);
  state.rules[d] = { ...rule, [key]: Math.max(0, rule[key] + delta) };
  invalidateResults();
  saveState();
  render(true);
};

const addDept = () => {
  const input = document.getElementById('deptName');
  const name = input.value.trim();
  if (!name) return toast('כתבי שם למדור');
  if (state.depts.some((d) => d.name === name)) return toast('כבר יש מדור בשם הזה');
  const id = Math.max(-1, ...state.depts.map((d) => d.id)) + 1;
  state.depts.push({ id, name, col: null });
  invalidateResults();
  saveState();
  render(true);
  toast(`המדור "${name}" נוסף`);
};

const deleteDept = (id) => {
  const dept = state.depts.find((d) => d.id === id);
  if (!dept || !confirm(`למחוק את המדור "${dept.name}"?`)) return;
  state.depts = state.depts.filter((d) => d.id !== id);
  delete state.rules[id];
  invalidateResults();
  saveState();
  render(true);
  toast(`המדור "${dept.name}" נמחק`);
};

const placeAndShow = () => {
  if (!state.depts.length) return toast('אין מדורים לשיבוץ');
  if (unplacedIds().length && !confirm('יש חניכות שלא שובצו בשלישונים. להמשיך בלעדיהן?')) return;
  if (state.soldiers.some((_, i) => !raterList(i).length) && !confirm('יש חניכות שאף מפקדת לא מילאה עליהן, והן לא יעמדו בתנאי סף. להמשיך?')) return;
  runPlacement();
  goToStep(5);
};

const approvePlacement = () => {
  state.approved = true;
  saveState();
  vibe([20, 40, 30]);
  render();
};

const ACTIONS = {
  enter: () => { closeSplash(); goToStep(0); },
  resume: () => { closeSplash(); render(); },
  saveMe,
  switchMe: (el) => switchMe(el.dataset.c),
  start: startList,
  goTo: (el) => {
    saveCurrentName();
    const step = +el.dataset.step;
    if (step === 1) state.current = null;
    goToStep(step);
  },
  open: (el) => { state.current = +el.dataset.id; saveState(); render(); },
  backRoster: () => { saveCurrentName(); state.current = null; saveState(); render(); },
  score: (el) => setScore(+el.dataset.c, +el.dataset.v),
  fam: (el) => setFam(+el.dataset.v),
  prevSoldier: () => moveSoldier(-1),
  nextSoldier: () => moveSoldier(1),
  exportFile,
  importPick: () => document.getElementById('importFile').click(),
  toThird: (el) => changeThirds(() => putInThird(+el.dataset.id, el.dataset.k)),
  unplace: (el) => changeThirds(() => removeFromThirds(+el.dataset.id)),
  moveUp: (el) => changeThirds(() => moveInThird(el.dataset.k, +el.dataset.i, -1)),
  moveDown: (el) => changeThirds(() => moveInThird(el.dataset.k, +el.dataset.i, 1)),
  rule: (el) => changeRule(+el.dataset.d, el.dataset.k, +el.dataset.delta),
  addDept,
  delDept: (el) => deleteDept(+el.dataset.d),
  place: placeAndShow,
  approve: approvePlacement,
  pdf: () => window.print(),
  goRules: () => goToStep(4),
};

/* =========================================================
   האזנה לאירועים
   ========================================================= */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (el && ACTIONS[el.dataset.action]) ACTIONS[el.dataset.action](el);
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'name') { saveCurrentName(); saveState(); }
  if (e.target.id === 'importFile') {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => importData(String(reader.result));
    reader.readAsText(file);
    e.target.value = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'deptName') addDept();
  if (e.key === 'Enter' && e.target.id === 'meName') saveMe();
});

renderSplash();
initSplash();
render();
