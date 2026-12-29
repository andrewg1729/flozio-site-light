// Extract actual reference modules; no vendor hydration or invented product UI.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const buildRequire = createRequire(path.join(root, 'component-previews/homepage-v3/build-deps/package.json'));
const { chromium } = require('playwright-core');
const React = buildRequire('react');
const { renderToStaticMarkup } = buildRequire('react-dom/server');
const lucide = buildRequire('lucide-react');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const cache = '.component-lab-cache/homepage-v3';
const storyboard = JSON.parse(await fs.readFile('component-previews/homepage-v3/more-sections-copy.json', 'utf8'));
const mosaicSource = await fs.readFile('public/v3/index.html', 'utf8');
const heroMarkup = await fs.readFile('public/v3/examples/hero-markup.html','utf8');
const mediaVersion = hash(await fs.readFile('public/v3/examples/story-visuals.js')).slice(0,12);
if (storyboard.map(item => item.slug).join(',') !== 'hero,daily-work,outreach,sales-floors,intelligence,capabilities,book-demo') throw Error('Seven-section storyboard order changed');
await fs.mkdir(cache, { recursive: true });
await fs.mkdir('public/v3', { recursive: true });
const protectedFiles = ['public/clickup-reference.html', 'public/features/lead-research/index.html', 'next.config.mjs', 'app/layout.tsx', 'app/globals.css', 'package.json'];
const hashes = Object.fromEntries(await Promise.all(protectedFiles.map(async file => [file, hash(await fs.readFile(file))])));
const baseline = path.join(cache, 'protected-before.json');
if (!(await fs.stat(baseline).catch(() => null))) await fs.writeFile(baseline, JSON.stringify(hashes, null, 2));

