import { t, esc } from '../i18n.mjs';
import { readFileSync } from 'node:fs';

const CLOUDS = ['agresja', 'zmiennosc', 'apatia'].map((n) => {
  const svg = readFileSync(new URL(`../../site/assets/img/zach/${n}.svg`, import.meta.url), 'utf8');
  return { n, vb: svg.match(/viewBox="([^"]+)"/)[1], d: svg.match(/ d="([^"]+)"/)[1] };
});
const CLOUD_LABEL = { agresja: 'Agresja', zmiennosc: 'Zmienność', apatia: 'Apatia' };
const CHIPS = [['Rose', '#F60D78'], ['Rose red', '#CA005C'], ['Fairy tale', '#FFCADE'], ['Mindaro', '#E8FFAA'], ['Jordy', '#A0CCFF'], ['Thistle', '#E8D4FE'], ['Night', '#0F0F0F']];

const img = (name, cls) => `<img class="${cls}" src="/assets/img/work/${name}.webp" alt="" loading="lazy" decoding="async">`;

function media(m) {
  const [a, b, c] = m.items;
  const phone = (n, i) => `<span data-throw class="dev phone p${i}">${img(n, 'shot')}</span>`;
  if (m.kind === 'phones') return m.items.map((n, i) => phone(n, i + 1)).join('') + (c ? '' : '');
  if (m.kind === 'desktop') return (c ? `<span data-throw class="dev browser b3"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(c, 'shot')}</span>` : '') + `<span data-throw class="dev browser b1"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(a, 'shot')}</span><span data-throw class="dev browser b2"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(b, 'shot')}</span>`;
  if (m.kind === 'photos' || m.kind === 'art') return m.items.map((n, i) => `<span data-throw class="dev sticker s${i + 1}">${img(n, 'shot')}</span>`).join('');
  if (m.kind === 'wide') return `<span data-throw class="dev wideshot">${img(a, 'shot')}</span>`;
  if (m.kind === 'clouds') return CLOUDS.map((c, i) => { const h = +c.vb.split(' ')[3]; return `<span data-throw class="dev cloud neon n-${c.n} k${i + 1}" aria-label="${CLOUD_LABEL[c.n]}"><svg viewBox="${c.vb}" overflow="visible"><path class="tube" fill-rule="evenodd" stroke-width="${(h * 0.022).toFixed(1)}" stroke-linejoin="round" d="${c.d}"/></svg></span>`; }).join('');
  if (m.kind === 'chips') return `<span class="chips">${CHIPS.map(([n, bg], i) => `<span data-throw class="dev chip" style="--i:${i};--cb:${bg}"><span class="chip-sw"></span><span class="chip-l"><b>${n}</b><span>${bg}</span></span></span>`).join('')}</span>`;
  if (m.kind === 'brand') return `<span data-throw class="dev card card-night c1"><span class="card-logo"></span></span><span data-throw class="dev card card-rose c2"><span class="card-logo"></span></span><span data-throw class="dev card card-light c3"><span class="card-logo"></span></span>`;
  return `<span data-throw class="dev sticker solo">${img(a, 'shot')}</span>`;
}

export function work({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = (variant === 'selected' ? (lang === 'pl' ? '/wybrane' : '/en/selected') : (lang === 'pl' ? '' : '/en')) + (lang === 'pl' ? '/projekty/' : '/projects/');
  const tiles = projects.map((p, i) => `
    <${p.hasCase ? 'a' : 'div'} class="tile${p.hasCase ? '' : ' soon'}"${p.hasCase ? ` href="${base}${p.slug}/"` : ''} style="--bg:${p.bg};--ink:${p.ink};--pw:${p.pastel};--tb:${p.tileBg};--tw:${p.tileWord};--sf:${p.swirlFill}" data-tile>
      <span class="tile-media kind-${p.media.kind}" data-throw-area>
        <span class="tile-word" aria-hidden="true"${p.fit ? ' data-fit' : ''}>${esc(p.word[lang])}</span>
        ${media(p.media)}
        <span class="tile-meta" aria-hidden="true"><span>${esc(p.year)}</span></span>
        <span class="tile-cta" aria-hidden="true">${p.hasCase ? T('home.work.cta') + ' →' : (lang === 'pl' ? 'Case study wkrótce' : 'Case study soon')}</span>
      </span>
      <span class="tile-caption${p.noCaption ? ' sr-only' : ''}">
        <span class="tile-title"><strong>${esc(p.client[lang])}</strong> <span class="tile-sub">${esc(p.title[lang])}</span></span>
        <span class="tile-tags">${p.tags[lang].map((x) => `<span>${esc(x)}</span>`).join('')}</span>
      </span>
    </${p.hasCase ? 'a' : 'div'}>`).join('');
  return `<section class="work" id="projects" aria-labelledby="work-title">
  <div class="section-head">
    <h2 id="work-title">${T('home.work.title')}</h2>
    <p class="kicker">${T('home.work.kicker')}</p>
  </div>
  <div class="tiles">${tiles}
  </div>
</section>`;
}

const LOGOS = [['crafton', 'Crafton'], ['saip', 'Saudi Authority for Intellectual Property'], ['siepomaga', 'Siepomaga'], ['bsh', 'BSH'], ['swps', 'Uniwersytet SWPS', 'sq'], ['akademia', 'Akademia Lidera Przyszłości', 'sq'], ['your-way', 'Your Way'], ['gmaro', 'GMARO Magazine'], ['kids-code-fun', 'Kids Code Fun', 'sq']];

export function clients({ lang, dict, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const row = (hidden) => `<ul class="logo-row"${hidden ? ' aria-hidden="true"' : ''}>${LOGOS.filter(([f]) => !(variant === 'selected' && f === 'siepomaga')).map(([f, n, sq]) => `<li><img class="${sq ? 'sq' : ''}" src="/assets/img/logos/${f}.png" alt="${hidden ? '' : esc(n)}" loading="lazy"></li>`).join('')}</ul>`;
  return `<section class="clients" aria-labelledby="clients-title">
  <h2 class="label" id="clients-title">${T('home.clients.title')}</h2>
  <div class="marquee">${row(false)}${row(true)}</div>
</section>`;
}
