import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {getMosaicInputs} from './homepage-v3-mosaic.mjs';
const require=createRequire(new URL('../.component-lab-cache/kokonutui-source/package.json',import.meta.url));
const{chromium}=require('playwright-core');
const{catalog}=await getMosaicInputs();
const expected=[...catalog.central,...catalog.features];
const dir='.component-lab-cache/homepage-v3/mosaic';
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const results=[];
try{
  for(const width of[1440,768,390]){
    const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
    assert.equal((await page.goto('http://localhost:38471/v3',{waitUntil:'networkidle'})).status(),200);
    await page.locator('#capabilities').scrollIntoViewIfNeeded();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(250);
    const data=await page.locator('#capabilities').evaluate(e=>({
      count:e.dataset.featureCount,
      features:[...e.querySelectorAll('[data-feature]')].map(n=>({slug:n.dataset.feature,icon:n.dataset.icon,page:n.dataset.featurePage,label:n.getAttribute('aria-label'),href:n.dataset.featureHref,images:n.querySelectorAll('img').length,words:n.querySelector('[class*=smallTitle] p')?.textContent.trim().split(/\s+/).length,shape:decodeURIComponent((n.querySelector('img')?.getAttribute('src')||'').split(',').slice(1).join(','))})),
      text:e.innerText,
      overflow:document.documentElement.scrollWidth>innerWidth,
      dimensions:{width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)},
    }));
    assert.equal(data.features.length,expected.length);
    assert.equal(new Set(data.features.map(e=>e.slug)).size,expected.length);
    assert.equal(new Set(data.features.map(e=>e.icon)).size,expected.length);
    assert.equal(new Set(data.features.map(e=>e.shape)).size,expected.length,'Duplicate SVG geometry');
    assert(data.features.every(e=>e.images===1&&e.words<=2&&e.page.startsWith('/features/')));
    const centersUnchanged=await page.evaluate(sourceHtml=>{const source=new DOMParser().parseFromString(sourceHtml,'text/html');const actual=[...document.querySelectorAll('#capabilities [class*=parentTile__]')].map(e=>e.outerHTML);const original=[...source.querySelectorAll('[class*=CuWallOfFeatures_gridWrapper] [class*=parentTile__]')].map(e=>e.outerHTML);return JSON.stringify(actual)===JSON.stringify(original);},await fs.readFile('.component-lab-cache/homepage-v3/rendered-reference.html','utf8'));
    assert.equal(centersUnchanged,true,'Four original center tiles changed');
    assert.equal(/Google calendar|Microsoft calendar|Gmail|Outlook|Call outcomes|Field updates|Flow enrollment|Task creation|Rep status|Team rooms|Win celebrations|E-signature|Buying signal/i.test(data.text),false);
    assert.equal(data.overflow,false); assert.deepEqual(errors,[]);
    const styleProbe=()=>{
      const root=document.querySelector('[class*="CuWallOfFeatures_gridWrapper"]');
      const label=root.querySelector('[class*="smallTitle"] p');
      const button=label.closest('button');
      const properties=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color'];
      const pick=(e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]]));
      return {label:pick(label,properties),cell:pick(button,['display','flexDirection','backgroundColor','borderRadius','borderTopColor','borderTopWidth','width','height']),children:root.children.length,buttons:root.querySelectorAll('button').length};
    };
    const restoredStyle=await page.evaluate(styleProbe);
    const sourcePage=await browser.newPage({viewport:{width,height:1000}});
    await sourcePage.goto('http://localhost:38471/',{waitUntil:'domcontentloaded'});
    await sourcePage.locator('[class*="CuWallOfFeatures_gridWrapper"]').waitFor();
    await sourcePage.evaluate(()=>document.fonts.ready);
    assert.deepEqual(restoredStyle,await sourcePage.evaluate(styleProbe),'Cell typography/style or grid structure differs from original');
    await sourcePage.close();
    const dead=await page.locator('#capabilities a[href^="#"]').evaluateAll(links=>links.filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.href));
    assert.deepEqual(dead,[]);
    await page.locator('#capabilities').screenshot({path:`${dir}/${width}.png`});
    if(width===1440) {
      await page.locator('#capabilities').getByRole('button',{name:'Sales analytics',exact:true}).click();
      assert.equal(new URL(page.url()).hash,'#intelligence');
    }
    results.push({width,features:data.features.length,uniqueIcons:new Set(data.features.map(e=>e.icon)).size,dimensions:data.dimensions,errors});
    console.log(JSON.stringify(results.at(-1)));
    await page.close();
  }
  const page=await browser.newPage();
  const current=await fs.readFile('public/v3/index.html','utf8');
  const before=await fs.readFile(`${dir}/before.html`,'utf8');
  const without=async html=>{const s=await page.evaluate(h=>new DOMParser().parseFromString(h,'text/html').getElementById('capabilities').outerHTML,html);return html.replace(s,'')};
  assert.equal(await without(current),await without(before),'Unrelated v3 content changed');
  const protectedFiles=JSON.parse(await fs.readFile('.component-lab-cache/homepage-v3/protected-before.json','utf8'));
  for(const[file,hash]of Object.entries(protectedFiles))assert.equal(crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex'),hash,`Protected file changed ${file}`);
  await fs.writeFile(`${dir}/inspection.json`,JSON.stringify({results,outsideMosaicUnchanged:true,protectedPagesUnchanged:true},null,2));
}finally{await browser.close()}
