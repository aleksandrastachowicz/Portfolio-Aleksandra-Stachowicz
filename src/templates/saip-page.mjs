import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

const SCOPE = JSON.parse(readFileSync(new URL('../../content/saip-scope.json', import.meta.url), 'utf8'));
const CAT = { pl: { Research: 'Badania', General: 'Ogólne', 'Trademark Flows': 'Znaki towarowe', Agents: 'Pełnomocnicy', 'Patent flows': 'Patenty', Homepage: 'Strona główna', SAIP: 'O SAIP', Services: 'Usługi', Resources: 'Zasoby', Media: 'Media', 'Contact us': 'Kontakt' } };

// SAIP: trademark registration in the Saudi Authority for Intellectual Property portal. Four real screens with design notes as hotspots.
const SCREENS = ['saip-terms', 'saip-mark-info', 'saip-priority', 'saip-confirmation'];
const SPOTS = [
  [[13, 50], [93, 28], [3, 86], [90, 94]],
  [[9, 40], [83, 14], [64, 62], [55, 84]],
  [[49, 37], [49, 73], [10, 45], [67, 94]],
  [[50, 58], [50, 71]],
];

const ROLES = {
  pl: [
    ['Wnioskodawca', 'Składa wniosek w sześciu krokach, po arabsku albo po angielsku, opłaca go, a potem odpowiada ekspertowi, jeśli ten poprosi o poprawki.', [['arabic', 'Dane znaku po arabsku'], ['classif', 'Wybór klas i towarów'], ['payment', 'Płatność kartą lub przez SADAD']]],
    ['Pełnomocnik', 'Składa wniosek w czyimś imieniu. Najpierw zgłasza się jako pełnomocnik jednego z czterech typów, a potem wyszukuje klienta po numerze.', [['agent-represent', 'Zgłoszenie pełnomocnika'], ['agent-client', 'Kto wypełnia wniosek']]],
    ['Admin', 'Widzi wnioski, które nie zostały opłacone albo dokończone, zanim trafią do ekspertów.', [['admin-pending', 'Wniosek czekający na płatność']]],
    ['Ekspert formalny', 'Sprawdza wniosek, nadaje klasyfikację wiedeńską sam albo przez stronę WIPO i decyduje, dokąd wniosek idzie dalej.', [['fe-review', 'Przegląd wniosku'], ['fe-vienna', 'Klasyfikacja wiedeńska'], ['fe-return', 'Zwrot do wnioskodawcy'], ['fe-priority', 'Wysłane do eksperta ds. pierwszeństwa']]],
  ],
  en: [
    ['Applicant', 'Files the application in six steps, in Arabic or English, pays for it and then responds to the examiner if they ask for changes.', [['arabic', 'Mark details in Arabic'], ['classif', 'Choosing classes and goods'], ['payment', 'Paying by card or via SADAD']]],
    ['Agent', 'Files on someone else’s behalf. First applies as one of four agent types, then finds the client by their number.', [['agent-represent', 'Agent application'], ['agent-client', 'Who fills in the application']]],
    ['Admin', 'Sees applications that weren’t paid for or finished before they reach the examiners.', [['admin-pending', 'Application awaiting payment']]],
    ['Formal examiner', 'Reviews the application, assigns the Vienna classification directly or through the WIPO site, and decides where it goes next.', [['fe-review', 'Application review'], ['fe-vienna', 'Vienna classification'], ['fe-return', 'Returned to the applicant'], ['fe-priority', 'Sent to the priority examiner']]],
  ],
};
const FLOW = {
  pl: { nodes: ['Wnioskodawca lub pełnomocnik', 'Opłacony wniosek', 'Ekspert formalny', 'Ekspert ds. pierwszeństwa', 'Badanie merytoryczne', 'Do wnioskodawcy: edycja lub prośba o zmiany'], back: 'Wnioskodawca odpowiada i wniosek wraca do eksperta formalnego. Jeśli nie odpowie, proces ma osobną ścieżkę.', admin: 'Admin widzi wnioski nieopłacone i niedokończone' },
  en: { nodes: ['Applicant or agent', 'Paid application', 'Formal examiner', 'Priority examiner', 'Substantive examination', 'Back to applicant: edit or request changes'], back: 'The applicant responds and the application returns to the formal examiner. If they don’t respond, the process has its own path.', admin: 'Admin sees unpaid and unfinished applications' },
};

