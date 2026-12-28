import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

// Zachmurzenie case study. Opens on a loader that flips through the cloud sketches from the symbol
// process and lands on the three logo clouds; the clouds are neon and clickable; research charts are
// rebuilt from the PDF data in the site's own components; campaign photos come from the project PDF.

const CLOUDS = ['agresja', 'zmiennosc', 'apatia'].map((n) => {
  const svg = readFileSync(new URL(`../../site/assets/img/zach/${n}.svg`, import.meta.url), 'utf8');
  return { n, vb: svg.match(/viewBox="([^"]+)"/)[1], d: svg.match(/ d="([^"]+)"/)[1] };
});
const cloudSvg = (c) => { const h = +c.vb.split(' ')[3]; return `<svg viewBox="${c.vb}" overflow="visible" aria-hidden="true"><path class="tube" fill-rule="evenodd" stroke-width="${(h * 0.022).toFixed(1)}" stroke-linejoin="round" d="${c.d}"/></svg>`; };

// AS IS vs TO BE, read off the radar on page 6 of the project PDF (scale 0–10)
const AXES = [['użyteczny', 'useful', 8, 8], ['unikalny', 'unique', 6, 4], ['dyskretny', 'discreet', 4, 8], ['ogólnodostępny', 'widely available', 8, 2], ['autentyczny', 'authentic', 4, 10], ['niestygmatyzujący', 'non-stigmatising', 6, 10]];

// words people associated with each mood in the qualitative survey (page 17)
const WORDS = {
  pl: {
    agresja: ['gniew', 'irytacja', 'napięcie', 'panika', 'strach', 'frustracja', 'furia', 'szał', 'stres', 'natłok myśli', 'chaos', 'impulsywność'],
    zmiennosc: ['niestabilność', 'chwiejność', 'huśtawka', 'karuzela', 'kapryśność', 'niepewność', 'rozterka', 'wahanie', 'ulotność', 'drżenie', 'zawieszenie', 'szarpanina'],
    apatia: ['pustka', 'zobojętnienie', 'letarg', 'zmęczenie', 'odrętwienie', 'niemoc', 'zastój', 'bezruch', 'tęsknota', 'przygnębienie', 'melancholia', 'smutek'],
  },
  en: {
    agresja: ['anger', 'irritation', 'tension', 'panic', 'fear', 'frustration', 'fury', 'frenzy', 'stress', 'racing thoughts', 'chaos', 'impulsiveness'],
    zmiennosc: ['instability', 'wavering', 'seesaw', 'carousel', 'fickleness', 'uncertainty', 'dilemma', 'hesitation', 'fleetingness', 'trembling', 'suspension', 'tugging'],
    apatia: ['emptiness', 'indifference', 'lethargy', 'tiredness', 'numbness', 'helplessness', 'standstill', 'stillness', 'longing', 'gloom', 'melancholy', 'sadness'],
  },
};


