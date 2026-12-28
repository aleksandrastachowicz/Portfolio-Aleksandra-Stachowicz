import { esc } from '../i18n.mjs';

// ilmi: the account area of a science-centre app (registration, login, onboarding, guest access).
const P = (n) => `/assets/img/cases/ilmi/${n}.webp`;
const PAIRS = [['wf-2_9930', 'login-2_155425'], ['wf-2_10301', 'login-2_153886']];
const FLOWS = [
  ['login', ['2_155425', '2_156564', '2_155482', '2_153886']],
  ['registration', ['2_171520', '2_172353', '2_171612', '2_173619']],
  ['onboarding', ['2_164216', '2_164946', '2_165612', '2_166271']],
  ['guest', ['2_170649', '2_169238', '2_169826']],
  ['quick', ['2_168604', '2_168654', '2_168773']],
  ['reset', ['2_168800', '2_169118', '2_169176']],
];

const T = {
  pl: {
    lead: 'Aplikacja centrum nauki ilmi. Projektowałam w niej część związaną z kontem: rejestrację, logowanie, onboarding, dostęp dla gości i szybkie logowanie, od makiet po gotowy interfejs. Projekt nie został ukończony.',
    meta: [['Klient', 'ilmi'], ['Współpraca', 'Crafton'], ['Rola', 'UX/UI designerka, część projektu'], ['Zakres', 'Konto i pierwsze kroki w aplikacji']],
    wfL: 'Od makiety do UI',
    wfT: 'Najpierw szkielet, potem charakter',
    wfX: 'Każdy ekran powstawał najpierw jako szara makieta, w której ustalałam treść i kolejność. Dopiero potem dostawał kolory, zdjęcia i ilustracje marki.',
    wfNames: ['Ekran startowy', 'Strona główna'],
    wfTag: ['Makieta', 'UI'],
    flowsL: 'Ścieżki',
    flowsT: 'Sześć ścieżek wejścia do aplikacji',
    flowsX: 'Każda ścieżka ma też swoje błędy i stany brzegowe. Wybierz ścieżkę.',
    flows: { login: 'Logowanie', registration: 'Rejestracja', onboarding: 'Onboarding', guest: 'Gość', quick: 'Szybkie logowanie', reset: 'Reset hasła' },
    caps: {
      login: ['Ekran powitalny', 'Logowanie', 'Błędne dane: zostało jeszcze kilka prób', 'Strona główna po zalogowaniu'],
      registration: ['Data urodzenia', 'Pytanie o potrzeby dostępności', 'E-mail, telefon albo konto Apple i Google', 'Gotowe konto z kodem QR'],
      onboarding: ['Szybkie logowanie: Face ID albo kod', 'Własny czterocyfrowy kod', 'Połączenie z rodziną i znajomymi', 'Podsumowanie'],
      guest: ['Odkrywaj razem', 'Dla rodziny i znajomych', 'Przestrzeń do nauki'],
      quick: ['Start aplikacji', 'Logowanie kodem', 'Nierozpoznana twarz'],
      reset: ['Reset hasła', 'Kod wysłany', 'Wpisanie kodu'],
    },
    accL: 'Dostępność',
    accT: 'Ustawienia dostępności już przy zakładaniu konta',
    accX: 'Pytanie o potrzeby dostępności pada w trakcie rejestracji, a nie gdzieś w ustawieniach. Gość też może zmienić rozmiar tekstu, kontrast, czcionkę dla osób z dysleksją i język, arabski albo angielski.',
    next: 'Następny projekt',
  },
  en: {
    lead: 'An app for the ilmi science centre. I designed the account part: registration, login, onboarding, guest access and quick login, from wireframes to finished UI. The project was not completed.',
    meta: [['Client', 'ilmi'], ['In collaboration with', 'Crafton'], ['Role', 'UX/UI designer, part of the project'], ['Scope', 'Account and first steps in the app']],
    wfL: 'Wireframe to UI',
    wfT: 'Skeleton first, character second',
    wfX: 'Every screen started as a grey wireframe where I settled the content and order. Only then did it get the brand’s colours, photos and illustrations.',
    wfNames: ['Start screen', 'Home'],
    wfTag: ['Wireframe', 'UI'],
    flowsL: 'Paths',
    flowsT: 'Six ways into the app',
    flowsX: 'Every path also has its errors and edge cases. Pick a path.',
    flows: { login: 'Login', registration: 'Registration', onboarding: 'Onboarding', guest: 'Guest', quick: 'Quick login', reset: 'Password reset' },
    caps: {
      login: ['Welcome screen', 'Login', 'Wrong details: a few attempts left', 'Home after logging in'],
      registration: ['Date of birth', 'Asking about accessibility needs', 'Email, phone, or Apple and Google', 'Account ready, with a QR code'],
      onboarding: ['Quick login: Face ID or a passcode', 'Your own four-digit code', 'Linking family and friends', 'Summary'],
      guest: ['Explore together', 'Made for family and friends', 'A space for learning'],
      quick: ['App start', 'Logging in with a code', 'Face not recognised'],
      reset: ['Password reset', 'Code sent', 'Entering the code'],
    },
    accL: 'Accessibility',
    accT: 'Accessibility settings while creating the account',
    accX: 'The question about accessibility needs comes up during registration, not hidden in settings. Guests can also change text size, contrast, a dyslexia-friendly font and the language, Arabic or English.',
    next: 'Next project',
  },
};

