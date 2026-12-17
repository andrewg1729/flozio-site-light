// Extract actual reference modules; no vendor hydration or invented product UI.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import {applyMosaic,getMosaicInputs} from './homepage-v3-mosaic.mjs';

const root = process.cwd();
const require = createRequire(path.join(root, '.component-lab-cache/kokonutui-source/package.json'));
const { chromium } = require('playwright-core');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const lucide = require('lucide-react');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const cache = '.component-lab-cache/homepage-v3';
await fs.mkdir(cache, { recursive: true });
await fs.mkdir('public/v3', { recursive: true });
const protectedFiles = ['public/clickup-reference.html', 'public/features/lead-research/index.html', 'next.config.mjs', 'app/layout.tsx', 'app/globals.css', 'package.json'];
const hashes = Object.fromEntries(await Promise.all(protectedFiles.map(async file => [file, hash(await fs.readFile(file))])));
const baseline = path.join(cache, 'protected-before.json');
if (!(await fs.stat(baseline).catch(() => null))) await fs.writeFile(baseline, JSON.stringify(hashes, null, 2));

const icons = Object.fromEntries(['ListTodo', 'Workflow', 'Phone', 'Mail', 'Video', 'Users', 'Trophy', 'Calendar', 'NotebookPen', 'Target', 'Search', 'ChartNoAxesCombined', 'SlidersHorizontal', 'RefreshCw', 'Check', 'ArrowRight', 'Headphones', 'Route'].map(name => [name, renderToStaticMarkup(React.createElement(lucide[name], { size: 24, strokeWidth: 1.5, 'aria-hidden': true }))]));
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
try {
  const page = await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto('http://localhost:38471/', { waitUntil:'domcontentloaded' });
  await page.locator('[class*="HomeHeroTabs0226_wrapper"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const renderedReference = await page.content();
  await fs.writeFile(path.join(cache, 'rendered-reference.html'), renderedReference);
  await page.locator('[data-testid="home-hero-tabs-0226"] [data-testid="home-hero-projects-animation"]').screenshot({path:'public/v3/placeholders/task-execution.png'});
  const result = await page.evaluate(({ reference, sales, icons }) => {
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
    const frame = scene => {
      const f = document.createElement('iframe'); f.src = `/v3/examples/${scene}.html`; f.title = scene === 'transcript' ? 'Illustrative conversation: synced transcript example, simulated playback' : 'Illustrative sales changes: approval queue example, local decisions only';
      f.className = 'v3-example'; f.dataset.scene = scene; f.loading = 'lazy'; f.height = scene === 'approval' ? '940' : '430'; f.setAttribute('referrerpolicy', 'same-origin'); return f;
    };

    // Native primary navigation. Strip unsupported links and change real destinations.
    const nav = clean(d.querySelector('[data-testid="cu-navigation"]').cloneNode(true));
    const brand = q(nav, '_logoButton_'); brand.innerHTML = mark; brand.href = '#main'; brand.classList.add('v3-brand'); brand.setAttribute('aria-label', 'Flozio home');
    const links = [['Platform', '#platform'], ['AI & intelligence', '#intelligence'], ['Sales Floors', '#sales-floors'], ['Inbound', '#inbound']];
    const navLinks = q(nav, '_navLinks_'); const navTemplate = navLinks.querySelector('a').cloneNode(true); navLinks.replaceChildren();
    for (const [text, href] of links) { const a = navTemplate.cloneNode(false); a.className = 'ui _navLink_1ojt5_100 _hideOnSm_1ojt5_244'; a.textContent = text; a.href = href; navLinks.append(a); }
    const cta = q(nav, '_ctaSection_'); const ctaTemplate = q(cta, '_signupButton_').cloneNode(true); const hamburger = q(cta, '_hamburger_').cloneNode(true); cta.replaceChildren(ctaTemplate, hamburger); action(ctaTemplate, 'Book a demo');
    hamburger.id = 'v3-menu-toggle'; hamburger.setAttribute('aria-controls', 'v3-mobile-menu'); hamburger.setAttribute('aria-expanded', 'false');
    const mobileMenu = document.createElement('nav'); mobileMenu.id = 'v3-mobile-menu'; mobileMenu.className = 'v3-mobile-menu'; mobileMenu.hidden = true; mobileMenu.setAttribute('aria-label', 'Mobile navigation');
    for (const [text, href] of [...links, ['Book a demo', demo]]) { const a = document.createElement('a'); a.textContent = text; a.href = href; a.className = navTemplate.className; mobileMenu.append(a); }

    // Desktop headline uses the exact authored long-title section.
    const hero = clone('HomeHeroLongTitle_wrapper'); hero.id = 'main';
    q(hero, 'GradientPill_pillContainer')?.remove();
    set(hero, 'HomeHeroLongTitle_headlinePrimary', 'Your entire sales day. Built for action.');
    set(hero, 'HomeHeroLongTitle_headlineSupporting', 'The complete sales platform for small teams. Run multichannel flows, capture conversations, and move deals forward—with less busywork between every step.');
    action(q(hero, 'HomeHeroLongTitle_ctaButton__'), 'Book a demo');
    q(hero, 'HomeHeroLongTitle_ctaSubtext').innerHTML = '<a href="#platform">Explore the platform ↗</a>';
    const desktop = hero.parentElement || document.createElement('div');
    const heroFrame = document.createElement('div'); heroFrame.className = 'CuHome_homeHeroContent__4gF1G home-hero-long-title-variant v3-desktop-hero'; heroFrame.append(hero);

    // Preserve the separately authored mobile hero and capability grid.
    const mobile = clone('HomeHero4o_mobileHero'); mobile.id = 'mobile-intro';
    q(mobile, 'GradientPill_pillContainer')?.remove();
    const mobileH1 = mobile.querySelector('h1'); const mobileTitle = document.createElement('h2'); mobileTitle.className = mobileH1.className; mobileTitle.textContent = 'Your entire sales day. Built for action.'; mobileH1.replaceWith(mobileTitle);
    const benefits = ['<strong>A complete sales platform.</strong> Built for small teams.', '<strong>Work through your day.</strong> Email, calls, and follow-up in multichannel flows.', '<strong>Less busywork.</strong> Automatic notes, tasks, and updates.'];
    mobile.querySelectorAll('[class*="benefitText"]').forEach((e, i) => e.innerHTML = benefits[i]);
    action(q(mobile, 'CuHomeHero4_1_cta__'), 'Book a demo');
    q(mobile, 'CuHomeHero4_1_freeForever').innerHTML = '<a href="#platform">Explore the platform ↗</a>';
    const mobileCards = [...mobile.querySelectorAll('[class*="CuHomeHero4_1_card__"]')];
    const capabilities = [['Daily tasks', 'ListTodo', '#daily-work'], ['Flows', 'Workflow', '#platform'], ['Email', 'Mail', '#platform'], ['Calling', 'Phone', '#sales-floors'], ['Conversations', 'Headphones', '#conversations'], ['Deals', 'ChartNoAxesCombined', '#intelligence'], ['Sales Floors', 'Users', '#sales-floors'], ['Leaderboards', 'Trophy', '#sales-floors'], ['Scheduling', 'Calendar', '#inbound'], ['Lead scoring', 'Target', '#intelligence'], ['Automation', 'SlidersHorizontal', '#approvals'], ['CRM sync', 'RefreshCw', '#inbound']];
    mobileCards.forEach((e, i) => { const [text, icon, href] = capabilities[i]; e.href = href; e.querySelectorAll('svg,[class*="badge"]').forEach(n => n.remove()); e.insertAdjacentHTML('afterbegin', icons[icon]); set(e, 'cardText', text); });
    action(q(mobile, 'CuHomeHero4_1_ctaBottom'), 'Book a demo');
    q(mobile, 'CuHomeHero4_1_bottomWrapper').id = 'mobile-platform';
    q(mobile, 'CuHomeHero4_1_bottomWrapper').id = 'mobile-platform';

    // Native hero picker. The reference's media stage receives replaceable image assets.
    const tabs = clone('HomeHeroTabs0226_wrapper'); tabs.id = 'platform'; tabs.setAttribute('aria-label', 'Explore the Flozio platform');
    q(tabs, 'joinTeamsBanner')?.remove(); q(tabs, 'activateContainer')?.remove();
    const group = q(tabs, 'HomeHeroTabs0226_features'); group.setAttribute('role', 'tablist'); group.setAttribute('aria-label', 'Product views'); group.setAttribute('aria-orientation', 'vertical');
    const tabTemplate = group.firstElementChild.cloneNode(true); group.replaceChildren();
    const tabData = [
      ['Daily tasks', 'ListTodo', 'daily-task queue', '/v3/placeholders/workspace.png', 'Hirael'],
      ['Flows & email', 'Mail', 'flows and email', '/v3/placeholders/outreach.png', 'Hirael'],
      ['Calling', 'Phone', 'power dialer', '/v3/placeholders/workspace.png', 'Hirael'],
      ['Conversations', 'Headphones', 'conversation review', '/assets/clickup-reference/original/assets/home_2026/hero_docs.avif', 'ClickUp'],
      ['Deals', 'ChartNoAxesCombined', 'deal intelligence', '/v3/placeholders/workspace.png', 'Hirael'],
      ['Sales Floors', 'Users', 'Sales Floor', '/v3/placeholders/sales-floor.webp', 'Orum'],
    ];
    const preview = q(tabs, 'HomeHeroTabs0226_previewMedia'); preview.replaceChildren();
    tabData.forEach(([label, icon, slot, src, vendor], i) => {
      const b = tabTemplate.cloneNode(true); b.id = `platform-tab-${i}`; b.dataset.platformTab = i; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0)); b.setAttribute('aria-controls', `platform-panel-${i}`); b.tabIndex = i === 0 ? 0 : -1;
      b.classList.toggle('HomeHeroTabs0226_selected__sqbFu', i === 0); q(b, 'featureIcon').innerHTML = icons[icon]; set(b, 'featureName', label); group.append(b);
      const panel = document.createElement('div'); panel.id = `platform-panel-${i}`; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', b.id); panel.tabIndex = 0; panel.hidden = i !== 0; panel.append(media(slot, src, vendor, i === 0 ? 'eager' : 'lazy')); preview.append(panel);
    });

    const daily = clone('CuHomeVideoSection4on_wrapper'); daily.id = 'daily-work';
    set(daily, 'CuHomeVideoSection4on_title__', 'Log in. Start selling.');
    set(daily, 'CuHomeVideoSection4on_titleSubtext', 'Your tasks are ready. Work through emails, calls, and follow-ups without searching for the next thing to do. Flozio captures the notes and updates behind the work.');
    const dailyContainer = q(daily, 'CuHomeVideoSection4on_container'); const dailyTitle = q(daily, 'CuHomeVideoSection4on_titleWrapper'); dailyContainer.replaceChildren(dailyTitle, media('daily-task execution', '/v3/placeholders/task-execution.png', 'ClickUp'));

    // Original capability mosaic, including its central four large tiles and edge fade.
    const wall = clone('CuWallOfFeatures_wrapper'); wall.id = 'capabilities';
    wall.querySelector('h2').innerHTML = 'From first touch<br>to the next closed deal.';
    set(wall, 'CuWallOfFeatures_titleSubtext', 'Outreach, conversations, deal intelligence, and the work that connects them. One sales platform for your team.');
    const parentTiles = [...wall.querySelectorAll('[class*="parentTile__"]')];
    const parentData = [ ['Flows', '#platform', '/v3/placeholders/outreach.png'], ['Conversations', '#conversations', '/assets/clickup-reference/original/assets/home_2026/hero_docs.avif'], ['Deals', '#intelligence', '/v3/placeholders/workspace.png'], ['Sales Floors', '#sales-floors', '/v3/placeholders/sales-floor.webp'] ];
    parentTiles.forEach((e, i) => { const [label, href, src] = parentData[i]; e.href = href; const title = e.querySelector('h3'); if (title) title.textContent = label; const images = [...e.querySelectorAll('img')]; images.forEach((img, j) => { if (j === 0) { img.src = src; img.alt = 'Third-party reference screenshot; Flozio capture pending'; } else img.closest('picture')?.remove(); }); e.querySelectorAll('svg').forEach(n => n.remove()); });
    wall.append(caption('Central preview images are third-party references, pending Flozio product captures.', true));

    const brain = clone('HomeBrain2Section_wrapper'); brain.id = 'intelligence';
    const panel = q(brain, 'HomeBrain2Section_panel'); const band = q(brain, 'HomeBrain2Section_heroBand'); const cardsBand = q(brain, 'HomeBrain2Section_cardsBand'); panel.replaceChildren(band, cardsBand);
    q(band, 'brainLogoWrapper').innerHTML = '<img src="/logo.png" width="38" height="43" alt="Flozio">';
    set(band, 'HomeBrain2Section_title', 'Know where to focus. Know what to do next.');
    set(band, 'HomeBrain2Section_subtitle', 'Use your ICP, past deals, and sales conversations to prioritize leads, choose flows, and spot deals that need attention.'); q(band, 'downloadGroup')?.remove();
    const cards = [...cardsBand.querySelectorAll('li[class*="HomeBrain2Section_card__"]')];
    const cardData = [ ['Prioritize the fit', 'Score imported leads against your ICP and past deal outcomes. Recommend a flow that fits the opportunity.', '/v3/placeholders/workspace.png', '#platform'], ['Catch the risk', 'Keep conversation and deal signals close to the next action, so your team can address a hiccup before it gets lost.', '/assets/clickup-reference/original/assets/home_2026/hero_docs.avif', '#conversations'], ['Choose the control', 'Let approved automations run, review suggested changes first, or turn them off. Your team sets the controls.', '/assets/clickup-reference/original/assets/home_2026/hero_automation.avif', '#approvals'] ];
    cards.forEach((card, i) => { const [title, copy, src, href] = cardData[i]; set(card, 'cardLabel', title); set(card, 'cardDescription', copy); const visual = q(card, 'cardVisual'); visual.replaceChildren(); const a = document.createElement('a'); a.href = href; a.setAttribute('aria-label', `Explore: ${title}`); const img = document.createElement('img'); img.src = src; img.alt = 'Third-party reference screenshot; Flozio capture pending'; img.loading = 'lazy'; a.append(img); visual.append(a); });
    cardsBand.append(caption('Reference screenshots shown. Flozio product captures will replace them before launch.', true));

    // Actual ClickUp sales-page responsive two-column modules replace desktop-only home rows.
    function row(id, sourceTitle, label, title, copy, body, note) {
      const h = [...sd.querySelectorAll('h2,h3')].find(n => n.textContent === sourceTitle); if (!h) throw Error(`Missing sales reference ${sourceTitle}`);
      const e = clean(h.closest('[data-testid="ui-two-column-content-box"]').cloneNode(true)); e.id = id; e.dataset.v3Reference = 'clickup-sales-two-column'; e.querySelector('h2').textContent = title;
      const l = q(e, '_labelContainer_10iw9_'); (l.lastElementChild || l).textContent = label;
      q(e, '_contentSubtext_o5dei_').textContent = copy;
      q(e, '_mediaWrapper_o5dei_').replaceChildren(body); if (note) q(e, '_mediaWrapper_o5dei_').append(caption(note));
      e.querySelectorAll('a').forEach(a => { a.href = demo; a.textContent = 'Book a demo'; }); return e;
    }
    const conversation = row('conversations', 'Your pipeline updates itself', 'CONVERSATION INTELLIGENCE', 'Stay in the conversation. Flozio takes the notes.', 'Capture meetings without a meeting bot. Review conversations, keep the useful context, and carry the next steps into your sales work.', frame('transcript'), 'Illustrative conversation · Published library example, not the Flozio interface. Silent simulated playback.');
    const approvals = row('approvals', 'Your deal prep lives in ClickUp', 'AUTOMATION, ON YOUR TERMS', 'Less admin. You choose what happens automatically.', 'Update configured fields, capture call outcomes, and create follow-up tasks. Run changes automatically, ask for approval, or switch them off.', frame('approval'), 'Illustrative review workflow · Published library example. Decisions change this example only.');
    const motivation = row('sales-floors', 'Your pipeline updates itself', 'BUILT FOR SALES ACTIVITY', 'Make the next call with your team beside you.', 'Join a Sales Floor, see who is dialing, listen to live calls, and celebrate wins together. Power dialing keeps the list moving. Your music pauses when a prospect answers.', media('Sales Floor', '/v3/placeholders/sales-floor.webp', 'Orum'));
    const inbound = row('inbound', 'Your deal prep lives in ClickUp', 'INBOUND TO FOLLOW-THROUGH', 'A new lead. A clear next step.', 'Route inquiries to the right rep, let buyers book against Google or Microsoft calendar availability, and trigger flows, tasks, and follow-ups. Connect Gmail and Outlook; CRM sync is planned for launch.', media('routing and scheduling', '/assets/clickup-reference/original/assets/home_2026/hero_scheduling.avif', 'ClickUp'));

    const closing = clone('Lp4AiCta_wrapper'); closing.id = 'book-demo'; q(closing, 'iconContainer').innerHTML = '<img src="/logo.png" width="60" height="68" alt="Flozio">';
    set(closing, 'Lp4AiCta_title', 'See your next sales day in Flozio.'); action(q(closing, 'Lp4AiCta_ctaButton'), 'Book a demo'); q(closing, 'Lp4AiCta_mockupContainer')?.remove();

    const bottom = clean(d.querySelector('[data-testid="bottom-navigation"]').cloneNode(true));
    const bottomBrand = q(bottom, '_logoButton_jp7j6_'); bottomBrand.innerHTML = mark; bottomBrand.classList.add('v3-brand'); bottomBrand.href = '#main'; bottomBrand.setAttribute('aria-label', 'Flozio home');
    q(bottom, '_socialFollowContainer_')?.remove(); bottom.querySelectorAll('footer').forEach(e=>e.remove());
    const cols = q(bottom, '_navigation_jp7j6_'); const colTemplate = cols.firstElementChild.cloneNode(true); cols.replaceChildren();
    const footerData = [ ['Get in touch', [['Book a demo',demo],['Contact Andrew','mailto:andrew@getflozio.com']]], ['Platform', [['Daily tasks','#daily-work'],['Flows & email','#platform'],['Conversations','#conversations'],['Deals','#intelligence']]], ['Team activity', [['Sales Floors','#sales-floors'],['Calling','#sales-floors'],['Leaderboards','#sales-floors']]], ['Connected work', [['Inbound','#inbound'],['Scheduling','#inbound'],['Automation','#approvals'],['Lead research','/features/lead-research']]], ['Intelligence', [['Lead scoring','#intelligence'],['Conversation intelligence','#conversations'],['Deal guidance','#intelligence'],['Approvals','#approvals']]], ['Explore', [['Product overview','#platform'],['Daily sales work','#daily-work'],['Team motivation','#sales-floors']]] ];
    for (const [title, entries] of footerData) { const col = colTemplate.cloneNode(true); const heading = col.querySelector('h2,h3,h4,button'); const link = col.querySelector('a'); if (!heading || !link) throw Error('Footer column anatomy changed'); const head = heading.cloneNode(true); head.textContent = title; if (head.tagName === 'BUTTON') { head.type = 'button'; head.setAttribute('aria-expanded', 'false'); head.dataset.footerToggle = ''; } const list = document.createElement('ul'); list.className = link.closest('ul')?.className || ''; for (const [text, href] of entries) { const li = document.createElement('li'); const a = link.cloneNode(false); a.href = href; a.textContent = text; li.append(a); list.append(li); } col.replaceChildren(head, list); cols.append(col); }
    bottom.querySelectorAll('picture').forEach(p => p.remove());
    const legal = clean(d.querySelector('[data-testid="footer"]').cloneNode(true)); q(legal, '_copyrightLockup_').textContent = '© 2026 Flozio';
    q(legal, '_legalLinks_').innerHTML = '<a class="ui" href="mailto:andrew@getflozio.com">Contact</a><a class="ui" href="#book-demo">Book a demo</a>';
    const styles = [...new Set([...d.querySelectorAll('link[rel="stylesheet"]')].map(e => e.getAttribute('href')).filter(h => h?.startsWith('/assets/clickup-reference/responses/') && h.endsWith('.css')))];
    const inline = [...d.querySelectorAll('style')].filter(e => /HomeHeroLongTitle|HomeHeroTabs0226|v4-homepage/.test(e.textContent) && !/FlozioLearningLoop|flozio-section-options/.test(e.textContent)).map(e => e.outerHTML).join('');
    const mainClass = d.querySelector('main')?.className || 'CuHome_mainWrapper__QDbpa';
    return { html: nav.outerHTML + mobileMenu.outerHTML + `<main class="${mainClass}">` + [heroFrame,mobile,tabs,daily,wall,brain,conversation,approvals,motivation,inbound,closing].map(e=>e.outerHTML).join('\n') + '</main>' + bottom.outerHTML + legal.outerHTML, styles, inline };
  }, { reference: renderedReference, sales: await fs.readFile('.component-lab-cache/lead-research/reference/sales.html', 'utf8'), icons });

  // Apply the researched standalone-page taxonomy through the same scoped updater.
  const mosaicInputs=await getMosaicInputs();
  const oldMosaic=await page.evaluate(html=>new DOMParser().parseFromString(html,'text/html').getElementById('capabilities').outerHTML,result.html);
  const updatedMosaic=await page.evaluate(applyMosaic,{sectionHtml:oldMosaic,sourceHtml:renderedReference,...mosaicInputs});
  result.html=result.html.replace(oldMosaic,updatedMosaic);

  const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Flozio — Your entire sales day. Built for action.</title><meta name="description" content="The complete sales platform for small teams. Run multichannel flows, capture conversations, and move deals forward with less busywork."><link rel="icon" href="/Flozio_Logo_32x32.png">${result.styles.map(h=>`<link rel="stylesheet" href="${h}">`).join('')}<link rel="stylesheet" href="/v3/sales-reference.css">${result.inline}<link rel="stylesheet" href="/v3/page.css"></head>`;
  await fs.writeFile('public/v3/index.html', `${head}<body class="isHomePage isStaticHomePage v4-homepage flozio-v3"><a class="v3-skip" href="#main">Skip to content</a>${result.html}<script src="/v3/page.js" defer></script></body></html>`);
} finally { await browser.close(); }

// Exact responsive feature-row CSS, extracted from the saved official sales page.
const postcss = require('postcss');
const css = postcss.parse(await fs.readFile('public/assets/clickup-sales-reference/a38250de86c615bd.css','utf8'));
function prune(parent) { for (const n of [...parent.nodes || []]) { if (n.type === 'rule') { if (!/_o5dei_|_10iw9_|\.display-|\.text-lg|\.ui.*title-(?:subtext|wrapper)|:root/.test(n.selector)) n.remove(); } else if (n.type === 'atrule' && n.nodes && ['media','supports','layer','container'].includes(n.name)) { prune(n); if (!n.nodes.length) n.remove(); } else n.remove(); } }
prune(css); await fs.writeFile('public/v3/sales-reference.css', css.toString());
await fs.writeFile('public/v3/asset-slots.json', JSON.stringify({ status:'private-preview-placeholders', publishBlocked:true, requiredScreens:['daily-task queue','flows and email','power dialer','conversation review','deal intelligence','Sales Floor','daily-task execution','routing and scheduling'], placeholders:[{file:'placeholders/workspace.png',source:'Hirael App Shell 04, unadapted published example',capture:'.component-lab-cache/homepage-v3/source-captures/source-workspace-1280.png'},{file:'placeholders/outreach.png',source:'Hirael App Shell 03, unadapted published example',capture:'.component-lab-cache/homepage-v3/source-captures/source-outreach-1280.png'},{file:'placeholders/sales-floor.webp',source:'https://www.orum.com/platform/salesfloor',asset:'https://cdn.sanity.io/images/w0eqmudi/production/b579515ad86f1fee4ed7be7e3184dca43dfda68f-1312x1400.heif?fm=webp&w=1312'}], launchDependencies:['Replace every third-party screenshot with an approved Flozio capture','Verify actual external CRM connectors and sync claims','Founder design acceptance']}, null, 2));
for (const [file, before] of Object.entries(hashes)) if (hash(await fs.readFile(file)) !== before) throw Error(`Protected file changed: ${file}`);
console.log('Built isolated /v3 from actual ClickUp modules. Protected pages unchanged.');
