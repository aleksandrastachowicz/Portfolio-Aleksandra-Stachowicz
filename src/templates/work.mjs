import { t, esc } from '../i18n.mjs';

const LOGOS = [['crafton', 'Crafton'], ['saip', 'Saudi Authority for Intellectual Property'], ['siepomaga', 'Siepomaga'], ['bsh', 'BSH'], ['swps', 'Uniwersytet SWPS', 'sq'], ['akademia', 'Akademia Lidera Przyszłości', 'sq'], ['your-way', 'Your Way'], ['gmaro', 'GMARO Magazine'], ['kids-code-fun', 'Kids Code Fun', 'sq']];

// Who she has worked with: a still row, the logos as given (no marquee).
export function clients({ lang, dict, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const list = LOGOS.filter(([f]) => !(variant === 'selected' && f === 'siepomaga'));
  return `<section class="clients" aria-labelledby="clients-title">
  <div class="container cl-grid">
    <h2 id="clients-title">${T('home.clients.title')}</h2>
    <ul class="logos" role="list">${list.map(([f, n, sq]) => `<li><img class="${sq ? 'sq' : ''}" src="/assets/img/logos/${f}.png" alt="${esc(n)}" loading="lazy" decoding="async"></li>`).join('')}</ul>
  </div>
</section>`;
}
