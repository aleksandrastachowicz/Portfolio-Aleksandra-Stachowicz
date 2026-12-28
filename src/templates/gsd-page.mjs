import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

// Get Sh*t Done: task app built with Nika. Real screens from the Figma presentation, a coded progress dashboard, before/after from usability tests.
const C = JSON.parse(readFileSync(new URL('../../content/cases/get-it-done.json', import.meta.url), 'utf8'));
const I = (n) => `/assets/img/cases/gsd2/${n}.webp`;
const WEEK = [['Pn', 'Mon', 0], ['Wt', 'Tue', 70], ['Śr', 'Wed', 150], ['Cz', 'Thu', 200], ['Pt', 'Fri', 170], ['So', 'Sat', 70], ['Nd', 'Sun', 0]];

const T = {
  pl: {
    featL: 'Funkcje',
    featT: 'Cztery rzeczy, które robią różnicę',
    feats: [
      ['Rozbijanie zadań', 'Sam wybierasz poziom: tylko niezbędne kroki, prowadzona ścieżka albo droga do celu z małymi podzadaniami.', ['tb-screen'], ['tb-l1', 'tb-l2', 'tb-l3']],
      ['Postępy', 'Czas zadań w tygodniu, liczba zaczętych i skończonych zadań oraz to, na co idzie najwięcej czasu.', ['pr-score', 'pr-main'], []],
      ['Nagrody', 'Odznaki za ukończone zadania i wykres, który pokazuje, w których obszarach życia działasz najwięcej.', ['rw-radar', 'rw-trophies'], []],
      ['Współpraca', 'Zadaniem można się podzielić ze znajomymi albo zaprosić ich do aplikacji.', ['co-main', 'co-share'], []],
    ],
    dashL: 'Dashboard',
    dashT: 'Ekran postępów, który się rusza',
    dashX: 'Odtworzyłam w kodzie ekran postępów z aplikacji, z tymi samymi danymi. Najedź na słupek albo go stuknij, żeby zobaczyć czas z danego dnia.',
    dash: { points: 'punktów', total: 'Czas zadań w tym tygodniu', done: 'Skończone zadania', of: 'z', share: 'tygodnia', most: 'Najwięcej czasu: Znalezienie hobby', min: 'min', tabs: ['Dzień', 'Tydzień', 'Miesiąc'] },
    dashNotes: [['Punkty na górze', 'Każdy skończony krok daje punkty, więc postęp widać od razu po otwarciu ekranu.'], ['Wykres tygodnia', 'W testach ktoś powiedział, że taki wykres motywowałby go do pracy nad sobą.'], ['Na co idzie czas', 'Podsumowanie pokazuje, które zadanie zajęło najwięcej czasu.']],
    impL: 'Po testach',
    impT: 'Co zmieniłyśmy po testach użyteczności',
    impX: 'Przełącz między wersją sprzed testów a wersją po poprawkach.',
    imps: [
      ['Szybsze odhaczanie', 'Checkbox przy każdym kroku zamiast przechodzenia ekran po ekranie, a odliczanie czasu dodaje motywacji.', ['im1-before'], ['im1-after']],
      ['Większe przyciski, mniej opcji', 'Lista zamieniła się w kafle z ikonami. Mniej rzeczy do wyboru, większe pola do kliknięcia.', ['im2-before'], ['im2-after']],
      ['Prostsze planowanie', 'Jeden długi formularz podzieliłyśmy na trzy krótkie kroki: dzień, godzina i podsumowanie.', ['im3-before'], ['im3-a', 'im3-b', 'im3-c']],
    ],
    before: 'Przed', after: 'Po',
    next: 'Następny projekt',
  },
  en: {
    featL: 'Features',
    featT: 'Four things that make the difference',
    feats: [
      ['Task breakdown', 'You pick the level: only necessary steps, a guided journey, or a path to success with small subtasks.', ['tb-screen'], ['tb-l1', 'tb-l2', 'tb-l3']],
      ['Progress', 'Task time across the week, tasks started and finished, and where most of your time goes.', ['pr-score', 'pr-main'], []],
      ['Rewards', 'Badges for finished tasks and a chart that shows which areas of life you work on most.', ['rw-radar', 'rw-trophies'], []],
      ['Collaboration', 'You can share a task with friends or invite them to the app.', ['co-main', 'co-share'], []],
    ],
    dashL: 'Dashboard',
    dashT: 'A progress screen that moves',
    dashX: 'I rebuilt the app’s progress screen in code, with the same data. Hover or tap a bar to see that day’s time.',
    dash: { points: 'points', total: 'Task time this week', done: 'Finished tasks', of: 'of', share: 'of the week', most: 'Most time: Finding a hobby', min: 'min', tabs: ['Day', 'Week', 'Month'] },
    dashNotes: [['Points on top', 'Every finished step earns points, so progress shows the moment you open the screen.'], ['Weekly chart', 'In testing, someone said a chart like this would motivate them to work on themselves.'], ['Where the time goes', 'The summary shows which task took the most time.']],
    impL: 'After testing',
    impT: 'What we changed after usability tests',
    impX: 'Switch between the version before testing and the version after the fixes.',
    imps: [
      ['Quicker ticking off', 'A checkbox at every step instead of going screen by screen, and a countdown adds motivation.', ['im1-before'], ['im1-after']],
      ['Bigger buttons, fewer options', 'The list became tiles with icons. Fewer choices, bigger tap targets.', ['im2-before'], ['im2-after']],
      ['Simpler scheduling', 'We split one long form into three short steps: day, hour and summary.', ['im3-before'], ['im3-a', 'im3-b', 'im3-c']],
    ],
    before: 'Before', after: 'After',
    next: 'Next project',
  },
};

