'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'ca-rrsp-tfsa.language';
const stateStorageKey = 'ca-rrsp-tfsa.state.v1';

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  province: 'ON',
  year: 2026,
  incomeNow: 85000,
  incomeRetire: 50000,
  amount: 12000,
  fhsaEligible: true,
  fhsaRoom: 8000,
  rrspRoom: 18000,
  tfsaRoom: 7000,
  years: 20,
  annualReturn: 6
});

const PRESETS = {
  home: { province: 'ON', year: 2026, incomeNow: 95000, incomeRetire: 55000, amount: 15000, fhsaEligible: true, fhsaRoom: 8000, rrspRoom: 20000, tfsaRoom: 7000, years: 20, annualReturn: 6 },
  early: { province: 'BC', year: 2026, incomeNow: 48000, incomeRetire: 55000, amount: 7000, fhsaEligible: true, fhsaRoom: 8000, rrspRoom: 8640, tfsaRoom: 7000, years: 30, annualReturn: 6.5 },
  peak: { province: 'AB', year: 2026, incomeNow: 185000, incomeRetire: 75000, amount: 30000, fhsaEligible: false, fhsaRoom: 0, rrspRoom: 33810, tfsaRoom: 7000, years: 15, annualReturn: 6 }
};

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastMsg = el('toastMsg');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let undoSnapshot = null;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  if (undoBtn) undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, durationMs = 1800, onUndo = null) {
  if (!toast || !toastMsg) return;
  clearTimeout(toastTimer);
  toastMsg.textContent = String(message ?? '');
  if (undoBtn) {
    undoBtn.hidden = !onUndo;
    toast.classList.toggle('has-action', Boolean(onUndo));
    undoBtn.onclick = onUndo ? () => {
      const fn = onUndo;
      hideToast();
      fn();
    } : null;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function sanitizeState(raw) {
  const num = (v, min, max, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  };
  const yr = Number(raw?.year);
  const year = TAX_DATA[yr] ? yr : DEFAULT_STATE.year;
  const province = TAX_DATA[year].provinces[raw?.province] ? raw.province : DEFAULT_STATE.province;
  return {
    schemaVersion: 1,
    province,
    year,
    incomeNow: num(raw?.incomeNow, 0, 2000000, DEFAULT_STATE.incomeNow),
    incomeRetire: num(raw?.incomeRetire, 0, 1000000, DEFAULT_STATE.incomeRetire),
    amount: num(raw?.amount, 0, 1000000, DEFAULT_STATE.amount),
    fhsaEligible: raw?.fhsaEligible === undefined ? DEFAULT_STATE.fhsaEligible : Boolean(raw.fhsaEligible),
    fhsaRoom: num(raw?.fhsaRoom, 0, 16000, DEFAULT_STATE.fhsaRoom),
    rrspRoom: num(raw?.rrspRoom, 0, 500000, DEFAULT_STATE.rrspRoom),
    tfsaRoom: num(raw?.tfsaRoom, 0, 200000, DEFAULT_STATE.tfsaRoom),
    years: Math.round(num(raw?.years, 1, 60, DEFAULT_STATE.years)),
    annualReturn: num(raw?.annualReturn, 0, 20, DEFAULT_STATE.annualReturn)
  };
}

function parseHashState() {
  if (!location.hash || location.hash.length < 2) return null;
  const params = new URLSearchParams(location.hash.slice(1));
  if (!params.has('p') && !params.has('in') && !params.has('amt')) return null;
  return sanitizeState({
    province: params.get('p'),
    year: params.get('y'),
    incomeNow: params.get('in'),
    incomeRetire: params.get('ret'),
    amount: params.get('amt'),
    fhsaEligible: params.get('fhsa') !== '0',
    fhsaRoom: params.get('fr') ?? DEFAULT_STATE.fhsaRoom,
    rrspRoom: params.get('rr') ?? DEFAULT_STATE.rrspRoom,
    tfsaRoom: params.get('tr') ?? DEFAULT_STATE.tfsaRoom,
    years: params.get('yr') ?? DEFAULT_STATE.years,
    annualReturn: params.get('rt') ?? DEFAULT_STATE.annualReturn
  });
}

function loadInitialState() {
  const fromHash = parseHashState();
  if (fromHash) return fromHash;
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return sanitizeState(parsed);
    }
  } catch {}
  return { ...DEFAULT_STATE };
}

let state = loadInitialState();

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

function populateProvinceOptions(lang) {
  const select = el('province');
  const prev = state.province;
  select.replaceChildren();
  const provs = TAX_DATA[state.year].provinces;
  const codes = Object.keys(provs).sort((a, b) => provs[a].name[lang].localeCompare(provs[b].name[lang], lang));
  for (const code of codes) {
    select.add(new Option(`${provs[code].name[lang]} (${code})`, code));
  }
  select.value = prev;
}

function formatMoney(n, lang) {
  const rounded = Math.round(n);
  if (lang === 'fr') return rounded.toLocaleString('fr-CA') + ' $';
  return '$' + rounded.toLocaleString('en-CA');
}