const STAGES = {
  pl: [
    ['Zgłoszenie', 'Opłata za zgłoszenie', [['pay', 'Oczekuje na płatność'], ['new', 'Nowy'], ['bad', 'Umorzony']], ['Pending payment for application submission. Complete the payment to begin the examination process.', 'Thank you for the payment. Application is awaiting examination.']],
    ['Badanie', 'Formalne, pierwszeństwa, merytoryczne i audyt', [['study', 'W trakcie badania'], ['back', 'Zwrócony do poprawy'], ['bad', 'Niedokończony']], ['Application is under study.', 'Application has been returned to modify data.']],
    ['Decyzja', 'Przyjęcie, warunki albo odmowa', [['ok', 'Przyjęty'], ['back', 'Warunki do akceptacji'], ['bad', 'Odrzucony']], ['Application has been accepted. Proceed to payment to start the process of publication.', 'Application has been rejected.']],
    ['Publikacja', '60 dni w Dzienniku urzędowym', [['pay', 'Oczekuje na płatność'], ['ok', 'Opublikowany']], ['Thank you for the payment. Your trademark will be published in the Gazette for 60 days.']],
    ['Rejestracja', 'Ostatnia opłata i znak w rejestrze', [['pay', 'Oczekuje na płatność'], ['ok', 'Zarejestrowany']], ['Publication ended. Complete the payment for registration to register your trademark.', 'Thank you for the payment. Your trademark has been officially registered.']],
  ],
  en: [
    ['Submission', 'Application fee', [['pay', 'Pending payment'], ['new', 'New'], ['bad', 'Waived']], ['Pending payment for application submission. Complete the payment to begin the examination process.', 'Thank you for the payment. Application is awaiting examination.']],
    ['Examination', 'Formal, priority, substantive and audit', [['study', 'Under study'], ['back', 'Returned'], ['bad', 'Not completed']], ['Application is under study.', 'Application has been returned to modify data.']],
    ['Decision', 'Accepted, conditions or rejection', [['ok', 'Accepted'], ['back', 'Conditions to accept'], ['bad', 'Rejected']], ['Application has been accepted. Proceed to payment to start the process of publication.', 'Application has been rejected.']],
    ['Publication', '60 days in the official Gazette', [['pay', 'Pending payment'], ['ok', 'Published']], ['Thank you for the payment. Your trademark will be published in the Gazette for 60 days.']],
    ['Registration', 'Final fee and the mark in the register', [['pay', 'Pending payment'], ['ok', 'Registered']], ['Publication ended. Complete the payment for registration to register your trademark.', 'Thank you for the payment. Your trademark has been officially registered.']],
  ],
};
const CC = {
  pl: { title: 'Drugi proces: unieważnienie wyrokiem sądu', text: 'Osobna ścieżka dla znaków, które sąd nakazał unieważnić. Inne role, inne dokumenty, ten sam system statusów i ten sam układ ekranów.', nodes: ['Wnioskodawca', 'Ekspert prawny', 'Kierownik ds. sporów', 'Przyjęty'], back: 'Ekspert może odesłać wniosek do poprawy, a kierownik z powrotem do eksperta.', shots: [['cc-select', 'Wybór znaku do unieważnienia'], ['cc-legal', 'Dane wyroku: daty w kalendarzu hidżry i gregoriańskim'], ['cc-litig', 'Wiadomość od eksperta prawnego'], ['cc-voluntary', 'Decyzja z edytowalną wiadomością do wnioskodawcy']] },
  en: { title: 'A second process: cancellation by court order', text: 'A separate path for marks a court ordered to cancel. Different roles and documents, the same status system and the same screen layout.', nodes: ['Applicant', 'Legal examiner', 'Litigation manager', 'Accepted'], back: 'The examiner can return the application for changes, and the manager can send it back to the examiner.', shots: [['cc-select', 'Choosing the mark to cancel'], ['cc-legal', 'Ruling details: dates in the Hijri and Gregorian calendars'], ['cc-litig', 'Message from the legal examiner'], ['cc-voluntary', 'Decision with an editable message to the applicant']] },
};

