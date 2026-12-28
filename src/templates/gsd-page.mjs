import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

// Get Sh*t Done: task app built in a duo. Process, desk research, interviews and tests,
// hypotheses, empathy map, journey, information architecture, then plain screens and what changed after testing.
const C = JSON.parse(readFileSync(new URL('../../content/cases/get-it-done.json', import.meta.url), 'utf8'));
const I = (n) => `/assets/img/cases/gsd2/${n}.webp`;
const S3 = (n) => `/assets/img/cases/gsd3/${n}.webp`;
const WEEK = [['Pn', 'Mon', 0], ['Wt', 'Tue', 70], ['Śr', 'Wed', 150], ['Cz', 'Thu', 200], ['Pt', 'Fri', 170], ['So', 'Sat', 70], ['Nd', 'Sun', 0]];
// emotion along the customer journey, 1 (low) to 5 (high), read off the journey map
const MOOD = [2, 4, 4, 5, 4, 5, 4, 3, 5, 5, 4, 4];
// one foot drawn in code, as on the app's step badge (right foot; mirror it for the left)
const FOOT = '<path d="M10 9C16 9 19.5 13.5 18.6 19.5C17.9 24 14.6 25.4 14.6 29.6C14.6 33.4 12 35.6 8.8 35.2C5.2 34.8 4.2 31.2 5 27C5.8 22.8 3.6 19 3.6 14.6C3.6 11.2 6.4 9 10 9Z"/><ellipse cx="5.2" cy="4.4" rx="3" ry="3.6"/><circle cx="10.4" cy="2.6" r="2.2"/><circle cx="14.6" cy="3.2" r="1.9"/><circle cx="18" cy="5" r="1.6"/><circle cx="20.4" cy="7.8" r="1.3"/>';
const FEET = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" class="bg"/><g class="ft"><g transform="translate(30 10) rotate(10) scale(.78)">${FOOT}</g><g transform="translate(26 26) rotate(-6) scale(-.78 .78)">${FOOT}</g></g></svg>`;
const STEP = (left) => `<svg viewBox="0 0 24 38" aria-hidden="true"><g${left ? ' transform="translate(24 0) scale(-1 1)"' : ''}>${FOOT}</g></svg>`;

