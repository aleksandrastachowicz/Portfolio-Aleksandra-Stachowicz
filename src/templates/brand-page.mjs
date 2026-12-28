import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

// Marka AS: strategy, logo, colour, type and the materials built on them. All visuals come from her Figma.
const DIR = new URL('../../site/assets/img/cases/marka-as/', import.meta.url);
const logo = readFileSync(new URL('logo-pink.svg', DIR), 'utf8')
  .replace(/fill="#F60D78"/g, 'fill="currentColor"').replace(/width="\d+" height="\d+"/, 'class="bl-svg" aria-hidden="true"');

const PRIMARY = [['Rose Red', '#CA005C', '202, 0, 92'], ['Rose', '#F60D78', '246, 13, 120'], ['Fairy Tale', '#FFCADE', '255, 202, 222'], ['White', '#FBFBFB', '251, 251, 251'], ['Silver', '#B8B8B8', '184, 184, 184'], ['Night', '#0F0F0F', '15, 15, 15']];
const EXTRA = [['Columbia Blue', '#D6E9FF', '214, 233, 255'], ['Jordy Blue', '#A0CCFF', '160, 204, 255'], ['Mindaro I', '#E8FFAA', '232, 255, 170'], ['Mindaro II', '#C5ED5E', '197, 237, 94'], ['Thistle', '#E8D4FE', '232, 212, 254'], ['Mauve', '#BFA9FB', '191, 169, 251']];
const POSTERS = ['p-ur', 'p-ud', 'p-gd', 'p-ask', 'p-show', 'p-self', 'p-listen', 'p-art', 'p-reason', 'p-uxd', 'p-free', 'p-self2'];
const MOCKS = [['cards-pink', 'w'], ['bus-archive', 't'], ['bus-ask', 't'], ['studio', 'w'], ['signage', 't'], ['two-posters', 't'], ['cards-dark', 'w'], ['pillow', 's'], ['social', 's'], ['grille', 'w']];

