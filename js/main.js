/* ============ Data ============ */
const CATEGORIES = {
  finance: { name: 'Loans & Finance', icon: '💰', grad: 'linear-gradient(135deg,#6366f1,#8b5cf6)', shadow: 'rgba(99,102,241,.6)' },
  invest:  { name: 'Investments',     icon: '📈', grad: 'linear-gradient(135deg,#10b981,#06b6d4)', shadow: 'rgba(16,185,129,.6)' },
  tax:     { name: 'Tax & Salary',    icon: '🧾', grad: 'linear-gradient(135deg,#f59e0b,#ef4444)', shadow: 'rgba(245,158,11,.6)' },
  health:  { name: 'Health & Fitness',icon: '❤️', grad: 'linear-gradient(135deg,#ec4899,#f43f5e)', shadow: 'rgba(236,72,153,.6)' },
  maths:   { name: 'Maths',           icon: '➗', grad: 'linear-gradient(135deg,#3b82f6,#6366f1)', shadow: 'rgba(59,130,246,.6)' },
  convert: { name: 'Conversions',     icon: '🔁', grad: 'linear-gradient(135deg,#14b8a6,#22c55e)', shadow: 'rgba(20,184,166,.6)' },
  time:    { name: 'Date & Time',     icon: '📅', grad: 'linear-gradient(135deg,#a855f7,#d946ef)', shadow: 'rgba(168,85,247,.6)' },
};

