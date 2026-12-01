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
  'רועם', 'הפעל"ש צאלים', 'הפעל"ש שבטה', 'מורן', 'רוכש', 'מיתר',
];

const N = null;
const THRESHOLDS = [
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

const STEPS = [
  { title: 'הגדרות', icon: 'users' },
  { title: 'ציונים', icon: 'pen' },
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
const STORAGE_KEY = 'placementApp.v2';

/* =========================================================
   אייקונים (SVG) - בלי אימוג'ים
   ========================================================= */
const ICON_PATHS = {
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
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
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  next: '<path d="m15 18-6-6 6-6"/>',
  prev: '<path d="m9 18 6-6-6-6"/>',
  play: '<path d="M5 3 19 12 5 21Z"/>',
  trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
};

const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

/* =========================================================
   ניהול מצב (state) ושמירה
   מדור = { id, name, col }  (col = עמודה בטבלת תנאי הסף, null = מדור חדש בלי תנאי סף)
   ========================================================= */
const defaultDepts = () => DEPARTMENTS.map((name, i) => ({ id: i, name, col: i }));

const defaultState = () => ({
  step: 0,
  current: 0,
  soldiers: [],
  thirds: { top: [], mid: [], low: [] },
  depts: defaultDepts(),
  rules: {},
  results: null,
  approved: false,
});

const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...defaultState(), ...saved } : defaultState();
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
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
};

/* =========================================================
   עזרים: שמות, ממוצעים, שלישונים
   ========================================================= */
const nameOf = (id) => state.soldiers[id].name || `חניכה ${id + 1}`;

const average = (nums) => nums.reduce((a, b) => a + b, 0) / (nums.length || 1);

const scoreOf = (id, c) => state.soldiers[id].scores[c] || 0;

const soldierAverage = (id) => average(CRITERIA.map((_, c) => scoreOf(id, c)));

const ratedCount = (id) => CRITERIA.filter((_, c) => scoreOf(id, c)).length;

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
   מסך פתיחה
   ========================================================= */
const SPLASH_RINGS = `
  <svg class="rings" viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="70"/><circle cx="200" cy="200" r="110"/>
    <circle class="dash" cx="200" cy="200" r="150"/><circle cx="200" cy="200" r="190"/>
    <g class="spin"><circle cx="200" cy="50" r="7" fill="#a97c24"/><circle cx="330" cy="275" r="5" fill="#3f7c6d"/><circle cx="85" cy="300" r="6" fill="#76679a"/></g>
    <g class="spin rev"><circle cx="200" cy="10" r="5" fill="#76679a"/><circle cx="35" cy="240" r="7" fill="#3d6f8e"/><circle cx="360" cy="150" r="4" fill="#a97c24"/></g>
  </svg>`;

const splashPath = (d, color, delay) => `
  <path class="route" d="${d}" stroke="${color}"/>
  <circle class="traveler" r="6" fill="${color}" opacity="0">
    <animateMotion path="${d}" dur="3s" begin="${delay}s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.65;1" calcMode="linear"/>
    <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.1;0.6;0.7;1" dur="3s" begin="${delay}s" repeatCount="indefinite"/>
  </circle>`;

const splashNode = (key, x, y, iconName) => `
  <g class="node ${key}">
    <circle cx="${x}" cy="${y}" r="27"/>
    <g class="node-icon" transform="translate(${x - 12} ${y - 12})">${ICON_PATHS[iconName]}</g>
  </g>`;

const SPLASH_FLOW = `
  <svg class="flow" viewBox="0 0 260 260" aria-hidden="true">
    ${splashPath('M130 140 Q164 84 130 24', '#a97c24', 0.8)}
    ${splashPath('M130 140 Q164 200 232 198', '#3f7c6d', 1.8)}
    ${splashPath('M130 140 Q60 132 28 198', '#76679a', 2.8)}
    <g class="core">
      <circle class="halo" cx="130" cy="140" r="36"/>
      <circle class="disc" cx="130" cy="140" r="36"/>
      <circle class="person" cx="130" cy="130" r="9"/>
      <path class="person" d="M113 159a17 17 0 0 1 34 0"/>
    </g>
    ${splashNode('top', 130, 24, 'star')}
    ${splashNode('mid', 232, 198, 'flag')}
    ${splashNode('low', 28, 198, 'shield')}
  </svg>`;

