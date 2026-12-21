/* =========================================================
   נתוני בסיס: שני מסלולים - קמ"ס וקמ"ד
   לכל מסלול: קריטריונים, מזהים קבועים, מדורים ותנאי סף
   thresholds[קריטריון][עמודת מדור] - null = אין תנאי סף
   המזהים (ids) הם של הציונים השמורים, והם משותפים לשני המסלולים:
   אותו קריטריון = אותו מזהה, כך שציונים לא מתערבבים.
   מזהים 2, 7 ו-11 היו של קריטריונים שהוסרו ולא משתמשים בהם שוב.
   17 = סדר וארגון (קמ"ס בלבד)
   ========================================================= */
const N = null;

const TRACKS = {
  kms: {
    label: 'מפקדת בקמ"ס',
    short: 'קמ"ס',
    criteria: [
      'סמכותיות', 'עבודת צוות', 'התבטאות בעל פה', 'יחסי אנוש',
      'יכולת למידה גבוהה', 'עמידה בתנאי לחץ', 'סבלנות', 'מוטיבציה',
      'שינוי גישת הדרכה', 'עצמאות', 'מוטוריקה', 'סדר וארגון',
    ],
    ids: [0, 1, 3, 4, 5, 6, 9, 10, 12, 13, 14, 17],
    departments: ['רועם', 'הפעל"ש צאלים', 'הפעל"ש שבטה', 'מורן', 'רוכש', 'מיתר'],
    thresholds: [
      [2, 3, 3, 4, 2, 2], // סמכותיות
      [5, 5, 3, 2, 3, 5], // עבודת צוות
      [3, 4, 4, 5, 5, 4], // התבטאות בעל פה
      [4, 5, 5, 4, 5, 4], // יחסי אנוש
      [4, 3, 5, 5, 5, 5], // יכולת למידה גבוהה
      [3, 4, 3, 3, 5, 3], // עמידה בתנאי לחץ
      [4, 4, 4, 3, 1, 1], // סבלנות
      [5, 3, 5, 2, 4, 4], // מוטיבציה
      [4, 5, 5, 5, 4, 4], // שינוי גישת הדרכה
      [5, 4, 4, 4, 4, 5], // עצמאות
      [1, 1, 1, 4, 3, 2], // מוטוריקה
      [2, 2, 2, 3, 4, 3], // סדר וארגון
    ],
  },
  kmd: {
    label: 'מפקדת בקמ"ד',
    short: 'קמ"ד',
    criteria: [
      'סמכותיות', 'עבודת צוות', 'התבטאות בעל פה', 'יחסי אנוש',
      'יכולת למידה גבוהה', 'עמידה בתנאי לחץ', 'חיבור לשטח',
      'סבלנות', 'מוטיבציה', 'שינוי גישת הדרכה',
      'עצמאות', 'מוטוריקה', 'חוסן', 'יוזמה והגדלת ראש',
    ],
    ids: [0, 1, 3, 4, 5, 6, 8, 9, 10, 12, 13, 14, 15, 16],
    departments: ['צפ"ה', 'רקטי', 'תק"א', 'נט"ר', 'תותחן', 'ניהו"ש', 'איכון', 'FP'],
    thresholds: [
      [5, 2, 2, 1, 2, 5, 2, 3], // סמכותיות
      [2, 3, 3, 4, 4, 3, 2, 2], // עבודת צוות
      [3, 5, 5, 3, 5, 5, 5, 5], // התבטאות בעל פה
      [5, 5, 4, 5, 5, 4, 4, 5], // יחסי אנוש
      [4, 4, 4, 2, 3, 5, 5, 4], // יכולת למידה גבוהה
      [2, 2, 2, 5, 4, 2, 2, 3], // עמידה בתנאי לחץ
      [2, 1, 1, 5, 5, 1, 1, 4], // חיבור לשטח
      [4, 5, 3, 4, 3, 3, 5, 3], // סבלנות
      [4, 4, 5, 5, 5, 4, 5, 4], // מוטיבציה
      [5, 3, 4, 3, 3, 5, 3, 3], // שינוי גישת הדרכה
      [4, 5, 4, 4, 4, 4, 4, 5], // עצמאות
      [1, 5, 5, 5, 5, 4, 4, 5], // מוטוריקה
      [1, 3, 1, 5, 3, 2, 3, 3], // חוסן
      [5, 4, 3, 2, 3, 5, 3, 5], // יוזמה והגדלת ראש
    ],
  },
};

/* המסלול הפעיל. משתנה כשהמפקדת בוחרת קמ"ס או קמ"ד (applyTrack) */
let CRITERIA;
let CRITERIA_IDS;
let DEPARTMENTS;
let THRESHOLDS;
const applyTrack = (key) => {
  const t = TRACKS[key] || TRACKS.kms;
  CRITERIA = t.criteria;
  CRITERIA_IDS = t.ids;
  DEPARTMENTS = t.departments;
  THRESHOLDS = t.thresholds;
};
applyTrack('kms');
const CRITERIA_VERSION = 5; // להעלות בכל שינוי בטבלה, כדי לבטל שיבוץ ישן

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
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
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
   room = קוד החדר המשותף (null = עוד לא בחדר)
   החניכות, המפקדות והציונים מסונכרנים בזמן אמת דרך החדר.
   שלישונים, כללים ותוצאות נשארים מקומיים אצל המ"פ.
   ========================================================= */
const defaultDepts = (track) => (track ? TRACKS[track].departments.map((name, i) => ({ id: i, name, col: i })) : []);

const defaultState = () => ({
  step: 0,
  current: null,        // null = רשימת החניכות, מספר = טופס מילוי
  me: null,             // מזהה המפקדת שממלאת במכשיר הזה
  room: null,           // קוד החדר המשותף
  commanders: {},       // מזהה -> שם
  soldiers: [],
  thirds: { top: [], mid: [], low: [] },
  track: null,          // 'kms' או 'kmd' - חובה לבחור לפני המילוי
  trackStore: {},       // מדורים וכללים של המסלול שלא פעיל כרגע: { kms: { depts, rules }, kmd: {...} }
  depts: [],
  rules: {},
  results: null,
  approved: false,
  nearOpen: {},         // אילו רשימות "נוספות" פתוחות, לפי מזהה מדור
  critVersion: CRITERIA_VERSION,
});