const T = {
  pl: {
    lead: 'Marka osobista, w której łączę badania UX, projektowanie i grafikę. Zbudowałam ją od strategii, czyli wizji, misji i wartości, po logo, kolory, typografię i materiały, które z nią pracują.',
    meta: [['Rola', 'Strategia i identyfikacja'], ['Zakres', 'Logo, kolory, typografia, materiały'], ['Narzędzia', 'Figma']],
    hint: 'Kliknij znak, żeby przejść przez kolory marki',
    strategy: 'Strategia',
    vision: ['Wizja', 'Przyszłość, w której badania UX napędzają decyzje biznesowe, pobudzają innowacje i stawiają klienta w centrum. Mój cel to podnieść rangę badań, żeby rozwiązania były trafniejsze i prostsze w użyciu.'],
    mission: ['Misja', 'Każdego dnia łączę firmy z ich klientami jasnymi wnioskami, na podstawie których da się działać. Czytelne badania i mapy myśli pomagają podejmować świadome decyzje i tworzyć rozwiązania, które naprawdę odpowiadają na potrzeby ludzi.'],
    valuesT: 'Wartości',
    values: [['Empatia', 'Nie tylko rozumiem potrzeby, ale też je czuję. Wchodzę głęboko w świat firmy i jej użytkowników, żeby rozwiązania trafiały do ludzi.'], ['Przejrzystość', 'Droga do celu powinna być jasna. Wyniki badań podaję tak, żeby dało się na ich podstawie działać z pewnością.'], ['Współpraca', 'Dobre pomysły rodzą się we współpracy. Bliska praca z zespołem daje odwagę i zaskakujące rozwiązania.'], ['Innowacja', 'Stanie w miejscu to nie opcja. Przesuwam granice i szukam nowych rozwiązań nawet dla trudnych problemów.'], ['Satysfakcja klienta', 'Miarą sukcesu jest zadowolony klient. Robię więcej, niż się ode mnie oczekuje.']],
    logoT: 'Logotyp',
    logoX: 'Inicjały A i S zbudowane z kroju Inter. Znak działa na różu, na czerni i na bieli, a w pełnej wersji towarzyszy mu imię i nazwisko.',
    bg: 'Tło',
    colorT: 'Kolory',
    colorX: 'Róż i czerń to rdzeń marki. Pastele dochodzą tam, gdzie potrzeba oddechu albo akcentu. Kliknij kolor, żeby skopiować kod.',
    primary: 'Podstawowe', extra: 'Dodatkowe', copied: 'Skopiowano',
    typeT: 'Typografia',
    typeX: 'Jeden krój, Inter, w kilku grubościach. Napisz coś, żeby sprawdzić, jak wygląda w kolorach marki.',
    typePh: 'Napisz coś',
    typeDefault: 'Zadawaj więcej pytań',
    postersT: 'Plakaty',
    postersX: 'Seria plakatów łączy typografię marki z moimi rysunkami. Każdy mówi o tym, czym się zajmuję, albo o tym, w co wierzę.',
    mocksT: 'Marka w świecie',
    mocksX: 'Wizytówki, plakaty w mieście, wnętrze i drobiazgi. Tak marka wygląda poza ekranem.',
    next: 'Następny projekt',
  },
  en: {
    lead: 'A personal brand that brings together UX research, design and graphics. I built it from the strategy, meaning vision, mission and values, through to the logo, colours, typography and the materials that use them.',
    meta: [['Role', 'Strategy and identity'], ['Scope', 'Logo, colour, type, materials'], ['Tools', 'Figma']],
    hint: 'Click the mark to cycle through the brand colours',
    strategy: 'Strategy',
    vision: ['Vision', 'A future where UX research drives business decisions, sparks innovation and puts the customer at the centre. My goal is to raise the importance of research so that solutions are sharper and easier to use.'],
    mission: ['Mission', 'Every day I connect businesses with their customers through clear, actionable insights. Readable research and mind maps help them make informed decisions and build solutions that truly meet people’s needs.'],
    valuesT: 'Values',
    values: [['Empathy', 'I don’t just understand needs, I feel them. I go deep into the world of a business and its users so that solutions land with people.'], ['Transparency', 'The path to the goal should be clear. I share research results so they can be acted on with confidence.'], ['Collaboration', 'Good ideas grow from working together. Close work with the team brings courage and surprising solutions.'], ['Innovation', 'Standing still isn’t an option. I push boundaries and look for new solutions even to hard problems.'], ['Customer satisfaction', 'A happy client is the measure of success. I go beyond what is expected.']],
    logoT: 'Logotype',
    logoX: 'The initials A and S built from Inter. The mark works on pink, on black and on white, and in its full form it sits with my name.',
    bg: 'Background',
    colorT: 'Colours',
    colorX: 'Pink and black are the core of the brand. Pastels come in where the layout needs air or an accent. Click a colour to copy its code.',
    primary: 'Primary', extra: 'Additional', copied: 'Copied',
    typeT: 'Typography',
    typeX: 'One typeface, Inter, in a few weights. Type something to see it in the brand colours.',
    typePh: 'Type something',
    typeDefault: 'Ask more questions',
    postersT: 'Posters',
    postersX: 'A poster series that pairs the brand typography with my drawings. Each one is about what I do or what I believe in.',
    mocksT: 'The brand in the world',
    mocksX: 'Business cards, posters in the city, an interior and small things. This is how the brand looks off screen.',
    next: 'Next project',
  },
};