// group = tab filter on the "popular" section
const CALCS = [
  { n: 'EMI Calculator', page: 'emi-calculator.html', d: 'Monthly instalment for any loan with full amortisation schedule.', c: 'finance', g: 'loans', i: '🏦', pop: 1, hot: 1 },
  { n: 'Home Loan EMI', page: 'emi-calculator.html?type=home', d: 'Plan your home loan with tenure, rate and prepayment options.', c: 'finance', g: 'loans', i: '🏠', pop: 1 },
  { n: 'Personal Loan EMI', page: 'emi-calculator.html?type=personal', d: 'Compare personal loan offers by EMI and total interest.', c: 'finance', g: 'loans', i: '💳', pop: 1 },
  { n: 'Car Loan EMI', page: 'emi-calculator.html?type=car', d: 'Find the EMI and on-road affordability for your next car.', c: 'finance', g: 'loans', i: '🚗', pop: 1 },
  { n: 'Loan Eligibility', d: 'How much can you borrow based on salary and obligations.', c: 'finance', g: 'loans', i: '✅' },
  { n: 'Loan Prepayment', d: 'See interest saved by part-paying your loan early.', c: 'finance', g: 'loans', i: '⏩' },
  { n: 'Credit Card Interest', d: 'True cost of revolving credit and minimum payments.', c: 'finance', g: 'loans', i: '💸' },
  { n: 'Simple Interest', d: 'Interest on principal over time — quick and clear.', c: 'finance', i: '➕' },
  { n: 'Compound Interest', d: 'Watch money grow with yearly, quarterly or monthly compounding.', c: 'finance', i: '🌱' },

  { n: 'SIP Calculator', d: 'Future value of monthly mutual fund investments.', c: 'invest', g: 'invest', i: '📈', pop: 1, hot: 1 },
  { n: 'Lumpsum Calculator', d: 'Returns on a one-time investment over time.', c: 'invest', g: 'invest', i: '💎', pop: 1 },
  { n: 'FD Calculator', d: 'Maturity amount and interest on fixed deposits.', c: 'invest', g: 'invest', i: '🔐', pop: 1 },
  { n: 'RD Calculator', d: 'Recurring deposit maturity with quarterly compounding.', c: 'invest', g: 'invest', i: '🔄' },
  { n: 'PPF Calculator', d: '15-year PPF maturity with yearly contributions.', c: 'invest', g: 'invest', i: '🛡️', pop: 1 },
  { n: 'Step-up SIP', d: 'SIP with an annual increase in contribution.', c: 'invest', g: 'invest', i: '🪜' },
  { n: 'CAGR Calculator', d: 'Annualised growth rate between two values.', c: 'invest', g: 'invest', i: '📊' },
  { n: 'NPS Calculator', d: 'Pension corpus and annuity at retirement.', c: 'invest', i: '🧓' },
  { n: 'Retirement Planner', d: 'Corpus needed to retire comfortably, inflation-adjusted.', c: 'invest', i: '🏖️' },
  { n: 'Inflation Calculator', d: 'What today’s money will be worth in the future.', c: 'invest', i: '🎈' },

  { n: 'Income Tax Calculator', d: 'Old vs new regime tax for FY 2026-27 in one view.', c: 'tax', g: 'tax', i: '🧾', pop: 1, hot: 1 },
  { n: 'GST Calculator', d: 'Add or remove GST at the 5%, 18% or 40% slabs.', c: 'tax', g: 'tax', i: '🏷️', pop: 1 },
  { n: 'HRA Exemption', d: 'Tax-exempt portion of your house rent allowance.', c: 'tax', g: 'tax', i: '🏢' },
  { n: 'Salary / In-hand', d: 'Convert CTC to monthly take-home pay.', c: 'tax', g: 'tax', i: '👛', pop: 1 },
  { n: 'Gratuity Calculator', d: 'Gratuity payable on leaving or retirement.', c: 'tax', g: 'tax', i: '🎁' },
  { n: 'TDS Calculator', d: 'Tax deducted at source on salary, rent and more.', c: 'tax', g: 'tax', i: '✂️' },
  { n: 'EPF Calculator', d: 'Provident fund balance at retirement.', c: 'tax', g: 'tax', i: '🏛️' },
  { n: 'Capital Gains Tax', d: 'STCG and LTCG on shares, mutual funds and property.', c: 'tax', g: 'tax', i: '🏘️' },

  { n: 'BMI Calculator', d: 'Body mass index with healthy weight range.', c: 'health', i: '⚖️' },
  { n: 'Calorie Calculator', d: 'Daily calories to maintain, lose or gain weight.', c: 'health', i: '🔥' },
  { n: 'Body Fat Calculator', d: 'Estimate body fat % using the Navy method.', c: 'health', i: '📏' },
  { n: 'Pregnancy Due Date', d: 'Estimated delivery date and trimester timeline.', c: 'health', i: '👶' },
  { n: 'Water Intake', d: 'How much water you should drink daily.', c: 'health', i: '💧' },

  { n: 'Percentage Calculator', d: 'X% of Y, percentage change and more.', c: 'maths', i: '％' },
  { n: 'Scientific Calculator', d: 'Trig, logs, powers and memory functions.', c: 'maths', i: '🧮' },
  { n: 'Fraction Calculator', d: 'Add, subtract, multiply and simplify fractions.', c: 'maths', i: '½' },
  { n: 'Average Calculator', d: 'Mean, median and mode of a set of numbers.', c: 'maths', i: '📉' },
  { n: 'Ratio Calculator', d: 'Simplify and scale ratios instantly.', c: 'maths', i: '⚗️' },

  { n: 'Currency Converter', d: 'Live exchange rates for 150+ currencies.', c: 'convert', i: '💱' },
  { n: 'Length Converter', d: 'cm, inches, feet, metres, km and miles.', c: 'convert', i: '📐' },
  { n: 'Weight Converter', d: 'kg, pounds, grams and ounces.', c: 'convert', i: '🏋️' },
  { n: 'Temperature Converter', d: 'Celsius, Fahrenheit and Kelvin.', c: 'convert', i: '🌡️' },
  { n: 'Area Converter', d: 'sq ft, sq m, acres, bigha and gaj.', c: 'convert', i: '🗺️' },

  { n: 'Age Calculator', d: 'Exact age in years, months and days.', c: 'time', i: '🎂' },
  { n: 'Date Difference', d: 'Days, weeks and months between two dates.', c: 'time', i: '📆' },
  { n: 'Add / Subtract Days', d: 'Find a date before or after a number of days.', c: 'time', i: '➕' },
  { n: 'Working Days', d: 'Business days between dates, excluding holidays.', c: 'time', i: '💼' },
  { n: 'Time Zone Converter', d: 'Compare times across cities worldwide.', c: 'time', i: '🌍' },
];

const ROTATE_WORDS = ['EMI', 'SIP returns', 'income tax', 'GST', 'FD interest', 'BMI', 'loan eligibility'];
const BENTO_LAYOUT = [['finance', 'big'], ['invest', ''], ['tax', ''], ['health', ''], ['maths', ''], ['convert', ''], ['time', '']];

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
// Calculators with a built page link to it; the rest are placeholders for now
const urlFor = c => c.page || `#${slug(c.n)}`;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ============ Formatting ============ */
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const inrShort = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : inr(n);

