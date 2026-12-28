import { esc } from '../i18n.mjs';

// Case study: collage hero you can throw around, problem, research quotes, a flow map that draws on scroll,
// before/after slider, decisions with screens, counting results, learnings, next project.
export function casePage({ lang, project, c, next, nextHref }) {
  const L = c[lang];
  const img = (n) => `/assets/img/cases/${c.slug}/${n}.webp`;
  const tg = (k, txt) => (k && L.tags ? `<span class="cs-tag t-${k}">${esc(txt || L.tags[k])}</span>` : (txt ? esc(txt) : ''));
  const tagged = (items) => `<ul class="cs-tagged">${items.map(([k, x]) => `<li data-reveal>${tg(k)}<p>${esc(x)}</p></li>`).join('')}</ul>`;
  const sec = (label, inner, cls = '') => `<section class="cs ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;

  const hero = `
  <header class="cs-hero" data-throw-area data-scatter>
    <div class="cs-hero-text">
      <p class="cs-kicker"><span>${esc(project.client[lang])}</span><span>${esc(project.year)}</span></p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <span class="cs-word" aria-hidden="true"${project.fit ? ' data-fit' : ''}>${esc(project.word[lang])}</span>
    <div class="cs-collage" aria-hidden="true">
      ${c.hero.map((n, i) => `<span class="cs-shot s${i + 1}" data-throw><img src="${img(n)}" alt="" draggable="false" decoding="async"></span>`).join('')}
    </div>
    <p class="cs-drag-hint" aria-hidden="true">${esc(L.drag_hint)} ↗</p>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${L.note ? `
    <p class="cs-note" data-reveal>${esc(L.note)}</p>` : ''}${L.legend ? `
    <div class="cs-legend" data-reveal><p>${esc(L.legend.title)}</p><ul>${L.legend.items.map(([k, x]) => `<li>${tg(k)}<span>${esc(x)}</span></li>`).join('')}</ul></div>` : ''}
  </section>`;

  const problem = sec(L.problem.label, `<p class="cs-statement" data-reveal>${esc(L.problem.statement)}</p>${L.problem.items ? tagged(L.problem.items) : `<p class="cs-text" data-reveal>${esc(L.problem.text)}</p>`}`);

  const research = sec(L.research.label, `<p class="cs-text" data-reveal>${esc(L.research.text)}</p>${L.research.items ? tagged(L.research.items) : ''}
    ${L.research.tag ? `<p class="cs-quotes-tag">${tg(L.research.tag)}</p>` : ''}<div class="cs-quotes" data-throw-area>
      ${L.research.quotes.map((q, i) => { const [x, k] = Array.isArray(q) ? q : [q]; return `<blockquote class="cs-quote q${i + 1}" data-throw>„${esc(x)}”${k ? `<span class="cs-quote-tag">${tg(k)}</span>` : ''}</blockquote>`; }).join('')}
    </div>
    <p class="cs-hint">${esc(L.research.quotes_hint)}</p>`);

  const flow = sec(L.flow.label, `<h3 class="cs-h3" data-reveal>${esc(L.flow.title)}</h3>
    <div class="cs-flow" data-flowmap>
      <svg class="cs-flow-lines" aria-hidden="true"></svg>
      ${L.flow.rows.map((r) => `
      <div class="cs-flow-row">
        <p class="cs-flow-name">${tg(r.tag)} ${esc(r.name)}</p>
        <ol>${r.steps.map(([n, label], i) => `<li class="cs-node"><span class="cs-node-phone"><img src="${img(n)}" alt="" loading="lazy" decoding="async"></span><span class="cs-node-label">${esc(label)}</span></li>`).join('')}</ol>
      </div>`).join('')}
    </div>`, 'cs-wide');

  const D = L.demo;
  const demo = D ? sec(D.label, `<h3 class="cs-h3" data-reveal>${esc(D.title)}</h3>
    <div class="gd" data-gid='${JSON.stringify(D).replace(/'/g, '&#39;')}'>
      <div class="gd-phone">
        <div class="gd-screen">
          <div class="gd-top"><span class="gd-pts"><b>0</b> ${esc(D.points)}</span></div>
          <div class="gd-path" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<svg class="gd-foot${i % 2 ? ' r' : ''}" viewBox="0 0 12 20"><ellipse cx="6" cy="12" rx="4.2" ry="6.5"/><circle cx="3" cy="3" r="1.6"/><circle cx="6.5" cy="2" r="1.7"/><circle cx="9.6" cy="3.4" r="1.4"/></svg>`).join('')}</div>
          <div class="gd-cards" tabindex="0">${(D.tasks || [D.task]).map((x, i) => `<span class="gd-card${i ? '' : ' on'}">${esc(x)}</span>`).join('')}</div>
          <div class="gd-levels" role="radiogroup">${D.levels.map((l, i) => `<button type="button" role="radio" aria-checked="${i === 1}" data-lvl="${i + 1}">${esc(l)}</button>`).join('')}</div>
          <button type="button" class="gd-go">${esc(D.go)}</button>
          <ol class="gd-steps" aria-live="polite"></ol>
          <div class="gd-badge" hidden><span>★</span><b>${esc(D.done)}</b><button type="button" class="gd-again">${esc(D.again)}</button></div>
        </div>
      </div>
      <p class="cs-text gd-hint">${esc(D.hint)}</p>
    </div>`, 'cs-wide') : '';
  const ba = L.before_after;
  const side = (s, cls) => `<div class="cs-ba-side ${cls}"><p class="cs-ba-name">${esc(s.name)}</p><dl>${s.rows.map(([k, v, t]) => `<div><dt>${tg(t, k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`;
  const beforeAfter = sec(ba.label, `
    <div class="cs-ba cs-ba-static">
      ${side(ba.before, 'before')}
      ${side(ba.after, 'after')}
    </div>`, 'cs-wide');

  const decisions = sec(L.decisions.label, `<ol class="cs-decisions">${L.decisions.items.map(([h, p, n, t], i) => `
    <li data-reveal><div>${tg(t)}<h3>${esc(h)}</h3><p>${esc(p)}</p></div><span class="cs-dec-phone" data-tilt><img src="${img(n)}" alt="" loading="lazy" decoding="async"></span></li>`).join('')}
  </ol>`, 'cs-wide');

  const Mg = L.messages;
  const messages = Mg ? sec(Mg.label, `${Mg.tag ? `<p class="cs-sec-tag">${tg(Mg.tag)}</p>` : ''}<h3 class="cs-h3" data-reveal>${esc(Mg.title)}</h3>
    <p class="cs-text" data-reveal>${esc(Mg.text)}</p>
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
    <ol class="vm-rules">${Mg.rules.map(([h, p]) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ol>
    <h3 class="cs-h3 vm-mlh" data-reveal>${esc(Mg.ml.title)}</h3>
    <p class="cs-text" data-reveal>${esc(Mg.ml.text)}</p>
    <ol class="vm-ml">${Mg.ml.paths.map(([h, p], i) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ol>`, 'cs-wide') : '';

  const P = L.pcw;
  const box = (b) => `<div class="pc-box${b.off ? ' off' : ''}"><b class="pc-h">${esc(b.head || P.title2)}</b>${b.chip ? `<span class="pc-chip ${b.chip[0]}">${esc(b.chip[1])}</span>` : ''}<p${b.chip && b.chip[0] === 'no' ? ' class="pc-link"' : ''}>${esc(b.text)}</p>${b.off ? `<span class="pc-btn dis">${esc(L.pcw.box[0].btn)}</span>` : ''}${b.warn ? `<p class="pc-warn">${esc(b.warn)}</p>` : ''}${b.btn ? `<span class="pc-btn">${esc(b.btn)}</span>` : ''}</div>`;
  const pcw = P ? sec(P.label, `<h3 class="cs-h3" data-reveal>${esc(P.title)}</h3>
    <p class="cs-text" data-reveal>${esc(P.text)}</p>
    <div class="pc">
      <div class="pc-col">
        <p class="pc-cap">${esc(P.boxLabel)}</p>
        <div class="vm-ver pc-tabs" role="tablist">${P.box.map((b, i) => `<button type="button" role="tab" aria-checked="${i === 0}" aria-selected="${i === 0}" data-pb="${i}">${esc(b.name)}</button>`).join('')}</div>
        <div class="pc-boxes">${P.box.map((b, i) => `<div class="pc-slot"${i ? ' hidden' : ''} data-ps="${i}">${box(b)}${b.note ? `<p class="vm-tap">${esc(b.note)}</p>` : ''}</div>`).join('')}</div>
      </div>
      <div class="pc-col" data-pf>
        <p class="pc-cap">${esc(P.fileLabel)}</p>
        <div class="pc-box pc-files">
          ${P.files.map((f, i) => `<div class="pc-file" data-f="${i}"><span class="pc-ic"></span><b>${esc(f)}</b>${i ? `<button type="button" class="pc-rm">${esc(P.remove)}</button>` : ''}</div>`).join('')}
          <div class="pc-opt"><span class="pc-radio"></span><div><b>${esc(P.opt[0])}</b><p>${esc(P.opt[1])}</p><p class="pc-lock">${esc(P.lock)}</p></div></div>
        </div>
        <p class="vm-tap">${esc(P.fileText)}</p>
        <button type="button" class="pc-reset" hidden>${esc(P.reset)}</button>
      </div>
      <div class="pc-col">
        <p class="pc-cap">${esc(P.histLabel)}</p>
        <div class="pc-box pc-hist">${P.hist.map(([k, t, a, v]) => `<div class="pc-row"><span class="pc-chip ${k}">${esc(t)}</span><b>${esc(P.doc)}</b>${a ? `<small>${esc(a)}${v ? `<em>${esc(v)}</em>` : ''}</small>` : ''}</div>`).join('')}</div>
        <div class="vm-card pc-n"><div class="vm-n x"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M7 7l6 6M13 7l-6 6"/></svg><div><b>${esc(P.notif[0])}</b><p>${esc(P.notif[1])}</p></div></div></div>
      </div>
    </div>`, 'cs-wide') : '';

  const Mp = L.maps;
  const maps = Mp ? sec(Mp.label, `<h3 class="cs-h3" data-reveal>${esc(Mp.title)}</h3>
    <p class="cs-text" data-reveal>${esc(Mp.text)}</p>
    <ul class="mp">${Mp.maps.map(([n, t, k]) => `<li data-reveal><span class="mp-img"><img src="${img(n)}" alt="" loading="lazy" decoding="async"></span>${tg(k)}<p>${esc(t)}</p></li>`).join('')}</ul>
    ${Mp.accTag ? `<p class="cs-sec-tag">${tg(Mp.accTag)}</p>` : ''}<h3 class="cs-h3 vm-mlh" data-reveal>${esc(Mp.accTitle)}</h3>
    <p class="cs-text" data-reveal>${esc(Mp.accText)}</p>
    <ol class="vm-rules mp-acc">${Mp.acc.map(([h, p]) => `<li data-reveal><h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ol>`, 'cs-wide') : '';

  const R = L.results;
  const results = R.timeline
    ? sec(R.label, `<ol class="cs-timeline" data-timeline>${R.timeline.map(([d, t]) => `<li><span class="cs-tl-date">${esc(d)}</span><span class="cs-tl-text">${esc(t)}</span></li>`).join('')}</ol>`, 'cs-wide')
    : sec(R.label, `<dl class="cs-stats">${R.stats.map(([num, suf, label, t]) => `<div data-reveal><dt><span data-count="${esc(num)}">${esc(num)}</span>${esc(suf)}</dt><dd>${esc(label)}${t ? `<br>${tg(t)}` : ''}</dd></div>`).join('')}</dl>`, 'cs-wide');

  const learn = sec(L.learnings.label, L.learnings.items ? tagged(L.learnings.items) : `<p class="cs-text" data-reveal>${esc(L.learnings.text)}</p>`);

  return `
<article class="case" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${problem}${demo}${research}${D ? '' : flow}${beforeAfter}${decisions}${pcw}${messages}${maps}${results}${learn}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}<b>${esc(next.word[lang])}</b></span>
    <span class="case-next-word" aria-hidden="true"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