function formatPct(r) {
  return (r * 100).toFixed(2) + '%';
}

function syncInputsFromState() {
  el('province').value = state.province;
  el('taxYear').value = String(state.year);
  el('incomeNow').value = String(state.incomeNow);
  el('incomeNowRange').value = String(Math.min(300000, state.incomeNow));
  el('incomeRetire').value = String(state.incomeRetire);
  el('incomeRetireRange').value = String(Math.min(200000, state.incomeRetire));
  el('contribution').value = String(state.amount);
  el('fhsaEligible').checked = state.fhsaEligible;
  el('fhsaRoom').disabled = !state.fhsaEligible;
  el('fhsaRoom').value = String(state.fhsaRoom);
  el('rrspRoom').value = String(state.rrspRoom);
  el('tfsaRoom').value = String(state.tfsaRoom);
  el('years').value = String(state.years);
  el('returnRate').value = String(state.annualReturn);
}

let lastResult = null;

function renderResults() {
  const lang = currentLang();
  const t = messages[lang];
  const res = optimizeAllocation(state);
  lastResult = res;

  el('mtrNowVal').textContent = formatPct(res.mtrNow.combined);
  el('mtrRetireVal').textContent = formatPct(res.mtrRetire.combined);
  el('taxRefundVal').textContent = formatMoney(res.taxRefund, lang);

  const spreadSign = res.spread > 0.0001 ? '+' : '';
  el('spreadVal').textContent = spreadSign + (res.spread * 100).toFixed(2) + '%';
  el('yearsEcho').textContent = String(res.years);
  el('projectedVal').textContent = formatMoney(res.projectedAfterTax, lang);

  const acctLabels = {
    FHSA: t.acctFhsa,
    RRSP: t.acctRrsp,
    TFSA: t.acctTfsa
  };
  el('priorityChain').textContent = res.priorityOrder
    .map((k, idx) => `${idx + 1}. ${acctLabels[k]}`)
    .join(' → ');

  let reasonTpl = t.reasonTfsa;
  if (res.splitReason === 'rrsp-first') reasonTpl = t.reasonRrsp;
  else if (res.splitReason === 'bracket-split') reasonTpl = t.reasonSplit;
  else if (res.splitReason === 'tie-tfsa') reasonTpl = t.reasonTie;

  let reason = reasonTpl
    .replaceAll('{now}', formatPct(res.mtrNow.combined))
    .replaceAll('{retire}', formatPct(res.mtrRetire.combined));
  if (!state.fhsaEligible) reason += ' ' + t.reasonNoFhsaNote;
  el('reasonText').textContent = reason;

  // Render allocation rows
  const total = Math.max(1, res.amount);
  const rows = [
    { key: 'fhsa', name: t.acctFhsa, hint: t.acctFhsaHint, value: res.allocation.fhsa },
    { key: 'rrsp', name: t.acctRrsp, hint: t.acctRrspHint, value: res.allocation.rrsp },
    { key: 'tfsa', name: t.acctTfsa, hint: t.acctTfsaHint, value: res.allocation.tfsa }
  ];
  if (res.allocation.taxable > 0) {
    rows.push({ key: 'taxable', name: t.acctTaxable, hint: t.acctTaxableHint, value: res.allocation.taxable });
  }

  const list = el('allocationList');
  list.replaceChildren();
  for (const row of rows) {
    const pct = Math.min(100, Math.round((row.value / total) * 100));
    const card = document.createElement('div');
    card.className = 'alloc-row' + (row.value === 0 ? ' is-zero' : '');

    const top = document.createElement('div');
    top.className = 'alloc-top';
    const nameEl = document.createElement('span');
    nameEl.className = 'alloc-name';
    nameEl.textContent = row.name;
    const amtEl = document.createElement('span');
    amtEl.className = 'alloc-amount num';
    amtEl.dir = 'ltr';
    amtEl.textContent = `${formatMoney(row.value, lang)} (${pct}%)`;
    top.append(nameEl, amtEl);

    const track = document.createElement('div');
    track.className = 'alloc-track';
    const fill = document.createElement('div');
    fill.className = 'alloc-fill ' + row.key;
    fill.style.width = pct + '%';
    track.append(fill);

    const hintEl = document.createElement('p');
    hintEl.className = 'alloc-hint';
    hintEl.textContent = row.hint;

    card.append(top, track, hintEl);
    list.append(card);
  }

  // Warnings
  const warnings = [];
  if (res.flags.lowIncomeNow) warnings.push(t.warnLowIncome);
  if (res.flags.gisZoneRetire) warnings.push(t.warnGisZone);
  if (res.flags.oasClawbackZone) warnings.push(t.warnOasZone);
  if (res.flags.hitRegisteredCap) warnings.push(t.warnCap);

  const warnEl = el('warningsList');
  warnEl.replaceChildren();
  if (warnings.length) {
    for (const msg of warnings) {
      const li = document.createElement('li');
      li.textContent = msg;
      warnEl.append(li);
    }
    warnEl.hidden = false;
  } else {
    warnEl.hidden = true;
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (key === 'regionBadge') {
      node.textContent = `CA · ${state.year}`;
    } else if (t[key] !== undefined) {
      node.textContent = t[key];
    }
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'ca-rrsp-tfsa', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  populateProvinceOptions(code);
  renderResults();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});