/* ============ Theme ============ */
(function theme() {
  const root = document.documentElement;
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  $('#themeToggle').addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('cv-theme', next); } catch (e) {}
  });
})();

/* ============ Nav ============ */
(function nav() {
  const navEl = $('#nav');
  const onScroll = () => navEl.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const btn = $('#menuBtn'), menu = $('#mobileMenu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  $('#year').textContent = new Date().getFullYear();
})();

/* ============ Rotating hero word ============ */
(function rotator() {
  const el = $('#rotWord');
  if (!el || prefersReduced) return;
  let i = 0;
  setInterval(() => {
    el.classList.add('out');
    setTimeout(() => {
      i = (i + 1) % ROTATE_WORDS.length;
      el.textContent = ROTATE_WORDS[i];
      el.classList.remove('out'); el.classList.add('in');
      void el.offsetWidth; // reflow so the "in" state applies before transitioning back
      el.classList.remove('in');
    }, 450);
  }, 2400);
})();

/* ============ Live widget: EMI / SIP / GST ============ */
const GST_RATES = [5, 18, 40]; // GST slabs after the Sept 2025 rationalisation
const yrs = v => v + (v == 1 ? ' yr' : ' yrs');
const WIDGET = {
  emi: {
    title: 'Home Loan EMI', center: 'Monthly EMI', a: 'Principal', b: 'Interest', t: 'Total payable',
    inputs: [
      { k: 'P', label: 'Loan amount', min: 100000, max: 10000000, step: 50000, v: 2500000, f: inrShort },
      { k: 'R', label: 'Interest rate', min: 5, max: 18, step: 0.1, v: 8.5, f: v => (+v).toFixed(1) + '%' },
      { k: 'Y', label: 'Tenure', min: 1, max: 30, step: 1, v: 20, f: yrs },
    ],
    calc: ({ P, R, Y }) => {
      const r = R / 1200, n = Y * 12;
      const emi = P * r * (1 + r) ** n / ((1 + r) ** n - 1);
      return { center: emi, a: P, b: emi * n - P };
    },
  },
  sip: {
    title: 'SIP Returns', center: 'Maturity value', a: 'Invested', b: 'Est. returns', t: 'Total value',
    inputs: [
      { k: 'M', label: 'Monthly investment', min: 500, max: 100000, step: 500, v: 10000, f: inr },
      { k: 'R', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, v: 12, f: v => (+v).toFixed(1) + '%' },
      { k: 'Y', label: 'Time period', min: 1, max: 40, step: 1, v: 10, f: yrs },
    ],
    calc: ({ M, R, Y }) => {
      const i = R / 1200, n = Y * 12;
      const fv = M * (((1 + i) ** n - 1) / i) * (1 + i);
      return { center: fv, a: M * n, b: fv - M * n };
    },
  },
  gst: {
    title: 'GST Calculator', center: 'GST amount', a: 'Net amount', b: 'GST', t: 'Total (incl. GST)',
    inputs: [
      { k: 'A', label: 'Amount (excl. GST)', min: 100, max: 1000000, step: 100, v: 10000, f: inr },
      { k: 'S', label: 'GST slab', min: 0, max: GST_RATES.length - 1, step: 1, v: 1, f: v => GST_RATES[v] + '%' },
    ],
    calc: ({ A, S }) => { const g = A * GST_RATES[S] / 100; return { center: g, a: A, b: g }; },
  },
};

(function widget() {
  if (!$('#wInputs')) return;
  const C = 2 * Math.PI * 48;
  const dP = $('#dPrincipal'), dI = $('#dInterest');
  const box = $('#wInputs'), foot = $('#wFoot'), tabs = $$('#wTabs .seg-btn'), ind = $('#wInd');
  const state = {}; // remembers slider values per mode
  const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  let mode = 'emi', last = 0;

  function build() {
    const cfg = WIDGET[mode];
    state[mode] = state[mode] || Object.fromEntries(cfg.inputs.map(i => [i.k, i.v]));
    box.innerHTML = cfg.inputs.map(i => `
      <label class="range">
        <span>${i.label} <output data-o="${i.k}"></output></span>
        <input type="range" data-k="${i.k}" min="${i.min}" max="${i.max}" step="${i.step}" value="${state[mode][i.k]}" />
      </label>`).join('');
    $$('input', box).forEach(r => r.addEventListener('input', () => { state[mode][r.dataset.k] = +r.value; update(); }));
    $('#wTitle').textContent = cfg.title;
    $('#cLabel').textContent = cfg.center;
    $('#aLabel').textContent = cfg.a; $('#bLabel').textContent = cfg.b; $('#tLabel').textContent = cfg.t;
    update();
  }

  function update() {
    const cfg = WIDGET[mode], vals = state[mode];
    cfg.inputs.forEach(i => { $(`[data-o="${i.k}"]`, box).textContent = i.f(vals[i.k]); });
    $$('input', box).forEach(fill);
    const { center, a, b } = cfg.calc(vals), total = a + b;
    $('#pVal').textContent = inrShort(a);
    $('#iVal').textContent = inrShort(b);
    $('#tVal').textContent = inrShort(total);
    animateNumber($('#emiVal'), last, center);
    last = center;
    const gap = 4;
    dP.style.strokeDasharray = `${Math.max(0, (a / total) * C - gap)} ${C}`;
    dI.style.strokeDasharray = `${Math.max(0, (b / total) * C - gap)} ${C}`;
    dI.style.strokeDashoffset = -((a / total) * C);
  }

  const moveInd = t => { ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft - 3}px)`; };
  tabs.forEach(t => t.addEventListener('click', () => {
    if (t.dataset.mode === mode) return;
    tabs.forEach(x => x.classList.toggle('active', x === t));
    moveInd(t);
    mode = t.dataset.mode;
    [box, foot].forEach(el => el.classList.add('swapping'));
    setTimeout(() => { build(); [box, foot].forEach(el => el.classList.remove('swapping')); }, prefersReduced ? 0 : 220);
  }));
  const initInd = () => moveInd($('#wTabs .seg-btn.active'));
  initInd(); addEventListener('resize', initInd);
  document.fonts && document.fonts.ready.then(initInd);
  build();
})();

function animateNumber(el, from, to, dur = 600) {
  const fmt = v => v >= 1e7 ? inrShort(v) : inr(v);
  if (prefersReduced || !from) { el.textContent = fmt(to); return; }
  const start = performance.now();
  cancelAnimationFrame(el._raf);
  const step = t => {
    const p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ============ Headline entrance ============ */
requestAnimationFrame(() => setTimeout(() => $('.split')?.classList.add('in'), 80));

/* ============ Floating maths symbols (parallax) ============ */
(function symbols() {
  const wrap = $('#symbols');
  if (!wrap) return;
  const glyphs = ['+', '−', '×', '÷', '%', '₹', '=', '√', 'π', '∑', '²', '%', '₹', '+'];
  wrap.innerHTML = glyphs.map((g, i) => {
    const depth = (0.3 + Math.random() * 0.9).toFixed(2);
    const size = Math.round(18 + depth * 34);
    return `<span data-depth="${depth}" style="left:${(i * 7.3 + Math.random() * 5) % 96}%; top:${8 + Math.random() * 78}%; font-size:${size}px; --dur:${(10 + Math.random() * 10).toFixed(1)}s; --delay:${(-Math.random() * 10).toFixed(1)}s; --rot:${Math.round(Math.random() * 60 - 30)}deg"><i>${g}</i></span>`;
  }).join('');
  if (prefersReduced || matchMedia('(hover: none)').matches) return;
  const items = $$('span', wrap), hero = $('#hero'), glow = $('.hero-glow');
  let tx = 0, ty = 0, cx = 0, cy = 0, raf;
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
    glow.style.setProperty('--hx', `${e.clientX - r.left}px`);
    glow.style.setProperty('--hy', `${e.clientY - r.top}px`);
    glow.classList.add('on');
    if (!raf) raf = requestAnimationFrame(loop);
  });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; glow.classList.remove('on'); });
  function loop() {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; // eased follow
    items.forEach(s => { const d = s.dataset.depth; s.style.transform = `translate(${-cx * 60 * d}px, ${-cy * 60 * d}px)`; });
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : null;
  }
})();

/* ============ Scroll progress ============ */
(function progress() {
  const bar = $('#progress');
  let ticking = false;
  const set = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(set); } }, { passive: true });
  set();
})();

/* ============ Magnetic buttons ============ */
(function magnetic() {
  if (prefersReduced || matchMedia('(hover: none)').matches) return;
  $$('.chip, .btn, .icon-btn').forEach(el => {
    const strength = el.classList.contains('btn') ? 0.25 : 0.35;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.translate = `${x * strength}px ${y * strength}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
})();