const SURVEY = {
  pl: {
    label: 'Wyniki ankiety',
    qs: [
      ['Uczucia', '„Rozmowa z osobą z zaburzeniem afektywnym sprawia, że czuję…”', [['empatię, chęć wsparcia', 39.1], ['stres, niepokój', 19.6], ['ciekawość', 10.9], ['smutek, żal', 8.7], ['bezradność', 8.7], ['niechęć', 4.3], ['ostrożność', 4.3], ['zaskoczenie', 2.2], ['strach', 2.2]]],
      ['Kolor manii', 'Jaki kolor mają uczucia: nadpobudliwość, aktywność, ekscytacja, impulsywność, irytacja?', [['czerwony', 50.1, '#E53935'], ['pomarańczowy', 17.4, '#FF9147'], ['żółty', 15.2, '#FFD84D'], ['zielony', 8.7, '#9BDB7A'], ['fioletowy', 4.3, '#B07BF2'], ['różowy', 4.3, '#F76DC4']]],
      ['Kolor depresji', 'Jaki kolor mają uczucia: przygnębienie, zmęczenie, obojętność, lęk, rezygnacja, wina, smutek, apatia?', [['czarny', 39.1, '#000000'], ['ciemnoszary', 19.6, '#555555'], ['brązowy', 10.9, '#8B6A45'], ['czerwony', 8.7, '#E53935'], ['fioletowy', 8.7, '#B07BF2'], ['niebieski', 4.3, '#3A57D6'], ['grafitowy', 4.3, '#9A9A9A']]],
      ['Zmienność', 'Z czym kojarzy Ci się zmienność?', [['pogoda', 55.5], ['emocje', 26.7], ['działania', 11.1], ['inne', 6.7]]],
      ['Kształt', 'Jakie kształty kojarzą Ci się ze zmiennością?', [['nieregularne, obłe', 47.9], ['wielokąty, ostre', 39.6], ['koło', 12.5]]],
    ],
    vpc: [['Potrzeby', ['wsparcie emocjonalne i zrozumienie', 'rozmowa z kimś zaufanym', 'podzielenie się doświadczeniem', 'rozmowa z kimś w podobnej sytuacji']], ['Bóle', ['strach przed złą interpretacją', 'strach przed etykietą', 'obawa o pogorszenie relacji', 'brak wiedzy, jak zacząć rozmowę']], ['Zyski', ['poczucie zrozumienia i wsparcia', 'rada od kogoś doświadczonego', 'kontakt z osobami z podobnym problemem', 'oswojenie tematu zaburzeń']]],
    evalN: [['1055', 'wyświetleń filmu przy celu 250 w miesiąc'], ['80', 'polubień i 7 komentarzy w dwa dni'], ['25+', 'osobistych opinii przy celu 20'], ['100%', 'pozytywnych reakcji przy celu 80%']],
  },
  en: {
    label: 'Survey results',
    qs: [
      ['Feelings', '“Talking to a person with an affective disorder makes me feel…”', [['empathy, wish to support', 39.1], ['stress, anxiety', 19.6], ['curiosity', 10.9], ['sadness, grief', 8.7], ['helplessness', 8.7], ['aversion', 4.3], ['caution', 4.3], ['surprise', 2.2], ['fear', 2.2]]],
      ['Colour of mania', 'What colour are the feelings: hyperactivity, activity, excitement, impulsiveness, irritation?', [['red', 50.1, '#E53935'], ['orange', 17.4, '#FF9147'], ['yellow', 15.2, '#FFD84D'], ['green', 8.7, '#9BDB7A'], ['purple', 4.3, '#B07BF2'], ['pink', 4.3, '#F76DC4']]],
      ['Colour of depression', 'What colour are the feelings: depression, fatigue, indifference, anxiety, resignation, guilt, sadness, apathy?', [['black', 39.1, '#000000'], ['dark grey', 19.6, '#555555'], ['brown', 10.9, '#8B6A45'], ['red', 8.7, '#E53935'], ['purple', 8.7, '#B07BF2'], ['blue', 4.3, '#3A57D6'], ['graphite', 4.3, '#9A9A9A']]],
      ['Variability', 'What do you associate with variability?', [['weather', 55.5], ['emotions', 26.7], ['actions', 11.1], ['other', 6.7]]],
      ['Shape', 'What shapes do you associate with variation?', [['irregular, rounded', 47.9], ['polygons, sharp', 39.6], ['circle', 12.5]]],
    ],
    vpc: [['Needs', ['emotional support and understanding', 'talking to someone you trust', 'sharing your experience', 'talking to someone in a similar situation']], ['Pains', ['fear of being misread', 'fear of being labelled', 'fear of damaging relationships', 'not knowing how to start the conversation']], ['Gains', ['a sense of being understood and supported', 'advice from someone experienced', 'contact with people facing the same', 'getting used to talking about disorders']]],
    evalN: [['1055', 'film views against a goal of 250 in a month'], ['80', 'likes and 7 comments in two days'], ['25+', 'personal responses against a goal of 20'], ['100%', 'positive reactions against a goal of 80%']],
  },
};

