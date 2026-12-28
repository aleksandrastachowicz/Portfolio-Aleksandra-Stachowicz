// Builds static HTML pages into site/ from content/*.json. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertSameKeys } from './i18n.mjs';
import { layout } from './templates/layout.mjs';
import { home, brand, intro, about } from './templates/home.mjs';
import { SITE } from './templates/layout.mjs';
import { work, clients } from './templates/work.mjs';
import { casePage } from './templates/case.mjs';
import { siepPage } from './templates/siep-page.mjs';
import { brandPage } from './templates/brand-page.mjs';
import { saipPage } from './templates/saip-page.mjs';
import { ilmiPage } from './templates/ilmi-page.mjs';
import { gsdPage } from './templates/gsd-page.mjs';
import { graphicsPage } from './templates/graphics-page.mjs';
import { zachPage } from './templates/zach-page.mjs';
import { existsSync } from 'node:fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = process.env.CONTENT_DIR ? resolve(process.env.CONTENT_DIR) : join(root, 'content');
const outDir = process.env.OUT_DIR ? resolve(process.env.OUT_DIR) : join(root, 'site');
const load = (name) => JSON.parse(readFileSync(join(contentDir, name), 'utf8'));

// Polish typography: keep one-letter words (a, i, o, u, w, z) with the next word, so they never end a line
const glue = (html) => html.replace(/>([^<]+)</g, (m, t) => '>' + t.replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2\u00A0') + '<');

function write(rel, html) {
  html = glue(html);
  const file = join(outDir, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

try {
  const site = load('site.json');
  assertSameKeys(site.pl, site.en, 'pl', 'en');
  assertSameKeys(site.en, site.pl, 'en', 'pl');
  const homeCopy = load('home.json');
  const projects = load('projects.json');
  const frames = load('intro-frames.json');
  assertSameKeys(homeCopy.pl, homeCopy.en, 'pl', 'en');
  const person = (lang) => ({
    '@type': 'Person', '@id': SITE + '/#person', name: 'Aleksandra Stachowicz',
    jobTitle: lang === 'pl' ? 'UX designerka' : 'UX designer',
    description: homeCopy[lang].about.p1 + ' ' + homeCopy[lang].about.p2,
    url: SITE + (lang === 'pl' ? '/' : '/en/'), image: SITE + '/assets/img/about-1280.webp',
    email: 'mailto:' + site.contact.email, sameAs: [site.contact.linkedin, site.contact.instagram],
    knowsAbout: ['UX design', 'UX research', 'Usability testing', 'UX audits', 'Product design', 'Service design', 'Visual identity', 'Illustration'],
    knowsLanguage: ['pl', 'en'],
  });
  const ld = (o) => ({ '@context': 'https://schema.org', ...o });
  const sitemap = [];
  const caseMeta = load('case-meta.json');
  assertSameKeys(homeCopy.en, homeCopy.pl, 'en', 'pl');

  const variants = [
    { id: 'main', paths: { pl: '/', en: '/en/' }, projects },
    { id: 'selected', paths: { pl: '/wybrane/', en: '/en/selected/' }, projects: projects.filter((p) => !p.siepomaga), noindex: true },
  ];
  for (const v of variants) for (const p of v.projects) p.hasCase = ['grafika', 'zachmurzenie', 'marka-as', 'saip', 'ilmi'].includes(p.slug) || existsSync(join(contentDir, 'cases', p.slug + '.json'));
  for (const v of variants) {
    for (const lang of ['pl', 'en']) {
      const dict = { ...site[lang], home: homeCopy[lang] };
      const path = v.paths[lang];
      const altPath = v.paths[lang === 'pl' ? 'en' : 'pl'];
      const html = layout({
        lang, dict, path, altPath, contact: site.contact, noindex: v.noindex,
        title: site[lang].meta.title, description: site[lang].meta.description,
        jsonld: [ld({ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Aleksandra Stachowicz', inLanguage: lang, publisher: { '@id': SITE + '/#person' } }), ld(person(lang))],
        body: intro({ frames }) + home({ lang, dict }) + work({ lang, dict, projects: v.projects, variant: v.id }) + clients({ lang, dict, variant: v.id }) + brand({ lang, dict }),
      });
      write(path.slice(1) + 'index.html', html);
      if (!v.noindex) sitemap.push([path, altPath]);
      // About as its own page
      const aboutSlug = lang === 'pl' ? 'o-mnie/' : 'about/', altAboutSlug = lang === 'pl' ? 'about/' : 'o-mnie/';
      write(path.slice(1) + aboutSlug + 'index.html', layout({
        lang, dict, path: path + aboutSlug, altPath: altPath + altAboutSlug, contact: site.contact, noindex: v.noindex, page: 'about',
        title: `${dict.nav.about}, Aleksandra Stachowicz`, description: site[lang].meta.description,
        jsonld: [ld({ '@type': 'ProfilePage', url: SITE + path + aboutSlug, inLanguage: lang, mainEntity: person(lang) })],
        body: '<div class="about-page">' + about({ lang, dict, variant: v.id }) + clients({ lang, dict, variant: v.id }) + '</div>' + brand({ lang, dict }),
      }));
      if (!v.noindex) sitemap.push([path + aboutSlug, altPath + altAboutSlug]);
    }
  }
  // Case study pages: one per project that has content/cases/<slug>.json
  for (const v of variants) {
    const list = v.projects.filter((p) => p.hasCase);
    list.forEach((p, i) => {
      const file = join(contentDir, 'cases', p.slug + '.json');
      const isGfx = p.slug === 'grafika', isZach = p.slug === 'zachmurzenie', isBrand = p.slug === 'marka-as', isSaip = p.slug === 'saip', isIlmi = p.slug === 'ilmi', isGsd = p.slug === 'get-it-done';
      if (!p.hasCase) return;
      const c = isGfx || isZach || isBrand || isSaip || isIlmi || isGsd ? { pl: { lead: '' }, en: { lead: '' } } : JSON.parse(readFileSync(file, 'utf8'));
      const next = list[(i + 1) % list.length];
      for (const lang of ['pl', 'en']) {
        const dict = { ...site[lang], home: homeCopy[lang] };
        const base = v.id === 'main' ? (lang === 'pl' ? '/projekty/' : '/en/projects/') : (lang === 'pl' ? '/wybrane/projekty/' : '/en/selected/projects/');
        const altBase = v.id === 'main' ? (lang === 'pl' ? '/en/projects/' : '/projekty/') : (lang === 'pl' ? '/en/selected/projects/' : '/wybrane/projekty/');
        const html = layout({
          lang, dict, path: base + p.slug + '/', altPath: altBase + p.slug + '/', contact: site.contact, noindex: v.noindex, page: 'case',
          title: `${p.title[lang]}, Aleksandra Stachowicz`, description: caseMeta[p.slug]?.[lang] || c[lang].lead || p.title[lang],
          jsonld: [ld({ '@type': 'CreativeWork', name: p.title[lang], headline: p.title[lang], description: caseMeta[p.slug]?.[lang] || c[lang].lead || p.title[lang], url: SITE + base + p.slug + '/', inLanguage: lang, author: { '@type': 'Person', '@id': SITE + '/#person', name: 'Aleksandra Stachowicz', url: SITE + '/' }, keywords: (p.tags?.[lang] || p.tags || []).join?.(', '), ...(/^\d{4}$/.test(String(p.year)) ? { dateCreated: String(p.year) } : {}) })],
          body: p.slug === 'siepomaga' ? siepPage({ lang, project: p, c, next, nextHref: base + next.slug + '/' }) : isGsd ? gsdPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : isIlmi ? ilmiPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : isSaip ? saipPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : isBrand ? brandPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : isZach ? zachPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : isGfx ? graphicsPage({ lang, project: p, next, nextHref: base + next.slug + '/' }) : casePage({ lang, project: p, c, next, nextHref: base + next.slug + '/' }),
        });
        write(base.slice(1) + p.slug + '/index.html', html);
        if (!v.noindex && lang === 'pl') sitemap.push([base + p.slug + '/', altBase + p.slug + '/']);
      }
    });
  }
  // sitemap (PL+EN pairs), robots, llms.txt
  const day = new Date().toISOString().slice(0, 10);
  const pairs = sitemap.filter(([a]) => !a.startsWith('/en/'));
  const urls = pairs.flatMap(([pl, en]) => [[pl, pl, en], [en, pl, en]]);
  writeFileSync(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([u, pl, en]) => `  <url><loc>${SITE}${u}</loc><lastmod>${day}</lastmod><xhtml:link rel="alternate" hreflang="pl" href="${SITE}${pl}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/></url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /wybrane/\nDisallow: /en/selected/\n\nSitemap: ${SITE}/sitemap.xml\n`);
  const hc = homeCopy.en.about;
  const caseLines = projects.filter((p) => p.hasCase).map((p) => {
    let lead = '';
    lead = caseMeta[p.slug]?.en || ''; try { lead = lead || JSON.parse(readFileSync(join(contentDir, 'cases', p.slug + '.json'), 'utf8')).en.lead || ''; } catch (e) {}
    return `- [${p.title.en}](${SITE}/en/projects/${p.slug}/)${lead ? ': ' + lead.split('. ')[0].replace(/\.$/, '') + '.' : ''}`;
  });
  writeFileSync(join(outDir, 'llms.txt'), `# Aleksandra Stachowicz\n\n> ${hc.p1} ${hc.p2}\n\nPortfolio in Polish (${SITE}/) and English (${SITE}/en/). Contact: ${site.contact.email}, LinkedIn: ${site.contact.linkedin}\n\n## Services\n\n${hc.services.map((x) => `- ${x.t}: ${x.d}`).join('\n')}\n\n## Case studies\n\n${caseLines.join('\n')}\n\n## Pages\n\n- [About](${SITE}/en/about/)\n- [Polish version](${SITE}/)\n`);
  console.log('built');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