export function ilmiPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const ph = (n, cls = '') => `<span class="il-ph ${cls}"><img src="${P(n)}" alt="" loading="lazy" decoding="async"></span>`;

  const A11Y = lang === 'pl' ? ['Dostępność', ['Większy tekst', 'Wysoki kontrast', 'Czcionka dla osób z dysleksją']] : ['Accessibility', ['Larger text', 'High contrast', 'Dyslexia-friendly font']];
  const hero = `
  <header class="cs-hero il-hero">
    <div class="cs-hero-text">
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <span class="cs-word" aria-hidden="true">ilmi</span>
    <div class="gh-stage" aria-hidden="true" data-throw-area>
      <span class="gh-scr a" data-throw><img src="${P('login-2_156564')}" alt="" draggable="false" decoding="async"></span>
      <span class="gh-scr b" data-throw><img src="${P('login-2_153886')}" alt="" draggable="false" decoding="async"></span>
      <span class="gh-card il-a11y" data-throw data-toggles><span class="h">${esc(A11Y[0])}</span>${A11Y[1].map((x, i) => `<span class="row${i === 1 ? ' on' : ''}" data-t>${esc(x)}<i></i></span>`).join('')}</span>
    </div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const wf = sec(L.wfL, `
    <h3 class="cs-h3" data-reveal>${esc(L.wfT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.wfX)}</p>
    <div class="il-layers">${PAIRS.map(([a, b], i) => `<figure data-reveal>
      <div class="il-stack">${ph(a, 'back')}${ph(b, 'front')}<span class="il-tag t0">${esc(L.wfTag[0])}</span><span class="il-tag t1">${esc(L.wfTag[1])}</span></div>
      <figcaption>${esc(L.wfNames[i])}</figcaption></figure>`).join('')}</div>`);

  const flows = sec(L.flowsL, `
    <h3 class="cs-h3" data-reveal>${esc(L.flowsT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.flowsX)}</p>
    <div class="il-flows" data-il>
      <div class="sp-tabs" role="tablist">${FLOWS.map(([k], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-f="${k}">${esc(L.flows[k])}</button>`).join('')}</div>
      ${FLOWS.map(([k, ids], i) => `<ol class="il-row n${ids.length}" data-fp="${k}"${i ? ' hidden' : ''}>${ids.map((id, j) => `<li style="--d:${j * 80}ms">${ph(`${k}-${id}`)}<p><span>${String(j + 1).padStart(2, '0')}</span>${esc(L.caps[k][j])}</p></li>`).join('')}</ol>`).join('')}
    </div>`);

  const acc = sec(L.accL, `
    <h3 class="cs-h3" data-reveal>${esc(L.accT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.accX)}</p>
    <div class="il-acc">${['registration-2_172353', 'registration-2_172408', 'guest-2_169965', 'guest-2_170452'].map((n, i) => `<div data-reveal style="--r:${[-3, 2, -1.5, 3][i]}deg">${ph(n)}</div>`).join('')}</div>`);

  return `
<article class="case ilmi" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${wf}${flows}${acc}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