const T = {
  pl: {
    cta: 'Wznieś się ponad swoje chmury', scroll: 'Przewiń w dół', skip: 'Pomiń',
    kicker: 'Service design, 2020/21', title: 'Projekt Zachmurzenie', names: { agresja: 'Agresja', zmiennosc: 'Zmienność', apatia: 'Apatia' },
    pick: 'Kliknij chmurę', pickHint: 'Każda chmura to inny nastrój. Słowa wokół niej to skojarzenia z ankiety.',
    about: 'O projekcie',
    lead: 'Projekt Zachmurzenie odpowiada na potrzeby osób zmagających się z zaburzeniami afektywnymi. Ma zmniejszać stygmatyzację, zachęcać do otwartej rozmowy i budować świadomość zdrowia psychicznego. Razem z kampanią ma zacząć rozmowę i stworzyć miejsce, w którym każdy może poczuć się akceptowany i wspierany.',
    meta: [['Metodologia', 'Design Thinking'], ['Rola', 'Service Designer, UX Researcher, Graphic Designer'], ['Zakres', 'Research, rozwiązanie, plan wdrożenia, grafika, druk, nagrania'], ['Rok', '2020/21']],
    road: 'Roadmapa projektu',
    phases: [
      ['Empatia', ['Desk research i obserwacja', 'Obszar, problem, cele i grupa docelowa', 'Wywiady pogłębione', 'Ankieta', 'Insighty']],
      ['Definiowanie', ['Wnioski i potrzeby', 'Value Proposition Canvas i priorytety', 'Definicja środowiska i kontekstu']],
      ['Ideacja', ['Rozwiązanie', 'Desk research istniejących symboli', 'Mapy percepcji symboli', 'Kontekst działania symbolu']],
      ['Prototyp', ['Ankieta mieszana', 'Wizualizacja i wnioski z badania', 'Projekt symbolu i prototypowanie']],
      ['Wdrożenie', ['Plan komunikacji i materiały', 'Wdrożenie i promocja', 'Monitoring i ewaluacja']],
    ],
    empathy: 'Empatia',
    deskT: 'Desk research i obserwacja', desk: 'Zanim zaczęłam badania, zmapowałam, gdzie pojawia się stygmatyzacja i kogo dotyczy.',
    mapTitle: 'Obszar badań, grupa docelowa i interesariusze', mapCenter: 'Osoby z zaburzeniami afektywnymi i ich bliscy',
    stake: [['Najbliżsi', 'Partner, rodzice i rodzeństwo, przyjaciele'], ['Wsparcie medyczne', 'Lekarze, terapeuci, psycholodzy'], ['Szkoła', 'Nauczyciele, koledzy, pedagog'], ['Instytucje publiczne', 'Urzędy, transport publiczny'], ['Praca', 'Pracodawcy, współpracownicy'], ['Społeczeństwo', 'Sąsiedzi, grupy społeczne, obcy']],
    interviewT: 'Wywiady pogłębione', interview: 'Żeby to sprawdzić, przeprowadziłam wywiady pogłębione. Przy projekcie o rozpoczynaniu rozmowy to najlepsze narzędzie, żeby zrozumieć perspektywę i potrzeby ludzi. Jedna z trzech części wywiadu opierała się na inspiracjach wizualnych, które zebrałam wcześniej.',
    insightsT: 'Insighty', insights: 'Wnioski z wywiadów pokazały, na czym skupić się przy tworzeniu bezpiecznego środowiska. Te słowa wracały najczęściej:',
    conclusions: ['zaufanie', 'bezpieczeństwo', 'wsparcie', 'zrozumienie', 'doświadczenie', 'brak oceniania', 'swoboda'],
    throwHint: 'Wnioski można rzucać.',
    define: 'Definiowanie',
    needsT: 'Wnioski i potrzeby', needs: 'Na podstawie wywiadów określiłam główne potrzeby odbiorców. Odpowiedzią miało być bezpieczne środowisko, w którym nikt nie ocenia.',
    vpcT: 'Value Proposition Canvas i priorytety', vpc: 'Najważniejsze okazały się zrozumienie i wsparcie, bo budują zaufanie i pomagają się otworzyć. Równie ważna jest rada kogoś bardziej doświadczonego, zwłaszcza na początku, kiedy dominują lęk i zagubienie. Największą barierą jest strach przed złym odbiorem: nie wiadomo, jak druga osoba zareaguje.',
    envT: 'Definicja środowiska', env: 'Bezpieczne środowisko musi być rozpoznawalne i niestygmatyzujące. Dlatego poszerzyłam grupę o wszystkie osoby otwarte na rozmowę o zaburzeniach afektywnych. Dzięki temu znak nie oznacza, że ktoś choruje.',
    ideate: 'Ideacja',
    solT: 'Rozwiązanie: symbol', sol: 'Żeby łatwo rozpoznać bezpieczne osoby, zaproponowałam narzędzie, czyli symbol. Szeroka grupa odbiorców sprawia, że symbol nie stygmatyzuje, a jednocześnie pokazuje, kto jest gotowy rozmawiać.',
    symT: 'Istniejące symbole i mapy percepcji', sym: 'Przejrzałam symbole związane z zaburzeniami afektywnymi oraz logotypy grup i inicjatyw społecznych. Na mapach percepcji sprawdziłam, jak są odbierane, żeby dobrze umieścić nowy znak wśród istniejących skojarzeń.',
    ctxT: 'Kontekst działania symbolu: as is i to be', ctx: 'Matryca pokazała różnicę między tym, jak symbole działają dziś, a tym, jak ma działać mój. Nowy znak ma być przede wszystkim autentyczny, niestygmatyzujący i dyskretny.',
    asis: 'As is', tobe: 'To be',
    proto: 'Prototyp',
    surveyT: 'Ankieta mieszana', survey: 'W fazie projektowania symbolu przeprowadziłam anonimową, mieszaną ankietę o skojarzeniach z symbolami i zaburzeniami afektywnymi.',
    stats: [['46', 'osób wzięło udział w ankiecie'], ['>50%', 'badanych zmaga się z zaburzeniami nastroju'], ['78,3%', 'ma w bliskim otoczeniu osobę z takimi zaburzeniami']],
    assocT: 'Wnioski z badania', assoc: 'Negatywne uczucia (smutek, lęk, obojętność) badani łączyli z zimnymi kolorami, a pozytywne i maniakalne z ciepłymi. Ponad połowa łączyła zmienność z pogodą: wiatrem, falami, porami roku. Prawie połowa wskazała kształty obłe, faliste i nieregularne. Chmura jest obła, kojarzy się z miękkością i z pogodą, czyli ze zmiennością i przemianą emocji.',
    eq: ['pogoda', 'obłe kształty', 'chmura'],
    designT: 'Projekt symbolu', design: 'Pierwsze wersje oparłam na symetrii i geometrii, a potem rysowałam na nich odręczne szkice. Wybrałam trzy chmury: dwa przeciwne bieguny, depresyjny i maniakalny, oraz środkową, czyli zmienność.',
    process: 'Szkice z procesu. Najedź, żeby je podświetlić.', result: 'Co wyszło: trzy chmury', resultText: 'Nazwy apatia, agresja i zmienność krótko i jasno opisują trzy stany emocjonalne, które często towarzyszą zaburzeniom afektywnym. Postawione obok siebie podkreślają, że emocje się zmieniają i przechodzą z jednego stanu w drugi. Zrozumienie tego jest ważne dla akceptacji osób, które ich doświadczają.',
    impl: 'Wdrożenie',
    commsT: 'Plan komunikacji i materiały', comms: 'Wdrożyłam projekt dwutorowo. Analogowo: patterny i nadruki na koszulkach, które sama robiłam sitodrukiem, żeby każda była inna. Cyfrowo: kampania, która dociera szerzej i pozwala mierzyć efekty. Zaczęła się krótkim filmem i sesją zdjęciową z osobami doświadczającymi zaburzeń nastroju. Zaraz po nagraniu każda osoba szła na zdjęcia, żeby uchwycić zmienne stany.',
    promoT: 'Wdrożenie i promocja', promo: 'Kampania na Instagramie @projektzachmurzenie miała budować świadomość, zaczynać rozmowę i dawać wsparcie. Pokazywałam proces w relacjach i publikowałam regularnie, żeby budować społeczność, która zachęca innych do otwartości i szukania pomocy.',
    filtersT: 'Filtry na Instagramie', filters: 'Trzy filtry, po jednym na nastrój. Chmura świeci nad głową w kolorze emocji.',
    evalT: 'Monitoring i ewaluacja', evalx: 'Przed założeniem konta ustaliłam mierzalne cele i śledziłam je przez całą kampanię. Projekt je osiągnął, a nawet przekroczył moje oczekiwania. Odzew społeczności był bardzo pozytywny i pełen emocji.',
    summary: 'Podsumowanie', sum: 'Dzięki badaniom, wywiadom, analizie i wdrożeniu powstało rozwiązanie, które spełniło założone cele i wywołało silne emocje oraz pozytywny odzew. Projekt pokazał, jak ważne jest otwarte i wspierające środowisko w rozmowie o zdrowiu psychicznym.',
    note: 'Projekt Zachmurzenie to wyróżniony projekt dyplomowy, zrealizowany na studiach licencjackich w School of Form pod opieką Henryka Stawickiego i Jana Zamojskiego.',
    next: 'Następny projekt',
  },
  en: {
    cta: 'Rise above your clouds', scroll: 'Scroll down', skip: 'Skip',
    kicker: 'Service design, 2020/21', title: 'Projekt Zachmurzenie', names: { agresja: 'Aggression', zmiennosc: 'Volatility', apatia: 'Apathy' },
    pick: 'Click a cloud', pickHint: 'Each cloud is a different mood. The words around it are associations from the survey.',
    about: 'About project',
    lead: 'Projekt Zachmurzenie responds to the growing needs of people struggling with affective disorders. It aims to reduce stigma, encourage open communication and build awareness of mental health. Together with the campaign it is meant to start a conversation and create an environment where everyone can feel accepted and supported.',
    meta: [['Methodology', 'Design Thinking'], ['Role', 'Service Designer, UX Researcher, Graphic Designer'], ['Scope', 'Research, solution, implementation plan, graphics, print, recording'], ['Year', '2020/21']],
    road: 'Project roadmap',
    phases: [
      ['Empathy', ['Desk research and observation', 'Area, problem, goals and target group', 'In-depth interviews', 'Survey', 'Insights']],
      ['Define', ['Conclusions and needs', 'Value Proposition Canvas and prioritisation', 'Defining the environment and context']],
      ['Ideate', ['Design solution', 'Desk research on existing symbols', 'Perceptual maps of symbols', 'Context of the symbol']],
      ['Prototype', ['Mixed survey', 'Visualisation and conclusions of the study', 'Symbol design and prototyping']],
      ['Implement', ['Communication plan and materials', 'Implementation and promotion', 'Monitoring and evaluation']],
    ],
    empathy: 'Empathy',
    deskT: 'Desk research and observation', desk: 'Before the research I mapped where the stigma exists and who it affects.',
    mapTitle: 'Research area, target group and stakeholders', mapCenter: 'People with affective disorders and their loved ones',
    stake: [['The closest people', 'Partner, parents and siblings, friends'], ['Medical support', 'Doctors, therapists, psychologists'], ['School', 'Teachers, classmates, pedagogue'], ['Public institutions', 'Government offices, public transport'], ['Work', 'Employers, co-workers'], ['Society', 'Neighbours, social groups, strangers']],
    interviewT: 'In-depth interviews', interview: 'To verify this I ran in-depth interviews. For a project about starting a conversation they are the best way to understand people’s perspective and needs. One of the three parts of the interview was based on visual inspiration I had collected earlier.',
    insightsT: 'Insights', insights: 'The interviews showed what to focus on when creating a safe environment. These words came back most often:',
    conclusions: ['trust', 'safety', 'support', 'understanding', 'experience', 'no judgement', 'ease'],
    throwHint: 'You can throw the findings.',
    define: 'Define',
    needsT: 'Conclusions and needs', needs: 'From the interviews I outlined the main needs of the audience. The answer was meant to be a safe environment where nobody judges.',
    vpcT: 'Value Proposition Canvas and prioritisation', vpc: 'Understanding and support came out on top, because they build trust and help people open up. Advice from someone more experienced matters just as much, especially at the start, when anxiety and confusion dominate. The biggest barrier is the fear of being misread: you cannot predict how the other person will react.',
    envT: 'Defining the environment', env: 'A safe environment has to be recognisable and non-stigmatising. So I widened the group to everyone open to talking about affective disorders. That way the sign does not mean that someone is ill.',
    ideate: 'Ideate',
    solT: 'Design solution: a symbol', sol: 'To make safe people easy to recognise, I proposed a tool: a symbol. A broad audience keeps the symbol from stigmatising anyone, while it still shows who is ready to talk.',
    symT: 'Existing symbols and perceptual maps', sym: 'I reviewed symbols linked to affective disorders, plus logos of groups and community initiatives. Perceptual maps showed how they are perceived, so the new sign could find its place among existing associations.',
    ctxT: 'Context of the symbol: as is and to be', ctx: 'The matrix showed the gap between how symbols work today and how mine should work. The new sign has to be authentic, non-stigmatising and discreet above all.',
    asis: 'As is', tobe: 'To be',
    proto: 'Prototype',
    surveyT: 'Mixed survey', survey: 'While designing the symbol I ran an anonymous mixed survey about associations with symbols and affective disorders.',
    stats: [['46', 'people took part in the survey'], ['>50%', 'of respondents struggle with mood disorders'], ['78.3%', 'have someone close who experiences them']],
    assocT: 'Conclusions of the study', assoc: 'Respondents linked negative feelings (sadness, anxiety, indifference) with cold colours, and positive and manic ones with warm colours. More than half connected volatility with weather: wind, waves, seasons. Almost half chose rounded, wavy and irregular shapes. A cloud is rounded, feels soft and belongs to the weather, which stands for change and emotional transformation.',
    eq: ['weather', 'soft shapes', 'cloud'],
    designT: 'Symbol design', design: 'The first versions were based on symmetry and geometry, and I drew hand sketches on top of them. I chose three clouds: two opposite poles, depressive and manic, and a middle one for volatility.',
    process: 'Sketches from the process. Hover to light them up.', result: 'The result: three clouds', resultText: 'The names apathy, aggression and volatility convey, briefly and clearly, three emotional states that often come with affective disorders. Placed side by side, the clouds stress that emotions change and move from one state to another, which matters for understanding and accepting the people who experience them.',
    impl: 'Implement',
    commsT: 'Communication plan and materials', comms: 'I implemented the project in two ways. Analogue: patterns and prints on T-shirts that I screen printed by hand, so each one is unique. Digital: a campaign that reaches further and lets me measure the effect. It started with a short film and a photo shoot with people experiencing mood disorders. Right after recording, each person went to the shoot, to capture changing states.',
    promoT: 'Implementation and promotion', promo: 'The Instagram campaign @projektzachmurzenie was meant to build awareness, start the conversation and give support. I showed the process in stories and posted regularly to build a community that encourages others to open up and seek help.',
    filtersT: 'Instagram filters', filters: 'Three filters, one per mood. A cloud glows above your head in the colour of the emotion.',
    evalT: 'Monitoring and evaluation', evalx: 'Before creating the account I set measurable goals and tracked them through the whole campaign. The project met them and even exceeded my expectations. The community’s response was very positive and full of emotion.',
    summary: 'Summary', sum: 'Research, interviews, analysis and implementation led to a solution that met its goals and drew strong emotions and positive feedback. The project showed how much an open, supportive environment matters in conversations about mental health.',
    note: 'Projekt Zachmurzenie is a distinguished diploma project, completed as a bachelor’s degree at School of Form under the mentorship of Henryk Stawicki and Jan Zamojski.',
    next: 'Next project',
  },
};

