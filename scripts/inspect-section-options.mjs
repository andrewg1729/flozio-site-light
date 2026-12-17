import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
const require = createRequire(new URL('../.component-lab-cache/kokonutui-source/package.json',import.meta.url));
const { chromium }=require('playwright-core');
await fs.mkdir('.component-lab-cache/flozio-options-preview',{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-sandbox']});
try {
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:38471/?section-option=1',{waitUntil:'domcontentloaded'});
  await page.locator('#flozio-section-options').waitFor({timeout:20000});
  for(let i=0;i<5;i++){
   await page.locator(`[data-option="${i}"]`).click();
   await page.waitForTimeout(500);
   await page.locator('#flozio-section-options').scrollIntoViewIfNeeded();
   if(i===2){await page.locator('.fo-library-host').getByRole('button',{name:'Play',exact:true}).click();await page.waitForTimeout(400);}
   if(i===3){await page.locator('.fo-library-host').getByRole('button',{name:/2 sources/}).click();}
   if(i===4){await page.locator('.fo-library-host').getByRole('button').first().focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(200);}
   await page.locator('#flozio-section-options').screenshot({path:`.component-lab-cache/flozio-options-preview/${width}-${i+1}.png`});
   console.log(JSON.stringify({width,option:i+1,heading:await page.locator('#flozio-section-options .fo-heading h2').innerText(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors}));
  }
  await page.close();
 }
}finally{await browser.close();}