const IPS = {
  pl: [['ip-empty', 'Wyszukiwarka z filtrami dla wszystkich rodzajów własności intelektualnej, także wyszukiwanie po zdjęciu'], ['ip-quick', 'Lista wyników obok szczegółów znaku, z eksportem do PDF i XLSX oraz wyszukiwaniem podobnych znaków przez AI'], ['ip-list', 'Wyniki pod filtrami, bez przechodzenia na nową stronę'], ['ip-cards', 'Katalog usług dla znaków towarowych z ceną i drogą do formularza']],
  en: [['ip-empty', 'A search with filters for every type of intellectual property, including search by photo'], ['ip-quick', 'Results next to the mark details, with PDF and XLSX export and AI search for similar marks'], ['ip-list', 'Results right under the filters, without a new page'], ['ip-cards', 'A catalogue of trademark services with prices and a way into each form']],
};

const T = {
  pl: {
    lead: 'Rejestracja znaku towarowego w portalu Saudyjskiego Urzędu Własności Intelektualnej (SAIP). Projektowałam formularz wniosku: od regulaminu, przez dane znaku i prawo pierwszeństwa, po potwierdzenie płatności.',
    meta: [['Klient', 'SAIP'], ['Współpraca', 'Crafton'], ['Rok', '2024'], ['Rola', 'UX designerka'], ['Platforma', 'Portal w przeglądarce']],
    flowL: 'Proces',
    flowT: 'Sześć kroków zamiast jednego długiego formularza',
    flowX: 'Wniosek jest podzielony na sześć kroków widocznych cały czas po lewej stronie. Ukończone kroki dostają znacznik, a bieżący pokazuje swoje podkroki, więc wiadomo, gdzie się jest i ile zostało.',
    steps: ['Dane wnioskodawcy', 'Informacje o znaku', 'Pierwszeństwo', 'Klasyfikacja nicejska', 'Weryfikacja', 'Płatność'],
    tourL: 'Ekrany',
    tourT: 'Przejdź przez wniosek',
    tourX: 'Wybierz ekran i kliknij numery, żeby zobaczyć decyzje projektowe.',
    tabs: ['Regulamin', 'Informacje o znaku', 'Pierwszeństwo', 'Potwierdzenie'],
    notes: [
      ['Spis treści obok tekstu. Długi regulamin można przeglądać po punktach zamiast przewijać.', 'Szukaj, pobierz, drukuj. Do dokumentu prawnego wraca się później, więc musi dać się zabrać.', 'Zgoda to osobne pole z jasną treścią: co akceptujesz i co dzieje się z Twoimi danymi.', 'Dwie wyraźne decyzje, Odrzuć i Akceptuj, zamiast jednego przycisku Dalej.'],
      ['Kroki wniosku zawsze widoczne z boku. Ukończone mają znacznik.', 'Pomoc w wypełnianiu formularza jest zawsze w tym samym miejscu, przy każdym kroku.', 'Licznik znaków przy opisie. Limit widać przed wysłaniem, a nie dopiero w błędzie.', 'Pole na plik od razu mówi, jaki format i rozmiar są akceptowane.'],
      ['Najpierw jedno proste pytanie: tak albo nie. Reszta pól zależy od odpowiedzi.', 'Data i kraj pojawiają się tylko wtedy, gdy ktoś zgłasza prawo pierwszeństwa.', 'Bieżący krok rozwija się w podkroki, więc dłuższy etap też ma swoją mapę.', 'Wstecz i Dalej zawsze w tym samym miejscu na dole formularza.'],
      ['Potwierdzenie zawiera numer wniosku, którego ktoś będzie potrzebował w kontakcie z urzędem.', 'Dwa następne kroki: powrót na stronę główną i faktura do pobrania.'],
    ],
    note: 'Uwaga',
    rolesL: 'Role',
    rolesT: 'Jeden wniosek, wiele ról',
    rolesX: 'Wniosek nie kończy się na płatności. Zaprojektowałam też to, co dzieje się dalej: kto go przegląda, gdzie trafia i jak wraca do wnioskodawcy. Wybierz rolę.',
    flowT2: 'Dokąd idzie wniosek',
    stL: 'Statusy',
    stT: 'Statusy i powiadomienia na całej drodze znaku',
    stX: 'Od zgłoszenia do rejestracji minie kilka miesięcy, więc wnioskodawca musi zawsze wiedzieć, na jakim etapie jest wniosek i co ma zrobić. Rozpisałam statusy i powiadomienia dla każdego etapu. Na każdą opłatę jest 30 dni, z przypomnieniem 3 dni i 24 godziny przed terminem. Wybierz etap.',
    stRules: [[20, '30 dni na opłatę'], [40, 'do 90 dni na decyzję'], [80, '60 dni publikacji']],
    notifs: 'Powiadomienia', stNow: 'Możliwe statusy', ago: ['teraz', '2 dni temu', 'tydzień temu'],
    ccL: 'Unieważnienie',
    ipL: 'Wyszukiwarka',
    ipT: 'Wyszukiwarka własności intelektualnej',
    ipX: 'Zanim ktoś zgłosi znak, sprawdza, czy podobny już nie istnieje. Wyszukiwarka obejmuje znaki, patenty, prawa autorskie, wzory, odmiany roślin, topografie układów scalonych i decyzje komisji.',
    scL: 'Zakres',
    scT: 'Cały projekt w liczbach',
    scX: 'Rejestracja znaku to tylko część projektu SAIP, przy którym współpracowałam z Crafton. Lista z przekazania projektu: procesy platformy i strony urzędu, zaprojektowane w UX albo w UX i UI.',
    scTabs: ['Platforma', 'Strona internetowa'],
    scNote: 'Strona była projektowana w wersji desktop i mobile.',
    ux: 'UX', uxui: 'UX i UI',
    next: 'Następny projekt',
  },
  en: {
    lead: 'Trademark registration in the portal of the Saudi Authority for Intellectual Property (SAIP). I designed the application form: from the terms, through the mark details and the priority claim, to the payment confirmation.',
    meta: [['Client', 'SAIP'], ['In collaboration with', 'Crafton'], ['Year', '2024'], ['Role', 'UX designer'], ['Platform', 'Web portal']],
    flowL: 'Process',
    flowT: 'Six steps instead of one long form',
    flowX: 'The application is split into six steps that stay visible on the left. Finished steps get a tick and the current one shows its sub-steps, so you always know where you are and how much is left.',
    steps: ['Applicant information', 'Mark information', 'Priority', 'NICE classification', 'Revision', 'Payment'],
    tourL: 'Screens',
    tourT: 'Walk through the application',
    tourX: 'Pick a screen and click the numbers to see the design decisions.',
    tabs: ['Terms', 'Mark information', 'Priority', 'Confirmation'],
    notes: [
      ['A table of contents beside the text. Long terms can be read point by point instead of scrolled.', 'Search, download, print. People come back to a legal document, so it has to travel.', 'Consent is its own field with plain wording: what you accept and what happens to your data.', 'Two clear decisions, Refuse and Accept, instead of a single Next.'],
      ['The steps stay visible at the side. Finished ones get a tick.', 'Help with the form always sits in the same place on every step.', 'A character counter on the description. You see the limit before sending, not in an error.', 'The upload field says up front which format and size are accepted.'],
      ['First one simple question: yes or no. The other fields depend on the answer.', 'Date and country only appear when someone claims priority.', 'The current step opens into sub-steps, so a longer stage has its own map too.', 'Back and Next always in the same place under the form.'],
      ['The confirmation carries the application number people will need when contacting the authority.', 'Two next steps: back to the homepage, or download the invoice.'],
    ],
    note: 'Note',
    rolesL: 'Roles',
    rolesT: 'One application, many roles',
    rolesX: 'The application doesn’t end at payment. I also designed what happens next: who reviews it, where it goes and how it comes back to the applicant. Pick a role.',
    flowT2: 'Where the application goes',
    stL: 'Statuses',
    stT: 'Statuses and notifications along the whole way',
    stX: 'Registration takes months, so the applicant must always know which stage the application is at and what to do next. I mapped statuses and notifications for every stage. Each payment has 30 days, with reminders 3 days and 24 hours before the deadline. Pick a stage.',
    stRules: [[20, '30 days to pay'], [40, 'up to 90 days to decide'], [80, '60 days of publication']],
    notifs: 'Notifications', stNow: 'Possible statuses', ago: ['now', '2 days ago', 'a week ago'],
    ccL: 'Cancellation',
    ipL: 'Search',
    ipT: 'Intellectual property search',
    ipX: 'Before filing a mark, people check whether a similar one already exists. The search covers trademarks, patents, copyrights, designs, plants, integrated circuits and committee decisions.',
    scL: 'Scope',
    scT: 'The whole project in numbers',
    scX: 'Trademark registration is only part of the SAIP project, which I worked on in collaboration with Crafton. From the project handover list: platform flows and the authority’s website, designed in UX or in UX and UI.',
    scTabs: ['Platform', 'Website'],
    scNote: 'The website was designed for desktop and mobile.',
    ux: 'UX', uxui: 'UX and UI',
    next: 'Next project',
  },
};

