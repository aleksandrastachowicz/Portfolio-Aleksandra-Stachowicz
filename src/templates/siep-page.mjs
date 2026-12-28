import { esc } from '../i18n.mjs';

// Siepomaga: one case, three separate projects. A short intro with a map of the three,
// then one chapter per project: before and now, key screens, decisions, impact.
export function siepPage({ lang, project, c, next, nextHref }) {
  const L = c[lang];
  const U = L.ui;
  const img = (n) => `/assets/img/cases/${c.slug}/${n}.webp`;
  const tg = (k) => `<span class="cs-tag t-${k}">${esc(L.tags[k])}</span>`;
  const sec = (label, inner, cls = '') => `<section class="cs ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const sub = (label, inner) => `<div class="sp-sub"><h3 class="sp-subh">${esc(label)}</h3>${inner}</div>`;

  // hero pieces drawn in code, in the app's own green; screens shown whole, no device frames
  const H = lang === 'pl'
    ? { hint: 'Złap ekran albo kartę i rzuć. Kliknij paragon albo pełnomocnictwo.', rc: 'Paragon', todo: 'Do rozliczenia', done: 'Rozliczony', poaT: 'Udziel pełnomocnictwa', poaW: 'Halina Testowa', poaB: 'Udziel', poaD: 'Udzielone', ok: 'Wniosek zaakceptowany', id: 'Tożsamość potwierdzona' }
    : { hint: 'Grab a screen or a card and throw it. Click the receipt or the power of attorney.', rc: 'Receipt', todo: 'To settle', done: 'Settled', poaT: 'Grant power of attorney', poaW: 'Halina Testowa', poaB: 'Grant', poaD: 'Granted', ok: 'Application accepted', id: 'Identity confirmed' };
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const hero = `
  <header class="cs-hero sp-hero" data-throw-area>
    <div class="cs-hero-text" data-throw-keepout>
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
      <p class="gh-hint">${esc(H.hint)}</p>
    </div>
    <span class="cs-word" aria-hidden="true"${project.fit ? ' data-fit' : ''}>${esc(project.word[lang])}</span>
    <div class="gh-stage" aria-hidden="true">
      <span class="gh-scr a" data-throw><img src="${img('14')}" alt="" draggable="false" decoding="async"></span>
      <span class="gh-scr b" data-throw><img src="${img('t05')}" alt="" draggable="false" decoding="async"></span>
      <span class="sh-badge" data-throw>${CHECK}</span>
      <span class="gh-card sh-rc" data-throw data-tick><span class="h">${esc(H.rc)}</span><span class="ln"><i></i><i></i><i></i></span><span class="st"><em class="todo">${esc(H.todo)}</em><em class="done">${CHECK}${esc(H.done)}</em></span></span>
      <span class="gh-card sh-poa" data-throw data-tick><span class="h">${esc(H.poaT)}</span><span class="who"><b>HT</b>${esc(H.poaW)}</span><span class="btn"><em class="todo">${esc(H.poaB)}</em><em class="done">${CHECK}${esc(H.poaD)}</em></span></span>
      <span class="sh-pill" data-throw>${CHECK}${esc(H.ok)}</span>
      <span class="sh-pill id" data-throw>${CHECK}${esc(H.id)}</span>
    </div>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <p class="cs-note">${esc(L.note)}</p>
  </section>
  <nav class="sp-nav" aria-label="${esc(L.nav_title)}">
    <h2 class="sp-nav-h">${esc(L.nav_title)}</h2>
    <ul>${L.chapters.map((ch) => `<li><a href="#${ch.id}" class="t-${ch.tag}"><b>${esc(ch.title)}</b><span class="sp-nav-sub">${esc(ch.sub)}</span><span class="sp-nav-blurb">${esc(ch.blurb)}</span><small>${esc(U.shipped)} ${esc(ch.since)}</small></a></li>`).join('')}</ul>
  </nav>`;

  const team = sec(L.team.label, `<p class="cs-text" data-reveal>${esc(L.team.text)}</p>`);

  const steps = (ch) => `<ol class="sx-steps n${ch.steps.length}">${ch.steps.map(([n, label]) => `<li><span class="cs-steps-phone"><img src="${img(n)}" alt="" loading="lazy" decoding="async"></span><span class="cs-steps-label">${esc(label)}</span></li>`).join('')}</ol>`;
  const decisions = (ch) => `<ul class="sp-dec">${ch.decisions.map(([h, p]) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ul>`;
  const stats = (ch) => `<dl class="sp-stats">${ch.stats.map(([num, suf, label]) => `<div><dt>${esc(num)}${suf === '%' ? '%' : suf ? `<small>${esc(suf)}</small>` : ''}</dt><dd>${esc(label)}</dd></div>`).join('')}</dl>`;
  const timeline = (ch) => `<ol class="sp-time">${ch.timeline.map(([d, t]) => `<li><b>${esc(d)}</b><span>${esc(t)}</span></li>`).join('')}</ol>`;
  const quotes = (ch) => `<div class="sx-quotes n${ch.quotes.length}">${ch.quotes.map((q, i) => { const [x, who] = Array.isArray(q) ? q : [q]; return `<figure class="sx-q c${i % 4}"><span class="sx-q-mark" aria-hidden="true">„</span><blockquote><p>${esc(x)}”</p></blockquote>${who ? `<figcaption>${esc(who)}</figcaption>` : ''}</figure>`; }).join('')}</div>`;

  const cards = (items) => `<ul class="sx-cards n${items.length}">${items.map(([h, x], i) => `<li class="c${i % 4}" data-reveal><h4>${esc(h)}</h4><p>${esc(x)}</p></li>`).join('')}</ul>`;
  const Mg = L.messages;
  const messages = () => `
    <p class="cs-text">${esc(Mg.text)}</p>
    <div class="vm" data-vm='${JSON.stringify(Mg).replace(/'/g, '&#39;')}'>
      <div class="vm-side">
        <p class="vm-pick">${esc(Mg.pick)}</p>
        <ol class="vm-list" role="tablist">${Mg.states.map((s, i) => `<li><button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}"><span class="vm-dot ${s.chip}"></span><span><b>${esc(s.name)}</b><small>${esc(s.tag)}</small></span></button></li>`).join('')}</ol>
        <div class="vm-ver" role="radiogroup" aria-label="${esc(Mg.toggle)}"><button type="button" role="radio" aria-checked="true" data-v="now">${esc(Mg.now)}</button><button type="button" role="radio" aria-checked="false" data-v="old">${esc(Mg.before)}</button></div>
      </div>
      <div class="vm-stage" aria-live="polite">
        <figure class="vm-col"><figcaption>${esc(Mg.where[0])}</figcaption><div class="vm-card vm-dash"></div><figcaption>${esc(Mg.where[2])}</figcaption><div class="vm-card vm-notif"></div><p class="vm-tap"></p></figure>
        <figure class="vm-col"><figcaption>${esc(Mg.where[1])}</figcaption><div class="vm-phone"><div class="vm-screen"></div></div></figure>
      </div>
    </div>
    <ul class="sp-dec">${Mg.rules.map(([h, p]) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ul>`;

  const Mp = L.maps;
  const map = (name) => {
    const m = Mp.maps.find((x) => x[0] === name);
    return m ? `<figure class="sp-map"><span class="mp-img"><img src="${img(m[0])}" alt="" loading="lazy" decoding="async"></span><figcaption>${esc(m[1])}</figcaption></figure>` : '';
  };

  const chapter = (ch) => {
    const part = (pt) => `
    <div class="sx-part">
      <h3 class="sx-part-h">${esc(pt.title)}</h3>
      <p class="cs-text">${esc(pt.text)}</p>
      ${pt.role ? `<p class="sx-role">${esc(pt.role)}</p>` : ''}
      ${pt.process ? sub(U.process, `<ol class="sx-proc">${pt.process.map(([w, x]) => `<li><b>${esc(w)}</b><span>${esc(x)}</span></li>`).join('')}</ol>`) : ''}
      ${pt.flows ? sub(U.flows, `<div class="sx-flows">${pt.flows.map(([who, st]) => `<div><h4>${esc(who)}</h4><ol>${st.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>`) : ''}
      ${sub(U.screens, steps(pt))}
      ${sub(U.decisions, decisions(pt))}
      ${pt.messages ? sub(Mg.title, messages()) : ''}
    </div>`;
    const extra = ch.story ? `
    ${ch.role ? `<p class="sx-role">${esc(ch.role)}</p>` : ''}
    <div class="sp-sub">
      <h3 class="sp-subh">${esc(ch.story_title)}</h3>
      <p class="sx-note">${esc(ch.story_note)}</p>
      <ol class="sx-story">${ch.story.map(([n, h, x], i) => `<li class="c${i % 4}" data-reveal><span class="sx-story-phone"><span class="cs-steps-phone"><img src="${img(n)}" alt="" loading="lazy" decoding="async"></span></span><div class="sx-story-text"><h4>${esc(h)}</h4><p>${esc(x)}</p></div></li>`).join('')}</ol>
    </div>` : '';
    return `
  <section class="sp-ch t-${ch.tag}" id="${ch.id}" aria-labelledby="${ch.id}-h">
    <header class="sp-ch-head">
      ${tg(ch.tag)}
      <h2 id="${ch.id}-h">${esc(ch.title)}</h2>
      <p class="sp-ch-sub">${esc(ch.sub)}</p>
      <p class="sp-ch-since">${esc(U.shipped)} ${esc(ch.since)}</p>
    </header>
    <div class="sp-ba">
      <div class="sp-ba-was"><h3>${esc(U.was)}</h3><p>${esc(ch.was)}</p></div>
      <div class="sp-ba-now"><h3>${esc(U.now)}</h3><p>${esc(ch.now)}</p></div>
    </div>
    ${ch.steps ? sub(U.screens, steps(ch)) : ''}
    ${ch.decisions ? sub(U.decisions, decisions(ch)) : ''}
    ${extra}
    ${ch.stats ? sub(U.results, stats(ch)) : ''}
    ${ch.findings ? sub(U.findings, cards(ch.findings)) : ''}
    ${ch.after ? sub(U.after, `<p class="cs-text">${esc(ch.after)}</p>`) : ''}
    ${ch.quotes ? sub(U.quotes, quotes(ch)) : ''}
    ${ch.timeline ? sub(U.shipped, timeline(ch)) : ''}
  </section>`;
  };

  const quotesAll = L.quotes_all ? `<section class="sp-end"><h2>${esc(U.quotes)}</h2><div class="sx-quotes n4">${L.quotes_all.map(([x, k, who], i) => `<figure class="sx-q c${i % 4}"><span class="sx-q-mark" aria-hidden="true">„</span><blockquote><p>${esc(x)}”</p></blockquote><figcaption>${tg(k)}${who ? ` ${esc(who)}` : ''}</figcaption></figure>`).join('')}</div></section>` : '';
  const learn = `<section class="sp-end"><h2>${esc(L.learn.label)}</h2>${cards(L.learn.items)}</section>`;

  return `
<article class="case sp" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${team}${L.chapters.map(chapter).join('')}${quotesAll}${learn}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