el('help').onclick = () => dialog.showModal();

function applyState(next) {
  state = sanitizeState(next);
  saveState();
  syncInputsFromState();
  translate();
}

// Wire controls
el('province').onchange = e => {
  state.province = e.target.value;
  saveState();
  renderResults();
};

el('taxYear').onchange = e => {
  state.year = Number(e.target.value) === 2025 ? 2025 : 2026;
  el('regionBadge').textContent = `CA · ${state.year}`;
  saveState();
  renderResults();
};

function bindNumericInput(id, key, min, max, rangeId = null) {
  const input = el(id);
  const range = rangeId ? el(rangeId) : null;
  const update = raw => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return;
    state[key] = Math.min(max, Math.max(min, n));
    if (range) range.value = String(Math.min(Number(range.max), state[key]));
    saveState();
    renderResults();
  };
  input.oninput = e => update(e.target.value);
  input.onchange = () => { input.value = String(state[key]); };
  if (range) {
    range.oninput = e => {
      const n = Number(e.target.value);
      state[key] = n;
      input.value = String(n);
      saveState();
      renderResults();
    };
  }
}

bindNumericInput('incomeNow', 'incomeNow', 0, 2000000, 'incomeNowRange');
bindNumericInput('incomeRetire', 'incomeRetire', 0, 1000000, 'incomeRetireRange');
bindNumericInput('contribution', 'amount', 0, 1000000);
bindNumericInput('fhsaRoom', 'fhsaRoom', 0, 16000);
bindNumericInput('rrspRoom', 'rrspRoom', 0, 500000);
bindNumericInput('tfsaRoom', 'tfsaRoom', 0, 200000);
bindNumericInput('years', 'years', 1, 60);
bindNumericInput('returnRate', 'annualReturn', 0, 20);

el('fhsaEligible').onchange = e => {
  state.fhsaEligible = e.target.checked;
  el('fhsaRoom').disabled = !state.fhsaEligible;
  if (state.fhsaEligible && state.fhsaRoom === 0) {
    state.fhsaRoom = TAX_DATA[state.year].limits.fhsaAnnual;
    el('fhsaRoom').value = String(state.fhsaRoom);
  }
  saveState();
  renderResults();
};

el('presetHome').onclick = () => applyState(PRESETS.home);
el('presetEarly').onclick = () => applyState(PRESETS.early);
el('presetPeak').onclick = () => applyState(PRESETS.peak);

el('resetBtn').onclick = () => {
  undoSnapshot = { ...state };
  applyState(DEFAULT_STATE);
  const t = messages[currentLang()];
  showToast(t.resetDone, 4000, () => {
    if (undoSnapshot) {
      applyState(undoSnapshot);
      undoSnapshot = null;
    }
  });
};

function buildShareHash() {
  const p = new URLSearchParams({
    p: state.province,
    y: String(state.year),
    in: String(Math.round(state.incomeNow)),
    ret: String(Math.round(state.incomeRetire)),
    amt: String(Math.round(state.amount)),
    fhsa: state.fhsaEligible ? '1' : '0',
    fr: String(Math.round(state.fhsaRoom)),
    rr: String(Math.round(state.rrspRoom)),
    tr: String(Math.round(state.tfsaRoom)),
    yr: String(state.years),
    rt: String(state.annualReturn)
  });
  return '#' + p.toString();
}

async function copyFallback(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

el('shareBtn').onclick = async () => {
  const lang = currentLang();
  const t = messages[lang];
  const res = lastResult || optimizeAllocation(state);
  const hash = buildShareHash();
  const shareUrl = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/ca-rrsp-tfsa/' + hash
    : location.origin + location.pathname + hash;

  const summary = [
    `${t.appTitle} (${state.province} · ${state.year})`,
    `${t.incomeNowLabel}: ${formatMoney(state.incomeNow, lang)} (${formatPct(res.mtrNow.combined)})`,
    `${t.incomeRetireLabel}: ${formatMoney(state.incomeRetire, lang)} (${formatPct(res.mtrRetire.combined)})`,
    `${t.contributionLabel}: ${formatMoney(state.amount, lang)} → ${t.acctFhsa} ${formatMoney(res.allocation.fhsa, lang)}, ${t.acctRrsp} ${formatMoney(res.allocation.rrsp, lang)}, ${t.acctTfsa} ${formatMoney(res.allocation.tfsa, lang)}`,
    `${t.taxRefundLabel}: ${formatMoney(res.taxRefund, lang)}`,
    shareUrl
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({
        title: `${t.appTitle} (${state.province} · ${state.year})`,
        text: summary,
        url: shareUrl
      });
      return;
    } catch {}
  }

  await copyFallback(summary);
  showToast(t.shareCopied, 1800);
};

// Initial sync and render
populateProvinceOptions(currentLang());
syncInputsFromState();
translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
