import { t, esc } from '../i18n.mjs';

// Brand colours by name, so no colour literal reaches the markup (Hallmark Floor 1).
const TOKEN = {
  '#CA005C': 'rose-red', '#F60D78': 'rose', '#FFCADE': 'fairy-tale', '#FBFBFB': 'white', '#B8B8B8': 'silver', '#0F0F0F': 'night',
  '#D6E9FF': 'columbia', '#A0CCFF': 'jordy', '#E8FFAA': 'mindaro-1', '#C5ED5E': 'mindaro-2', '#E8D4FE': 'thistle', '#BFA9FB': 'mauve',
  '#1D3F8F': 'ink-blue', '#3B1F86': 'ink-violet', '#3E5410': 'ink-olive', '#1C0B2B': 'plum',
};
export const tok = (hex) => `var(--${TOKEN[String(hex).toUpperCase()] || 'color-paper-2'})`;

// The field each project sits on, and what it shows: her real screens, prints and pieces.
const SHOW = {
  siepomaga: { field: '#E8FFAA', kind: 'phones', items: ['pcw-limit', 'wer-method', 'pel-statement'] },
  saip: { field: '#E8D4FE', kind: 'screen', items: ['saip-mark-info'] },
  ilmi: { field: '#BFA9FB', kind: 'phones', items: ['ilmi-onboarding', 'ilmi-quick-login'] },
  'get-it-done': { field: '#A0CCFF', kind: 'phones', items: ['gid-home3', 'gid-step3'] },
  zachmurzenie: { field: '#A0CCFF', kind: 'print', items: ['zach-poster'] },
  'marka-as': { field: '#F60D78', kind: 'logo', items: [] },
  grafika: { field: '#E8D4FE', kind: 'print', items: ['gfx-collage'] },
};
const UX = ['siepomaga', 'saip', 'ilmi', 'get-it-done', 'zachmurzenie'];

const img = (name, alt = '', extra = '') => `<img src="/assets/img/work/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
const caseBase = (lang, variant) => (variant === 'selected' ? (lang === 'pl' ? '/wybrane' : '/en/selected') : (lang === 'pl' ? '' : '/en')) + (lang === 'pl' ? '/projekty/' : '/projects/');
const yearOf = (p, lang, dict) => {
  const y = String(p.year || '');
  if (!/\d{4}/.test(y)) return '';
  const m = y.match(/^(\d{4})\D+(\d{4})$/);
  return m && p.slug === 'grafika' ? `${t(dict, 'home.index.since', lang)} ${m[1]}` : y;
};
// A hand-drawn ring, her marker on a design review: the site's one signature.
const RING = '<svg class="ring" viewBox="0 0 96 56" aria-hidden="true" focusable="false"><path d="M60 7C38 3 9 10 6 27c-3 16 22 24 46 22 22-2 40-11 38-25C88 11 66 5 44 8"/></svg>';

function media(slug, lang) {
  const s = SHOW[slug];
  if (!s) return '';
  if (s.kind === 'phones') return `<span class="m-phones n${s.items.length}">${s.items.map((n) => `<span class="phone">${img(n)}</span>`).join('')}</span>`;
  if (s.kind === 'screen') return `<span class="m-screen">${img(s.items[0])}</span>`;
  if (s.kind === 'print') return `<span class="m-print">${img(s.items[0])}</span>`;
  return '<span class="m-logo" aria-hidden="true"></span>';
}

export function home({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = caseBase(lang, variant);
  const rows = projects.filter((p) => p.hasCase).map((p, i) => `
      <li><a class="idx-row${i === 0 ? ' on' : ''}" href="${base}${p.slug}/" data-for="${p.slug}" data-name="${esc(p.client[lang])}" data-what="${esc(p.title[lang])}">
        <span class="idx-n num">${String(i + 1).padStart(2, '0')}${RING}</span>
        <span class="idx-name">${esc(p.client[lang])}</span>
        <span class="idx-what">${esc(p.title[lang])}</span>
        <span class="idx-year num">${esc(yearOf(p, lang, dict))}</span>
      </a></li>`).join('');
  const first = projects.find((p) => p.hasCase);
  const previews = projects.filter((p) => p.hasCase).map((p, i) => `<span class="pv${i === 0 ? ' on' : ''}" data-pv="${p.slug}" style="--field:${tok((SHOW[p.slug] || {}).field)}">${i === 0 ? media(p.slug, lang).replace('loading="lazy"', 'loading="eager" fetchpriority="high"') : media(p.slug, lang)}</span>`).join('');
  return `<section class="h-hero" aria-labelledby="hero-title">
  <div class="container h-top">
    <h1 id="hero-title" data-split>${T('home.hero.first')} ${T('home.hero.last')}</h1>
    <div class="h-side">
      <p class="lead">${T('home.hero.lead')}</p>
      <div class="h-actions">
        <a class="btn btn--big btn--primary" href="#work">${T('home.hero.cta_work')}</a>
        <a class="btn btn--big" href="#contact">${T('home.hero.cta_contact')}</a>
      </div>
    </div>
  </div>
  <div class="container h-index" id="projects">
    <ol class="idx" aria-label="${T('home.index.label')}">${rows}
    </ol>
    <div class="idx-side" aria-hidden="true">
      <div class="idx-preview">${previews}</div>
      <p class="pv-cap"><b>${esc(first.client[lang])}</b><span>${esc(first.title[lang])}</span></p>
    </div>
  </div>
