/* EMI calculator page. Relies on helpers from main.js ($, $$, inr, inrShort, animateNumber, CALCS…) */
(function emiPage() {
  const PRESETS = {
    home:     { amt: [100000, 20000000, 50000, 2500000], rate: 8.5, years: 20, maxY: 30 },
    personal: { amt: [10000, 4000000, 10000, 500000],   rate: 12,  years: 3,  maxY: 7 },
    car:      { amt: [50000, 5000000, 10000, 800000],   rate: 9,   years: 5,  maxY: 8 },
  };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const el = {
    amt: $('#amt'), amtNum: $('#amtNum'), rate: $('#rate'), rateNum: $('#rateNum'),
    ten: $('#ten'), tenNum: $('#tenNum'), start: $('#start'),
    tabs: $$('#typeTabs .seg-btn'), ind: $('#typeInd'), units: $$('.unit-toggle button'),
  };

  // ---- State (months is the source of truth for tenure) ----
  const now = new Date();
  const s = { type: 'home', P: 0, R: 0, months: 0, unit: 'y', startY: now.getFullYear(), startM: now.getMonth() };

  // ---- Helpers ----
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  const digits = v => +String(v).replace(/[^\d.]/g, '') || 0;
  const compact = n => n >= 1e7 ? `₹${+(n / 1e7).toFixed(1)}Cr` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(1)}L` : n >= 1e3 ? `₹${+(n / 1e3).toFixed(0)}K` : `₹${Math.round(n)}`;
  const words = n => n >= 1e7 ? `${+(n / 1e7).toFixed(2)} Crore` : n >= 1e5 ? `${+(n / 1e5).toFixed(2)} Lakh` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)} Thousand` : '';
  const tenureText = m => { const y = Math.floor(m / 12), r = m % 12; return [y && `${y} yr${y > 1 ? 's' : ''}`, r && `${r} mo`].filter(Boolean).join(' '); };
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };

  // ---- Maths ----
  function schedule(P, R, n, y0, m0) {
    const r = R / 1200;
    const emi = r === 0 ? P / n : P * r * (1 + r) ** n / ((1 + r) ** n - 1);
    const rows = [];
    let bal = P;
    for (let i = 0; i < n; i++) {
      const interest = bal * r;
      let principal = emi - interest;
      if (i === n - 1) principal = bal; // absorb rounding in the final month
      bal = Math.max(0, bal - principal);
      const mi = m0 + i;
      rows.push({ i: i + 1, y: y0 + Math.floor(mi / 12), m: mi % 12, emi: principal + interest, principal, interest, bal });
    }
    return { emi, rows };
  }

  function byYear(rows) {
    const map = new Map();
    rows.forEach(r => {
      const g = map.get(r.y) || { y: r.y, principal: 0, interest: 0, total: 0, bal: 0, months: [] };
      g.principal += r.principal; g.interest += r.interest; g.total += r.emi; g.bal = r.bal; g.months.push(r);
      map.set(r.y, g);
    });
    return [...map.values()];
  }

  // ---- Inputs wiring ----
  function applyPreset(type, keepValues) {
    const p = PRESETS[type];
    s.type = type;
    [el.amt.min, el.amt.max, el.amt.step] = p.amt;
    if (!keepValues) { s.P = p.amt[3]; s.R = p.rate; s.months = p.years * 12; }
    s.P = clamp(s.P, p.amt[0], p.amt[1]);
    s.months = clamp(s.months, 1, p.maxY * 12);
    $('#amtMin').textContent = compact(p.amt[0]);
    $('#amtMax').textContent = compact(p.amt[1]);
    el.tabs.forEach(t => t.classList.toggle('active', t.dataset.type === type));
    moveInd();
    setUnit(s.unit);
  }

  function setUnit(u) {
    s.unit = u;
    const maxY = PRESETS[s.type].maxY;
    el.units.forEach(b => b.classList.toggle('active', b.dataset.unit === u));
    if (u === 'y') { el.ten.min = 1; el.ten.max = maxY; el.ten.step = 1; s.months = Math.max(12, Math.round(s.months / 12) * 12); }
    else { el.ten.min = 3; el.ten.max = maxY * 12; el.ten.step = 1; s.months = Math.max(3, s.months); }
    $('#tenMin').textContent = u === 'y' ? '1 yr' : '3 mo';
    $('#tenMax').textContent = u === 'y' ? `${maxY} yrs` : `${maxY * 12} mo`;
    syncInputs(); update();
  }

  function syncInputs(except) {
    el.amt.value = s.P; el.rate.value = s.R;
    el.ten.value = s.unit === 'y' ? s.months / 12 : s.months;
    if (except !== el.amtNum) el.amtNum.value = Math.round(s.P).toLocaleString('en-IN');
    if (except !== el.rateNum) el.rateNum.value = +s.R.toFixed(2);
    if (except !== el.tenNum) el.tenNum.value = el.ten.value;
    $('#amtWords').textContent = words(s.P);
    [el.amt, el.rate, el.ten].forEach(fill);
  }

  const bump = input => { const b = input.closest('.num-box'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };

  el.amt.addEventListener('input', () => { s.P = +el.amt.value; syncInputs(); bump(el.amtNum); update(); });
  el.rate.addEventListener('input', () => { s.R = +el.rate.value; syncInputs(); bump(el.rateNum); update(); });
  el.ten.addEventListener('input', () => { s.months = s.unit === 'y' ? el.ten.value * 12 : +el.ten.value; syncInputs(); bump(el.tenNum); update(); });

  // Typed values: update live while typing, tidy the field on blur
  el.amtNum.addEventListener('input', () => {
    const v = digits(el.amtNum.value);
    const pos = el.amtNum.value.length - el.amtNum.selectionStart;
    el.amtNum.value = v ? Math.round(v).toLocaleString('en-IN') : '';
    el.amtNum.setSelectionRange(el.amtNum.value.length - pos, el.amtNum.value.length - pos);
    if (v >= +el.amt.min) { s.P = Math.min(v, +el.amt.max); syncInputs(el.amtNum); update(); }
  });
  el.rateNum.addEventListener('input', () => { const v = digits(el.rateNum.value); if (v > 0) { s.R = clamp(v, 1, 30); syncInputs(el.rateNum); update(); } });
  el.tenNum.addEventListener('input', () => {
    const v = Math.round(digits(el.tenNum.value)); if (!v) return;
    s.months = clamp(s.unit === 'y' ? v * 12 : v, 1, PRESETS[s.type].maxY * 12); syncInputs(el.tenNum); update();
  });
  [el.amtNum, el.rateNum, el.tenNum].forEach(i => {
    i.addEventListener('blur', () => syncInputs());
    i.addEventListener('keydown', e => { if (e.key === 'Enter') i.blur(); });
  });

  el.tabs.forEach(t => t.addEventListener('click', () => { applyPreset(t.dataset.type); }));
  el.units.forEach(b => b.addEventListener('click', () => setUnit(b.dataset.unit)));
  el.start.addEventListener('change', () => {
    const [y, m] = el.start.value.split('-').map(Number);
    if (y && m) { s.startY = y; s.startM = m - 1; update(); }
  });

  let indReady = false;
  const moveInd = () => {
    if (!indReady) { el.ind.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { el.ind.style.transition = ''; indReady = true; })); }
    const t = $('#typeTabs .seg-btn.active'); el.ind.style.width = t.offsetWidth + 'px'; el.ind.style.transform = `translateX(${t.offsetLeft - 3}px)`; };

  // ---- Render ----
  let last = 0, data = null, raf = null, firstDraw = true;
  const openYears = new Set();

  function update() {
    const n = Math.max(1, Math.round(s.months));
    data = schedule(s.P, s.R, n, s.startY, s.startM);
    const totalInt = data.rows.reduce((a, r) => a + r.interest, 0);
    const total = s.P + totalInt;
    const lastRow = data.rows[data.rows.length - 1];

    animateNumber($('#emiBig'), last, data.emi); last = data.emi;
    $('#resultSub').textContent = `for ${tenureText(n)} at ${+s.R.toFixed(2)}% p.a. · ${n} EMIs`;
    $('#rP').textContent = inr(s.P);
    $('#rI').textContent = inr(totalInt);
    $('#rT').textContent = inr(total);
    $('#rEnd').textContent = `${MONTHS[lastRow.m]} ${lastRow.y}`;
    $('#intPct').textContent = Math.round((totalInt / total) * 100) + '%';

    const C = 2 * Math.PI * 48, gap = 4;
    $('#dP').style.strokeDasharray = `${Math.max(0, (s.P / total) * C - gap)} ${C}`;
    $('#dI').style.strokeDasharray = `${Math.max(0, (totalInt / total) * C - gap)} ${C}`;
    $('#dI').style.strokeDashoffset = -((s.P / total) * C);

    // Chart and table are heavier: batch them per frame
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { const years = byYear(data.rows); drawChart(years); drawTable(years); saveUrl(); });
  }

  function drawChart(years) {
    const svg = $('#chart'), W = Math.round(svg.getBoundingClientRect().width) || 800, H = 300;
    const pad = { l: 56, r: 8, t: 12, b: 28 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const maxTotal = Math.max(...years.map(y => y.total));
    const step = niceStep(maxTotal / 4), yMax = Math.ceil(maxTotal / step) * step;
    const slot = pw / years.length, bw = Math.min(36, slot * 0.62);
    const yS = v => pad.t + ph - (v / yMax) * ph;
    const every = Math.ceil(years.length / (W < 560 ? 6 : 12));

    let g = '<g class="grid axis">';
    for (let v = 0; v <= yMax + 1; v += step) g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${yS(v)}" y2="${yS(v)}"/><text x="${pad.l - 8}" y="${yS(v) + 4}" text-anchor="end">${compact(v)}</text>`;
    g += '</g>';

    const pts = [];
    const cols = years.map((y, i) => {
      const cx = pad.l + slot * i + slot / 2, x = cx - bw / 2;
      const hp = (y.principal / yMax) * ph, hi = (y.interest / yMax) * ph;
      const by = pad.t + ph - (y.bal / s.P) * ph;
      pts.push([cx, by]);
      const label = i % every === 0 ? `<text x="${cx}" y="${H - 8}" text-anchor="middle">${y.y}</text>` : '';
      return `<g class="col" data-i="${i}">
        <rect class="hit" x="${cx - slot / 2}" y="${pad.t}" width="${slot}" height="${ph}"/>
        <rect class="bar bar-p" x="${x}" y="${pad.t + ph - hp}" width="${bw}" height="${hp}" rx="3" style="transition-delay:${firstDraw ? i * 0.025 : 0}s"/>
        <rect class="bar bar-i" x="${x}" y="${pad.t + ph - hp - hi}" width="${bw}" height="${hi}" rx="3" style="transition-delay:${firstDraw ? i * 0.025 + 0.1 : 0}s"/>
        <circle class="bal-dot" cx="${cx}" cy="${by}" r="4.5"/>
        <g class="axis">${label}</g>
      </g>`;
    }).join('');

    const startPt = [pad.l, pad.t];
    const path = 'M' + [startPt, ...pts].map(p => p.map(n => n.toFixed(1)).join(',')).join(' L');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = g + cols + `<path class="bal" d="${path}"/>`;
    svg._years = years; svg._slot = slot;

    const bal = $('.bal', svg), len = bal.getTotalLength();
    if (firstDraw && !prefersReduced) {
      svg.classList.remove('drawn');
      bal.style.strokeDasharray = len; bal.style.strokeDashoffset = len;
      onVisible(svg, () => { svg.classList.add('drawn'); bal.style.strokeDashoffset = 0; });
      firstDraw = false;
    } else {
      svg.classList.add('drawn');
    }
  }

  function niceStep(raw) {
    const p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  }

  function onVisible(node, fn) {
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fn(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(node);
  }

  // Tooltip
  (function tooltip() {
    const svg = $('#chart'), tip = $('#chartTip'), wrap = $('#chartWrap');
    svg.addEventListener('pointermove', e => {
      const col = e.target.closest('.col');
      if (!col) { tip.hidden = true; return; }
      const y = svg._years[+col.dataset.i];
      const box = col.querySelector('.bar-i').getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      tip.innerHTML = `<b>${y.y}</b>
        <div><span>Principal</span><span>${inr(y.principal)}</span></div>
        <div><span>Interest</span><span>${inr(y.interest)}</span></div>
        <div><span>Balance</span><span>${inr(y.bal)}</span></div>`;
      tip.hidden = false;
      const x = clamp(box.left + box.width / 2 - wr.left, 90, wr.width - 90);
      tip.style.left = x + 'px';
      tip.style.top = Math.max(box.top - wr.top, 60) + 'px';
    });
    svg.addEventListener('pointerleave', () => { tip.hidden = true; });
  })();

  function drawTable(years) {
    const body = $('#schedBody');
    body.innerHTML = years.map(y => {
      const paid = ((s.P - y.bal) / s.P) * 100, open = openYears.has(y.y);
      const months = open ? y.months.map(m => `
        <tr class="mo"><td>${MONTHS[m.m]} ${m.y}</td><td>${inr(m.principal)}</td><td>${inr(m.interest)}</td><td>${inr(m.emi)}</td><td>${inr(m.bal)}</td><td class="hide-sm">${(((s.P - m.bal) / s.P) * 100).toFixed(1)}%</td></tr>`).join('') : '';
      return `<tr class="yr ${open ? 'open' : ''}" data-y="${y.y}" tabindex="0" aria-expanded="${open}">
          <td><span class="chev">›</span> ${y.y}</td><td>${inr(y.principal)}</td><td>${inr(y.interest)}</td><td>${inr(y.total)}</td><td>${inr(y.bal)}</td>
          <td class="hide-sm"><span class="paid-bar"><i style="--w:${paid}%"></i>${paid.toFixed(1)}%</span></td>
        </tr>${months}`;
    }).join('');
  }
  const toggleYear = tr => { const y = +tr.dataset.y; openYears.has(y) ? openYears.delete(y) : openYears.add(y); drawTable(byYear(data.rows)); };
  $('#schedBody').addEventListener('click', e => { const tr = e.target.closest('tr.yr'); if (tr) toggleYear(tr); });
  $('#schedBody').addEventListener('keydown', e => { const tr = e.target.closest('tr.yr'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleYear(tr); } });

  // ---- CSV ----
  $('#csvBtn').addEventListener('click', () => {
    const lines = [['EMI no.', 'Month', 'EMI', 'Principal', 'Interest', 'Balance']];
    data.rows.forEach(r => lines.push([r.i, `${MONTHS[r.m]} ${r.y}`, r.emi.toFixed(2), r.principal.toFixed(2), r.interest.toFixed(2), r.bal.toFixed(2)]));
    const blob = new Blob([lines.map(l => l.join(',')).join('\n')], { type: 'text/csv' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `emi-schedule-${s.type}.csv` });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Schedule downloaded');
  });

  // ---- URL state (shareable, survives refresh) ----
  const params = () => new URLSearchParams({ type: s.type, amount: Math.round(s.P), rate: +s.R.toFixed(2), months: Math.round(s.months) });
  let urlTimer;
  function saveUrl() { clearTimeout(urlTimer); urlTimer = setTimeout(() => history.replaceState(null, '', `?${params()}`), 300); }
  $('#shareBtn').addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}?${params()}`;
    try { await navigator.clipboard.writeText(url); toast('Link copied to clipboard'); }
    catch (e) { toast('Copy failed — copy the address bar instead'); }
  });

  // ---- Init ----
  const q = new URLSearchParams(location.search);
  const type = PRESETS[q.get('type')] ? q.get('type') : 'home';
  applyPreset(type);
  if (q.has('amount')) s.P = clamp(digits(q.get('amount')), ...PRESETS[type].amt.slice(0, 2));
  if (q.has('rate')) s.R = clamp(digits(q.get('rate')), 1, 30);
  if (q.has('months')) s.months = clamp(Math.round(digits(q.get('months'))), 1, PRESETS[type].maxY * 12);
  s.unit = s.months % 12 ? 'm' : 'y';
  el.start.value = `${s.startY}-${String(s.startM + 1).padStart(2, '0')}`;
  setUnit(s.unit);

  addEventListener('resize', () => { moveInd(); if (data) drawChart(byYear(data.rows)); });
  document.fonts && document.fonts.ready.then(moveInd);

  // Related calculators
  const rel = ['Loan Eligibility', 'Loan Prepayment', 'Home Loan EMI', 'Personal Loan EMI', 'Car Loan EMI', 'Simple Interest', 'Compound Interest', 'Credit Card Interest'];
  $('#related').innerHTML = CALCS.filter(c => rel.includes(c.n)).map(c =>
    `<a class="card rel" href="${urlFor(c)}"><span class="calc-icon">${c.i}</span><div><b>${c.n}</b></div></a>`).join('');
})();