/* מעבר ממבנה ישן (גרסה 2): הציונים הקיימים עוברים למפקדת אחת */
const migrateV2 = (old) => {
  const cid = uid();
  const soldiers = (old.soldiers || []).map((s) => ({
    uid: uid(),
    name: s.name || '',
    ratings: Object.keys(s.scores || {}).length ? { [cid]: { fam: 0, scores: s.scores, at: Date.now() } } : {},
  }));
  return { ...defaultState(), ...old, soldiers, commanders: { [cid]: 'מפקדת 1' }, me: soldiers.length ? cid : null, depts: [], rules: {}, track: null, trackStore: {}, current: null, results: null, approved: false };
};

const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      const loaded = { ...defaultState(), ...saved };

      if (!TRACKS[loaded.track]) {
        /* מצב שנשמר לפני שהיו מסלולים: צריך לבחור קמ"ס או קמ"ד מחדש */
        loaded.track = null;
        loaded.depts = [];
        loaded.rules = {};
        loaded.trackStore = {};
      }
      applyTrack(loaded.track);
      loaded.trackStore = loaded.trackStore || {};
      loaded.depts = (loaded.depts || []).map((d) => {
        if (d.col !== null && Number.isInteger(d.id) && d.id === d.col && DEPARTMENTS[d.id]) {
          return { ...d, name: DEPARTMENTS[d.id] };
        }
        return d;
      });

      /* הטבלה השתנתה: שיבוץ שחושב לפי הטבלה הקודמת כבר לא תקף */
      if (saved.critVersion !== CRITERIA_VERSION) {
        loaded.results = null;
        loaded.approved = false;
        loaded.critVersion = CRITERIA_VERSION;
      }

      return loaded;
    }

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
   חיבור לשרת (Firebase Realtime Database)
   מבנה בשרת:
   rooms/{קוד}/soldiers/{uid} = { name, order }
   rooms/{קוד}/commanders/{cid} = שם
   rooms/{קוד}/ratings/{uid}/{cid} = { fam, at, s: { c0: ציון, c1: ... } }
   כל מפקדת כותבת רק לענף של עצמה, אז אין התנגשויות בציונים.
   ========================================================= */
let db = null;
let online = false;
let roomRef = null;

try {
  const cfg = window.FIREBASE_CONFIG;
  if (window.firebase && cfg && cfg.databaseURL && !cfg.databaseURL.includes('YOUR-PROJECT')) {
    firebase.initializeApp(cfg);
    db = firebase.database();
  }
} catch (e) {
  db = null;
}

const requireDb = () => {
  if (!db) { toast('החיבור לשרת עוד לא הוגדר (firebase-config.js)'); return false; }
  return true;
};

const withTimeout = (promise, ms = 10000) =>
  Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

/* כתיבה לחדר: מעדכנת כמה נתיבים בבת אחת */
const pushRemote = (updates) => {
  if (!db || !state.room) return;
  db.ref(`rooms/${state.room}`).update(updates).catch(() => toast('השמירה לשרת נכשלה'));
};

const normalizeRatings = (raw) => {
  const out = {};
  Object.entries(raw || {}).forEach(([cid, r]) => {
    const scores = {};
    Object.entries(r.s || {}).forEach(([k, v]) => {
      if (/^c\d+$/.test(k) && v) scores[+k.slice(1)] = v;
    });
    out[cid] = { fam: r.fam || 0, scores, at: r.at || 0 };
  });
  return out;
};

const toRemoteRating = (r) => {
  const s = {};
  Object.entries(r.scores || {}).forEach(([c, v]) => { if (v) s[`c${c}`] = v; });
  return { fam: r.fam || 0, at: r.at || 0, s };
};

const invalidateResults = () => { state.results = null; state.approved = false; };

/* קבלת נתונים מהשרת ומיזוגם למצב המקומי */
const applyRemote = (data) => {
  const before = JSON.stringify(state.soldiers.map((s) => s.ratings));
  const myName = state.me ? state.commanders[state.me] : null;

  state.commanders = { ...(data.commanders || {}) };
  if (state.me && myName && !state.commanders[state.me]) state.commanders[state.me] = myName;

  state.soldiers = Object.entries(data.soldiers || {})
    .sort((a, b) => (a[1].order || 0) - (b[1].order || 0))
    .map(([id, s]) => ({ uid: id, name: s.name || '', ratings: normalizeRatings((data.ratings || {})[id]) }));

  if (state.current !== null && !state.soldiers[state.current]) state.current = null;
  if (JSON.stringify(state.soldiers.map((s) => s.ratings)) !== before) invalidateResults();
};

const onRemote = (snap) => {
  const data = snap.val();
  if (!data) { toast('החדר לא נמצא בשרת'); return; }
  applyRemote(data);
  saveState();
  /* אם מקלידים עכשיו בשדה, לא מציירים מחדש כדי לא להפריע */
  const ae = document.activeElement;
  if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) return;
  render(true);
};

const unsubscribe = () => {
  if (roomRef) roomRef.off('value');
  roomRef = null;
};

const subscribe = () => {
  unsubscribe();
  if (!db || !state.room) return;
  roomRef = db.ref(`rooms/${state.room}`);
  roomRef.on('value', onRemote, () => toast('אין גישה לחדר. בדקי את כללי האבטחה ב-Firebase'));
};

if (db) {
  db.ref('.info/connected').on('value', (snap) => {
    online = !!snap.val();
    renderWho();
  });
}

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
/* רק ציונים של קריטריונים שקיימים היום */
const activeScores = (r) => CRITERIA_IDS.map((k) => (r.scores || {})[k]).filter(Boolean);
const myRated = (id) => activeScores(mine(id)).length;
const myAverage = (id) => average(activeScores(mine(id)));

/* מי מילאה על החניכה */
const hasContent = (r) => r && (r.fam || activeScores(r).length);
const raterList = (id) => Object.entries(state.soldiers[id].ratings).filter(([, r]) => hasContent(r));