</section>`;
}

export function work({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = caseBase(lang, variant);
  const ux = UX.map((s) => projects.find((p) => p.slug === s && p.hasCase)).filter(Boolean);
  const tiles = ux.map((p, i) => `
    <a class="tile${i === 0 ? ' lead-tile' : ''}" href="${base}${p.slug}/" data-tile>
      <span class="t-media" data-img style="--field:${tok(SHOW[p.slug].field)};--sf:${tok(p.swirlFill || '#F60D78')}">${media(p.slug, lang)}<span class="peek" data-swirl="${esc(p.swirl || 's1')}" aria-hidden="true"></span><span class="t-over" aria-hidden="true">${T('home.work.cta')}<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
      <span class="t-cap">
        <span class="t-title">${esc(p.client[lang])}</span>
        <span class="t-what">${esc(p.title[lang])}</span>
        <span class="t-meta"><span class="num">${esc(yearOf(p, lang, dict))}</span>${p.tags[lang].map((x) => `<span>${esc(x)}</span>`).join('')}</span>
      </span>
    </a>`).join('');
  return `<section class="ux" id="work" aria-labelledby="ux-title">
  <div class="container">
    <div class="s-head">
      <h2 id="ux-title" data-split>${T('home.ux.title')}</h2>
      <p class="lead">${T('home.ux.lead')}</p>
    </div>
    <div class="bento">${tiles}
    </div>
  </div>
</section>`;
}

const ART = [['gfx-collage', 'collage'], ['gfx-drawing', 'drawing'], ['gfx-ai', 'ai'], ['gfx-collage2', 'collage'], ['gfx-drawing2', 'drawing'], ['gfx-ai2', 'ai']];

export function art({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = caseBase(lang, variant);
  const has = (s) => projects.some((p) => p.slug === s && p.hasCase);
  const brandItem = has('marka-as') ? `<li><a class="r-item" href="${base}marka-as/"><span class="r-pic r-brand"><span class="m-logo" aria-hidden="true"></span></span><span class="r-cap">${T('home.art.brand')}</span></a></li>` : '';
  const items = has('grafika') ? ART.map(([n, k]) => `<li><a class="r-item" href="${base}grafika/"><span class="r-pic" data-img>${img(n, `${t(dict, `home.art.${k}`, lang)}, Aleksandra Stachowicz`)}</span><span class="r-cap">${T(`home.art.${k}`)}</span></a></li>`).join('') : '';
  return `<section class="art" aria-labelledby="art-title">
  <div class="container s-head">
    <h2 id="art-title" data-split>${T('home.art.title')}</h2>
    <p class="lead">${T('home.art.lead')}</p>
  </div>
  <div class="rail-wrap"><ul class="rail" role="list" tabindex="0" aria-label="${T('home.art.rail')}">${items}</ul></div>