const T = {
  pl: {
    procL: 'Proces',
    procT: 'Jak powstawała aplikacja',
    proc: [
      ['Burza mózgów', 'Sesje pomysłów, główne funkcje i cele doświadczenia.'],
      ['Desk research', 'Przegląd aplikacji do zadań i trendów w branży.'],
      ['Prototypy', 'Pierwsze wireframe’y i prototypy low-fi.'],
      ['Wywiady i testy', 'Rozmowy z ludźmi i testy prototypu.'],
      ['Poprawki', 'Wnioski z testów wprowadzone do projektu.'],
      ['Prototyp hi-fi', 'Dopracowany prototyp gotowy dla developera.'],
      ['Praca z developerem', 'Pilnowanie, żeby aplikacja zgadzała się z projektem.'],
      ['Rozwój', 'Wskaźniki, kolejne iteracje i testy.'],
    ],
    resL: 'Research',
    heroHint: 'Złap ekran albo kartę i rzuć. Kliknij zadanie, żeby je odhaczyć.',
    stats: [['5', 'osób w wywiadach i testach'], ['4', 'aplikacje w analizie konkurencji'], ['6', 'hipotez do sprawdzenia'], ['9', 'obszarów w notatkach z testów']],
    deskT: 'Analiza konkurencji',
    deskX: 'Przejrzałyśmy aplikacje do produktywności, opinie ich użytkowników i trendy, żeby znaleźć miejsce dla naszej.',
    desk: [['Forest', 'Limity czasu i grywalizacja.'], ['Addie', 'Zadania z myślą o osobach z ADHD, co wpłynęło na nasze podejście do dostępności.'], ['Duolingo', 'Grywalizacja i dobre praktyki motywowania.'], ['Calendly', 'Proste planowanie i przyjazny interfejs.']],
    deskGap: 'Żadna z tych aplikacji nie pozwala rozbić zadania na mniejsze kroki. To stało się naszą główną funkcją.',
    intT: 'Wywiady i testy użyteczności',
    intX: 'Rozmawiałyśmy z 5 osobami i testowałyśmy z nimi prototyp, bo to pokazuje potrzeby i zachowania, których nie widać w ankiecie ani w analityce.',
    goalsT: 'Co chciałyśmy sprawdzić',
    goals: ['Z czym nasi użytkownicy mają największy kłopot i czego potrzebują.', 'Czy pierwsze wireframe’y i prototypy są użyteczne.', 'Jak ludzie korzystają z aplikacji w prawdziwych sytuacjach.', 'Co myślą o proponowanych funkcjach.'],
    usersT: 'Dla kogo',
    users: ['Osoby, którym trudno zorganizować i kończyć zadania.', 'Osoby, które czują przytłoczenie, lęk albo mają trudności z funkcjami wykonawczymi.', 'Osoby, które już używają aplikacji do produktywności i szukają lepszej.'],
    hypT: 'Hipotezy',
    hypLead: 'Zakładałyśmy, że',
    hyp: [['narzędzie do zadań', 'pomoże radzić sobie z przytłaczającymi zadaniami.'], ['wybór liczby kroków', 'odpowie na różne potrzeby i podniesie satysfakcję.'], ['grywalizacja i nagrody', 'zwiększą zaangażowanie i motywację.'], ['dzielenie się zadaniami', 'ułatwi współpracę z innymi.'], ['kalendarz', 'pomoże planować zadania.'], ['śledzenie postępów', 'pokaże, co można poprawić.']],
    empT: 'Mapa empatii',
    emp: [
      ['Słyszy', ['Znajomi opowiadają, jak trudno im kończyć zadania', 'Dobre opinie o intuicyjnych aplikacjach, które motywują', 'Historie o skutecznych sposobach na prokrastynację', 'Frustrację, że aplikacje nie odpowiadają na potrzeby']],
      ['Widzi', ['Listy zadań', 'Nakładające się terminy', 'Przytłaczająco dużo narzędzi i aplikacji', 'Aplikacje, które nie pasują do potrzeb']],
      ['Mówi', ['„Te zadania mnie przytłaczają”', '„Trudno mi zorganizować pracę”', '„Chcę narzędzia, które zmotywuje mnie do kończenia zadań”', '„Potrzebuję czegoś intuicyjnego i prostego”']],
      ['Robi', ['Ma kłopot z ustaleniem priorytetów', 'Testuje różne aplikacje, ale żadna nie pasuje', 'Tworzy listy zadań i często czuje przytłoczenie', 'Szuka poleceń dobrych narzędzi']],
    ],
    gainsT: 'Zyski', gains: ['Większa produktywność', 'Satysfakcja z ukończonych zadań', 'Ulga i mniej stresu dzięki organizacji', 'Pewność przy złożonych zadaniach'],
    painsT: 'Bóle', pains: ['Trudność z priorytetami', 'Przytłoczenie liczbą zadań', 'Frustracja nieprzyjaznymi aplikacjami', 'Stres z powodu terminów'],
    jT: 'Ścieżka użytkownika',
    jX: 'Najniżej jest na początku, przy szukaniu aplikacji, i przy kończeniu zadania, które w prototypie było nieintuicyjne. To drugie poprawiłyśmy po testach.',
    jStages: [['Przed aplikacją', 2], ['W aplikacji', 8], ['Po', 2]],
    jSteps: ['Szuka aplikacji', 'Pobiera ją', 'Otwiera', 'Tworzy pierwsze zadanie', 'Dzieli je na kroki', 'Dzieli się z bliską osobą', 'Planuje w kalendarzu', 'Kończy zadanie', 'Zdobywa odznakę', 'Sprawdza postępy', 'Poleca aplikację', 'Wraca regularnie'],
    jLow: 'nisko', jHigh: 'wysoko',
    clT: 'Notatki z testów',
    clX: 'Każdą notatkę oznaczyłyśmy jako cytat, ból, zysk, szansę albo wniosek i pogrupowałyśmy w 9 obszarów.',
    clKinds: ['Cytat', 'Ból', 'Zysk', 'Szansa', 'Wniosek', 'Podsumowanie'],
    clAreas: ['Start i ekran główny', 'Rozpoczęcie zadania', 'Dzielenie na mniejsze kroki', 'Wykonywanie zadania', 'Nagrody i punkty', 'Ulubione', 'Społeczność', 'Kalendarz', 'Opinie'],
    qT: 'Co mówili uczestnicy',
    quotes: ['Ten histogram motywowałby mnie do pracy nad sobą. Uwielbiam widzieć swoje postępy', 'Kalendarz jest czysty, więc nie rozprasza. Trochę jak Google Tasks na sterydach', 'Super, że widać, w którym obszarze działam najczęściej', 'Podział zadań jest świetny. Brakowało mi tego w innych aplikacjach'],
    qNote: 'Przetłumaczone z angielskiego.',
    iaL: 'Architektura',
    iaT: 'Architektura informacji',
    iaX: 'Wszystko wychodzi z ekranu głównego. Najgłębsza jest ścieżka dodawania zadania, bo tam dzieje się rozbijanie na kroki.',
    iaRoot: 'Ekran główny',
    ia: [
      ['Kalendarz', ['Zadania cykliczne', 'Jednorazowe', 'Automatyczna zmiana terminu', 'Widok kart albo kalendarza', 'Usuń zadanie']],
      ['Wynik', ['Liczba punktów', 'Ostatnia historia', 'Postęp dzienny, tygodniowy i roczny']],
      ['Zadania', ['Pusty stan', 'Bieżące zadania', 'Sortowanie według obszaru i czasu', 'Udostępnij zadanie', 'Usuń zadanie']],
      ['Wspólne zadania', ['Udostępnione zadania']],
      ['Postępy', ['Wykres radarowy', 'Poziomy', 'Trofea']],
      ['Menu', ['Zapisane zadania', 'Zaproś osobę', 'Partnerzy do zadań', 'Pomoc', 'Ustawienia: profil, ręka lewa lub prawa, jasny lub ciemny motyw']],
      ['Dodaj zadanie', ['Obszar i kategoria', 'Wybór zadania albo własne', 'Poziom szczegółowości', 'Udostępnij i zaplanuj', 'Zadanie w trakcie z odliczaniem']],
    ],
    featL: 'Funkcje',
    featT: 'Cztery rzeczy, które robią różnicę',
    feats: [
      ['Rozbijanie zadań', 'Sam wybierasz poziom: tylko niezbędne kroki, prowadzona ścieżka albo droga do celu z małymi podzadaniami.', ['customize', 'step1', 'step3']],
      ['Postępy', 'Punkty za zadania, czas w tygodniu i wykres, który pokazuje, w których obszarach życia działasz najwięcej.', ['score', 'progress']],
      ['Nagrody', 'Odznaki za ukończone zadania i ekran gratulacji po każdym skończonym celu.', ['trophies', 'congrats']],
      ['Współpraca', 'Zadaniem można się podzielić ze znajomymi albo zaprosić ich do aplikacji.', ['home1', 'customize']],
    ],
    dashL: 'Dashboard',
    dashT: 'Ekran postępów, który się rusza',
    dashX: 'Odtworzyłam w kodzie ekran postępów z aplikacji, z tymi samymi danymi. Najedź na słupek albo go stuknij, żeby zobaczyć czas z danego dnia.',
    dash: { points: 'punktów', total: 'Czas zadań w tym tygodniu', done: 'Skończone zadania', of: 'z', share: 'tygodnia', most: 'Najwięcej czasu: Znalezienie hobby', min: 'min', tabs: ['Dzień', 'Tydzień', 'Miesiąc'] },
    dashNotes: [['Punkty na górze', 'Każdy skończony krok daje punkty, więc postęp widać od razu po otwarciu ekranu.'], ['Wykres tygodnia', 'W testach ktoś powiedział, że taki wykres motywowałby go do pracy nad sobą.'], ['Na co idzie czas', 'Podsumowanie pokazuje, które zadanie zajęło najwięcej czasu.']],
    impL: 'Po testach',
    impT: 'Co zmieniłyśmy po testach użyteczności',
    imps: [
      ['Szybsze odhaczanie', 'Checkbox przy każdym kroku zamiast przechodzenia ekran po ekranie. Stoi po prawej, gdzie najłatwiej dosięgnąć kciukiem, a odliczanie czasu dodaje motywacji.', ['imp1-before'], ['imp1-after']],
      ['Większe przyciski, mniej opcji', 'Długą listę zastąpiły kafle z ikonami. Mniej rzeczy do wyboru i większe pola do kliknięcia.', ['imp2-before'], ['imp2-after']],
      ['Prostsze planowanie', 'Jeden długi formularz podzieliłyśmy na trzy krótkie kroki: dzień, godzina i podsumowanie z przyciskiem dodania do kalendarza.', ['cal-before'], ['cal-after'], 'wide'],
    ],
    before: 'Przed', after: 'Po',
    learnL: 'Wnioski',
    learn: [
      ['Podział zadań to nasz wyróżnik', 'W testach ludzie najbardziej docenili rozbijanie zadań na kroki, którego brakowało im w innych aplikacjach.'],
      ['Personalizacja zamiast jednej ścieżki', 'Jedni chcą krótkiej listy, inni prowadzenia za rękę. Wybór poziomu szczegółowości odpowiada obu grupom.'],
      ['Motywacja musi być widoczna', 'Punkty, odznaki i wykres tygodnia dają poczucie postępu, który widać od razu.'],
      ['Mniej opcji, szybsze działanie', 'Po testach większe przyciski, krótsza lista i planowanie w trzech krokach przyspieszyły każdą akcję.'],
      ['Co dalej', 'Rozwijanie współpracy i śledzenia postępów oraz biblioteka list zadań od społeczności.'],
    ],
    next: 'Następny projekt',
  },
  en: {
    procL: 'Process',
    procT: 'How the app came together',
    proc: [
      ['Brainstorming', 'Idea sessions, core features and experience goals.'],
      ['Desk research', 'A review of task apps and industry trends.'],
      ['Prototyping', 'First wireframes and low-fi prototypes.'],
      ['Interviews and tests', 'Talking to people and testing the prototype.'],
      ['Fixes', 'Test findings built into the design.'],
      ['Hi-fi prototype', 'A refined prototype ready for the developer.'],
      ['Working with a developer', 'Making sure the app matched the design.'],
      ['Development', 'KPIs, further iterations and tests.'],
    ],
    heroHint: 'Grab a screen or a card and throw it. Click a task to tick it off.',
    resL: 'Research',
    stats: [['5', 'people in interviews and tests'], ['4', 'apps in the competitive analysis'], ['6', 'hypotheses to check'], ['9', 'areas in the test notes']],
    deskT: 'Competitive analysis',
    deskX: 'We reviewed productivity apps, what their users say and industry trends, to find a place for ours.',
    desk: [['Forest', 'Time limits and gamification.'], ['Addie', 'Task management for people with ADHD, which shaped our approach to accessibility.'], ['Duolingo', 'Gamification and good practices for motivation.'], ['Calendly', 'Simple scheduling and a friendly interface.']],
    deskGap: 'None of these apps lets you break a task into smaller steps. That became our key feature.',
    intT: 'Interviews and usability tests',
    intX: 'We talked to 5 people and tested the prototype with them, because that shows needs and behaviour a survey or analytics can’t.',
    goalsT: 'What we wanted to learn',
    goals: ['What our users struggle with most and what they need.', 'Whether the first wireframes and prototypes are usable.', 'How people use the app in real situations.', 'What they think of the proposed features.'],
    usersT: 'Who for',
    users: ['People who find it hard to organise and finish tasks.', 'People who feel overwhelmed, anxious or have executive function difficulties.', 'People who already use productivity apps and look for a better one.'],
    hypT: 'Hypotheses',
    hypLead: 'We believed that',
    hyp: [['a task tool', 'would help people deal with overwhelming tasks.'], ['choosing the number of steps', 'would meet different needs and raise satisfaction.'], ['gamification and rewards', 'would increase engagement and motivation.'], ['sharing tasks', 'would make working with others easier.'], ['a calendar', 'would help plan tasks.'], ['progress tracking', 'would show what to improve.']],
    empT: 'Empathy map',
    emp: [
      ['Hears', ['Friends talking about how hard it is to finish tasks', 'Good opinions of intuitive apps that motivate', 'Stories of things that beat procrastination', 'Frustration that apps don’t meet their needs']],
      ['Sees', ['To-do lists', 'Overlapping deadlines', 'An overwhelming number of tools and apps', 'Apps that don’t fit their needs']],
      ['Says', ['“I feel overwhelmed by these tasks”', '“I find it hard to organise my work”', '“I’d like a tool that motivates me to finish tasks”', '“I need something intuitive and easy to use”']],
      ['Does', ['Struggles to prioritise', 'Tries different apps but none fits', 'Makes to-do lists and often feels overwhelmed', 'Looks for recommendations of good tools']],
    ],
    gainsT: 'Gains', gains: ['More productivity', 'Satisfaction from finished tasks', 'Relief and less stress through organising', 'Confidence with complex tasks'],
    painsT: 'Pains', pains: ['Hard to prioritise', 'Overwhelmed by the number of tasks', 'Frustration with unfriendly apps', 'Stress about deadlines'],
    jT: 'Customer journey',
    jX: 'The lowest points are at the start, looking for an app, and at finishing a task, which was unintuitive in the prototype. We fixed the second after testing.',
    jStages: [['Before the app', 2], ['In the app', 8], ['After', 2]],
    jSteps: ['Looks for an app', 'Downloads it', 'Opens it', 'Creates a first task', 'Breaks it into steps', 'Shares it with someone', 'Schedules it', 'Finishes the task', 'Earns a badge', 'Checks progress', 'Recommends the app', 'Keeps coming back'],
    jLow: 'low', jHigh: 'high',
    clT: 'Test notes',
    clX: 'We tagged every note as a quote, pain, gain, opportunity or insight and grouped them into 9 areas.',
    clKinds: ['Quote', 'Pain', 'Gain', 'Opportunity', 'Insight', 'Summary'],
    clAreas: ['Start and home screen', 'Starting a task', 'Breaking into smaller steps', 'Doing the task', 'Rewards and points', 'Favourites', 'Community', 'Calendar', 'Feedback'],
    qT: 'What participants said',
    quotes: ['The histogram would motivate me to work on myself. I love to visualise my progress', 'The calendar looks clean, so it’s not distracting. It feels a bit like Google Tasks on steroids', 'It’s great that you can see which area you work on most often', 'The division of tasks is great. It’s something I missed in other apps'],
    qNote: '',
    iaL: 'Architecture',
    iaT: 'Information architecture',
    iaX: 'Everything starts at the home screen. Adding a task is the deepest path, because that is where the breakdown into steps happens.',
    iaRoot: 'Home screen',
    ia: [
      ['Calendar', ['Recurring tasks', 'One-off', 'Automatic rescheduling', 'Card or calendar view', 'Delete task']],
      ['Score', ['Number of points', 'Recent history', 'Daily, weekly and yearly progress']],
      ['Tasks', ['Empty state', 'Current tasks', 'Sort by area and time', 'Share task', 'Delete task']],
      ['Shared tasks', ['Tasks shared with you']],
      ['Progress', ['Radar chart', 'Levels', 'Trophies']],
      ['Menu', ['Saved tasks', 'Invite a person', 'Task buddies', 'Help', 'Settings: profile, left or right hand, light or dark mode']],
      ['Add task', ['Area and category', 'Pick a task or create one', 'Level of detail', 'Share and schedule', 'Task in action with a countdown']],
    ],
    featL: 'Features',
    featT: 'Four things that make the difference',
    feats: [
      ['Task breakdown', 'You pick the level: only necessary steps, a guided journey, or a path to success with small subtasks.', ['customize', 'step1', 'step3']],
      ['Progress', 'Points for tasks, time across the week and a chart that shows which areas of life you work on most.', ['score', 'progress']],
      ['Rewards', 'Badges for finished tasks and a congratulations screen after every goal.', ['trophies', 'congrats']],
      ['Collaboration', 'You can share a task with friends or invite them to the app.', ['home1', 'customize']],
    ],
    dashL: 'Dashboard',
    dashT: 'A progress screen that moves',
    dashX: 'I rebuilt the app’s progress screen in code, with the same data. Hover or tap a bar to see that day’s time.',
    dash: { points: 'points', total: 'Task time this week', done: 'Finished tasks', of: 'of', share: 'of the week', most: 'Most time: Finding a hobby', min: 'min', tabs: ['Day', 'Week', 'Month'] },
    dashNotes: [['Points on top', 'Every finished step earns points, so progress shows the moment you open the screen.'], ['Weekly chart', 'In testing, someone said a chart like this would motivate them to work on themselves.'], ['Where the time goes', 'The summary shows which task took the most time.']],
    impL: 'After testing',
    impT: 'What we changed after usability tests',
    imps: [
      ['Quicker ticking off', 'A checkbox at every step instead of going screen by screen. It sits on the right, where a thumb reaches easily, and a countdown adds motivation.', ['imp1-before'], ['imp1-after']],
      ['Bigger buttons, fewer options', 'Tiles with icons replaced a long list. Fewer choices and bigger tap targets.', ['imp2-before'], ['imp2-after']],
      ['Simpler scheduling', 'We split one long form into three short steps: day, hour and a summary with an add to calendar button.', ['cal-before'], ['cal-after'], 'wide'],
    ],
    before: 'Before', after: 'After',
    learnL: 'What we learned',
    learn: [
      ['Task breakdown sets us apart', 'In testing, people valued breaking tasks into steps most, and they had missed it in other apps.'],
      ['Personalisation instead of one path', 'Some want a short list, others want to be guided. Choosing the level of detail works for both.'],
      ['Motivation has to be visible', 'Points, badges and the weekly chart give a sense of progress you can see straight away.'],
      ['Fewer options, faster actions', 'After testing, bigger buttons, a shorter list and three-step scheduling made every action quicker.'],
      ['What’s next', 'Growing collaboration and progress tracking, and a library of task lists from the community.'],
    ],
    next: 'Next project',
  },
};