const renderSplash = () => {
  const hasData = state.soldiers.length > 0;
  document.getElementById('splash').innerHTML = `
    <i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>
    <i class="fl f1"></i><i class="fl f2"></i><i class="fl f3"></i><i class="fl f4"></i><i class="fl f5"></i><i class="fl f6"></i>
    <div class="splash-inner">
      <div class="hero">${SPLASH_RINGS}${SPLASH_FLOW}</div>
      <h1>שיבוץ חניכות<br>למדורים</h1>
      ${hasData
        ? `<button class="btn signal block" data-action="resume">${icon('play')} המשך מאיפה שעצרתי</button>
           <button class="btn block" data-action="enter">התחלה מחדש</button>`
        : `<button class="btn signal block" data-action="enter">${icon('play')} בואי נתחיל</button>`}
    </div>`;
};

const closeSplash = () => {
  splashOpen = false;
  const el = document.getElementById('splash');
  el.classList.add('out');
  setTimeout(() => { el.hidden = true; }, 450);
};

/* =========================================================
   תבניות תצוגה לכל שלב
   ========================================================= */
const viewSetup = () => `
  <div class="card">
    <h2>${icon('users')} כמה חניכות בקורס?</h2>
    <p class="muted">אחרי ההגדרה תזיני שם וציונים לכל חניכה, אחת אחת.</p>
    <input type="number" id="count" min="3" max="80" value="${state.soldiers.length || ''}" placeholder="לדוגמה: 24">
    <button class="btn signal block" data-action="start">${icon('play')} התחלת הזנה</button>
  </div>`;

const scaleButtons = (value, c) =>
  [1, 2, 3, 4, 5]
    .map((n) => `<button class="${value === n ? 'on' : ''}" data-action="score" data-c="${c}" data-v="${n}" aria-label="ציון ${n}">${n}</button>`)
    .join('');

const meterBar = () =>
  `<div class="meter">${state.soldiers.map((_, i) => `<span class="${i <= state.current ? 'on' : ''}"></span>`).join('')}</div>`;

const viewScores = () => {
  if (!state.soldiers.length) return viewSetup();
  const s = state.soldiers[state.current];
  const last = state.current === state.soldiers.length - 1;
  return `
    <div class="card">
      <h2>חניכה ${state.current + 1} מתוך ${state.soldiers.length}</h2>
      ${meterBar()}
      <input type="text" id="name" value="${s.name}" placeholder="שם החניכה">
      <div class="live"><span>דורגו <b>${ratedCount(state.current)}</b> מתוך ${CRITERIA.length}</span><span>ממוצע <b>${soldierAverage(state.current).toFixed(2)}</b></span></div>
      ${CRITERIA.map((c, i) => `<div class="crit"><b>${c}</b><div class="scale">${scaleButtons(s.scores[i], i)}</div></div>`).join('')}
      <div class="row">
        <button class="btn" data-action="prevSoldier">${icon('prev')} קודמת</button>
        <button class="btn signal" data-action="nextSoldier">${last ? `לסיכום ${icon('check')}` : `הבאה ${icon('next')}`}</button>
      </div>
    </div>`;
};