</section>`;
}

const PALETTE = [['Rose Red', '#CA005C'], ['Rose', '#F60D78'], ['Fairy Tale', '#FFCADE'], ['White', '#FBFBFB'], ['Silver', '#B8B8B8'], ['Night', '#0F0F0F']];

// Her own brand, on the home page: the mark, what the brand is built from, its colours.
export function brand({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const href = caseBase(lang, variant) + 'marka-as/';
  return `<section class="brand" id="brand" aria-labelledby="brand-title">
  <div class="container s-head">
    <h2 id="brand-title" data-split>${T('home.brand.title')}</h2>
    <p class="lead">${T('home.brand.lead')}</p>
  </div>
  <div class="container brand-grid">
    <div class="b-stage" data-img><span class="b-logo" role="img" aria-label="${T('home.brand.logo_alt')}"></span></div>
    <div class="b-side">
      <dl class="pillars">${['strategy', 'identity', 'applications'].map((k) => `<div><dt>${T(`home.brand.pillars.${k}.title`)}</dt><dd>${T(`home.brand.pillars.${k}.body`)}</dd></div>`).join('')}</dl>
      <div class="b-block">
        <h3>${T('home.brand.variants')}</h3>
        <div class="variants"><span class="variant v-night"></span><span class="variant v-white"></span><span class="variant v-rose"></span></div>
      </div>
      <div class="b-block">
        <h3>${T('home.brand.palette')}</h3>
        <ul class="swatches" role="list">${PALETTE.map(([n, hx]) => `<li><span class="sw" style="--c:${tok(hx)}"></span><span class="sw-name">${n}</span><span class="sw-hex num">${hx}</span></li>`).join('')}</ul>
      </div>
      <a class="btn" href="${href}">${T('home.brand.cta')}</a>
    </div>
  </div>
</section>`;
}

export function aboutHome({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="about-h" aria-labelledby="about-h-title">
  <div class="container ah-grid">
    <div class="ah-photo" data-img><img src="/assets/img/about-640.webp" srcset="/assets/img/about-640.webp 640w, /assets/img/about-1280.webp 1280w" sizes="(max-width: 60rem) 92vw, 40vw" width="1280" height="1600" alt="${T('home.about.photo_alt')}" loading="lazy" decoding="async"></div>
    <div class="ah-text">
      <h2 id="about-h-title" data-split>${T('home.about_home.title')}</h2>
      <p class="lead">${T('home.about.p1')}</p>
      <p>${T('home.about.p2')}</p>
      <a class="btn" href="${lang === 'pl' ? '/o-mnie/' : '/en/about/'}">${T('home.about_home.more')}</a>
    </div>
  </div>
</section>`;
}

export function intro({ frames }) {
  return `<div class="intro" id="intro" aria-hidden="true" data-frames='${esc(JSON.stringify(frames))}'><div class="intro-row"><span>A</span><span class="intro-slot"><svg class="intro-draw" viewBox="0 0 120 120" aria-hidden="true"><path d="M22 86c8-30 22-52 38-54 18-2 16 26 0 30-14 4-22-14-8-26 16-14 40-4 44 18 3 18-10 32-28 30"/></svg></span><span>S</span></div></div>`;
}

export function about({ lang, dict, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const services = dict.home.about.services;
  return `<section class="about" id="about" aria-labelledby="about-title">
  <div class="container about-grid">
    <div class="about-photo"><img src="/assets/img/about-640.webp" srcset="/assets/img/about-640.webp 640w, /assets/img/about-1280.webp 1280w" sizes="(max-width: 60rem) 92vw, 40vw" width="1280" height="1600" alt="${T('home.about.photo_alt')}" decoding="async"></div>
    <div class="about-text">
      <h1 id="about-title">${T('home.about.title')}</h1>
      <p class="lead">${T('home.about.p1')}</p>
      <p>${T(variant === 'selected' ? 'home.about.p2_alt' : 'home.about.p2')}</p>
      <h2 class="about-sub">${T('home.about.services_title')}</h2>
      <ol class="services">${services.map((s) => `<li><span class="s-t">${esc(s.t)}</span><span class="s-d">${esc(s.d)}</span></li>`).join('')}</ol>
    </div>
  </div>
</section>`;
}
