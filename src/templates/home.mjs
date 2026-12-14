import { t, esc } from '../i18n.mjs';

export function home({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="hero" id="hero" aria-labelledby="hero-title">
  <div class="hero-stage"><div class="hero-3d" data-hero3d aria-hidden="true"></div>
  <h1 class="hero-name" id="hero-title"><span class="hero-line">${T('home.hero.first')}</span><span class="hero-line">${T('home.hero.last')}</span></h1></div>
  <div class="hero-meta">
    <p class="hero-role">${T('home.hero.role')}</p>
    <p class="hero-lead">${T('home.hero.lead')}</p>
    <div class="hero-ctas">
      <a class="pill pill--accent" href="#projects">${T('home.hero.cta_work')}</a>
      <a class="pill" href="#contact">${T('home.hero.cta_contact')}</a>
    </div>
  </div>
</section>`;
}

const PALETTE = [['Rose Red', '#CA005C'], ['Rose', '#F60D78'], ['Fairy Tale', '#FFCADE'], ['White', '#FBFBFB'], ['Silver', '#B8B8B8'], ['Night', '#0F0F0F']];

export function brand({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="brand" id="brand" aria-labelledby="brand-title">
  <div class="section-head">
    <h2 id="brand-title">${T('home.brand.title')}</h2>
    <p class="kicker">${T('home.brand.kicker')}</p>
  </div>
  <div class="brand-grid">
    <div class="logo-stage" data-logo3d>
      <span class="logo-fallback" role="img" aria-label="${T('home.brand.logo_alt')}"></span>
      <p class="stage-hint">${T('home.brand.drag')}</p>
    </div>
    <div class="brand-side">
      <p class="brand-lead">${T('home.brand.lead')}</p>
      <dl class="pillars">${['strategy', 'identity', 'applications'].map((k) => `<div><dt>${T(`home.brand.pillars.${k}.title`)}</dt><dd>${T(`home.brand.pillars.${k}.body`)}</dd></div>`).join('')}</dl>
      <a class="pill pill--accent" href="${lang === 'pl' ? '/projekty/marka-as/' : '/en/projects/marka-as/'}">${T('home.brand.cta')} →</a>
      <h3 class="label">${T('home.brand.variants')}</h3>
      <div class="variants">
        <span class="variant v-night"></span><span class="variant v-white"></span><span class="variant v-rose"></span>
      </div>
      <h3 class="label">${T('home.brand.palette')}</h3>
      <ul class="swatches">${PALETTE.map(([n, h]) => `<li><span class="sw" style="--c:${h}"></span><span class="sw-name">${n}</span><span class="sw-hex">${h}</span></li>`).join('')}</ul>
      <h3 class="label">${T('home.brand.scale')}</h3>
      <div class="scale">${[16, 32, 64, 128].map((s) => `<span class="scale-item"><span class="logo-mask" style="--s:${s}px"></span><small>${s}px</small></span>`).join('')}</div>
    </div>
  </div>
</section>`;
}

const SWIRLS = [['s4', '#FFCADE', 4, 10], ['s1', '#BFA9FB', 22, 46], ['s3', '#C5ED5E', 40, 8], ['s7', '#A0CCFF', 58, 44], ['s8', '#E8D4FE', 76, 12], ['s5', '#E8FFAA', 88, 50]];

export function graphics({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="graphics" id="graphics" aria-labelledby="graphics-title">
  <div class="section-head">
    <h2 id="graphics-title">${T('home.graphics.title')}</h2>
    <p class="kicker">${T('home.graphics.kicker')}</p>
  </div>
  <div class="swirl-stage" data-swirl-stage>
    <p class="swirl-lead">${T('home.graphics.lead')}</p>
    ${SWIRLS.map(([id, c, x, y], i) => `<button class="swirl-char" type="button" style="--fill:${c};--x:${x}%;--y:${y}%;--d:${3 + (i % 3) * 0.7}s;--delay:-${i * 0.6}s" data-swirl="${id}" aria-label="${T('home.graphics.hint')}"></button>`).join('')}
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
  <div class="section-head">
    <h1 id="about-title" class="about-h">${T('home.about.title')}</h1>
    <p class="kicker">${T('home.about.kicker')}</p>
  </div>
  <div class="about-grid">
    <div class="about-photo"><img src="/assets/img/about-640.webp" srcset="/assets/img/about-640.webp 640w, /assets/img/about-1280.webp 1280w" sizes="(max-width: 820px) 90vw, 45vw" width="1280" height="1600" alt="${T('home.about.photo_alt')}" loading="lazy" decoding="async"></div>
    <div class="about-text">
      <p class="about-lead">${T('home.about.p1')}</p>
      <p>${T(variant === 'selected' ? 'home.about.p2_alt' : 'home.about.p2')}</p>
      <h3 class="label">${T('home.about.services_title')}</h3>
      <ol class="services">${services.map((s, i) => `<li><span class="num">0${i + 1}</span><strong>${esc(s.t)}</strong><span>${esc(s.d)}</span></li>`).join('')}</ol>
    </div>
  </div>
</section>`;
}
