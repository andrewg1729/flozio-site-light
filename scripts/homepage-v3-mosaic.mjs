import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

export async function getMosaicInputs() {
  const catalog = JSON.parse(await fs.readFile('component-previews/homepage-v3/mosaic-features.json', 'utf8'));
  const entries = [...catalog.central, ...catalog.features];
  assert(entries.every(e=>e.label.trim().split(/\s+/).length<=2),'Maximum two words per mosaic cell');
  assert.equal(new Set(entries.map(e=>e.slug)).size, entries.length, 'Duplicate mosaic topic');
  assert.equal(new Set(entries.map(e=>e.icon)).size, entries.length, 'Every mosaic tile needs a distinct icon');
  const require = createRequire(new URL('../component-previews/homepage-v3/build-deps/package.json', import.meta.url));
  const React = require('react');
  const {renderToStaticMarkup} = require('react-dom/server');
  const lucide = require('lucide-react');
  const icons = Object.fromEntries(entries.map(e=>{
    assert(lucide[e.icon], `Unknown Lucide icon: ${e.icon}`);
    return [e.icon, renderToStaticMarkup(React.createElement(lucide[e.icon], {size:24,strokeWidth:1.5,color:'#838383','aria-hidden':true}))];
  }));
  const shapes = Object.values(icons).map(svg=>svg.replace(/class="[^"]*"/g,''));
  assert.equal(new Set(shapes).size, entries.length, 'Different icon names must not resolve to identical SVG geometry');
  return {catalog,icons};
}

// Use the exact original grid, including all four untouched center tiles.
// Outer cells retain their own original wrappers, buttons, <p> labels and icon hosts.
export function applyMosaic({sectionHtml,sourceHtml,catalog,icons}) {
  const doc=new DOMParser().parseFromString(sectionHtml,'text/html');
  const section=doc.getElementById('capabilities');
  const source=new DOMParser().parseFromString(sourceHtml,'text/html');
  const originalGrid=source.querySelector('[class*="CuWallOfFeatures_gridWrapper"]');
  if(!section||!originalGrid)throw Error('Missing native mosaic');
  const grid=doc.importNode(originalGrid,true);
  section.querySelector('[class*="gridWrapper"]').replaceWith(grid);
  const titles=[...grid.querySelectorAll('[class*="smallTitle"]')];
  if(titles.length!==catalog.features.length)throw Error('Every original outer cell needs a label/icon input');
  titles.forEach((title,i)=>{
    const entry=catalog.features[i];
    const button=title.closest('button');
    if(!button)throw Error('Native feature button missing');
    if(entry.label.trim().split(/\s+/).length>2)throw Error('More than two words: '+entry.label);
    (title.querySelector('p')||title).textContent=entry.label;
    let image=button.querySelector('img');
    if(!image){
      const svg=button.querySelector('svg');
      if(!svg)throw Error('Native icon missing');
      image=doc.createElement('img');
      image.width=Number(svg.getAttribute('width'))||24;
      image.height=Number(svg.getAttribute('height'))||24;
      image.loading='lazy';
      image.decoding='async';
      svg.replaceWith(image);
    }
    image.src='data:image/svg+xml,'+encodeURIComponent(icons[entry.icon]);
    image.alt='';
    button.dataset.feature=entry.slug;
    button.dataset.featureHref=entry.href;
    button.dataset.featurePage='/features/'+entry.slug;
    button.dataset.icon=entry.icon;
    button.setAttribute('aria-label',entry.pageTitle||entry.label);
  });
  section.dataset.featureCount=String(catalog.features.length);
  section.dataset.taxonomy='reference-grid-icons-and-words-only';
  return section.outerHTML;
}
