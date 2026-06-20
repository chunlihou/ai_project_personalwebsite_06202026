/**
 * Chun-Li (Andy) Hou — 個人品牌網頁
 * 多語言切換（預翻譯）· 滾動動畫 · 極簡邏輯
 */
const S = {
  lang: 'zh-TW',
  data: null,
  busy: false,
  langs: {
    'zh-TW': { l: '繁體中文', f: '🇹🇼' },
    'en':    { l: 'English',  f: '🇺🇸' },
    'th':    { l: 'ไทย',     f: '🇹🇭' }
  }
};

// === 啟動 ===
document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadData();
    initNav();
    initLang();
    initScroll();
    render(S.lang);
    setTimeout(animBars, 600);
  } catch (e) {
    console.error('初始化失敗:', e);
    toast('頁面載入錯誤，請重新整理。', 'err');
  }
});

// === 載入翻譯 ===
async function loadData() {
  const c = sessionStorage.getItem('_tr');
  if (c) { try { S.data = JSON.parse(c); return; } catch(e) { sessionStorage.removeItem('_tr'); } }
  try {
    const r = await fetch('./i18n/translations.json');
    if (!r.ok) throw new Error(r.status);
    S.data = await r.json();
    sessionStorage.setItem('_tr', JSON.stringify(S.data));
  } catch (e) {
    console.error('翻譯載入失敗:', e);
    toast('翻譯載入失敗', 'err');
    S.data = { 'zh-TW': {} };
  }
}

// === 導覽列 ===
function initNav() {
  const nav = document.getElementById('nav');
  const ham = document.getElementById('ham');
  const menu = document.getElementById('menu');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
  ham?.addEventListener('click', () => { ham.classList.toggle('on'); menu.classList.toggle('open'); });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { ham.classList.remove('on'); menu.classList.remove('open'); }));
  // 平滑滾動
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.getElementById(a.getAttribute('href').slice(1));
    if (t) window.scrollTo({ top: t.offsetTop - 72, behavior: 'smooth' });
  }));
}

// === 語言切換 ===
function initLang() {
  const btn = document.getElementById('lang-btn');
  const drop = document.getElementById('lang-drop');
  if (!btn || !drop) return;
  btn.addEventListener('click', e => { e.stopPropagation(); drop.classList.toggle('open'); });
  document.addEventListener('click', () => drop.classList.remove('open'));
  drop.querySelectorAll('.lang-opt').forEach(o => o.addEventListener('click', async e => {
    e.stopPropagation();
    const lang = o.dataset.lang;
    if (lang === S.lang) { drop.classList.remove('open'); return; }
    drop.classList.remove('open');
    await switchLang(lang);
  }));
}

async function switchLang(lang) {
  if (S.busy) return;
  S.busy = true;
  const ov = document.getElementById('tl-ov');
  const ovt = document.getElementById('tl-ov-t');
  try {
    if (ov) { ovt.textContent = { 'zh-TW':'切換中…','en':'Switching…','th':'กำลังเปลี่ยน…' }[lang] || '…'; ov.classList.add('on'); }
    if (S.data?.[lang]) {
      await new Promise(r => setTimeout(r, 250));
      S.lang = lang;
      render(lang);
    } else {
      toast('此語言尚無翻譯', 'err');
    }
    updLangBtn(lang);
    document.querySelectorAll('.lang-opt').forEach(o => o.classList.toggle('active', o.dataset.lang === lang));
    setTimeout(animBars, 300);
  } catch (e) { console.error(e); toast('切換失敗', 'err'); }
  finally { S.busy = false; if (ov) ov.classList.remove('on'); }
}

function updLangBtn(lang) {
  const lbl = document.querySelector('.lang-btn-lbl');
  const info = S.langs[lang];
  if (lbl && info) lbl.textContent = `${info.f} ${info.l}`;
}

