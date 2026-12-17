import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const catalogPath='component-research/reui/catalog.json';
const catalog=JSON.parse(await readFile(catalogPath,'utf8'));
const sourceRoot='.component-lab-cache/reui-source/registry-reui/bases';
const files=['data-grid.tsx','data-grid-cell-selection.tsx','data-grid-column-filter.tsx','data-grid-column-header.tsx','data-grid-column-visibility.tsx','data-grid-i18n.tsx','data-grid-pagination.tsx','data-grid-scroll-area.tsx','data-grid-table-dnd-rows.tsx','data-grid-table-dnd.tsx','data-grid-table-virtual.tsx','data-grid-table.tsx'];
const normalize=s=>s.replaceAll('/bases/base/','/bases/radix/');
const implementations=[];
for(const file of files){
 const [base,radix]=await Promise.all(['base','radix'].map(async flavor=>{
  const sourcePath=path.join(sourceRoot,flavor,'reui','data-grid',file).replaceAll('\\','/');
  const data=await readFile(sourcePath);
  return {sourcePath,sourceSha256:createHash('sha256').update(data).digest('hex'),sourceText:data.toString('utf8')};
 }));
 implementations.push({file,baseSourcePath:base.sourcePath,radixSourcePath:radix.sourcePath,baseSha256:base.sourceSha256,radixSha256:radix.sourceSha256,identicalAfterLocalFlavorImportNormalization:normalize(base.sourceText)===radix.sourceText});
}
const audit={
 name:'Data Grid',category:'data-grid',status:'complete',sourceRevision:catalog.sourceRevision,license:catalog.repositoryLicense,
 sourceRoot:catalog.sourceRoot,files:implementations,
 counts:{sharedFiles:files.length,identicalAfterLocalFlavorImportNormalization:implementations.filter(x=>x.identicalAfterLocalFlavorImportNormalization).length,flavorSpecificAdaptations:implementations.filter(x=>!x.identicalAfterLocalFlavorImportNormalization).length,examplePairs:34},
 directDependencies:{'@tanstack/react-table':'9.0.0','@tanstack/react-virtual':'3.14.5','@dnd-kit/core':'6.3.1','@dnd-kit/modifiers':'9.0.0','@dnd-kit/sortable':'10.0.0','@dnd-kit/utilities':'3.2.2'},
 themes:['Vega','Nova','Maia','Lyra','Mira','Luma','Sera','Rhea'],
 flavorNotes:[
  'Seven of twelve grid implementation files are identical after rewriting local Base import paths to Radix. The other five differences are the Base/Radix adapter points recorded in source-reviews.md.',
  'Column filtering and column visibility use Base render props versus Radix asChild for trigger composition.',
  'Column header submenus explicitly request side="right" in Base and rely on the Radix submenu default; menu trigger composition is render versus asChild.',
  'Pagination configures Base SelectContent with align="start" and alignItemWithTrigger={false}; Radix uses position="popper" and align="start" with its Radix trigger-width token.',
  'Row-selection checkboxes use Base indeterminate prop and stop click bubbling. Radix encodes indeterminate in checked="indeterminate" but does not stop bubbling at this wrapper; when using onRowClick, selection clicks can also reach the row callback and should be separated by the consumer.'
 ],
 nextAudit:'date-selector'
};
catalog.sharedImplementationAudits=[...(catalog.sharedImplementationAudits??[]).filter(x=>x.category!=='data-grid'),audit];
catalog.sharedAuditCursor='date-selector';
catalog.counts.sharedImplementationAuditsComplete=catalog.sharedImplementationAudits.filter(x=>x.status==='complete').length;
catalog.counts.sharedImplementationAuditsPending=9-catalog.counts.sharedImplementationAuditsComplete;
await writeFile(catalogPath,JSON.stringify(catalog,null,2)+'\n');

const reviewPath='component-research/reui/source-reviews.md';
const note="\n### Shared Data Grid implementation and theme audit\n\nAudited the twelve Base/Radix grid implementation files and eight named themes. The source-grounded appearance, feature defaults, interaction/motion paths, accessibility, limitations, Flozio fit, flavor differences and next audit cursor are recorded in [shared-implementation-audits.md](shared-implementation-audits.md); exact file paths and SHA-256 hashes are in the catalog audit object. No live render was performed.\n";
const existing=await readFile(reviewPath,'utf8');
const marker='### Shared Data Grid implementation and theme audit';
const base=existing.includes(marker)?existing.slice(0,existing.indexOf(marker)):existing;
await writeFile(reviewPath,base+note+'\n');
console.log(`Recorded Data Grid shared audit across ${implementations.length} flavor file pairs.`);