export function gsdPage({ lang, project, next, nextHref }) {
  const L = T[lang], J = C[lang];
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const img = (n, cls = '') => `<img class="${cls}" src="${I(n)}" alt="" loading="lazy" decoding="async">`;
  const scr = (n) => `<img src="${S3(n)}" alt="" loading="lazy" decoding="async">`;
  const h3 = (t) => `<h3 class="cs-h3" data-reveal>${esc(t)}</h3>`;
  const h4 = (t) => `<h4 class="gs-h">${esc(t)}</h4>`;
  const list = (xs) => `<ul class="gs-list">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  const hero = `
  <header class="cs-hero gd-hero" data-throw-area>
    <div class="cs-hero-text" data-throw-keepout>
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
      <p class="gh-hint">${esc(L.heroHint)}</p>
    </div>
    <div class="gh-stage" aria-hidden="true">
      <span class="gh-scr a" data-throw>${scr('step1')}</span>
      <span class="gh-scr b" data-throw>${scr('home1')}</span>
      <span class="gh-feet" data-throw>${FEET}</span>
      <span class="gh-card gh-steps" data-throw><span class="t">${STEP(false)}Beat Procrastination<b>★</b></span><span class="bar"><i></i></span><span class="dots">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<i${n <= 3 ? ' class="on"' : ''}>${n}</i>`).join('')}</span></span>
      <span class="gh-card gh-check on" data-throw data-tick><span>Identify potential distractions</span><i></i></span>
      <span class="gh-card gh-check c2" data-throw data-tick><span>Turn off non-essential notifications</span><i></i></span>
      <span class="gh-pts" data-throw>+35 points</span>
    </div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(J.lead)}</p>
    <dl class="cs-meta" data-reveal>${J.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const problem = sec(J.problem.label, `<h3 class="cs-h3 gd-big" data-reveal>${esc(J.problem.statement)}</h3><p class="cs-text" data-reveal>${esc(J.problem.text)}</p>`);

  const process = sec(L.procL, `${h3(L.procT)}
    <ol class="gs-proc">${L.proc.map(([h, x], i) => `<li data-reveal>${STEP(i % 2 === 0)}<b>${esc(h)}</b><span>${esc(x)}</span></li>`).join('')}</ol>`);

  // the journey line: 12 points, emotion 1 to 5
  const jW = 1200, jH = 220, px = (i) => 50 + i * ((jW - 100) / 11), py = (v) => 30 + (5 - v) * ((jH - 60) / 4);
  const journey = `
    <div class="gs-journey">
      <div class="gs-jstages">${L.jStages.map(([s, n]) => `<span style="grid-column:span ${n}">${esc(s)}</span>`).join('')}</div>
      <svg class="gs-jline" viewBox="0 0 ${jW} ${jH}" role="img" aria-label="${esc(L.jT)}">
        <line x1="50" y1="${py(3)}" x2="${jW - 50}" y2="${py(3)}" class="mid"/>
        <polyline points="${MOOD.map((v, i) => `${px(i)},${py(v)}`).join(' ')}"/>
        ${MOOD.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="${v <= 3 ? 9 : 7}" class="${v <= 3 ? 'low' : ''}"/>`).join('')}
      </svg>
      <ol class="gs-jsteps">${L.jSteps.map((s, i) => `<li class="${MOOD[i] <= 3 ? 'low' : ''}"><span class="gs-jbar" style="--v:${MOOD[i] / 5}"></span>${esc(s)}</li>`).join('')}</ol>
    </div>`;

  const research = sec(L.resL, `

    <div class="gs-block">${h4(L.deskT)}<p class="cs-text">${esc(L.deskX)}</p>
      <ul class="gs-apps">${L.desk.map(([a, x]) => `<li><b>${esc(a)}</b><span>${esc(x)}</span></li>`).join('')}</ul>
      <p class="gs-gap">${esc(L.deskGap)}</p></div>

    <div class="gs-block">${h4(L.intT)}<p class="cs-text">${esc(L.intX)}</p>
      <div class="gs-two"><div><h5>${esc(L.goalsT)}</h5>${list(L.goals)}</div><div><h5>${esc(L.usersT)}</h5>${list(L.users)}</div></div></div>

    <div class="gs-block">${h4(L.hypT)}
      <p class="cs-text">${esc(L.hypLead)}:</p><ul class="gs-hyp">${L.hyp.map(([k, x]) => `<li><b>${esc(k)}</b> ${esc(x)}</li>`).join('')}</ul></div>

    <div class="gs-block">${h4(L.empT)}
      <div class="gs-emp">${L.emp.map(([q, xs]) => `<div><h5>${esc(q)}</h5>${list(xs)}</div>`).join('')}</div>
      <div class="gs-gp"><div class="g"><h5>${esc(L.gainsT)}</h5>${list(L.gains)}</div><div class="p"><h5>${esc(L.painsT)}</h5>${list(L.pains)}</div></div></div>

    <div class="gs-block">${h4(L.jT)}<p class="cs-text">${esc(L.jX)}</p>${journey}</div>

    <div class="gs-block">${h4(L.clT)}<p class="cs-text">${esc(L.clX)}</p>
      <ul class="gs-kinds">${L.clKinds.map((k, i) => `<li class="k${i}">${esc(k)}</li>`).join('')}</ul>
      <ul class="gs-areas">${L.clAreas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>

    <div class="gs-block">${h4(L.qT)}
      <div class="sx-quotes n4">${L.quotes.map((q, i) => `<figure class="sx-q c${i % 4}"><span class="sx-q-mark" aria-hidden="true">„</span><blockquote><p>${esc(q)}”</p></blockquote></figure>`).join('')}</div>
      ${L.qNote ? `<p class="gs-note">${esc(L.qNote)}</p>` : ''}</div>`);

  const ia = sec(L.iaL, `${h3(L.iaT)}<p class="cs-text" data-reveal>${esc(L.iaX)}</p>
    <div class="gs-ia"><p class="gs-ia-root">${esc(L.iaRoot)}</p>
      <ul class="gs-ia-cols">${L.ia.map(([h, xs], i) => `<li class="${i === L.ia.length - 1 ? 'main' : ''}"><b>${esc(h)}</b><ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`);

  const feats = sec(L.featL, `${h3(L.featT)}
    <div class="gd-feat" data-gf>
      <div class="sp-tabs" role="tablist">${L.feats.map(([t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-t="${i}">${esc(t)}</button>`).join('')}</div>
      ${L.feats.map(([t, d, screens], i) => `<div class="gd-fp${i === 0 ? ' on' : ''}" data-tp="${i}"${i ? ' hidden' : ''}>
        <p class="gd-fd">${esc(d)}</p>
        <div class="gs-screens">${screens.map((s) => `<span class="gs-screen">${scr(s)}</span>`).join('')}</div>
      </div>`).join('')}
    </div>`);

  const max = Math.max(...WEEK.map((w) => w[2]));
  const dash = sec(L.dashL, `${h3(L.dashT)}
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

  const imps = sec(L.impL, `${h3(L.impT)}
    <div class="gs-imps">${L.imps.map(([t, d, b, a, wide]) => `<article class="gs-imp${wide ? ' wide' : ''}">
      <div class="gs-imp-text"><h4>${esc(t)}</h4><p>${esc(d)}</p></div>
      <div class="gs-ba">
        <figure><figcaption>${esc(L.before)}</figcaption>${b.map((x) => `<span class="gs-screen">${scr(x)}</span>`).join('')}</figure>
        <span class="gs-arrow" aria-hidden="true">→</span>
        <figure><figcaption>${esc(L.after)}</figcaption>${a.map((x) => `<span class="gs-screen">${scr(x)}</span>`).join('')}</figure>
      </div>
    </article>`).join('')}</div>`);

  const learn = sec(L.learnL, `<ul class="sx-cards gs-learn n${L.learn.length}">${L.learn.map(([h, x]) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(x)}</p></li>`).join('')}</ul>`);

  return `
<article class="case gsd" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${problem}${process}${research}${ia}${feats}${dash}${imps}${learn}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
