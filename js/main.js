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
  { n: 'EMI Calculator', d: 'Monthly instalment for any loan with full amortisation schedule.', c: 'finance', g: 'loans', i: '🏦', pop: 1, hot: 1 },
  { n: 'Home Loan EMI', d: 'Plan your home loan with tenure, rate and prepayment options.', c: 'finance', g: 'loans', i: '🏠', pop: 1 },
  { n: 'Personal Loan EMI', d: 'Compare personal loan offers by EMI and total interest.', c: 'finance', g: 'loans', i: '💳', pop: 1 },
  { n: 'Car Loan EMI', d: 'Find the EMI and on-road affordability for your next car.', c: 'finance', g: 'loans', i: '🚗', pop: 1 },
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
  { n: 'GST Calculator', d: 'Add or remove GST at 5%, 12%, 18% or 28%.', c: 'tax', g: 'tax', i: '🏷️', pop: 1 },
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
const urlFor = c => `#${slug(c.n)}`; // placeholder until calculator pages exist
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
  if (prefersReduced) return;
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

/* ============ Live EMI widget ============ */
(function emi() {
  const rAmt = $('#rAmt'), rRate = $('#rRate'), rTen = $('#rTen');
  const C = 2 * Math.PI * 48;
  const dP = $('#dPrincipal'), dI = $('#dInterest');
  const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  let last = 0;

  function update() {
    const P = +rAmt.value, rate = +rRate.value, yrs = +rTen.value;
    const r = rate / 12 / 100, n = yrs * 12;
    const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const total = emi * n, interest = total - P;

    $('#oAmt').textContent = inrShort(P);
    $('#oRate').textContent = rate.toFixed(1) + '%';
    $('#oTen').textContent = yrs + (yrs === 1 ? ' yr' : ' yrs');
    $('#pVal').textContent = inrShort(P);
    $('#iVal').textContent = inrShort(interest);
    $('#tVal').textContent = inrShort(total);
    animateNumber($('#emiVal'), last, emi);
    last = emi;

    const gap = 4; // visual gap between segments
    const pLen = Math.max(0, (P / total) * C - gap), iLen = Math.max(0, (interest / total) * C - gap);
    dP.style.strokeDasharray = `${pLen} ${C}`;
    dI.style.strokeDasharray = `${iLen} ${C}`;
    dI.style.strokeDashoffset = -((P / total) * C);
    [rAmt, rRate, rTen].forEach(fill);
  }

  [rAmt, rRate, rTen].forEach(r => r.addEventListener('input', update));
  update();
})();

function animateNumber(el, from, to, dur = 500) {
  if (prefersReduced || !from) { el.textContent = inr(to); return; }
  const start = performance.now();
  cancelAnimationFrame(el._raf);
  const step = t => {
    const p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = inr(from + (to - from) * e);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ============ Marquee ============ */
(function marquee() {
  const names = CALCS.map(c => c.n.replace(' Calculator', ''));
  const html = names.map(n => `<span>${n}</span>`).join('');
  $('#marquee').innerHTML = html + html; // duplicated for seamless loop
})();

/* ============ Popular grid + tabs ============ */
(function popular() {
  const grid = $('#popularGrid');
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
  const pick = i => { const c = results[i]; if (c) { location.hash = urlFor(c); onPick && onPick(c); } };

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
    else if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); $('#searchInput').focus(); }
  });
})();

/* Chips & nav links → filter / search shortcut */
$$('.chip').forEach(ch => ch.addEventListener('click', e => {
  e.preventDefault();
  const input = $('#searchInput');
  input.value = ch.textContent; input.focus(); input.dispatchEvent(new Event('input'));
}));
