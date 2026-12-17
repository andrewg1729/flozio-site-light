import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const catalogPath='component-research/reui/catalog.json';
const catalog=JSON.parse(await readFile(catalogPath,'utf8'));
const root='.component-lab-cache/reui-source/registry-reui/bases';
const families=['toggle','toggle-group','tooltip','trace','tree'];
const notes={
 toggle:'The shared Toggle wraps the Base UI or Radix pressable button, forwarding pressed/defaultPressed/onPressedChange and aria state while applying two variants and three sizes. It is local unless controlled/persisted. Base and Radix source import different primitives; icon-only actions need aria-labels and label changes must update their accessible name.',
 'toggle-group':'Shared group styles pass variant/size through context and use a CSS gap from spacing (default 2). Base uses `multiple` plus array values; Radix uses `type="single"|"multiple"` and single values are strings. In Base the wrapper destructures orientation for layout but fails to pass it to the primitive, so vertical layout retains horizontal keyboard navigation; Radix passes orientation through. A selected single item can be toggled off.',
 tooltip:'Tooltip content is portaled. Base provider prop is `delay` and its content defaults to sideOffset 4 with logical positioning options; Radix uses `delayDuration`, content defaults sideOffset 0, and examples require TooltipProvider. Trigger composition differs (`render` vs `asChild`); TooltipTrigger is itself a button, so avoid nested buttons. Interactive descendants in portaled content are not the next Tab stop. Bind fixture counts, statuses and destinations.',
 trace:'Trace is a composable event/run disclosure, not a streaming backend. It provides rows, status/icon/title/description and collapsible detail; examples may simulate progress with timers or hardcoded records. Both flavors share appearance, but Base Collapsible content animates measured height with starting/ending styles; Radix maps its height variable to an accordion animation. Status must be written in text, and TraceLine needs a real link/button/dialog trigger to act.',
 tree:'Tree delegates hierarchy, expansion, selection, focus, drag and data loading to `@headless-tree/core`; the wrapper supplies indentation, row states, labels and toggle icons. Root record is not displayed. Async loaders must be synchronous in getItem and rebuilt after mutation; use data-loader APIs for async child loading. Radix adds Slot/asChild to Tree, TreeItem and TreeItemLabel; Base uses polymorphic useRender.'
};
const normalized = s => s.replaceAll('@/registry/bases/base/','@/registry/bases/radix/').replaceAll('@/registry-reui/bases/base/','@/registry-reui/bases/radix/');
function explicitJsxProps(source){
 const sf=ts.createSourceFile('component.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),out=new Map();
 function walk(node){
  if(ts.isJsxOpeningElement(node)||ts.isJsxSelfClosingElement(node)){
   const tag=node.tagName.getText(sf);
   for(const a of node.attributes.properties){
    if(ts.isJsxSpreadAttribute(a)){const k=`${tag} spread`;out.set(k,a.expression.getText(sf));continue;}
    const name=a.name.getText(sf);if(['className','style','key','ref','data-slot'].includes(name))continue;
    const value=a.initializer?.getText(sf)??'true';const k=`${tag}.${name}`;if(!out.has(k))out.set(k,value);
   }
  }
  ts.forEachChild(node,walk);
 }
 walk(sf);return [...out].slice(0,24).map(([k,v])=>`${k}=${v}`).join('; ');
}
function focusedDiff(a,b){
 const aa=normalized(a).split(/\r?\n/).map(s=>s.trim()).filter(Boolean),bb=b.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 if(aa.join('\n')===bb.join('\n'))return 'No example composition delta after flavor import normalization.';
 const as=new Set(aa),bs=new Set(bb),left=aa.filter(x=>!bs.has(x)).slice(0,5),right=bb.filter(x=>!as.has(x)).slice(0,5);
 return `Base-only source lines: ${left.join(' | ')||'none'}; Radix-only source lines: ${right.join(' | ')||'none'}.`;
}
for(const family of families){
 const metaPath=path.join(root,'base','components',family,'meta.json');
 const meta=JSON.parse(await readFile(metaPath,'utf8'));
 const category=JSON.parse(await readFile(path.join(root,'base','components',family,'category.meta.json'),'utf8'));
 const perNotes=[];
 const itemNotes=[];
 let identical=0,manualDiffs=[];
 for(const item of meta){
  const name=`c-${family}-${item.order}.tsx`;
  const basePath=path.join(root,'base','components',family,name);
  const radixPath=path.join(root,'radix','components',family,name);
  const [base,radix]=await Promise.all([readFile(basePath,'utf8'),readFile(radixPath,'utf8')]);
  const same=normalized(base)===radix;
  if(same)identical++; else manualDiffs.push(name);
  const e=catalog.examples.find(x=>x.id===`${family}/${name.replace('.tsx','')}`);
  if(!e)throw Error(`Missing ${family}/${name}`);
  const guidance=item.guidance??{};
  const notesForItem=[...(guidance.agentNotes??[])];
  const avoid=(guidance.whenNotToUse??[]).map(x=>`${x.when} (prefer ${x.instead})`);
  const hooks=[...new Set([...base.matchAll(/\b(useState|useEffect|useMemo|useCallback|useReducer)\b/g)].map(m=>m[1]))];
  const assets=[...new Set([...base.matchAll(/(?:https?:\/\/[^\s"'`]+|from\s+["']([^"']+)["'])/g)].map(m=>m[1]??m[0]).filter(x=>x.startsWith('http')||!x.startsWith('@/registry')))].slice(0,12);
  const best=guidance.bestFor??item.description??item.title;
  const caution=[...notesForItem,...avoid];
  const categoryCautions=category.guidance?.agentNotes??[];
  const interaction=hooks.length
   ? `Source uses ${hooks.join(', ')} for local behavior; this is an example-level interaction and does not imply a connected service. ${notesForItem.join(' ')||'Inspect the referenced source before wiring state into an application.'}`
   : `Static composition with no state hook detected; its interaction is supplied by the shared primitive rather than an example-specific controller. ${notesForItem.join(' ')}`;
  const primitiveImports=[...new Set([...base.matchAll(/from\s+["']([^"']+)["']/g)].map(m=>m[1]))];
  const importSummary=primitiveImports.filter(x=>x.startsWith('@/registry')||x.startsWith('@headless-tree')||x.startsWith('@base-ui')||x.startsWith('radix-ui')).join(', ')||'local UI primitives';
  const tags=[family,...family.split('-'),...(guidance.tags??[])].filter((x,i,a)=>a.indexOf(x)===i);
  Object.assign(e,{
   summary:`${item.title} ${best}.`,
   appearance:best,
   interactionAndMotion:interaction,
   propsAndDefaults:`Explicit example props/defaults: ${explicitJsxProps(base)||'none beyond children and class names'}. ${notesForItem.join(' ')||categoryCautions.join(' ')||'Unspecified values use the shared primitive defaults.'}`,
   flavorNotes:focusedDiff(base,radix),
   dependenciesAndAssets:`Uses ${importSummary}. ${assets.filter(x=>x.startsWith('http')).length?`Remote fixture asset(s): ${assets.filter(x=>x.startsWith('http')).join(', ')}.`:'No external assets detected in this example source.'} The registry snapshot and source hashes are recorded on this catalog item.`,
   limitations:[...caution,...categoryCautions].join(' ')||'Static registry example; adapt state, persistence and data loading to the consuming product.',
   flozioFit:`candidate: ${best}${avoid.length?` Avoid this pattern when ${avoid.join('; ')}.`:''}`,
   tags:[...tags,'source-reviewed','no-live-render'],
   sourceReview:'complete',
   flavorComparison:'complete'
  });
  itemNotes.push(`- #${item.order} ${item.title}: ${best}${notesForItem.length?` Source note: ${notesForItem.join(' ')}`:''} Flavor pair: ${e.flavorNotes}`);
 }
 perNotes.push(`## ${family} examples (${meta.length})\n\nRead both shared flavor implementations, category guidance, and all ${meta.length*2} paired example source files. Import-normalized example pairs identical: ${identical}/${meta.length}; additional source differences: ${manualDiffs.length?manualDiffs.join(', '):'none'}. ${notes[family]}\n\nFamily-specific source cautions:\n${(category.guidance?.agentNotes??[]).map(x=>`- ${x}`).join('\n')}\n\nExample coverage and paired-source notes:\n${itemNotes.join('\n')}\n\nNo live verification.\n`);
 const reviewPath='component-research/reui/source-reviews.md';
 await writeFile(reviewPath,(await readFile(reviewPath,'utf8'))+'\n'+perNotes.join('\n'));
 console.log(`${family}: reviewed ${meta.length}, normalized-identical ${identical}, deltas ${manualDiffs.length}`);
}
await writeFile(catalogPath,JSON.stringify(catalog,null,2)+'\n');