/* ציון משותף: ממוצע משוקלל של המפקדות לפי מדד ההיכרות שלהן */
const scoreOf = (id, c) => {
  let sum = 0;
  let weight = 0;
  Object.values(state.soldiers[id].ratings).forEach((r) => {
    const v = r.scores && r.scores[CRITERIA_IDS[c]];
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
   לוגיקת השיבוץ
   כל החניכות משובצות תמיד (100%). מי שלא עומדת בתנאי הסף משובצת במדור
   הכי מתאים לה, ומסומנת עם הפערים. מדור חדש בלי תנאי סף: כולן מתאימות,
   וההתאמה היא הממוצע הכללי.
   ========================================================= */

/* הקריטריונים שהחניכה לא עומדת בהם למדור (ציון שלא מולא נחשב 0) */
const failedCriteria = (id, dept) => {
  if (dept.col === null) return [];
  return THRESHOLDS
    .map((row, c) => ({ c, need: row[dept.col], have: scoreOf(id, c) }))
    .filter(({ need, have }) => need !== null && have < need);
};

const meetsThresholds = (id, dept) => failedCriteria(id, dept).length === 0;

const fitScore = (id, dept) => {
  if (dept.col === null) return soldierAverage(id);
  const relevant = THRESHOLDS
    .map((row, c) => (row[dept.col] === null ? null : scoreOf(id, c)))
    .filter((v) => v !== null);
  return average(relevant);
};

const shortfall = (failed) => failed.reduce((sum, f) => sum + (f.need - f.have), 0);

const deptById = (id) => state.depts.find((d) => d.id === id);

const makePick = (id, dept) => ({
  id,
  third: thirdOf(id) || '',
  fit: fitScore(id, dept),
  failed: failedCriteria(id, dept).map(({ c, need, have }) => ({ c, need, have })),
});

/* השוואה: מי קרובה יותר לעמוד בתנאי הסף של המדור */
const closer = (a, b, dept) =>
  a.failed.length - b.failed.length
  || shortfall(a.failed) - shortfall(b.failed)
  || fitScore(b.id, dept) - fitScore(a.id, dept);

const tierIndex = (id) => TIERS.findIndex((t) => t.key === thirdOf(id));

const pickForThird = (dept, key, count, taken) => {
  const pool = state.thirds[key]
    .map((id, pos) => ({ id, pos, failed: failedCriteria(id, dept) }))
    .filter(({ id }) => !taken.has(id));

  const strict = pool
    .filter((c) => !c.failed.length)
    .sort((a, b) => fitScore(b.id, dept) - fitScore(a.id, dept) || a.pos - b.pos)
    .slice(0, count);
  if (strict.length >= count) return strict;

  const soft = pool
    .filter((c) => c.failed.length)
    .sort((a, b) => closer(a, b, dept) || a.pos - b.pos)
    .slice(0, count - strict.length);
  return [...strict, ...soft];
};

const runPlacement = () => {
  const taken = new Set();
  const results = {};
  const gaps = [];

  /* שלב 1: לפי המכסות בכל שליש */
  state.depts.forEach((dept) => {
    const rule = getRule(dept.id);
    const picked = [];
    TIERS.forEach(({ key }) => {
      const chosen = pickForThird(dept, key, rule[key], taken);
      chosen.forEach(({ id }) => taken.add(id));
      if (chosen.length < rule[key]) gaps.push({ deptId: dept.id, key, n: rule[key] - chosen.length });
      picked.push(...chosen.map(({ id }) => makePick(id, dept)));
    });
    results[dept.id] = { picked, missing: 0 };
  });

  /* שלב 2: משלימים מקומות חסרים מחניכות פנויות, קודם מהשליש הקרוב */
  gaps.forEach(({ deptId, key, n }) => {
    const dept = deptById(deptId);
    const ki = TIERS.findIndex((t) => t.key === key);
    const fill = state.soldiers.map((_, id) => id)
      .filter((id) => !taken.has(id))
      .map((id) => ({ id, failed: failedCriteria(id, dept), dist: tierIndex(id) < 0 ? 3 : Math.abs(tierIndex(id) - ki) }))
      .sort((a, b) => a.dist - b.dist || closer(a, b, dept))
      .slice(0, n);
    fill.forEach(({ id }) => { taken.add(id); results[deptId].picked.push(makePick(id, dept)); });
    results[deptId].missing += n - fill.length;
  });

  /* שלב 3: כל חניכה שעדיין בלי מדור משובצת במדור המתאים לה ביותר (גם מעבר למכסה) */
  const order = [...state.thirds.top, ...state.thirds.mid, ...state.thirds.low, ...unplacedIds()];
  order.filter((id) => !taken.has(id)).forEach((id) => {
    const options = state.depts
      .map((dept) => ({ dept, failed: failedCriteria(id, dept), fit: fitScore(id, dept) }))
      .sort((a, b) => {
        const ma = a.failed.length === 0 ? 0 : 1;
        const mb = b.failed.length === 0 ? 0 : 1;
        if (ma !== mb) return ma - mb;
        if (ma === 0) return b.fit - a.fit;
        return a.failed.length - b.failed.length || shortfall(a.failed) - shortfall(b.failed) || b.fit - a.fit;
      });
    if (!options.length) return;
    const { dept } = options[0];
    taken.add(id);
    results[dept.id].picked.push({ ...makePick(id, dept), extra: true });
  });

  state.results = results;
  state.approved = false;
  saveState();
};

/* =========================================================
   חדר משותף: יצירה, הצטרפות ויציאה
   ========================================================= */
const makeRoomCode = async () => {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  for (let t = 0; t < 5; t += 1) {
    const bytes = crypto.getRandomValues(new Uint8Array(5));
    const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
    const snap = await withTimeout(db.ref(`rooms/${code}/meta`).once('value'));
    if (!snap.exists()) return code;
  }
  throw new Error('no-code');
};

const createRoom = async () => {
  if (!state.me || !state.track) return toast('קודם כותבים מי ממלאת ובוחרים קמ"ס או קמ"ד, למעלה');
  if (!requireDb()) return;

  const lines = document.getElementById('names').value.split('\n').map((s) => s.trim()).filter(Boolean);
  const count = lines.length || parseInt(document.getElementById('count').value, 10);
  const legacy = !count && state.soldiers.length > 0; // רשימה מקומית מהגרסה הקודמת
  if (!legacy && (!count || count < 3)) return alert('נא להזין לפחות 3 חניכות');

  const list = legacy
    ? state.soldiers
    : Array.from({ length: count }, (_, i) => ({ uid: uid(), name: lines[i] || '', ratings: {} }));

  try {
    const code = await makeRoomCode();
    const data = { meta: { created: Date.now() }, commanders: { ...state.commanders }, soldiers: {}, ratings: {} };
    list.forEach((s, i) => {
      data.soldiers[s.uid] = { name: s.name || '', order: i };
      Object.entries(s.ratings || {}).forEach(([cid, r]) => {
        if (!hasContent(r)) return;
        data.ratings[s.uid] = data.ratings[s.uid] || {};
        data.ratings[s.uid][cid] = toRemoteRating(r);
      });
    });
    await withTimeout(db.ref(`rooms/${code}`).set(data));

    const { depts, rules, commanders, me, track, trackStore } = state;
    state = legacy
      ? { ...state, room: code, current: null }
      : { ...defaultState(), depts, rules, commanders, me, track, trackStore, soldiers: list, room: code };
    subscribe();
    toast(`החדר נוצר. הקוד: ${code}`);
    goToStep(1);
  } catch (e) {
    toast('לא הצלחתי ליצור חדר. בדקי חיבור לאינטרנט');
  }
};

const joinRoom = async () => {
  if (!state.me || !state.track) return toast('קודם כותבים מי ממלאת ובוחרים קמ"ס או קמ"ד, למעלה');
  if (!requireDb()) return;

  const code = document.getElementById('roomCode').value.trim().toUpperCase();
  if (code.length < 4) return toast('כתבי את קוד החדר');

  try {
    const snap = await withTimeout(db.ref(`rooms/${code}`).once('value'));
    const data = snap.val();
    if (!data || !data.soldiers) return toast('לא נמצא חדר עם הקוד הזה');

    const myName = state.commanders[state.me];
    await withTimeout(db.ref(`rooms/${code}/commanders/${state.me}`).set(myName));

    const { depts, rules, me, track, trackStore } = state;
    state = { ...defaultState(), depts, rules, me, track, trackStore, room: code };
    applyRemote({ ...data, commanders: { ...(data.commanders || {}), [me]: myName } });
    saveState();
    subscribe();
    toast('הצטרפת לחדר');
    goToStep(1);
  } catch (e) {
    toast('לא הצלחתי להצטרף. בדקי חיבור לאינטרנט');
  }
};

const leaveRoom = () => {
  if (!confirm('לצאת מהחדר? הציונים נשארים בחדר, ואפשר להצטרף שוב עם הקוד.')) return;
  unsubscribe();
  const { depts, rules, me, commanders, track, trackStore } = state;
  state = { ...defaultState(), depts, rules, me, track, trackStore, commanders: me ? { [me]: commanders[me] } : {} };
  saveState();
  render();
};

const copyCode = () => {
  const done = () => toast('הקוד הועתק');
  if (navigator.clipboard) navigator.clipboard.writeText(state.room).then(done, () => toast('לא הצלחתי להעתיק'));
  else toast('לא הצלחתי להעתיק');
};

const shareCode = async () => {
  const text = `קוד החדר לשיבוץ חניכות: ${state.room}`;
  if (navigator.share) {
    try { await navigator.share({ text, url: location.href }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  copyCode();
};

/* =========================================================
   מסך פתיחה - מכ"ם
   ========================================================= */
const STEP_INFO = [
  { t: 'מילוי ציונים', d: 'כל מפקדת ממלאת ציונים ומדד היכרות על כל חניכה, והשינויים של כולן מופיעים אצל כולן בזמן אמת.' },
  { t: 'שלישונים', d: 'המ"פ מסדרת את החניכות בשלושה שלישים, מהגבוהה לנמוכה.' },
  { t: 'שיבוץ', d: 'המערכת משבצת את כל החניכות. מי שלא עומדת בתנאי הסף משובצת במדור המתאים לה ביותר, ומסומנת.' },
];

let splashTimer;

const renderSplash = () => {
  const hasData = state.soldiers.length > 0;
  document.getElementById('splash').innerHTML = `
    <div class="sp-photo blur"></div><div class="sp-photo clear"></div><div class="sp-shade"></div>
    <img class="sp-logo" src="logo.png" width="54" height="75" alt="">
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
const viewRoomCards = () => {
  if (state.room) {
    const names = Object.values(state.commanders).map((n) => `<span class="mk">${esc(n)}</span>`).join('');
    return `
  <div class="card rv">
    <h2>${icon('users')} חדר משותף</h2>
    <p class="muted">מפקדת שמצטרפת לחדר מזינה את הקוד הזה. מרגע שהיא בפנים, כל ציון שכל אחת מזינה מופיע אצל כולן מיד.</p>
    <div class="room-code" dir="ltr">${esc(state.room)}</div>
    <div class="row">
      <button class="btn signal" data-action="shareCode">${icon('share')} שיתוף הקוד</button>
      <button class="btn" data-action="copyCode">${icon('copy')} העתקה</button>
    </div>
    <p class="muted tight">${state.soldiers.length} חניכות בחדר. מפקדות בחדר:</p>
    <div class="chips">${names}</div>
    <button class="btn ghost block" data-action="leaveRoom">${icon('x')} יציאה מהחדר</button>
  </div>`;
  }
  const hasLocal = state.soldiers.length > 0;
  return `
  <div class="card rv">
    <h2>${icon('users')} יצירת חדר חדש</h2>
    <p class="muted">${hasLocal
      ? 'יש במכשיר רשימה מהגרסה הקודמת. משאירות את השדות ריקים כדי להעלות אותה לחדר חדש, או ממלאות כדי ליצור רשימה אחרת.'
      : 'מפקדת אחת יוצרת את הרשימה ומקבלת קוד חדר. שאר המפקדות מצטרפות עם הקוד. מדביקות שמות, שם בכל שורה, או מזינות רק כמה חניכות יש.'}</p>
    <textarea id="names" rows="4" placeholder="שם בכל שורה"></textarea>
    <input type="number" id="count" min="3" max="80" placeholder="או: מספר חניכות, לדוגמה 24">
    <button class="btn signal block" data-action="createRoom">${icon('play')} יצירת חדר</button>
  </div>

  <div class="card rv">
    <h2>${icon('download')} הצטרפות לחדר קיים</h2>
    <p class="muted">קיבלת קוד ממפקדת אחרת? כתבי אותו כאן. את הרשימה לא יוצרים מחדש.</p>
    <input type="text" id="roomCode" dir="ltr" maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="קוד החדר">
    <button class="btn block" data-action="join">${icon('next')} הצטרפות</button>
  </div>`;
};

let draftName = null; // שם שהוקלד ועוד לא נשמר, כדי שלא ייעלם כשבוחרים מסלול

const viewSetup = () => `
  <div class="card rv">
    <h2>${icon('user')} מי ממלאת?</h2>
    <p class="muted">כל מפקדת ממלאת בשם שלה, מהמכשיר שלה. הציונים נשמרים לפי השם.</p>
    <input type="text" id="meName" value="${esc(draftName !== null ? draftName : (state.me ? state.commanders[state.me] || '' : ''))}" placeholder="שם המפקדת">
    <p class="muted tight">איפה את מפקדת? (חובה). זה קובע את הקריטריונים והמדורים.</p>
    <div class="track-pick" role="radiogroup" aria-label="מסלול">
      ${Object.entries(TRACKS).map(([k, t]) => `<button type="button" role="radio" aria-checked="${state.track === k}" class="${state.track === k ? 'on' : ''}" data-action="setTrack" data-track="${k}">${t.label}</button>`).join('')}
    </div>
    <button class="btn signal block" data-action="saveMe">${icon('check')} ${state.me ? 'עדכון' : 'כניסה'}</button>
  </div>
  ${viewRoomCards()}`;

const needSetup = () => `
  <div class="card rv">
    <h2>${icon('alert')} צריך להגדיר לפני שממלאים</h2>
    <p class="muted">${!state.me ? 'כתבי מי ממלאת.' : ''} ${!state.track ? 'בחרי אם את מפקדת בקמ"ס או בקמ"ד.' : ''} ${!state.soldiers.length ? 'צרי חדר חדש או הצטרפי לחדר קיים עם קוד.' : ''}</p>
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
      <p class="muted">בחרי חניכה כדי למלא. אפשר למלא בכל סדר, וגם על חניכה שמפקדת אחרת כבר מילאה עליה. מה שמפקדות אחרות ממלאות מופיע כאן מיד, והמספר ליד שמן הוא מדד ההיכרות שלהן.</p>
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
      ${CRITERIA.map((c, i) => `<div class="crit"><b>${c}</b><div class="scale">${scaleButtons(r.scores[CRITERIA_IDS[i]], CRITERIA_IDS[i])}</div></div>`).join('')}
      <div class="row">
        <button class="btn" data-action="prevSoldier">${icon('prev')} קודמת</button>
        <button class="btn signal" data-action="nextSoldier">${last ? `לסיכום ${icon('check')}` : `הבאה ${icon('next')}`}</button>
      </div>
    </div>`;
};

const viewScores = () => {
  if (!state.me || !state.track || !state.soldiers.length) return needSetup();
  return state.current === null || !state.soldiers[state.current] ? viewRoster() : viewForm();
};

const commanderCoverage = () =>
  Object.entries(state.commanders)
    .map(([cid, name]) => ({ cid, name, count: state.soldiers.filter((s) => hasContent(s.ratings[cid])).length }))
    .filter((c) => c.count > 0);

const viewSummary = () => {
  if (!state.track || !state.soldiers.length) return needSetup();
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
  if (!state.track || !state.soldiers.length) return needSetup();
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
    <div class="tally ${total > have ? 'over' : ''}">מבוקשות ${total} חניכות, בקורס ${have}${total > have ? ' (מבוקשות יותר ממה שיש, חלק מהמקומות יישארו חסרים)' : total < have ? ' (החניכות שנשארות ישובצו אוטומטית במדור המתאים להן)' : ''}</div>
  </div>
  ${state.depts.map(deptCard).join('') || '<div class="card empty">אין מדורים. הוסיפי מדור כדי להתחיל.</div>'}
  <button class="btn signal block" data-action="place">${icon('play')} שבצי לפי הכללים</button>`;
};

const gapText = (failed) =>
  failed.map((f) => `${CRITERIA[f.c]} ${f.have ? fmt(f.have) : 'לא מולא'} מתוך ${f.need}`).join(', ');

const chipFor = ({ id, third, fit, failed, extra }) => {
  const chip = `<span class="chip ${third}">${nameOf(id)} (${fit.toFixed(1)})</span>`;
  const notes = [];
  if (failed && failed.length) {
    notes.push(`<div class="why">${icon('alert')} לא עומדת בתנאי הסף, אך שובצה כאן כהתאמה הטובה ביותר. חסר: ${gapText(failed)}</div>`);
  }
  if (extra) notes.push('<div class="why info">שובצה מעבר למכסה שהוגדרה למדור</div>');
  return notes.length ? `<div class="soft">${chip}${notes.join('')}</div>` : chip;
};

/* הכי קרובות למדור מבין מי שלא שובצה בו, מכל שליש (גם כאלה ששובצו במדור אחר) */
const nearFor = (dept, excluded, limit = 3) =>
  state.soldiers.map((_, id) => id)
    .filter((id) => !excluded.has(id))
    .map((id) => ({ id, failed: failedCriteria(id, dept) }))
    .sort((a, b) => a.failed.length - b.failed.length || shortfall(a.failed) - shortfall(b.failed)
      || fitScore(b.id, dept) - fitScore(a.id, dept))
    .slice(0, limit);

const plainName = (id) => state.soldiers[id].name || `חניכה ${id + 1}`;

/* החלפה בשיבוץ: inId נכנסת למדור, במקום outId (או למקום פנוי כש-outId הוא null).
   אם inId משובצת במדור אחר, ההחלפה הדדית (outId עוברת לשם) או שנוצר שם מקום פנוי */
const swapPick = (deptId, inId, outId) => {
  const res = state.results;
  if (!res || !res[deptId]) return;
  const target = res[deptId];
  const dept = deptById(deptId);
  const ownerId = Object.keys(res).map(Number).find((d) => res[d].picked.some((p) => p.id === inId));
  if (ownerId === deptId) return;
  const ownerDept = ownerId === undefined ? null : deptById(ownerId);

  if (outId === null) {
    if (ownerDept && !confirm(`${plainName(inId)} משובצת כרגע ב${ownerDept.name}. להעביר אותה? ב${ownerDept.name} ייווצר מקום פנוי.`)) return;
    if (ownerDept) {
      const moved = res[ownerId].picked.find((p) => p.id === inId);
      res[ownerId].picked = res[ownerId].picked.filter((p) => p.id !== inId);
      if (!moved || !moved.extra) res[ownerId].missing += 1;
    }
    target.picked.push(makePick(inId, dept));
    target.missing = Math.max(0, target.missing - 1);
    toast(`${plainName(inId)} נוספה ל${dept.name}`);
  } else {
    const idx = target.picked.findIndex((p) => p.id === outId);
    if (idx < 0) return;
    if (ownerDept && !confirm(`${plainName(inId)} משובצת כרגע ב${ownerDept.name}. להחליף ביניהן, כך ש${plainName(outId)} תעבור ל${ownerDept.name}?`)) return;
    target.picked[idx] = makePick(inId, dept);
    if (ownerDept) {
      const j = res[ownerId].picked.findIndex((p) => p.id === inId);
      res[ownerId].picked[j] = makePick(outId, ownerDept);
      toast(`${plainName(inId)} ב${dept.name}, ${plainName(outId)} ב${ownerDept.name}`);
    } else {
      toast(`${plainName(inId)} שובצה ב${dept.name} במקום ${plainName(outId)}`);
    }
  }
  state.approved = false;
  saveState();
  render(true);
};

const swapControls = (dept, picked, missing, inId) => {
  const parts = [];
  if (picked.length === 1) {
    parts.push(`<button class="btn mini" data-action="swap" data-d="${dept.id}" data-in="${inId}" data-out="${picked[0].id}">שבצי במקום ${nameOf(picked[0].id)}</button>`);
  } else if (picked.length > 1) {
    parts.push(`<select class="swap-sel" data-d="${dept.id}" data-in="${inId}" aria-label="שבצי במקום">
      <option value="">שבצי במקום...</option>${picked.map((p) => `<option value="${p.id}">${nameOf(p.id)}</option>`).join('')}</select>`);
  }
  if (missing > 0) parts.push(`<button class="btn mini signal" data-action="fill" data-d="${dept.id}" data-in="${inId}">הוספה למקום הפנוי</button>`);
  return parts.length ? `<div class="swap-ctl">${parts.join('')}</div>` : '';
};

const nearBlock = (dept, picked, missing, owner) => {
  const near = nearFor(dept, new Set(picked.map((p) => p.id)), 5);
  if (!near.length) return '';
  const open = state.nearOpen[dept.id] ?? (missing > 0 || picked.some((p) => p.failed && p.failed.length));
  const rows = near.map(({ id, failed }) => {
    const t = TIERS.find((x) => x.key === thirdOf(id));
    return `<div class="soft">
      <span class="chip ${t ? t.key : ''}">${nameOf(id)} (${fitScore(id, dept).toFixed(1)})</span>
      <span class="tier-note">${t ? t.name : 'לא שובצה בשליש'} · ${owner[id] ? `משובצת ב${owner[id]}` : 'לא משובצת באף מדור'}</span>
      <div class="why">${failed.length ? `${icon('alert')} חסר: ${gapText(failed)}` : 'עומדת בכל תנאי הסף'}</div>
      ${swapControls(dept, picked, missing, id)}
    </div>`;
  }).join('');
  return `<details class="near" data-d="${dept.id}"${open ? ' open' : ''}>
    <summary class="near-title">נוספות שאולי יכולות להתאים (${near.length})</summary>${rows}</details>`;
};

const resultCard = (dept, owner) => {
  const { picked, missing } = state.results[dept.id] || { picked: [], missing: 0 };
  const strict = picked.filter((p) => !(p.failed && p.failed.length));
  const soft = picked.filter((p) => p.failed && p.failed.length);
  return `
    <div class="card rv"><h3>${esc(dept.name)}</h3>
      ${strict.length ? `<div class="grp-title ok">${icon('check')} שובצו ועומדות בכל תנאי הסף</div>${strict.map(chipFor).join('')}` : ''}
      ${soft.length ? `<div class="grp-title bad">${icon('alert')} שובצו כהתאמה הטובה ביותר, למרות שלא עומדות בכל תנאי הסף</div>${soft.map(chipFor).join('')}` : ''}
      ${!picked.length && !missing ? '<span class="muted">לא הוגדרו חניכות למדור</span>' : ''}
      ${missing ? `<div class="warn">${icon('alert')} חסרות ${missing} חניכות, אין מספיק חניכות בקורס</div>` : ''}
      ${picked.length || missing ? nearBlock(dept, picked, missing, owner) : ''}
    </div>`;
};

const viewResults = () => {
  if (!state.results) return `<div class="card rv"><p class="muted">עוד לא בוצע שיבוץ.</p><button class="btn signal block" data-action="goRules">${icon('sliders')} לכללים</button></div>`;
  const assigned = new Set(Object.values(state.results).flatMap((r) => r.picked.map((p) => p.id)));
  const free = state.soldiers.map((_, i) => i).filter((i) => !assigned.has(i));
  const owner = {};
  state.depts.forEach((d) => (state.results[d.id] ? state.results[d.id].picked : []).forEach((p) => { owner[p.id] = esc(d.name); }));
  return `
    <div class="card rv">
      <h2>${icon('flag')} החלוקה למדורים</h2>
      ${state.approved
        ? `<div class="stamp-big">${icon('shield')} אושר על ידי המ"פ</div>`
        : '<p class="muted">בדקי את החלוקה. אם משהו לא מתאים, אפשר להחליף חניכות ישירות כאן, או לערוך את הכללים ולשבץ שוב.</p>'}
    </div>
    ${state.depts.map((d) => resultCard(d, owner)).join('')}
    ${free.length
      ? `<div class="card rv"><h3>ללא שיבוץ</h3>${free.map((i) => `<span class="chip">${nameOf(i)}</span>`).join('')}</div>`
      : `<div class="card rv"><div class="grp-title ok">${icon('check')} כל ${state.soldiers.length} החניכות שובצו</div></div>`}
    <div class="no-print">
      ${state.approved
        ? `<button class="btn signal block" data-action="pdf">${icon('download')} ייצוא ל-PDF</button>`
        : `<button class="btn signal block" data-action="approve">${icon('shield')} אישור המ"פ</button>`}
      <button class="btn block" data-action="excel">${icon('table')} ייצוא לאקסל</button>
      <button class="btn block" data-action="goRules">${icon('sliders')} עריכת כללים</button>
    </div>`;
};

/* =========================================================
   ייצוא לאקסל (דוח רשמי לסגל)
   ========================================================= */
const exportExcel = async () => {
  if (!state.results) return toast('עוד לא בוצע שיבוץ');
  if (!window.ExcelJS) return toast('ספריית האקסל לא נטענה. בדקי חיבור לאינטרנט');

  const C = {
    head: 'FF5E4A3C', headText: 'FFFFFFFF', title: 'FF3D3329', muted: 'FF8C7E6E', warn: 'FFB0705F',
    band: 'FFF3EDE4', top: 'FFF3E8CF', mid: 'FFE6EADC', low: 'FFF4E1DA',
  };
  const thin = { style: 'thin', color: { argb: 'FFD9CDBB' } };
  const border = { top: thin, left: thin, bottom: thin, right: thin };
  const fill = (argb) => ({ type: 'pattern', pattern: 'solid', fgColor: { argb } });
  const tierName = (k) => (TIERS.find((t) => t.key === k) || { name: 'לא שובצה בשליש' }).name;

  const now = new Date();
  const total = state.soldiers.length;
  const subtitle = `תאריך הפקה: ${now.toLocaleDateString('he-IL')}   |   ${total} חניכות   |   סטטוס: ${state.approved ? 'מאושר על ידי המ"פ' : 'טרם אושר'}`;

  const wb = new ExcelJS.Workbook();
  wb.creator = 'מערכת שיבוץ למדורים';
  wb.created = now;

  const sheet = (name, widths, title, xSplit = 0) => {
    const ws = wb.addWorksheet(name, {
      views: [{ rightToLeft: true, state: 'frozen', xSplit, ySplit: 4 }],
      pageSetup: { orientation: 'landscape', paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true, printTitlesRow: '4:4' },
    });
    ws.columns = widths.map((width) => ({ width }));
    const t = ws.addRow([title]);
    ws.mergeCells(1, 1, 1, widths.length);
    t.height = 30;
    t.getCell(1).font = { bold: true, size: 16, color: { argb: C.title } };
    t.getCell(1).alignment = { horizontal: 'right', vertical: 'middle' };
    const s = ws.addRow([subtitle]);
    ws.mergeCells(2, 1, 2, widths.length);
    s.getCell(1).font = { size: 10, color: { argb: C.muted } };
    s.getCell(1).alignment = { horizontal: 'right' };
    ws.addRow(['']);
    return ws;
  };

  const header = (ws, labels) => {
    const r = ws.addRow(labels);
    r.height = 34;
    r.eachCell((c) => {
      c.font = { bold: true, color: { argb: C.headText } };
      c.fill = fill(C.head);
      c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      c.border = border;
    });
    return r;
  };

  const body = (ws, values) => {
    const r = ws.addRow(values);
    values.forEach((_, i) => {
      const c = r.getCell(i + 1);
      c.border = border;
      c.alignment = { horizontal: i === 0 ? 'right' : 'center', vertical: 'middle', wrapText: true };
    });
    return r;
  };

  const owner = {};
  state.depts.forEach((d) => ((state.results[d.id] || {}).picked || []).forEach((p) => { owner[p.id] = d.name; }));
  const ordered = [...state.thirds.top, ...state.thirds.mid, ...state.thirds.low, ...unplacedIds()];

  /* 1. שיבוץ למדורים */
  const ws1 = sheet('שיבוץ למדורים', [16, 22, 15, 11, 15, 52], 'שיבוץ חניכות למדורים');
  header(ws1, ['מדור', 'שם חניכה', 'שליש', 'ציון התאמה', 'עומדת בתנאי הסף', 'פערים מתנאי הסף']);
  state.depts.forEach((dept) => {
    const { picked, missing } = state.results[dept.id] || { picked: [], missing: 0 };
    if (!picked.length && !missing) return;
    const start = ws1.lastRow.number + 1;
    picked.forEach((p) => {
      const ok = !(p.failed && p.failed.length);
      const r = body(ws1, [dept.name, plainName(p.id), tierName(p.third), +p.fit.toFixed(2), ok ? 'כן' : 'לא', ok ? '' : gapText(p.failed)]);
      if (C[p.third]) r.getCell(3).fill = fill(C[p.third]);
      if (!ok) r.getCell(5).font = { bold: true, color: { argb: C.warn } };
      r.getCell(4).numFmt = '0.00';
    });
    if (missing) {
      const r = body(ws1, [dept.name, `חסרות ${missing} חניכות`, '', '', '', '']);
      r.getCell(2).font = { bold: true, color: { argb: C.warn } };
    }
    const end = ws1.lastRow.number;
    if (end > start) ws1.mergeCells(start, 1, end, 1);
    const dc = ws1.getCell(start, 1);
    dc.font = { bold: true };
    dc.fill = fill(C.band);
  });
  const assigned = new Set(Object.keys(owner).map(Number));
  const free = state.soldiers.map((_, i) => i).filter((i) => !assigned.has(i));
  ws1.addRow(['']);
  const fr = ws1.addRow(['ללא שיבוץ', free.map(plainName).join(', ') || 'אין']);
  ws1.mergeCells(fr.number, 2, fr.number, 6);
  fr.getCell(1).font = { bold: true };
  fr.getCell(2).alignment = { horizontal: 'right', wrapText: true };

  /* 2. שלישונים */
  const ws2 = sheet('שלישונים', [16, 9, 24, 14, 18], 'שלישונים (דירוג המ"פ)');
  header(ws2, ['שליש', 'דירוג', 'שם חניכה', 'ממוצע ציונים', 'מדור משובצת']);
  TIERS.forEach(({ key, name }) => {
    state.thirds[key].forEach((id, i) => {
      const r = body(ws2, [name, i + 1, plainName(id), +soldierAverage(id).toFixed(2), owner[id] || 'ללא שיבוץ']);
      r.getCell(1).fill = fill(C[key]);
      r.getCell(4).numFmt = '0.00';
    });
  });
  if (unplacedIds().length) {
    unplacedIds().forEach((id) => {
      body(ws2, ['לא שובצה בשליש', '', plainName(id), +soldierAverage(id).toFixed(2), owner[id] || 'ללא שיבוץ']).getCell(4).numFmt = '0.00';
    });
  }

  /* 3. סיכום ציונים משותף */
  const ws3 = sheet('סיכום ציונים', [22, 14, 10, ...CRITERIA.map(() => 11), 10], 'סיכום ציונים (ממוצע משוקלל לפי מדד היכרות)', 1);
  header(ws3, ['שם חניכה', 'שליש', 'מספר מפקדות', ...CRITERIA, 'ממוצע']);
  ordered.forEach((id) => {
    const t = thirdOf(id);
    const scores = CRITERIA.map((_, c) => scoreOf(id, c) || '');
    const r = body(ws3, [plainName(id), tierName(t), raterList(id).length, ...scores, +soldierAverage(id).toFixed(2)]);
    if (C[t]) r.getCell(2).fill = fill(C[t]);
    scores.forEach((v, i) => {
      const cell = r.getCell(4 + i);
      cell.numFmt = '0.0';
      if (v !== '' && v >= 4) cell.fill = fill(C.mid);
      else if (v !== '' && v < 3) cell.fill = fill(C.low);
    });
    r.getCell(CRITERIA.length + 4).numFmt = '0.00';
    r.getCell(CRITERIA.length + 4).font = { bold: true };
  });

  /* 4. נספח: ציונים לפי מפקדת */
  const ws4 = sheet('ציונים לפי מפקדת', [22, 16, 10, ...CRITERIA.map(() => 11)], 'נספח: ציונים לפי מפקדת', 2);
  header(ws4, ['שם חניכה', 'מפקדת', 'מדד היכרות', ...CRITERIA]);
  ordered.forEach((id) => {
    raterList(id).forEach(([cid, r]) => {
      const row = body(ws4, [plainName(id), state.commanders[cid] || 'מפקדת', r.fam || '', ...CRITERIA_IDS.map((k) => (r.scores || {})[k] || '')]);
      row.getCell(1).fill = fill(C.band);
    });
  });

  /* הורדה */
  try {
    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `שיבוץ_חניכות_${now.toISOString().slice(0, 10)}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('הקובץ הופק');
  } catch (e) {
    toast('הפקת הקובץ נכשלה');
  }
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

/* שם המפקדת בכותרת + נקודת חיבור לחדר (ירוקה = מחובר) */
const renderWho = () => {
  const dot = state.room ? `<span class="dot ${online ? 'on' : ''}" title="${online ? 'מחובר לחדר' : 'אין חיבור'}"></span>` : '';
  document.getElementById('who').innerHTML = `${icon('user')} ${state.me ? cname(state.me) : 'בחרי מפקדת'}${state.track ? ` · ${TRACKS[state.track].short}` : ''}${dot}`;
};

const render = (keepScroll = false) => {
  const scrollY = window.scrollY;
  document.getElementById('title').textContent = STEPS[state.step].title;
  renderWho();
  document.querySelector('.app-header').style.setProperty('--p', `${((state.step + 1) / STEPS.length) * 100}%`);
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
  if (!input || state.current === null || !state.soldiers[state.current]) return;
  const s = state.soldiers[state.current];
  const value = input.value.trim();
  if (value === s.name) return;
  s.name = value;
  pushRemote({ [`soldiers/${s.uid}/name`]: value });
};

/* בחירת מסלול: מחליפה קריטריונים, מדורים וכללים. כל מסלול זוכר את המדורים והכללים שלו */
const setTrack = (key) => {
  if (!TRACKS[key] || state.track === key) return;
  const input = document.getElementById('meName');
  if (input) draftName = input.value;
  if (state.track) state.trackStore[state.track] = { depts: state.depts, rules: state.rules };
  state.track = key;
  applyTrack(key);
  const saved = state.trackStore[key];
  state.depts = saved ? saved.depts : defaultDepts(key);
  state.rules = saved ? saved.rules : {};
  state.nearOpen = {};
  invalidateResults();
  saveState();
  render(true);
};

const saveMe = () => {
  const name = document.getElementById('meName').value.trim();
  if (!name) return toast('כתבי שם מפקדת');
  if (!state.track) return toast('בחרי: מפקדת בקמ"ס או מפקדת בקמ"ד');
  draftName = null;
  if (!state.me) state.me = uid();
  state.commanders[state.me] = name;
  pushRemote({ [`commanders/${state.me}`]: name });
  saveState();
  render(true);
  toast(`שלום ${name}`);
};

const setScore = (criterion, value) => {
  saveCurrentName();
  const s = state.soldiers[state.current];
  const r = ensureMine(state.current);
  if (r.scores[criterion] === value) delete r.scores[criterion];
  else r.scores[criterion] = value;
  r.at = Date.now();
  pushRemote({
    [`ratings/${s.uid}/${state.me}/s/c${criterion}`]: r.scores[criterion] ?? null,
    [`ratings/${s.uid}/${state.me}/at`]: r.at,
  });
  invalidateResults();
  saveState();
  vibe();
  render(true);
};

const setFam = (value) => {
  saveCurrentName();
  const s = state.soldiers[state.current];
  const r = ensureMine(state.current);
  r.fam = r.fam === value ? 0 : value;
  r.at = Date.now();
  pushRemote({
    [`ratings/${s.uid}/${state.me}/fam`]: r.fam || null,
    [`ratings/${s.uid}/${state.me}/at`]: r.at,
  });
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
  if (unplacedIds().length && !confirm('יש חניכות שלא שובצו בשלישונים. הן עדיין ישובצו לפי התאמה למדור. להמשיך?')) return;
  if (state.soldiers.some((_, i) => !raterList(i).length) && !confirm('יש חניכות שאף מפקדת לא מילאה עליהן, והשיבוץ שלהן ייעשה לפי ציון 0. להמשיך?')) return;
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
  setTrack: (el) => setTrack(el.dataset.track),
  createRoom,
  join: joinRoom,
  leaveRoom,
  copyCode,
  shareCode,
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
  toThird: (el) => changeThirds(() => putInThird(+el.dataset.id, el.dataset.k)),
  unplace: (el) => changeThirds(() => removeFromThirds(+el.dataset.id)),
  moveUp: (el) => changeThirds(() => moveInThird(el.dataset.k, +el.dataset.i, -1)),
  moveDown: (el) => changeThirds(() => moveInThird(el.dataset.k, +el.dataset.i, 1)),
  rule: (el) => changeRule(+el.dataset.d, el.dataset.k, +el.dataset.delta),
  addDept,
  delDept: (el) => deleteDept(+el.dataset.d),
  place: placeAndShow,
  swap: (el) => swapPick(+el.dataset.d, +el.dataset.in, +el.dataset.out),
  fill: (el) => swapPick(+el.dataset.d, +el.dataset.in, null),
  approve: approvePlacement,
  pdf: () => window.print(),
  excel: exportExcel,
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
  if (e.target.classList && e.target.classList.contains('swap-sel') && e.target.value) {
    swapPick(+e.target.dataset.d, +e.target.dataset.in, +e.target.value);
  }
});

/* זוכרים אילו רשימות "נוספות" נפתחו */
document.addEventListener('toggle', (e) => {
  const el = e.target;
  if (el.matches && el.matches('details.near')) state.nearOpen[el.dataset.d] = el.open;
}, true);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'deptName') addDept();
  if (e.key === 'Enter' && e.target.id === 'meName') saveMe();
  if (e.key === 'Enter' && e.target.id === 'roomCode') joinRoom();
});

renderSplash();
initSplash();
render();
subscribe();
