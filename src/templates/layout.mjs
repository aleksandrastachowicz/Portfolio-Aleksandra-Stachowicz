import { t, esc } from '../i18n.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const assetV = (p) => { try { return '?v=' + createHash('sha1').update(readFileSync(new URL('../../site' + p, import.meta.url))).digest('hex').slice(0, 8); } catch (e) { return ''; } };
const A = (p) => p + assetV(p);
const INTRO_FRAMES = JSON.parse(readFileSync(new URL('../../content/intro-frames.json', import.meta.url), 'utf8'));

// Sets the theme before first paint: saved choice, else dark (site default).
const themeInit = `(function(){var t='dark';try{var s=localStorage.getItem('as-theme-v2');if(s==='light'||s==='dark')t=s;}catch(e){}document.documentElement.dataset.theme=t;})();`;

export const SITE = (process.env.SITE_URL || 'https://aleksandra.stachowicz.workers.dev').replace(/\/$/, '');
const OG = SITE + '/assets/img/og.jpg';

export function layout({ lang, dict, title, description, path, altPath, body, contact, noindex, page = 'home', jsonld = [] }) {
  const home = lang === 'pl' ? '/' : '/en/';
  const otherLang = lang === 'pl' ? 'en' : 'pl';
  const hrefPl = lang === 'pl' ? path : altPath;
  const hrefEn = lang === 'en' ? path : altPath;
  const T = (k) => esc(t(dict, k, lang));
  return `<!doctype html>
<html lang="${lang}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${noindex ? '\n  <meta name="robots" content="noindex">' : ''}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="pl" href="${SITE}${hrefPl}">
<link rel="alternate" hreflang="en" href="${SITE}${hrefEn}">
<link rel="alternate" hreflang="x-default" href="${SITE}${hrefPl}">
<meta property="og:type" content="${page === 'case' ? 'article' : 'profile'}">
<meta property="og:site_name" content="Aleksandra Stachowicz">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === 'pl' ? 'pl_PL' : 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/logo-as.svg" type="image/svg+xml">${noindex ? '' : jsonld.map((j) => `\n<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('')}
<meta name="color-scheme" content="dark light">
<script>${themeInit}</script>
<link rel="preload" href="/assets/fonts/InterDisplay-Black.woff" as="font" type="font/woff" crossorigin>${page === 'home' ? `\n<script>try{if(sessionStorage.getItem('as-intro')!=='1')${JSON.stringify(INTRO_FRAMES)}.forEach(function(s,i){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=s;if(i<4)l.fetchPriority='high';document.head.appendChild(l)})}catch(e){}</script>` : ''}
<link rel="stylesheet" href="${A('/assets/css/tokens.css')}">
<link rel="stylesheet" href="${A('/assets/css/base.css')}">
<link rel="stylesheet" href="${A('/assets/css/work.css')}">${page === 'case' ? `\n<link rel="stylesheet" href="${A('/assets/css/case.css')}">` : ''}
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<script>try{history.scrollRestoration="manual"}catch(e){}if(!location.hash)scrollTo(0,0);addEventListener("pageshow",function(e){if(e.persisted&&!location.hash)scrollTo(0,0)});</script>
</head>
<body>
<a class="skip" href="#main">${T('nav.skip')}</a>
<header class="site-header">
  <a class="site-brand" href="${lang === 'pl' ? '/' : '/en/'}" aria-label="Aleksandra Stachowicz — start"></a>
  <nav class="site-nav" aria-label="${lang === 'pl' ? 'Główna' : 'Main'}">
    <a href="${home}#projects">${T('nav.projects')}</a>
    <a href="${lang === 'pl' ? '/projekty/grafika/' : '/en/projects/grafika/'}">${T('nav.graphics')}</a>
    <a href="${home}${lang === 'pl' ? 'o-mnie/' : 'about/'}"${page === 'about' ? ' aria-current="page"' : ''}>${T('nav.about')}</a>
    <a class="pill" href="#contact">${T('nav.contact')}</a>
    <a class="lang" href="${altPath}" hreflang="${otherLang}" lang="${otherLang}" aria-label="${T('nav.lang_label')}">${T('nav.lang_short')}</a>
    <button class="theme-toggle" type="button" data-label-light="${T('nav.theme_to_light')}" data-label-dark="${T('nav.theme_to_dark')}" aria-label="${T('nav.theme_to_light')}">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer" id="contact">
  <section class="ct" aria-labelledby="ct-h">
    <div class="ct-side">
      <h2 class="ct-h" id="ct-h">${T('footer.ct_h')}</h2>
      <p class="ct-lead">${T('footer.ct_lead')}</p>
      <div class="ct-direct">
        <p>${T('footer.ct_direct')}</p>
        <a class="ct-mail" href="mailto:${esc(contact.email)}">${esc(contact.email).replace('@', '<wbr>@')}</a>
        <div class="ct-btns">
          <button class="ct-btn" type="button" data-copy="${esc(contact.email)}" data-copied="${T('footer.copied')}">${T('footer.copy')}</button>
          <a class="ct-btn" href="${esc(contact.linkedin)}" rel="me noopener" target="_blank">${T('footer.linkedin')} ↗</a>
        </div>
      </div>
    </div>
    <form class="ct-form" data-contact data-key="${esc(contact.web3forms_key || '')}" data-to="${esc(contact.email)}" data-subject="${T('footer.subject')}" data-topic="${T('footer.ct_topic_prefix')}" data-msg-ok="${T('footer.form_ok')}" data-msg-err="${T('footer.form_err')}" data-msg-mail="${T('footer.form_mail_ok')}" data-msg-invalid="${T('footer.form_invalid')}" data-msg-sending="${T('footer.form_sending')}" novalidate>
      <fieldset class="ct-topics">
        <legend>${T('footer.ct_topics')}</legend>
        <div class="ct-chips">${dict.footer.topics.map(([label, ph], i) => `<label class="ct-chip c${i}"><input type="checkbox" name="topic" value="${esc(label)}" data-ph="${esc(ph)}"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${esc(label)}</span></label>`).join('')}</div>
      </fieldset>
      <div class="cf-row">
        <label class="cf-field"><span>${T('footer.form_name')}</span><input name="name" type="text" autocomplete="name" required maxlength="120"></label>
        <label class="cf-field"><span>${T('footer.form_email')}</span><input name="email" type="email" autocomplete="email" required maxlength="200"></label>
      </div>
      <label class="cf-field"><span>${T('footer.form_msg')}</span><textarea name="message" rows="4" required maxlength="5000" placeholder="${T('footer.ct_ph')}" data-ph="${T('footer.ct_ph')}"></textarea></label>
      <input class="cf-hp" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">
      <div class="cf-actions"><button class="ct-send" type="submit"><span>${T('footer.form_send')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button><p class="cf-status" role="status" aria-live="polite"></p></div>
    </form>
  </section>
  <div class="ft">
    <div class="ft-cols">
      <nav aria-label="${T('footer.ft_pages')}"><h3>${T('footer.ft_pages')}</h3><a href="${home}#projects">${T('nav.projects')}</a><a href="${lang === 'pl' ? '/projekty/grafika/' : '/en/projects/grafika/'}">${T('nav.graphics')}</a><a href="${home}${lang === 'pl' ? 'o-mnie/' : 'about/'}">${T('nav.about')}</a></nav>
      <div><h3>${T('footer.ft_contact')}</h3><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a><a href="${esc(contact.linkedin)}" rel="me noopener" target="_blank">${T('footer.linkedin')}</a><a href="${esc(contact.instagram)}" rel="me noopener" target="_blank">${T('footer.instagram')}</a></div>
      <a class="ft-top" href="#main">${T('footer.ft_top')} ↑</a>
    </div>
    <p class="ft-word" aria-hidden="true" data-ffit>Aleksandra Stachowicz</p>
    <p class="footer-meta">© ${new Date().getFullYear()} Aleksandra Stachowicz. ${T('footer.rights')}</p>
  </div>
</footer>
<script src="${A('/assets/js/contact.js')}" defer></script>
<script src="${A('/assets/js/theme.js')}" defer></script>
<script src="${A('/assets/js/throw.js')}" defer></script>
${page === 'case' ? `<script src="${A('/assets/js/case.js')}" defer></script>` : `<script type="module" src="${A('/assets/js/logo3d.js')}"></script>
<script type="module" src="${A('/assets/js/hero3d.js')}"></script>
<script src="${A('/assets/js/tiles.js')}" defer></script>
<script src="${A('/assets/js/intro.js')}" defer></script>
<script src="${A('/assets/js/swirls.js')}" defer></script>`}
<button type="button" class="to-top" aria-label="${lang === 'pl' ? 'Wróć na górę' : 'Back to top'}"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
<script>(function(){var b=document.querySelector('.to-top');if(!b)return;var f=function(){b.classList.toggle('show',scrollY>innerHeight*1.2)};addEventListener('scroll',f,{passive:true});f();b.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});var t=document.querySelector('.skip');});})();</script>
</body>
</html>
`;
}