export function saipPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/work/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const browser = (n, cls = '', c = false) => `<span class="sp-br ${cls}"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="${c ? `/assets/img/cases/saip/${n}.webp` : img(n)}" alt="" loading="lazy" decoding="async"></span>`;

  const CHK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const hero = `
  <header class="cs-hero sa-hero">
    <div class="cs-hero-text">
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <span class="cs-word" aria-hidden="true">SAIP</span>
    <div class="gh-stage" aria-hidden="true" data-throw-area>
      <span class="gh-scr a" data-throw>${browser('saip-mark-info')}</span>
      <span class="gh-scr b" data-throw>${browser('saip-confirmation')}</span>
      <span class="gh-card sa-steps" data-throw data-advance><span class="h">Mark Registration</span><ol>${L.steps.map((x, i) => `<li class="${i < 2 ? 'done' : i === 2 ? 'cur' : ''}"><i>${CHK}<b>${i + 1}</b></i>${esc(x)}</li>`).join('')}</ol></span>
    </div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const flow = sec(L.flowL, `
    <h3 class="cs-h3" data-reveal>${esc(L.flowT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.flowX)}</p>
    <ol class="sp-steps">${L.steps.map((s, i) => `<li data-reveal style="--d:${i * 70}ms"><span>${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`);

  const tour = sec(L.tourL, `
    <h3 class="cs-h3" data-reveal>${esc(L.tourT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.tourX)}</p>
    <div class="sp-tour" data-sp>
      <div class="sp-tabs" role="tablist">${L.tabs.map((t, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-s="${i}">${esc(t)}</button>`).join('')}</div>
      ${SCREENS.map((n, i) => `<div class="sp-panel" data-p="${i}"${i ? ' hidden' : ''}>
        <div class="sp-frame">${browser(n)}${SPOTS[i].map(([x, y], j) => `<button type="button" class="sp-dot" style="left:${x}%;top:${y}%" data-n="${j}" aria-expanded="${j === 0}" aria-label="${esc(L.note)} ${j + 1}">${j + 1}</button>`).join('')}</div>
        <ol class="sp-notes">${L.notes[i].map((t, j) => `<li data-n="${j}"${j === 0 ? ' class="on"' : ''}><span>${j + 1}</span>${esc(t)}</li>`).join('')}</ol>
      </div>`).join('')}
    </div>`);

  const R = ROLES[lang], F = FLOW[lang];
  const roles = sec(L.rolesL, `
    <h3 class="cs-h3" data-reveal>${esc(L.rolesT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.rolesX)}</p>
    <div class="sr" data-sr>
      <div class="sp-tabs" role="tablist">${R.map(([n], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-r="${i}">${esc(n)}</button>`).join('')}</div>
      ${R.map(([n, d, shots], i) => `<div class="sr-p" data-rp="${i}"${i ? ' hidden' : ''}>
        <p class="sr-d">${esc(d)}</p>
        <div class="sr-shots">${shots.map(([f, c]) => `<figure>${browser(f, '', true)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
      </div>`).join('')}
    </div>
    <h3 class="cs-h3 vm-mlh" data-reveal>${esc(L.flowT2)}</h3>
    <div class="sf" data-reveal>
      <div class="sf-row"><span class="sf-n r0">${esc(F.nodes[0])}</span><i></i><span class="sf-n">${esc(F.nodes[1])}</span><i></i><span class="sf-n r3 hub">${esc(F.nodes[2])}</span></div>
      <p class="sf-admin r2">${esc(F.admin)}</p>
      <div class="sf-out">${F.nodes.slice(3).map((n, i) => `<span class="sf-n o${i}">${esc(n)}</span>`).join('')}</div>
      <p class="sf-back">↺ ${esc(F.back)}</p>
    </div>`);
  const S = STAGES[lang], C = CC[lang];
  const status = sec(L.stL, `
    <h3 class="cs-h3" data-reveal>${esc(L.stT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.stX)}</p>
    <div class="st2" data-st style="--p:0">
      <div class="st2-line" aria-hidden="true"><i></i></div>
      ${L.stRules.map(([pos, t]) => `<span class="st2-ann" style="left:${pos}%">${esc(t)}</span>`).join('')}
      <ol class="st2-nodes" role="tablist">${S.map(([n, d], i) => `<li><button type="button" role="tab" aria-selected="${i === 0}" data-g="${i}"><span class="st2-dot">${i + 1}</span><b>${esc(n)}</b><small>${esc(d)}</small></button></li>`).join('')}</ol>
      <div class="st2-card">
        <div class="st2-bar"><span class="st2-logo" aria-hidden="true"></span><b>${esc(L.notifs)}</b><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3a4 4 0 0 0-4 4v3l-1.5 2.5h11L14 10V7a4 4 0 0 0-4-4zM8.5 15a1.5 1.5 0 0 0 3 0"/></svg></div>
        ${S.map(([, , chips, notes], i) => `<div class="st2-p" data-gp="${i}"${i ? ' hidden' : ''}>
          <div class="st2-st"><p>${esc(L.stNow)}</p>${chips.map(([k, t], j) => `<span class="st2-c ${k}" style="--d:${j * 70}ms"><i></i>${esc(t)}</span>`).join('')}</div>
          <ul class="st2-n">${notes.map((t, j) => `<li style="--d:${120 + j * 90}ms"><span class="st2-ic ${chips[Math.min(j, chips.length - 1)][0]}" aria-hidden="true"></span><div><p lang="en">${esc(t)}</p><small>${esc(L.ago[j])}</small></div></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </div>`);
  const cc = sec(L.ccL, `
    <h3 class="cs-h3" data-reveal>${esc(C.title)}</h3>
    <p class="cs-text" data-reveal>${esc(C.text)}</p>
    <div class="sf" data-reveal><div class="sf-row">${C.nodes.map((n, i) => `${i ? '<i></i>' : ''}<span class="sf-n${i === 3 ? ' hub' : ''}">${esc(n)}</span>`).join('')}</div><p class="sf-back">↺ ${esc(C.back)}</p></div>
    <div class="sr-shots cc-shots">${C.shots.map(([f, c]) => `<figure data-reveal>${browser(f, '', true)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`);

  const ips = sec(L.ipL, `
    <h3 class="cs-h3" data-reveal>${esc(L.ipT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.ipX)}</p>
    <div class="sr-shots ip-shots">${IPS[lang].map(([f, c]) => `<figure data-reveal>${browser(f, '', true)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`);
  const cat = (c) => (lang === 'pl' && CAT.pl[c]) || c;
  const count = (g) => Object.values(g).reduce((a, x) => a + x.length, 0);
  const scope = sec(L.scL, `
    <h3 class="cs-h3" data-reveal>${esc(L.scT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.scX)}</p>
    <div class="sc" data-sc>
      <div class="sc-tabs" role="tablist">${['platform', 'web'].map((k, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-k="${k}"><b>${count(SCOPE[k])}</b><span>${esc(L.scTabs[i])}</span></button>`).join('')}</div>
      ${['platform', 'web'].map((k, i) => `<div class="sc-p" data-kp="${k}"${i ? ' hidden' : ''}>
        ${k === 'web' ? `<p class="sc-note">${esc(L.scNote)}</p>` : ''}
        <div class="sc-grid">${Object.entries(SCOPE[k]).map(([c, items]) => `<div class="sc-g"><h4>${esc(cat(c))} <small>${items.length}</small></h4><ul>${items.map(([n, st]) => `<li class="${st}" title="${esc(st === 'ux' ? L.ux : L.uxui)}">${esc(n)}</li>`).join('')}</ul></div>`).join('')}</div>
      </div>`).join('')}
      <p class="sc-legend"><span class="uxui">${esc(L.uxui)}</span><span class="ux">${esc(L.ux)}</span></p>
    </div>`);

  return `
<article class="case saip" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${flow}${tour}${roles}${status}${ips}${cc}${scope}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