const iconNames = ['ListTodo', 'Workflow', 'Phone', 'Mail', 'Video', 'Users', 'Trophy', 'Calendar', 'NotebookPen', 'Target', 'Search', 'ChartNoAxesCombined', 'SlidersHorizontal', 'RefreshCw', 'Check', 'ArrowRight', 'Headphones', 'Route', 'ContactRound'];
for (const name of iconNames) if (!lucide[name]) throw new Error(`Required homepage icon is missing from the pinned Lucide package: ${name}`);
const icons = Object.fromEntries(iconNames.map(name => [name, renderToStaticMarkup(React.createElement(lucide[name], { size: 24, strokeWidth: 1.5, 'aria-hidden': true }))]));
const salesCapture = await fs.readFile('.component-lab-cache/lead-research/reference/sales.html', 'utf8').catch(async () => {
  const existing = await fs.readFile('.component-lab-cache/homepage-v3/rebuild-baseline/public/v3/index.html', 'utf8');
  if (!existing.includes('data-v3-reference="clickup-sales-two-column"')) {
    throw new Error('No pinned ClickUp sales capture or source-derived v3 sales row is available');
  }
  return existing;
});
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
try {
  const page = await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto('http://localhost:38471/', { waitUntil:'domcontentloaded' });
  await page.locator('[class*="HomeHeroTabs0226_wrapper"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const renderedReference = await page.content();
  await fs.writeFile(path.join(cache, 'rendered-reference.html'), renderedReference);
  const result = await page.evaluate(({ reference, sales, icons, storyboard, mosaicSource, mediaVersion, heroMarkup }) => {
    const copy = Object.fromEntries(storyboard.map(item => [item.slug, item]));
    const d = new DOMParser().parseFromString(reference, 'text/html');
    const sd = new DOMParser().parseFromString(sales, 'text/html');
    const q = (r, p) => r.querySelector(`[class*="${p}"]`);
    const clean = e => {
      e.querySelectorAll('script,iframe,video,noscript').forEach(n => n.remove());
      for (const n of [e, ...e.querySelectorAll('*')]) {
        for (const a of [...n.attributes]) if (a.name.startsWith('on') || a.name.startsWith('data-segment') || a.name.startsWith('data-cu-') || a.name === 'srcset') n.removeAttribute(a.name);
      }
      return e;
    };
    const clone = p => { const e = q(d, p); if (!e) throw Error(`Missing reference ${p}`); return clean(e.cloneNode(true)); };
    const set = (r, p, text) => { const e = q(r, p); if (!e) throw Error(`Missing child ${p}`); e.textContent = text; return e; };
    const demo = 'https://calendly.com/andrew-outsales/website-follow-up';
    const action = (e, label, href = demo) => {
      const a = document.createElement('a'); a.className = e.className; a.href = href; a.textContent = label; e.replaceWith(a); return a;
    };
    const mark = '<img src="/logo.png" width="28" height="32" alt=""><span>Flozio</span>';
    const caption = (text, placeholder = false) => {
      const p = document.createElement('p'); p.className = 'v3-caption'; p.textContent = text;
      if (placeholder) p.dataset.placeholderCaption = ''; return p;
    };
    const media = (slot, src, vendor, loading = 'lazy') => {
      const f = document.createElement('figure'); f.className = 'v3-product-media'; f.dataset.assetSlot = slot;
      const img = document.createElement('img'); img.src = src; img.alt = `${vendor} reference screenshot — temporary placeholder for Flozio ${slot}`; img.loading = loading; img.decoding = 'async'; img.width = 1280; img.height = 800;
      f.append(img, caption(`${vendor} reference · Replace with Flozio ${slot} before launch.`, true)); return f;
    };
    const frame = (scene, input = 'workspace', loading = 'lazy') => {
      const f = document.createElement('iframe');
      f.src = '/v3/examples/story-visuals.html?scene=' + encodeURIComponent(scene) + '&input=' + encodeURIComponent(input) + '&v=' + mediaVersion;
      f.title = scene==='intelligence'?'Illustrative call recap, follow-up and CRM field updates':'Interactive library illustration with fictional sales examples: ' + scene;
      f.className = 'v3-example'; f.dataset.scene = scene; f.loading = loading;
      f.height = ({ overview: 520, 'daily-work': 600, outreach: 420, 'sales-floors': 780, intelligence: 360 })[scene] || 220;
      f.setAttribute('referrerpolicy', 'same-origin'); return f;
    };

    // Native primary navigation. Strip unsupported links and change real destinations.
    const nav = clean(d.querySelector('[data-testid="cu-navigation"]').cloneNode(true));
    const brand = q(nav, '_logoButton_'); brand.innerHTML = mark; brand.href = '#main'; brand.classList.add('v3-brand'); brand.setAttribute('aria-label', 'Flozio home');
    const links = [['Platform', '#platform'], ['Daily work', '#daily-work'], ['Sales Floors', '#sales-floors'], ['AI & admin', '#intelligence']];
    const navLinks = q(nav, '_navLinks_'); const navTemplate = navLinks.querySelector('a').cloneNode(true); navLinks.replaceChildren();
    for (const [text, href] of links) { const a = navTemplate.cloneNode(false); a.className = 'ui _navLink_1ojt5_100 _hideOnSm_1ojt5_244'; a.textContent = text; a.href = href; navLinks.append(a); }
    const cta = q(nav, '_ctaSection_'); const ctaTemplate = q(cta, '_signupButton_').cloneNode(true); const hamburger = q(cta, '_hamburger_').cloneNode(true); cta.replaceChildren(ctaTemplate, hamburger); action(ctaTemplate, 'Book a demo');
    hamburger.id = 'v3-menu-toggle'; hamburger.setAttribute('aria-controls', 'v3-mobile-menu'); hamburger.setAttribute('aria-expanded', 'false');
    const mobileMenu = document.createElement('nav'); mobileMenu.id = 'v3-mobile-menu'; mobileMenu.className = 'v3-mobile-menu'; mobileMenu.hidden = true; mobileMenu.setAttribute('aria-label', 'Mobile navigation');
    for (const [text, href] of [...links, ['Book a demo', demo]]) { const a = document.createElement('a'); a.textContent = text; a.href = href; a.className = navTemplate.className; mobileMenu.append(a); }

    // Full-width native product-story media treatment, with complete published visual content.
    function wide(id, headline, body, scene, note){
      const e=clone('CuHomeVideoSection4on_wrapper'); e.id=id; e.dataset.story=scene;
      const container=q(e,'CuHomeVideoSection4on_container');
      const title=q(e,'CuHomeVideoSection4on_titleWrapper');
      if(headline){set(e,'CuHomeVideoSection4on_title__',headline);set(e,'CuHomeVideoSection4on_titleSubtext',body)}else title.remove();
      const visual=document.createElement('figure'); visual.className='v3-product-media';
      visual.append(frame(scene,'workspace',id==='platform'?'eager':'lazy'),caption(note));
      container.replaceChildren(...(headline?[title,visual]:[visual]));
      return e;
    }
    // Complete published hero, rendered from source. One native H1 at every viewport.
    const heroStage=document.createElement('section'); heroStage.id='platform';
    heroStage.dataset.heroSource='ruixen-grid-frame-hero';
    const heroNote=caption('Illustrative workflows with fictional data. Not Flozio product screens.');
    heroStage.innerHTML='<template shadowrootmode="open"><link rel="stylesheet" href="/v3/examples/hero-native.css">'+heroMarkup+heroNote.outerHTML+'</template>';
    const daily=row('daily-work','Make the next call with your team beside you.','DAILY SALES WORK',copy['daily-work'].heading,copy['daily-work'].body,frame('daily-work'),'Illustrative work plan. Fictional tasks and dates.');
    daily.dataset.story='daily-work';

    // The founder accepted this exact current mosaic. Never reconstruct or re-style it.
    const saved = new DOMParser().parseFromString(mosaicSource, 'text/html');
    const wall = saved.getElementById('capabilities').cloneNode(true);

    const brain = clone('HomeBrain2Section_wrapper'); brain.id = 'intelligence'; brain.dataset.story = 'intelligence';
    const panel = q(brain, 'HomeBrain2Section_panel'); const band = q(brain, 'HomeBrain2Section_heroBand'); const cardsBand = q(brain, 'HomeBrain2Section_cardsBand'); panel.replaceChildren(band, cardsBand);
    q(band, 'brainLogoWrapper').innerHTML = '<img src="/logo.png" width="38" height="43" alt="Flozio">';
    set(band, 'HomeBrain2Section_title', copy.intelligence.heading);
    set(band, 'HomeBrain2Section_subtitle', copy.intelligence.body); q(band, 'downloadGroup')?.remove();
    for (const id of ['conversations', 'approvals']) { const alias = document.createElement('span'); alias.id = id; alias.setAttribute('aria-hidden', 'true'); band.prepend(alias); }
    // Mount the complete source card row directly where it sits in the base homepage.
    cardsBand.replaceChildren(frame('intelligence'),caption('Illustrative post-call example.'));

    // Actual ClickUp sales-page responsive two-column modules replace desktop-only home rows.
    function row(id, sourceTitle, label, title, copy, body, note) {
      // A source-derived v3 row is also the portable fallback when the ignored
      // original sales capture is absent. Resolve its current title on rebuild.
      const sourceId = sourceTitle === 'A new lead. A clear next step.' ? 'outreach' : 'sales-floors';
      const h = [...sd.querySelectorAll('h2,h3')].find(n => n.textContent === sourceTitle) || sd.getElementById(sourceId)?.querySelector('h2'); if (!h) throw Error(`Missing sales reference ${sourceTitle}`);
      const e = clean(h.closest('[data-testid="ui-two-column-content-box"]').cloneNode(true)); e.id = id; e.dataset.v3Reference = 'clickup-sales-two-column'; e.querySelector('h2').textContent = title;
      const l = q(e, '_labelContainer_10iw9_'); (l.lastElementChild || l).textContent = label;
      q(e, '_contentSubtext_o5dei_').textContent = copy;
      q(e, '_mediaWrapper_o5dei_').replaceChildren(body); if (note) q(e, '_mediaWrapper_o5dei_').append(caption(note));
      e.querySelectorAll('a').forEach(a => { a.href = demo; a.textContent = 'Book a demo'; }); return e;
    }
    // Actual black pillars-band/header/container from the saved ClickUp section.
    // Preserve its responsive hierarchy; only supplied content and media change.
    const sourceBand=clone('HomeBrain2Section_pillarsBand');
    const outreach=document.createElement('section');outreach.className=sourceBand.className;outreach.id='outreach';
    outreach.dataset.v3Reference='clickup-dark-pillars-band';
    const outreachHeader=q(sourceBand,'HomeBrain2Section_pillarsHeader');
    const sourceHeading=q(outreachHeader,'HomeBrain2Section_pillarsTitle');
    const outreachHeading=document.createElement('h2');outreachHeading.className=sourceHeading.className;outreachHeading.id='outreach-title';outreachHeading.textContent=copy.outreach.heading;sourceHeading.replaceWith(outreachHeading);
    set(outreachHeader,'HomeBrain2Section_pillarsSubtitle',copy.outreach.body);
    outreach.setAttribute('aria-labelledby','outreach-title');
    const outreachShell=q(sourceBand,'Brain2WhatsNew_wrapper');
    outreachShell.removeAttribute('data-testid');outreachShell.setAttribute('aria-label','Illustrative conversation and outreach flow');
    const outreachContainer=q(outreachShell,'Brain2WhatsNew_container');
    const outreachMedia=document.createElement('figure');outreachMedia.className='v3-product-media';
    outreachMedia.append(frame('outreach'),caption('Illustrative conversation and flow.'));
    outreachContainer.replaceChildren(outreachMedia);outreach.replaceChildren(outreachHeader,outreachShell);
    const inboundAnchor=document.createElement('span');inboundAnchor.id='inbound';inboundAnchor.setAttribute('aria-hidden','true');outreach.prepend(inboundAnchor);
    const motivation=row('sales-floors','A new lead. A clear next step.',copy['sales-floors'].eyebrow,copy['sales-floors'].heading,copy['sales-floors'].body,frame('sales-floors'),'Orum Sales Floor reference. Temporary placeholder for Flozio.');
    outreach.dataset.story = 'outreach'; motivation.dataset.story = 'sales-floors';

    const closing = clone('Lp4AiCta_wrapper'); closing.id = 'book-demo'; q(closing, 'iconContainer').innerHTML = '<img src="/logo.png" width="60" height="68" alt="Flozio">';
    set(closing, 'Lp4AiCta_title', copy['book-demo'].heading); action(q(closing, 'Lp4AiCta_ctaButton'), 'Book a demo'); q(closing, 'Lp4AiCta_mockupContainer')?.remove();

    const bottom = clean(d.querySelector('[data-testid="bottom-navigation"]').cloneNode(true));
    const bottomBrand = q(bottom, '_logoButton_jp7j6_'); bottomBrand.innerHTML = mark; bottomBrand.classList.add('v3-brand'); bottomBrand.href = '#main'; bottomBrand.setAttribute('aria-label', 'Flozio home');
    q(bottom, '_socialFollowContainer_')?.remove(); bottom.querySelectorAll('footer').forEach(e=>e.remove());
    const cols = q(bottom, '_navigation_jp7j6_'); const colTemplate = cols.firstElementChild.cloneNode(true); cols.replaceChildren();
    const footerData = [ ['Get in touch', [['Book a demo',demo],['Contact Andrew','mailto:andrew@getflozio.com']]], ['Platform', [['Daily tasks','#daily-work'],['Flows & email','#outreach'],['Conversations','#intelligence'],['Deals','#intelligence']]], ['Team activity', [['Sales Floors','#sales-floors'],['Calling','#sales-floors'],['Leaderboards','#sales-floors']]], ['Connected work', [['Inbound','#outreach'],['Scheduling','#capabilities'],['Automation','#intelligence'],['Lead research','/features/lead-research']]], ['Intelligence', [['Lead priority','#intelligence'],['Conversation context','#intelligence'],['Deal guidance','#intelligence'],['Approvals','#intelligence']]], ['Explore', [['Product overview','#platform'],['Daily sales work','#daily-work'],['Team motivation','#sales-floors']]] ];
    for (const [title, entries] of footerData) { const col = colTemplate.cloneNode(true); const heading = col.querySelector('h2,h3,h4,button'); const link = col.querySelector('a'); if (!heading || !link) throw Error('Footer column anatomy changed'); const head = heading.cloneNode(true); head.textContent = title; if (head.tagName === 'BUTTON') { head.type = 'button'; head.setAttribute('aria-expanded', 'false'); head.dataset.footerToggle = ''; } const list = document.createElement('ul'); list.className = link.closest('ul')?.className || ''; for (const [text, href] of entries) { const li = document.createElement('li'); const a = link.cloneNode(false); a.href = href; a.textContent = text; li.append(a); list.append(li); } col.replaceChildren(head, list); cols.append(col); }
    bottom.querySelectorAll('picture').forEach(p => p.remove());
    const legal = clean(d.querySelector('[data-testid="footer"]').cloneNode(true)); q(legal, '_copyrightLockup_').textContent = '© 2026 Flozio';
    q(legal, '_legalLinks_').innerHTML = '<a class="ui" href="mailto:andrew@getflozio.com">Contact</a><a class="ui" href="https://calendly.com/andrew-outsales/website-follow-up">Book a demo</a>';
    const styles = [...new Set([...d.querySelectorAll('link[rel="stylesheet"]')].map(e => e.getAttribute('href')).filter(h => h?.startsWith('/assets/clickup-reference/responses/') && h.endsWith('.css')))];
    const inline = [...d.querySelectorAll('style')].filter(e => /HomeHeroLongTitle|HomeHeroTabs0226|v4-homepage/.test(e.textContent) && !/FlozioLearningLoop|flozio-section-options/.test(e.textContent)).map(e => e.outerHTML).join('');
    const mainClass = d.querySelector('main')?.className || 'CuHome_mainWrapper__QDbpa';
    return { html: nav.outerHTML + mobileMenu.outerHTML + `<main id="main" tabindex="-1" class="${mainClass}">` + [heroStage,daily,outreach,motivation,brain,wall,closing].map(e=>e.outerHTML).join('\n') + '</main>' + bottom.outerHTML + legal.outerHTML, styles, inline };
  }, { reference: renderedReference, sales: salesCapture, icons, storyboard, mosaicSource, mediaVersion, heroMarkup });

  // The accepted mosaic must survive this full rebuild exactly.
  const [beforeMosaic, afterMosaic] = await page.evaluate(({ before, after }) => {
    const parse = html => new DOMParser().parseFromString(html, 'text/html').getElementById('capabilities').outerHTML;
    return [parse(before), parse(after)];
  }, { before: mosaicSource, after: result.html });
  if (beforeMosaic !== afterMosaic) throw Error('Accepted mosaic changed during rebuild');

  const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Flozio — Your entire sales day. Built for action.</title><meta name="description" content="The complete sales platform for small teams. Run multichannel flows, capture conversations, and move deals forward with less busywork."><link rel="icon" href="/Flozio_Logo_32x32.png">${result.styles.map(h=>`<link rel="stylesheet" href="${h}">`).join('')}<link rel="stylesheet" href="/v3/sales-reference.css">${result.inline}<link rel="stylesheet" href="/v3/page.css"></head>`;
  await fs.writeFile('public/v3/index.html', `${head}<body class="isHomePage isStaticHomePage v4-homepage flozio-v3"><a class="v3-skip" href="#main">Skip to content</a>${result.html}<script src="/v3/page.js" defer></script></body></html>`);
} finally { await browser.close(); }

// Exact responsive feature-row CSS, extracted from the saved official sales page.
const postcss = require('postcss');
const css = postcss.parse(await fs.readFile('public/assets/clickup-sales-reference/a38250de86c615bd.css','utf8'));
function prune(parent) { for (const n of [...parent.nodes || []]) { if (n.type === 'rule') { if (!/_o5dei_|_10iw9_|\.display-|\.text-lg|\.ui.*title-(?:subtext|wrapper)|:root/.test(n.selector)) n.remove(); } else if (n.type === 'atrule' && n.nodes && ['media','supports','layer','container'].includes(n.name)) { prune(n); if (!n.nodes.length) n.remove(); } else n.remove(); } }
prune(css); await fs.writeFile('public/v3/sales-reference.css', css.toString());
await fs.writeFile('public/v3/asset-slots.json', JSON.stringify({status:'local-complete-section-replacements',publishBlocked:true,storyboard:'component-previews/homepage-v3/more-sections-copy.json',slots:[{section:'sales-floors',file:'placeholders/sales-floor.webp',source:'Previously authorized Orum Sales Floor screenshot',actualFlozioInterface:false,replaceBeforeLaunch:true}],examples:[{section:'hero',source:'Ruixen Grid Frame Hero'},{section:'daily-work',source:'Ruixen Event Scheduler'},{section:'outreach',source:'Ruixen Split Feature Showcase'},{section:'sales-floors',source:'Launch UI MockupFrame + responsive Mockup; Orum screenshot input'},{section:'intelligence',source:'Ruixen Integration and Stats layout, Shadcn UI Kit Meeting Notes, accepted Intelligence checklist, and Astryx MetadataList'}],launchDependencies:['Founder design acceptance','Verify any external CRM connector claims before adding them']},null,2));
for (const [file, before] of Object.entries(hashes)) if (hash(await fs.readFile(file)) !== before) throw Error(`Protected file changed: ${file}`);
console.log('Built isolated /v3 from actual ClickUp modules. Protected pages unchanged.');
