import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(process.cwd()+'/.component-lab-cache/kokonutui-source/package.json');
const{chromium}=require('playwright-core');
const cache='.component-lab-cache/lead-research/revision';
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const report=[];
try{
 for(const[width,reducedMotion]of [[1440,'no-preference'],[390,'reduce']]){
  const page=await browser.newPage({viewport:{width,height:1000},reducedMotion});
  const errors=[],failed=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push(r.url())});
  const response=await page.goto('http://localhost:38471/features/lead-research',{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>document.fonts.ready);
  for(const h of await page.locator('[data-research-visual]').all()){await h.scrollIntoViewIfNeeded();await page.waitForTimeout(350)}
  const research=page.locator('[data-research-visual="research"]');
  let stops=true;
  if(reducedMotion!=='reduce'){
   await research.getByRole('button',{name:/stop/i}).click();
   stops=await research.getByText('Stopped by you',{exact:true}).isVisible();
   await research.getByRole('button',{name:'Run again',exact:true}).click();
  }
  await research.getByText('Opening ready for review',{exact:true}).waitFor({timeout:12000});
  const citation=research.locator('[data-slot="citation-trigger"]').first();let citationOpens=false;
  if(await citation.count()){await citation.click();citationOpens=await citation.getAttribute('aria-expanded')==='true';await page.keyboard.press('Escape')}
  const context=page.locator('[data-research-visual="context"]');
  const excerpt=context.getByRole('button',{name:/show excerpt/i}).first();await excerpt.click();const excerptOpens=await context.getByText('The example company is expanding into a new region and preparing new sales reps.',{exact:true}).isVisible();await excerpt.click();
  const transcript=page.locator('[data-research-visual="conversation"]');await transcript.getByRole('button',{name:'Play',exact:true}).click();
  const plays=await transcript.getByRole('button',{name:'Pause',exact:true}).isVisible();await transcript.getByRole('button',{name:'Pause',exact:true}).click();
  let menuCloses=true;if(width===390){await page.locator('.mobile-menu summary').click();await page.keyboard.press('Escape');menuCloses=await page.locator('.mobile-menu').evaluate(e=>!e.open)}
  await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.waitForTimeout(500);
  const state=await page.evaluate(()=>{
   const hero=document.querySelector('#hero-sales-story').shadowRoot;
   const targets=[...document.querySelectorAll('[data-research-visual]')].map(h=>h.shadowRoot?.querySelector('.uai-theme,.library-theme'));
   const visible=[document.body.innerText,hero.querySelector('section')?.innerText,...targets.map(t=>t?.innerText)].join('\n');
   const anchors=[...document.querySelectorAll('a[href^="#"]')];
   const rows=[...document.querySelectorAll('[class*="_wrapper_o5dei_"]')].map(row=>({copy:row.querySelector('[class*="_contentWrapper_o5dei_"]').getBoundingClientRect().toJSON(),visual:row.querySelector('[class*="_mediaWrapper_o5dei_"]').getBoundingClientRect().toJSON()}));
   return{overflow:document.documentElement.scrollWidth>innerWidth,height:document.documentElement.scrollHeight,h1Count:document.querySelectorAll('h1').length+hero.querySelectorAll('h1').length,font:getComputedStyle(hero.querySelector('h2')).fontFamily,fontLoaded:document.fonts.check('600 60px Jakarta'),brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),brokenAnchors:anchors.map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1))),demoLeak:/clickup|grocers|€41|Flush tokens|field study|38%|super agents/i.test(visible),altLeak:[...document.images].some(i=>/clickup/i.test(i.alt)),rows,mounts:targets.length,oldHomepageBlocks:document.querySelectorAll('[data-lead-component],.CuHomeSecurity_wrapper__qzEwB,.Lp4AiCta_wrapper__P26gj').length};
  });
  await page.screenshot({path:`${cache}/${width}-full.png`,fullPage:true});await page.screenshot({path:`${cache}/${width}-hero.png`});
  report.push({width,reducedMotion,status:response.status(),errors,failed,stops,restarts:true,citationOpens,excerptOpens,plays,menuCloses,...state});await page.close();
 }
}finally{await browser.close()}
const hashes=JSON.parse(await fs.readFile(cache+'/protected-hashes.json','utf8'));for(const[file,hash]of Object.entries(hashes))if(crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex')!==hash)throw Error('Protected file changed: '+file);
await fs.writeFile(cache+'/inspection.json',JSON.stringify({report,protectedFilesUnchanged:Object.keys(hashes)},null,2));console.log(JSON.stringify(report));
if(report.some(r=>r.status!==200||r.errors.length||r.failed.length||r.overflow||r.brokenImages.length||r.brokenAnchors.length||r.demoLeak||r.altLeak||r.oldHomepageBlocks||!r.stops||!r.excerptOpens||!r.plays||!r.menuCloses||r.h1Count!==1||!r.fontLoaded))process.exitCode=1;