// === 渲染 ===
function render(lang) {
  const t = S.data?.[lang]; if (!t) return;
  document.querySelectorAll('[data-i18n]').forEach(el => el.classList.add('fading'));
  setTimeout(() => {
    const $ = (id, v) => { const el = document.getElementById(id); if (el && v != null) el.textContent = v; };
    // 導覽
    $('n-about', t.nav?.about); $('n-skills', t.nav?.skills); $('n-exp', t.nav?.experience); $('n-edu', t.nav?.education); $('n-contact', t.nav?.contact);
    // Hero
    $('h-hi', t.hero?.greeting); $('h-name', t.hero?.name); $('h-nick', `(${t.hero?.nickname})`);
    $('h-desc', t.hero?.title); $('h-loc-t', t.hero?.location); $('h-em-t', t.hero?.email);
    $('h-cta-li', t.hero?.cta_linkedin); $('h-cta-em', t.hero?.cta_email);
    // About
    $('a-lbl', t.about?.label); $('a-ttl', t.about?.title);
    $('a-p1', t.about?.p1); $('a-p2', t.about?.p2); $('a-p3', t.about?.p3);
    $('hl-y', t.about?.highlight_years); $('hl-yl', t.about?.highlight_years_label);
    $('hl-l', t.about?.highlight_lang); $('hl-ll', t.about?.highlight_lang_label);
    // Skills
    $('sk-lbl', t.skills?.label); $('sk-ttl', t.skills?.title); $('sk-sub', t.skills?.subtitle);
    $('sk1-t', t.skills?.cat1_title); $('sk2-t', t.skills?.cat2_title); $('sk3-t', t.skills?.cat3_title);
    tags('sk1-tags', t.skills?.cat1_tags); tags('sk2-tags', t.skills?.cat2_tags); tags('sk3-tags', t.skills?.cat3_tags);
    // Experience
    $('ex-lbl', t.experience?.label); $('ex-ttl', t.experience?.title); $('ex-sub', t.experience?.subtitle);
    renderTL(t.experience?.jobs);
    // Education
    $('ed-lbl', t.education?.label); $('ed-ttl', t.education?.title);
    renderEdu(t.education?.degrees);
    // Languages
    $('lg-lbl', t.languages_section?.label); $('lg-ttl', t.languages_section?.title);
    renderLg(t.languages_section?.langs);
    // Contact
    $('co-lbl', t.contact?.label); $('co-ttl', t.contact?.title); $('co-sub', t.contact?.subtitle);
    $('co-em-l', t.contact?.email_label); $('co-li-l', t.contact?.linkedin_label);
    $('co-lo-l', t.contact?.location_label); $('co-lo-v', t.contact?.location_value);
    // Footer
    $('ft-txt', t.footer?.text);
    document.querySelectorAll('[data-i18n]').forEach(el => el.classList.remove('fading'));
  }, 120);
}

// === 渲染輔助 ===
function esc(s) { if (!s) return ''; const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function tags(id, arr) { const el = document.getElementById(id); if (el && arr) el.innerHTML = arr.map(t => `<span class="sk-tag">${esc(t)}</span>`).join(''); }

function renderTL(jobs) {
  const c = document.getElementById('tl-c'); if (!c || !jobs) return;
  c.innerHTML = jobs.map(j => `<div class="tl-item rv"><div class="tl-dot"></div><div class="tl-card">
    <span class="tl-period">${esc(j.period)}</span>
    <h3 class="tl-role">${esc(j.role)}</h3>
    <p class="tl-co">${esc(j.company)}</p>
    <p class="tl-loc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0Z"/><circle cx="12" cy="10" r="3"/></svg>${esc(j.location)}</p>
    <ul class="tl-ach">${j.achievements.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
  </div></div>`).join('');
  reObs();
}

function renderEdu(deg) {
  const c = document.getElementById('edu-c'); if (!c || !deg) return;
  c.innerHTML = deg.map((d,i) => `<div class="edu-card rv rv-d${Math.min(i+1,3)}">
    <span class="edu-per">${esc(d.period)}</span>
    <h3 class="edu-deg">${esc(d.degree)}</h3>
    <p class="edu-sch">${esc(d.school)}</p>
  </div>`).join('');
  reObs();
}

function renderLg(ls) {
  const c = document.getElementById('lg-c'); if (!c || !ls) return;
  c.innerHTML = ls.map((l,i) => `<div class="lg-card rv rv-d${Math.min(i+1,3)}">
    <div class="lg-flag">${l.flag}</div>
    <div class="lg-name">${esc(l.name)}</div>
    <div class="lg-level">${esc(l.level)}</div>
    <div class="lg-bar"><div class="lg-bar-fill" data-pct="${l.percent}" style="width:0%"></div></div>
  </div>`).join('');
  reObs();
  setTimeout(animBars, 200);
}

// === 進度條動畫 ===
function animBars() {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { setTimeout(() => e.target.style.width = (e.target.dataset.pct||0)+'%', 150); obs.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll('.lg-bar-fill').forEach(b => obs.observe(b));
}

// === 滾動動畫 ===
function initScroll() { reObs(); }
function reObs() {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); }
  }), { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.rv:not(.vis)').forEach(el => obs.observe(el));
}

// === Toast ===
function toast(msg, type='') {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('vis'));
  setTimeout(() => { t.classList.remove('vis'); setTimeout(() => t.remove(), 300); }, 3500);
}