export function gsdPage({ lang, project, next, nextHref }) {
  const L = T[lang], J = C[lang];
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const img = (n, cls = '') => `<img class="${cls}" src="${I(n)}" alt="" loading="lazy" decoding="async">`;

  const hero = `
  <header class="cs-hero gd-hero">
    <div class="cs-hero-text">
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <div class="gd-float" aria-hidden="true">${img('t-main0', 'g1')}${img('t-main1', 'g2')}${img('t-congrats', 'g3')}${img('t-check', 'g4')}</div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(J.lead)}</p>
    <dl class="cs-meta" data-reveal>${J.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const problem = sec(J.problem.label, `<h3 class="cs-h3 gd-big" data-reveal>${esc(J.problem.statement)}</h3><p class="cs-text" data-reveal>${esc(J.problem.text)}</p>`);

  const feats = sec(L.featL, `
    <h3 class="cs-h3" data-reveal>${esc(L.featT)}</h3>
    <div class="gd-feat" data-gf>
      <div class="sp-tabs" role="tablist">${L.feats.map(([t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-t="${i}">${esc(t)}</button>`).join('')}</div>
      ${L.feats.map(([t, d, screens, cards], i) => `<div class="gd-fp${i === 0 ? ' on' : ''}" data-tp="${i}"${i ? ' hidden' : ''}>
        <p class="gd-fd">${esc(d)}</p>
        <div class="gd-stage">
          ${screens.map((s, j) => `<span class="gd-phone p${j}" style="--d:${j * 120}ms">${img(s)}</span>`).join('')}
          ${cards.length ? `<div class="gd-cards">${cards.map((c, j) => `<span style="--d:${200 + j * 140}ms">${img(c)}</span>`).join('')}</div>` : ''}
        </div>
      </div>`).join('')}
    </div>`);

  const max = Math.max(...WEEK.map((w) => w[2]));
  const dash = sec(L.dashL, `
    <h3 class="cs-h3" data-reveal>${esc(L.dashT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.dashX)}</p>
    <div class="gd-dwrap">
    <div class="gd-dash" data-dash>
      <div class="gd-d-top"><b data-count="840">0</b><span>${esc(L.dash.points)}</span><i class="gd-check" aria-hidden="true"></i></div>
      <div class="gd-d-tabs" aria-hidden="true">${L.dash.tabs.map((t, i) => `<span${i === 1 ? ' class="on"' : ''}>${esc(t)}</span>`).join('')}</div>
      <p class="gd-d-total">${esc(L.dash.total)}: <b><span data-count="660">0</span> ${esc(L.dash.min)}</b></p>
      <ol class="gd-bars">${WEEK.map(([pl, en, v], i) => `<li${v === max ? ' class="top"' : ''} style="--h:${(v / max) * 100}%;--d:${i * 70}ms" tabindex="0" aria-label="${esc(lang === 'pl' ? pl : en)}: ${v} ${esc(L.dash.min)}"><span class="gd-tip">${v} ${esc(L.dash.min)}</span><i></i><small>${esc(lang === 'pl' ? pl : en)}</small></li>`).join('')}</ol>
      <div class="gd-d-stats">
        <div class="gd-done"><span>${esc(L.dash.done)}</span><b><span data-count="2">0</span> ${esc(L.dash.of)} 3</b><i aria-hidden="true"><em></em></i></div>
        <div class="gd-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="fill" cx="22" cy="22" r="18" pathLength="100"/></svg><span>${esc(L.dash.most)}, 175&nbsp;${esc(L.dash.min)}<small>27% ${esc(L.dash.share)}</small></span></div>
      </div>
    </div>
    <ol class="gd-notes">${L.dashNotes.map(([h, t], i) => `<li data-reveal style="--d:${i * 90}ms"><div><b>${esc(h)}</b><p>${esc(t)}</p></div></li>`).join('')}</ol>
    </div>`);

  const research = sec(J.research.label, `
    <p class="cs-text" data-reveal>${esc(J.research.text)}</p>
    <ul class="gd-quotes">${J.research.quotes.map((q, i) => `<li data-reveal style="--r:${[-2, 1.5, -1, 2][i % 4]}deg">„${esc(q)}”</li>`).join('')}</ul>`);

  const imps = sec(L.impL, `
    <h3 class="cs-h3" data-reveal>${esc(L.impT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.impX)}</p>
    <div class="gd-imps">${L.imps.map(([t, d, b, a], i) => `<article class="gd-imp" data-imp data-reveal>
      <div class="gd-imp-h"><h4>${esc(t)}</h4><div class="gd-ba" role="radiogroup" aria-label="${esc(t)}"><button type="button" role="radio" aria-checked="false" data-bv="b">${esc(L.before)}</button><button type="button" role="radio" aria-checked="true" data-bv="a">${esc(L.after)}</button></div></div>
      <div class="gd-imp-v" data-v="a"><div class="gd-iv b">${b.map((x) => img(x)).join('')}</div><div class="gd-iv a n${a.length}">${a.map((x) => img(x)).join('')}</div></div>
      <p>${esc(d)}</p>
    </article>`).join('')}</div>`);

  const results = sec(J.results.label, `<dl class="zst gd-stats">${J.results.stats.map(([n, , t]) => `<div class="zst-c" data-reveal><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`);
  const learn = sec(J.learnings.label, `<p class="cs-text" data-reveal>${esc(J.learnings.text)}</p>`);

  return `
<article class="case gsd" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${problem}${feats}${dash}${research}${imps}${results}${learn}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