/* ============ Marquee ============ */
(function marquee() {
  if (!$('#marquee')) return;
  const names = CALCS.map(c => c.n.replace(' Calculator', ''));
  const html = names.map(n => `<span>${n}</span>`).join('');
  $('#marquee').innerHTML = html + html; // duplicated for seamless loop
})();

/* ============ Popular grid + tabs ============ */
(function popular() {
  const grid = $('#popularGrid');
  if (!grid) return;
  const list = CALCS.filter(c => c.pop || c.g);
  grid.innerHTML = list.map((c, idx) => {
    const cat = CATEGORIES[c.c];
    return `
      <a href="${urlFor(c)}" class="card calc-card reveal" data-group="${c.g || ''}" data-pop="${c.pop ? 1 : 0}" style="--d:${(idx % 4) * 0.06}s; --ic-bg:${cat.shadow.replace('.6', '.12')}">
        ${c.hot ? '<span class="hot">🔥 Trending</span>' : ''}
        <div class="calc-icon">${c.i}</div>
        <div><h3>${c.n}</h3><p>${c.d}</p></div>
        <div class="calc-meta"><span class="badge">${cat.name}</span><span class="go"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
      </a>`;
  }).join('');

  const tabs = $$('#popTabs .tab'), ind = $('#tabIndicator');
  const moveIndicator = t => { ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`; };

  function apply(filter) {
    let shown = 0;
    $$('.calc-card', grid).forEach(card => {
      const match = filter === 'all' ? card.dataset.pop === '1' : card.dataset.group === filter;
      const visible = match && shown < 8;
      if (visible) shown++;
      card.classList.toggle('hide', !visible);
      card.classList.remove('enter');
      if (visible) { void card.offsetWidth; card.classList.add('enter'); card.style.animationDelay = (shown * 0.04) + 's'; }
    });
  }

  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('active', x === t));
    moveIndicator(t); apply(t.dataset.filter);
  }));
  const init = () => moveIndicator($('#popTabs .tab.active'));
  init(); addEventListener('resize', init);
  document.fonts && document.fonts.ready.then(init);
  apply('all');
})();

/* ============ Bento categories ============ */
(function bento() {
  if (!$('#bento')) return;
  $('#bento').innerHTML = BENTO_LAYOUT.map(([key, size], idx) => {
    const cat = CATEGORIES[key];
    const items = CALCS.filter(c => c.c === key);
    const show = size === 'big' ? items : items.slice(0, 4);
    const bars = size === 'big' ? `<div class="mini-chart">${[30, 45, 38, 60, 52, 75, 68, 90, 82, 100].map((h, i) => `<i style="height:${h}%; transition-delay:${i * 0.06}s"></i>`).join('')}</div>` : '';
    return `
      <article class="card cat ${size} reveal" style="--cg:${cat.grad}; --cs:${cat.shadow}; --d:${idx * 0.05}s">
        <span class="cat-deco"></span>
        <div class="cat-top">
          <div class="cat-icon">${cat.icon}</div>
          <div><h3>${cat.name}</h3><small>${items.length} calculators</small></div>
        </div>
        <ul>${show.map(c => `<li><a href="${urlFor(c)}">${c.n}</a></li>`).join('')}</ul>
        ${bars}
        <a href="#" class="more">View all →</a>
      </article>`;
  }).join('');
})();

/* ============ Card spotlight + tilt ============ */
(function pointerFx() {
  if (prefersReduced || matchMedia('(hover: none)').matches) return;
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('.calc-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  const tilt = $('.tilt');
  if (!tilt) return;
  const wrap = tilt.parentElement;
  wrap.addEventListener('pointermove', e => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  wrap.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
})();

/* ============ Scroll reveal + counters ============ */
(function reveal() {
  const els = $$('.reveal');
  // stagger hero items
  $$('.hero .reveal').forEach((el, i) => el.style.setProperty('--d', `${i * 0.08}s`));
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in-view')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in-view');
      const counter = en.target.querySelector('[data-count]');
      if (counter) countUp(counter);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
})();

function countUp(el) {
  const target = +el.dataset.count, dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || '';
  if (prefersReduced) { el.textContent = target.toFixed(dec) + suf; return; }
  const dur = 1600, start = performance.now();
  const step = t => {
    const p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = (target * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ============ Search (hero + palette) ============ */
function search(q) {
  q = q.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return CALCS
    .map(c => {
      const hay = `${c.n} ${c.d} ${CATEGORIES[c.c].name}`.toLowerCase();
      if (!terms.every(t => hay.includes(t))) return null;
      const score = (c.n.toLowerCase().startsWith(q) ? 3 : 0) + (c.n.toLowerCase().includes(q) ? 2 : 0) + (c.pop ? 1 : 0);
      return { c, score };
    })
    .filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8).map(x => x.c);
}

const esc = s => s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
function highlight(text, q) {
  const safe = esc(text);
  const t = q.trim();
  if (!t) return safe;
  const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
  return safe.replace(re, '<mark>$1</mark>');
}

function bindSearch(input, list, { onPick, alwaysOpen } = {}) {
  let active = -1, results = [];
  const render = () => {
    const q = input.value;
    results = search(q);
    active = results.length ? 0 : -1;
    if (!q.trim()) {
      list.innerHTML = alwaysOpen ? CALCS.filter(c => c.pop).slice(0, 6).map(item(q)).join('') : '';
      if (alwaysOpen) results = CALCS.filter(c => c.pop).slice(0, 6), active = 0;
    } else {
      list.innerHTML = results.length ? results.map(item(q)).join('') : `<li class="empty">No calculator found for “${esc(q)}” — try “loan” or “tax”.</li>`;
    }
    mark();
    list.classList.toggle('show', !!q.trim() || alwaysOpen);
  };
  const item = q => (c, i) => `<li class="result" role="option" data-i="${i}" aria-selected="false"><span class="ic">${c.i}</span><div><b>${highlight(c.n, q)}</b><small>${CATEGORIES[c.c].name}</small></div></li>`;
  const mark = () => $$('.result', list).forEach((li, i) => li.setAttribute('aria-selected', i === active));
  const pick = i => { const c = results[i]; if (c) { onPick && onPick(c); location.href = urlFor(c); } };

  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { active = Math.min(results.length - 1, active + 1); mark(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { active = Math.max(0, active - 1); mark(); e.preventDefault(); }
    else if (e.key === 'Enter') { pick(active); }
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('.result'); if (li) { e.preventDefault(); pick(+li.dataset.i); } });
  return render;
}

(function heroSearch() {
  const input = $('#searchInput'), list = $('#searchResults');
  if (!input) return;
  bindSearch(input, list, { onPick: () => { list.classList.remove('show'); input.blur(); } });
  input.addEventListener('blur', () => setTimeout(() => list.classList.remove('show'), 120));
  // Typing placeholder animation
  if (prefersReduced) return;
  const samples = ['home loan EMI', 'SIP for 10 years', 'GST 18%', 'income tax new regime', 'BMI'];
  let si = 0, ci = 0, del = false;
  (function type() {
    if (document.activeElement === input || input.value) return setTimeout(type, 1000);
    const s = samples[si];
    ci += del ? -1 : 1;
    input.placeholder = `Search “${s.slice(0, ci)}${ci < s.length ? '|' : ''}”`;
    if (!del && ci === s.length) { del = true; return setTimeout(type, 1600); }
    if (del && ci === 0) { del = false; si = (si + 1) % samples.length; }
    setTimeout(type, del ? 35 : 70);
  })();
})();

(function palette() {
  const pal = $('#palette'), input = $('#paletteInput'), list = $('#paletteResults');
  const render = bindSearch(input, list, { alwaysOpen: true, onPick: () => close() });
  const open = () => { pal.hidden = false; input.value = ''; render(); setTimeout(() => input.focus(), 10); };
  const close = () => { pal.hidden = true; };
  $('#openSearch').addEventListener('click', open);
  pal.addEventListener('click', e => { if (e.target === pal) close(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); }
    else if (e.key === 'Escape' && !pal.hidden) close();
    else if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); const si = $('#searchInput'); si ? si.focus() : open(); }
  });
})();

/* Chips & nav links → filter / search shortcut */
$$('.chips .chip').forEach(ch => ch.addEventListener('click', e => {
  e.preventDefault();
  const input = $('#searchInput');
  input.value = ch.textContent; input.focus(); input.dispatchEvent(new Event('input'));
}));
