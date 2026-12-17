import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {applyMosaic,getMosaicInputs} from './homepage-v3-mosaic.mjs';
const require=createRequire(new URL('../.component-lab-cache/kokonutui-source/package.json',import.meta.url));
const {chromium}=require('playwright-core');
const {catalog,icons}=await getMosaicInputs();
const file='public/v3/index.html';
const html=await fs.readFile(file,'utf8');
const sourceHtml=await fs.readFile('.component-lab-cache/homepage-v3/rendered-reference.html','utf8');
const cache='.component-lab-cache/homepage-v3/mosaic';
await fs.mkdir(cache,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
  const page=await browser.newPage();
  const oldSection=await page.evaluate(html=>new DOMParser().parseFromString(html,'text/html').getElementById('capabilities').outerHTML,html);
  assert(html.includes(oldSection),'Section must match exact source bytes for a scoped replacement');
  const newSection=await page.evaluate(applyMosaic,{sectionHtml:oldSection,sourceHtml,catalog,icons});
  const result=html.replace(oldSection,newSection);
  assert.equal(html.replace(oldSection,''),result.replace(newSection,''),'Content outside mosaic changed');
  if(!await fs.stat(`${cache}/before.html`).catch(()=>null))await fs.writeFile(`${cache}/before.html`,html);
  await fs.writeFile(`${cache}/scope.json`,JSON.stringify({features:catalog.features.length+catalog.central.length,uniqueIcons:Object.keys(icons).length,nonMosaicSha256:crypto.createHash('sha256').update(html.replace(oldSection,'')).digest('hex'),outsideMosaicUnchanged:true},null,2));
  await fs.writeFile(file,result);
  console.log(`Updated only the v3 mosaic: ${Object.keys(icons).length} feature topics, all icons unique.`);
}finally{await browser.close()}
