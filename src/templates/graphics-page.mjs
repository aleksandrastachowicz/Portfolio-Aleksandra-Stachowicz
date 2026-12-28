import { esc } from '../i18n.mjs';

// Graphics gallery: three chapters (drawing, drawing → AI, collages), each with its own colour zone.
const DRAW = ['d89', 'rd24', 'od48c', 'd98', 'o24c1', 'rd25', 'd104', 'o41c2', 'rd26', 'd108', 'od38c1', 'rd30', 'd116', 'rd31', 'o51k4', 'd123', 'rd23', 'o41c4', 'd128', 'rd28', 'od75c', 'd130', 'rd22', 'd134', 'rd27', 'd135', 'd138'];
const PAIRS = [['rd25', 'nb25'], ['od106', 'na2'], ['od107a', 'na1'], ['rd23', 'nb23'], ['od137', 'na5'], ['rd21', 'nb21'], ['rd24', 'nb24'], ['od120', 'na4'], ['rd28', 'nb28'], ['rd26', 'nb26'], ['rd30', 'nb30'], ['rd31', 'nb31']];
const AR = { na1: '528/1000', na2: '646/1000', na3: '674/1000', na4: '598/1000', na5: '778/1000', na6: '778/1000', na7: '778/1000', na8: '778/1000', pa3: '778/1000', pa10: '778/1000', nb21: '727/1300', nb23: '727/1300', nb24: '727/1300', nb25: '727/1300', nb26: '727/1300', nb28: '727/1300', nb29: '727/1300', nb30: '727/1300', nb31: '727/1300' };
// her Instagram grid order, oldest first
const COLL = ['i94', 'c74', 'i89', 'k86', 'k81', 'k76', 'i73', 'i69', 'k63', 'i62', 'i60', 'c65', 'k54', 'c53', 'k49', 'i48', 'i47', 'i45', 'i43', 'k40', 'c57', 'i37', 'c86', 'c62', 'k18', 'k17', 'i16', 'k15'];
const T = {
  pl: { title: 'Widziane moim okiem', lead: 'Rysunki, kolaże i grafiki AI prosto z serca, pełne symboli i mojego charakteru. Robię je dla siebie, ale też na grafiki, komiksy i druk.', ch: ['Rysunek', 'Kolaże', 'Rysunek → AI'], c1: 'Bałagan na biurku. Moje świrki pokazują to, co głowa czasem chce powiedzieć, ale nie umie: trochę niedosłownie, trochę dziwnie. Złap kartkę i rzuć.', c2: 'Rysuję komiksowo i płasko, ale w mojej kosmicznej głowie te postaci często wyglądają zupełnie inaczej. Z AI przerabiam rysunki tak, żeby pokazać ten obraz: materiały, światło i mój charakter. Najedź na rysunek, a spłynie w swoją drugą wersję. Na telefonie stuknij.', c3: 'W kolażu widzisz to, co chcesz zobaczyć, i dlatego je kocham. Każdy czyta je po swojemu, a ja zawsze uważnie słucham, co nowego ktoś w nich zobaczył. Ludzkie skojarzenia potrafią zaskoczyć bardziej niż sam kolaż.', slider: 'Rysunek albo wersja AI', next: 'Następny projekt' },
  en: { title: 'Seen through my eyes', lead: 'Drawings, collages and AI art straight from the heart, full of symbols and my character. I make them for myself, and for prints, comics and graphics too.', ch: ['Drawing', 'Collages', 'Drawing → AI'], c1: 'A mess on the desk. My quirks show what a head sometimes wants to say but cannot: a little indirect, a little strange. Grab a sheet and throw it.', c2: 'I draw flat and comic-like, but in my cosmic head these characters often look completely different. With AI I rework the drawings to show that picture: the materials, the light and my character. Hover a drawing and it drips into its second version. On a phone, tap it.', c3: 'In a collage you see what you want to see, and that is why I love them. Everyone reads them their own way, and I always listen closely to what someone found in them. People’s associations can surprise me more than the collage itself.', slider: 'Drawing or AI version', next: 'Next project' },
};

export function graphicsPage({ lang, project, next, nextHref }) {
  const t = T[lang];
  const g = (n) => `/assets/img/grafika/${n}`;
  const pos = (i) => { const a = (i * 137.5) % 360; return { x: 4 + ((i * 37) % 80), y: 4 + ((i * 53) % 70), r: Math.round(Math.sin(a) * 12) }; };
  const head = (i, id) => `<header class="gx-head"><h2 class="gx-word" id="${id}" data-slide>${esc(t.ch[i])}</h2></header>`;
  return `
<article class="gx" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  <header class="gx-hero">
    <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
    <h1 class="cs-title">${esc(t.title)}</h1>
    <p class="gx-lead">${esc(t.lead)}</p>
    <nav class="gx-chapters" aria-label="${esc(project.client[lang])}">${t.ch.map((c, i) => `<a href="#ch${[1, 3, 2][i]}">${esc(c)}</a>`).join('')}</nav>
    <span class="cs-word" aria-hidden="true">${esc(project.word[lang])}</span>
    <div class="gx-stage" aria-hidden="true" data-throw-area>
      <span class="gx-h a" data-throw><img src="${g('i94.webp')}" alt="" draggable="false" decoding="async"></span>
      <span class="gx-h b" data-throw><img src="${g('rd25.webp')}" alt="" draggable="false" decoding="async"></span>
      <span class="gx-h c" data-throw><img src="${g('nb25.webp')}" alt="" draggable="false" decoding="async"></span>
    </div>
  </header>

  <section class="gx-zone" data-zone="paper" aria-labelledby="ch1">
    ${head(0, 'ch1')}
    <p class="gx-intro">${esc(t.c1)}</p>
    <div class="gx-desk" data-throw-area>
      ${DRAW.map((n, i) => { const p = pos(i); return `<figure class="gx-paper" data-throw style="left:${p.x}%;top:${p.y}%;--r:${p.r}deg"><img src="${g(n + '.webp')}" alt="" loading="lazy" draggable="false"></figure>`; }).join('')}
    </div>
  </section>

  <section class="gx-zone" data-zone="pink" aria-labelledby="ch3">
    ${head(1, 'ch3')}
    <p class="gx-intro">${esc(t.c3)}</p>
    <div class="gx-track" data-track><div class="gx-collages">
      ${COLL.map((n, i) => `<figure class="gx-cut" data-cut style="--r:${(i % 5) - 2}deg"><img src="${g(n + '.webp')}" alt="" loading="lazy"></figure>`).join('')}
    </div></div>
  </section>

  <section class="gx-zone" data-zone="night" aria-labelledby="ch2">
    ${head(2, 'ch2')}
    <p class="gx-intro">${esc(t.c2)}</p>
    <div class="gx-pairs">
      ${PAIRS.map(([d, a], i) => d === null ? `
      <div class="gx-pair" data-reveal><div class="gx-morph solo" style="aspect-ratio:${AR[a]}"><img class="gx-fallback" src="${g(a + '.webp')}" alt="" loading="lazy"></div></div>` : `
      <div class="gx-pair" data-reveal>
        <div class="gx-morph" data-morph>
          <canvas class="gx-depth" data-depth="${g(a + '.webp')}" data-map="${g(a + '.webp')}" data-draw="${g(d + '.webp')}" role="img" aria-label="${esc(t.ch[2])}"></canvas>
          <img class="gx-fallback" src="${g(d + '.webp')}" alt="" loading="lazy">
          <input type="range" min="0" max="100" value="0" aria-label="${esc(t.slider)}">
        </div>
      </div>`).join('')}
    </div>
  </section>

  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(t.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