const viewSummary = () => `
  <div class="card">
    <h2>${icon('table')} כל הציונים במקום אחד</h2>
    <div class="table-wrap"><table>
      <tr><th>שם</th>${CRITERIA.map((c) => `<th>${c}</th>`).join('')}<th>ממוצע</th></tr>
      ${state.soldiers.map((s, id) => `
        <tr><td><b>${nameOf(id)}</b></td>
        ${CRITERIA.map((_, c) => `<td>${s.scores[c] || '–'}</td>`).join('')}
        <td><b>${soldierAverage(id).toFixed(2)}</b></td></tr>`).join('')}
    </table></div>
    <button class="btn signal block" data-action="goTo" data-step="3">שלב הבא: שלישונים ${icon('next')}</button>
  </div>`;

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
  const pool = unplacedIds();
  return `
    <div class="card">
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
  <div class="card">
    <div class="dept-head">
      <h3>${dept.name}</h3>
      <button class="icon-btn del" data-action="delDept" data-d="${dept.id}" aria-label="מחיקת המדור ${dept.name}">${icon('trash')}</button>
    </div>
    <div class="rule-grid">${TIERS.map((t) => ruleCell(dept.id, t)).join('')}</div>
  </div>`;

const viewRules = () => {
  const total = requestedTotal();
  const have = state.soldiers.length;
  return `
  <div class="card">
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
    <div class="card"><h3>${dept.name}</h3>
      ${picked.map(chipFor).join('') || '<span class="muted">לא הוגדרו חניכות למדור</span>'}
      ${missing ? `<div class="warn">${icon('alert')} חסרות ${missing} חניכות שעומדות בתנאי הסף</div>` : ''}
    </div>`;
};

const viewResults = () => {
  if (!state.results) return `<div class="card"><p class="muted">עוד לא בוצע שיבוץ.</p><button class="btn signal block" data-action="goRules">${icon('sliders')} לכללים</button></div>`;
  const assigned = new Set(Object.values(state.results).flatMap((r) => r.picked.map((p) => p.id)));
  const free = state.soldiers.map((_, i) => i).filter((i) => !assigned.has(i));
  return `
    <div class="card">
      <h2>${icon('flag')} החלוקה למדורים</h2>
      ${state.approved
        ? `<div class="stamp">${icon('shield')} אושר על ידי המ"פ</div>`
        : '<p class="muted">בדקי את החלוקה. אם משהו לא מתאים, ערכי את הכללים ושבצי שוב.</p>'}
    </div>
    ${state.depts.map(resultCard).join('')}
    <div class="card"><h3>ללא שיבוץ</h3>${free.map((i) => `<span class="chip">${nameOf(i)}</span>`).join('') || 'אין'}</div>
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
  renderTabs();
  document.getElementById('view').innerHTML = VIEWS[state.step]();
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
  if (input && state.soldiers[state.current]) state.soldiers[state.current].name = input.value.trim();
};

const startList = () => {
  const count = parseInt(document.getElementById('count').value, 10);
  if (!count || count < 3) return alert('נא להזין לפחות 3 חניכות');
  if (state.soldiers.length && !confirm('זה ימחק את הציונים והשלישונים הקיימים. להמשיך?')) return;
  const { depts, rules } = state;
  state = { ...defaultState(), depts, rules, soldiers: Array.from({ length: count }, () => ({ name: '', scores: {} })) };
  goToStep(1);
};

const setScore = (criterion, value) => {
  saveCurrentName();
  state.soldiers[state.current].scores[criterion] = value;
  saveState();
  render(true);
};

const moveSoldier = (delta) => {
  saveCurrentName();
  const next = state.current + delta;
  if (next >= state.soldiers.length) return goToStep(2);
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
  runPlacement();
  goToStep(5);
};

const approvePlacement = () => {
  state.approved = true;
  saveState();
  render();
  toast('החלוקה אושרה');
};

const ACTIONS = {
  enter: () => { closeSplash(); goToStep(0); },
  resume: () => { closeSplash(); render(); },
  start: startList,
  goTo: (el) => { saveCurrentName(); goToStep(+el.dataset.step); },
  score: (el) => setScore(+el.dataset.c, +el.dataset.v),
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
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'deptName') addDept();
});

renderSplash();
render();