export function brandPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/cases/marka-as/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const sw = (list) => `<ul class="bc-row">${list.map(([n, h, rgb]) => `<li><button type="button" class="bc-sw" style="--c:${h}" data-hex="${h}" aria-label="${esc(n)} ${h}"><span class="bc-n">${esc(n)}</span><span class="bc-v">${h}<br>RGB ${rgb}</span></button></li>`).join('')}</ul>`;

  const hero = `
  <header class="cs-hero bh">
    <div class="cs-hero-text">
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <button type="button" class="bh-mark" data-mark aria-label="${esc(L.hint)}">${logo}</button>
    <p class="bh-hint">${esc(L.hint)}</p>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const strategy = sec(L.strategy, `
    <div class="bs">${[L.vision, L.mission].map(([h, p], i) => `<article class="bs-c c${i}" data-reveal><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
    <h3 class="cs-h3 bv-h" data-reveal>${esc(L.valuesT)}</h3>
    <div class="bv" data-values>
      <div class="bv-tabs" role="tablist">${L.values.map(([h], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-v="${i}">${esc(h)}</button>`).join('')}</div>
      <div class="bv-panels">${L.values.map(([h, p], i) => `<p class="bv-p" data-vp="${i}"${i ? ' hidden' : ''}>${esc(p)}</p>`).join('')}</div>
    </div>`);

  const logoSec = sec(L.logoT, `
    <p class="cs-text" data-reveal>${esc(L.logoX)}</p>
    <div class="bl" data-logo style="--bg:#F60D78;--fg:#FBFBFB">
      <div class="bl-stage">${logo}</div>
      <div class="bl-bg" role="radiogroup" aria-label="${esc(L.bg)}">${[['Rose', '#F60D78', '#FBFBFB'], ['Night', '#0F0F0F', '#F60D78'], ['White', '#FBFBFB', '#0F0F0F'], ['Fairy Tale', '#FFCADE', '#CA005C']].map(([n, b, f], i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-bg="${b}" data-fg="${f}" style="--c:${b}"><span class="sr-only">${n}</span></button>`).join('')}</div>
    </div>
    <figure class="bl-lock" data-reveal><img src="/assets/img/cases/marka-as/lockup.svg" alt="" class="bl-lock-as"><figcaption>Aleksandra Stachowicz</figcaption></figure>`);

  const colors = sec(L.colorT, `
    <p class="cs-text" data-reveal>${esc(L.colorX)}</p>
    <div class="bc" data-colors>
      <h3 class="bc-h">${esc(L.primary)}</h3>${sw(PRIMARY)}
      <h3 class="bc-h">${esc(L.extra)}</h3>${sw(EXTRA)}
      <p class="bc-toast" role="status" aria-live="polite" data-copied="${esc(L.copied)}"></p>
    </div>`);

  const type = sec(L.typeT, `
    <p class="cs-text" data-reveal>${esc(L.typeX)}</p>
    <div class="bt" data-type>
      <p class="bt-name">Inter</p>
      <p class="bt-out" data-out>${esc(L.typeDefault)}</p>
      <div class="bt-ctrl">
        <label class="sr-only" for="bt-in">${esc(L.typePh)}</label>
        <input id="bt-in" class="bt-in" type="text" maxlength="40" placeholder="${esc(L.typePh)}" value="${esc(L.typeDefault)}">
        <div class="bt-c" role="radiogroup">${['#F60D78', '#E8FFAA', '#FBFBFB', '#BFA9FB'].map((c, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-c="${c}" style="--c:${c}"><span class="sr-only">${c}</span></button>`).join('')}</div>
        <div class="bt-w" role="radiogroup">${[400, 600, 800].map((w, i) => `<button type="button" role="radio" aria-checked="${i === 2}" data-w="${w}">${w}</button>`).join('')}</div>
      </div>
      <p class="bt-abc" aria-hidden="true">AaBbCcDdEe 1234567890</p>
    </div>`);

  const posters = sec(L.postersT, `
    <p class="cs-text" data-reveal>${esc(L.postersX)}</p>
    <ul class="bp">${POSTERS.map((n, i) => `<li style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg"><img src="${img(n)}" alt="" loading="lazy" decoding="async"></li>`).join('')}</ul>`);

  const mocks = sec(L.mocksT, `
    <p class="cs-text" data-reveal>${esc(L.mocksX)}</p>
    <div class="bm">${MOCKS.map(([n, k]) => `<figure class="bm-${k}" data-reveal><img src="${img(n)}" alt="" loading="lazy" decoding="async"></figure>`).join('')}</div>`);

  return `
<article class="case brand" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${strategy}${logoSec}${colors}${type}${posters}${mocks}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