export function zachPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/cases/zachmurzenie/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const sketches = Array.from({ length: 48 }, (_, i) => `/assets/img/cases/zachmurzenie/sk/s${String(i).padStart(2, '0')}.png`);

  const loader = `
  <div class="zl" id="zl" data-sketches='${JSON.stringify(sketches)}'>
    <div class="zl-stage"><img class="zl-sketch" alt=""><div class="zl-final">${CLOUDS.map((c) => `<span class="zc neon n-${c.n}">${cloudSvg(c)}</span>`).join('')}</div></div>
    <p class="zl-cta" aria-hidden="true">${esc(L.cta)}<span class="zl-scroll">${esc(L.scroll)}</span></p>
    <button type="button" class="zl-skip">${esc(L.skip)}</button>
  </div>`;

  const hero = `
  <header class="cs-hero zh">
    <div class="cs-hero-text"><p class="cs-kicker">${esc(L.kicker)}</p><h1 class="cs-title">${esc(L.title)}</h1></div>
    <span class="cs-word" aria-hidden="true" data-fit>Zachmurzenie</span>
    <div class="zh-stage">
      <div class="zh-clouds" role="group" aria-label="${esc(L.pick)}">
        ${CLOUDS.map((c, i) => `<button type="button" class="zh-cloud neon n-${c.n}" data-cloud="${c.n}" aria-pressed="${i === 1}">${cloudSvg(c)}<span class="zh-name">${esc(L.names[c.n])}</span></button>`).join('')}
      </div>
      <div class="zh-words" aria-live="polite">${CLOUDS.map((c) => `<div class="zh-set" data-set="${c.n}"${c.n === 'zmiennosc' ? '' : ' hidden'}>${WORDS[lang][c.n].map((w, i) => `<span class="zh-w" style="--i:${i}">${esc(w)}</span>`).join('')}</div>`).join('')}</div>
      <p class="zh-hint">${esc(L.pickHint)}</p>
    </div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;
  const open = (i, title) => `<section class="cs cs-wide" id="faza-${i}"><h2 class="cs-label">${esc(title)}</h2><div class="cs-body">`;
  const close = '</div></section>';
  const block = (t, txt, extra = '') => `<div class="zb"><h3 class="cs-h3" data-reveal>${esc(t)}</h3><p class="cs-text" data-reveal>${esc(txt)}</p>${extra}</div>`;

  const SV = SURVEY[lang];
  const pct = (n) => (lang === 'pl' ? String(n).replace('.', ',') : String(n)) + '%';
  const survey = `<div class="zsv" data-zsv>
    <div class="zsv-tabs" role="tablist" aria-label="${esc(SV.label)}">${SV.qs.map(([t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-q="${i}">${esc(t)}</button>`).join('')}</div>
    ${SV.qs.map(([, q, rows], i) => { const max = Math.max(...rows.map((r) => r[1])); return `<figure class="zsv-p${i === 0 ? ' on' : ''}" data-p="${i}"${i ? ' hidden' : ''}><figcaption>${esc(q)}</figcaption><ol>${rows.map(([l, v, c], j) => `<li style="--w:${(v / max * 100).toFixed(1)}%;--d:${j * 60}ms${c ? `;--c:${c}` : ''}"${!c && j === 0 ? ' class="top"' : ''}><span>${esc(l)}</span><i></i><b>${pct(v)}</b></li>`).join('')}</ol></figure>`; }).join('')}
  </div>`;
  const vpcBoard = `<div class="zvpc">${SV.vpc.map(([t, items], i) => `<div class="zvpc-c c${i}" data-reveal><h4>${esc(t)}</h4><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  const evalN = `<dl class="zst zev">${SV.evalN.map(([n, t]) => `<div class="zst-c" data-reveal><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`;

  const road = `
  <section class="cs cs-wide zroad"><h2 class="cs-label">${esc(L.road)}</h2><div class="cs-body">
    <ol class="zroad-l">${L.phases.map(([t, items], i) => `<li class="zroad-c" data-reveal><a href="#faza-${i}"><span class="zroad-cl neon n-${CLOUDS[[2, 1, 0, 1, 2][i]].n}">${cloudSvg(CLOUDS[[2, 1, 0, 1, 2][i]])}</span><b>${esc(t)}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></a></li>`).join('')}</ol>
  </div></section>`;

  const map = `<figure class="zmap" data-reveal><figcaption>${esc(L.mapTitle)}</figcaption><div class="zmap-g">${L.stake.map(([t, d], i) => `<div class="zmap-c${(i === 1 || i === 2 || i === 5) ? ' b' : ''} s${i}"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}<p class="zmap-m">${esc(L.mapCenter)}</p></div></figure>`;

  const R = 150, C = 190;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length; return [C + Math.cos(a) * R * v / 10, C + Math.sin(a) * R * v / 10]; };
  const poly = (k) => AXES.map((ax, i) => pt(i, ax[k]).map((n) => n.toFixed(1)).join(',')).join(' ');
  const radar = `
  <figure class="zr" data-radar>
    <svg viewBox="0 0 380 380" role="img" aria-label="${esc(L.ctxT)}">
      ${[2, 4, 6, 8, 10].map((v) => `<polygon class="zr-grid" points="${AXES.map((_, i) => pt(i, v).join(',')).join(' ')}"/>`).join('')}
      ${AXES.map((_, i) => `<line class="zr-axis" x1="${C}" y1="${C}" x2="${pt(i, 10)[0]}" y2="${pt(i, 10)[1]}"/>`).join('')}
      <polygon class="zr-p asis" points="${poly(2)}"/><polygon class="zr-p tobe" points="${poly(3)}"/>
      ${AXES.map((ax, i) => { const [x, y] = pt(i, 12.4); return `<text class="zr-l" x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="middle" dominant-baseline="middle">${esc(lang === 'pl' ? ax[0] : ax[1])}</text>`; }).join('')}
    </svg>
    <figcaption class="zr-key"><button type="button" class="zr-b asis" aria-pressed="true">${esc(L.asis)}</button><button type="button" class="zr-b tobe" aria-pressed="true">${esc(L.tobe)}</button></figcaption>
  </figure>`;

  const photos = ['photo-red1', 'photo-mix1', 'photo-blue1'];
  const phases = `
  ${open(0, L.empathy)}
    ${block(L.deskT, L.desk, map)}
    ${block(L.interviewT, L.interview)}
    ${block(L.insightsT, L.insights, `<div class="zq">${L.conclusions.map((w, i) => `<span class="zq-w" style="--i:${i}">${esc(w)}</span>`).join('')}</div>`)}
  ${close}
  ${open(1, L.define)}
    ${block(L.needsT, L.needs)}${block(L.vpcT, L.vpc, vpcBoard)}${block(L.envT, L.env)}
  ${close}
  ${open(2, L.ideate)}
    ${block(L.solT, L.sol)}${block(L.symT, L.sym)}
    ${block(L.ctxT, L.ctx, `<div class="zr-wrap">${radar}</div>`)}
  ${close}
  ${open(3, L.proto)}
    ${block(L.surveyT, L.survey, `<div class="zst">${L.stats.map(([n, t]) => `<div class="zst-c" data-reveal><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>${survey}`)}
    ${block(L.assocT, L.assoc, `<p class="ze" data-reveal><span>${esc(L.eq[0])}</span><i>+</i><span>${esc(L.eq[1])}</span><i>=</i><b>${esc(L.eq[2])}</b></p>`)}
    ${block(L.designT, L.design, `<div class="zs">${sketches.map((s, i) => `<img src="${s}" alt="" loading="lazy" decoding="async" style="--c:${['#FF1E3C', '#9B3BFF', '#2F6BFF'][i % 3]}">`).join('')}</div><p class="cs-hint">${esc(L.process)}</p><div class="zfin" data-fin aria-label="${esc(L.result)}"><div class="zfin-c">${CLOUDS.map((c) => `<figure class="neon n-${c.n}">${cloudSvg(c)}<figcaption><span>${esc(L.names[c.n])}</span></figcaption></figure>`).join('')}</div><p class="zfin-t" data-reveal>${esc(L.resultText)}</p></div>`)}
  ${close}
  ${open(4, L.impl)}
    ${block(L.commsT, L.comms, `<div class="zgrid">${photos.map((p) => `<img src="${img(p)}" alt="" loading="lazy" decoding="async">`).join('')}</div><div class="zgrid">${['screen', 'poster-tee', 'shirt'].map((f) => `<img src="${img(f)}" alt="" loading="lazy" decoding="async">`).join('')}</div>`)}
    ${block(L.promoT, L.promo, `<div class="zg"><img src="${img('ig-grid')}" alt="Instagram @projektzachmurzenie" loading="lazy" decoding="async"></div>`)}
    ${block(L.filtersT, L.filters, `<div class="zf">${['filter-red', 'filter-violet', 'filter-blue'].map((f) => `<span class="zf-ph"><img src="${img(f)}" alt="" loading="lazy" decoding="async"></span>`).join('')}</div>`)}
    ${block(L.evalT, L.evalx, evalN)}
  ${close}
  <section class="cs zsum"><h2 class="cs-label">${esc(L.summary)}</h2><div class="cs-body">
    <p class="cs-statement" data-reveal>${esc(L.sum)}</p><p class="zn-note">${esc(L.note)}</p>
  </div></section>`;

  return `
${loader}
<article class="case zach" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${road}${phases}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
