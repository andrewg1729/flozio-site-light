import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../.component-lab-cache/kokonutui-source/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const dir = '.component-lab-cache/homepage-v3';
await fs.mkdir(`${dir}/captures`, {recursive:true});
const browser = await chromium.launch({headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const report = [];
try {
  for (const width of [1440,768,390]) {
    const page = await browser.newPage({viewport:{width,height:1000},reducedMotion:width===390?'reduce':'no-preference'});
    const errors=[],failedAssets=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)failedAssets.push(`${r.status()} ${r.url()}`);});
    const response=await page.goto('http://localhost:38471/v3',{waitUntil:'networkidle'});
    assert.equal(response.status(),200);
    await page.evaluate(()=>document.fonts.ready);
    if(width===1440) {
      const tabs=page.getByRole('tab');
      for(let i=0;i<await tabs.count();i++) {
        await tabs.nth(i).click();
        assert.equal(await tabs.nth(i).getAttribute('aria-selected'),'true');
        assert.equal(await page.getByRole('tabpanel').count(),1);
      }
      await tabs.first().focus(); await page.keyboard.press('End');
      assert.equal(await tabs.last().getAttribute('aria-selected'),'true');
      await page.keyboard.press('Home');
      assert.equal(await tabs.first().getAttribute('aria-selected'),'true');
    } else {
      const toggle=page.locator('#v3-menu-toggle');
      await toggle.click(); assert.equal(await toggle.getAttribute('aria-expanded'),'true');
      await page.keyboard.press('Escape'); assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      await toggle.click(); await page.locator('#v3-mobile-menu').getByRole('link',{name:'Platform',exact:true}).click();
      assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      assert.equal(new URL(page.url()).hash,'#mobile-platform');
      const footer=page.locator('[data-footer-toggle]').first();
      await footer.scrollIntoViewIfNeeded(); await footer.click();
      assert.equal(await footer.getAttribute('aria-expanded'),'true');
    }
    const transcript=page.frameLocator('iframe[data-scene="transcript"]');
    await page.locator('iframe[data-scene="transcript"]').scrollIntoViewIfNeeded();
    await transcript.getByRole('button',{name:'Play',exact:true}).click();
    await transcript.getByRole('button',{name:'Pause',exact:true}).click();
    const approval=page.frameLocator('iframe[data-scene="approval"]');
    await page.locator('iframe[data-scene="approval"]').scrollIntoViewIfNeeded();
    const before=await approval.getByRole('button',{name:'Approve',exact:true}).count();
    await approval.getByRole('button',{name:'Approve',exact:true}).first().click();
    assert.equal(await approval.getByRole('button',{name:'Approve',exact:true}).count(),before-1);
    // Check the full vertical page, triggering native lazy image/frame loading.
    for(let y=0;y<await page.evaluate(()=>document.documentElement.scrollHeight);y+=800) {
      await page.evaluate(y=>scrollTo(0,y),y); await page.waitForTimeout(60);
    }
    await page.waitForTimeout(200);
    await page.evaluate(async()=>{
      await Promise.all([...document.images].filter(i=>i.checkVisibility()).map(async i=>{
        i.loading='eager';
        try{await i.decode()}catch{/* Recorded below as a broken image. */}
      }));
    });
    const metrics=await page.evaluate(()=>({
      height:document.documentElement.scrollHeight,
      overflow:document.documentElement.scrollWidth>innerWidth,
      h1s:document.querySelectorAll('h1').length,
      visibleH1s:[...document.querySelectorAll('h1')].filter(e=>e.getBoundingClientRect().height>0).length,
      font:getComputedStyle(document.querySelector('h1')).fontFamily,
      brokenImages:[...document.images].filter(i=>i.checkVisibility()&&(!i.complete||i.naturalWidth===0)).map(i=>i.src),
      brokenAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.getAttribute('href')),
      badLinks:[...document.querySelectorAll('a')].filter(a=>/clickup\.com|href="#"/.test(a.outerHTML)).map(a=>a.href),
      demos:[...document.querySelectorAll('a')].filter(a=>a.textContent.trim()==='Book a demo').map(a=>a.href),
      // The founder explicitly asked to retain the original four mosaic center tiles.
      oldCopy:(()=>{const copy=document.body.cloneNode(true);copy.querySelectorAll('#capabilities [class*="parentTile__"]').forEach(e=>e.remove());return /Projects|Brain MAX|Super Agents|384%|5\+ million|SOC 2|ISO 27001|Cookie Preferences|Every deal sharpens/.test(copy.textContent)})(),
      placeholders:document.querySelectorAll('[data-placeholder-caption]').length,
      sections:[...document.querySelectorAll('main>section,main>div[id]')].map(e=>({id:e.id,top:Math.round(e.getBoundingClientRect().top+scrollY),height:Math.round(e.getBoundingClientRect().height)})),
    }));
    assert.equal(metrics.overflow,false); assert.equal(metrics.h1s,1); assert.equal(metrics.visibleH1s,1);
    assert.deepEqual(metrics.brokenImages,[]); assert.deepEqual(metrics.brokenAnchors,[]); assert.deepEqual(metrics.badLinks,[]);
    assert.equal(metrics.oldCopy,false); assert.equal(errors.length,0); assert.equal(failedAssets.length,0);
    // Check the selected picture source; preserved reference markup can contain unused fallbacks.
    const imageUrls=await page.evaluate(()=>[...new Set([...document.images].map(i=>i.currentSrc||i.src))]);
    for(const url of imageUrls) {
      if(url.startsWith('data:')) {
        assert(await page.evaluate(async src=>{const img=new Image();img.src=src;try{await img.decode();return img.naturalWidth>0}catch{return false}},url),'Inline image unavailable');
      } else assert.equal((await page.request.get(url)).status(),200,`Image URL unavailable: ${url}`);
    }
    assert(metrics.demos.every(u=>u==='https://calendly.com/andrew-outsales/website-follow-up'||u.endsWith('#book-demo')));
    for(const f of page.frames().slice(1)) assert.equal(await f.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    // Restore fixture state before recording final screenshots.
    await page.reload({waitUntil:'networkidle'});
    for(const id of ['daily-work','capabilities','intelligence','conversations','approvals','sales-floors','inbound','book-demo']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded(); await page.waitForTimeout(100);
      await page.locator(`#${id}`).screenshot({path:`${dir}/captures/${width}-${id}.png`});
    }
    await page.evaluate(()=>scrollTo(0,0)); await page.waitForTimeout(150);
    await page.screenshot({path:`${dir}/captures/${width}-full.png`,fullPage:true});
    await page.screenshot({path:`${dir}/captures/${width}-hero.png`});
    report.push({width,errors,failedAssets,...metrics});
    console.log(JSON.stringify({width,status:'pass',height:metrics.height,placeholders:metrics.placeholders}));
    await page.close();
  }
  const protectedFiles=JSON.parse(await fs.readFile(`${dir}/protected-before.json`,'utf8'));
  for(const[file,expected]of Object.entries(protectedFiles)) assert.equal(crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex'),expected,`Protected file changed: ${file}`);
  await fs.writeFile(`${dir}/inspection.json`,JSON.stringify({technical:'passed',designApproval:'pending',launchReady:false,protectedFilesUnchanged:true,report},null,2));
} finally { await browser.close(); }
