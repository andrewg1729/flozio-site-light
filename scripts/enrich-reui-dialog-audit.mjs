import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const p='component-research/reui/catalog.json',c=JSON.parse(await readFile(p,'utf8'));
const root='.component-lab-cache/reui-source',fileRows=[];
for(const flavor of ['base','radix']){const sourcePath=`${root}/registry/bases/${flavor}/ui/dialog.tsx`,data=await readFile(sourcePath);fileRows.push({flavor,sourcePath:sourcePath.replaceAll('\\','/'),sourceSha256:createHash('sha256').update(data).digest('hex')})}
const styles=[];for(const theme of ['vega','nova','maia','lyra','mira','luma','rhea','sera']){const sourcePath=`${root}/registry/styles/style-${theme}.css`,data=await readFile(sourcePath);styles.push({theme,sourcePath:sourcePath.replaceAll('\\','/'),sourceSha256:createHash('sha256').update(data).digest('hex')})}
const audit={name:'Dialog',category:'dialog',status:'complete',sourceRevision:c.sourceRevision,license:c.repositoryLicense,sharedFlavorImplementationFiles:fileRows,themeStyles:styles,counts:{flavorWrappers:2,themeStyles:8,examplePairs:10},directDependencies:{'@base-ui/react':'1.5.0','radix-ui':'1.6.2'},nextAudit:'emoji-picker'};
c.sharedImplementationAudits=[...(c.sharedImplementationAudits??[]).filter(x=>x.category!=='dialog'),audit];c.sharedAuditCursor='emoji-picker';c.counts.sharedImplementationAuditsComplete=c.sharedImplementationAudits.filter(x=>x.status==='complete').length;c.counts.sharedImplementationAuditsPending=9-c.counts.sharedImplementationAuditsComplete;
await writeFile(p,JSON.stringify(c,null,2)+'\n');
const rp='component-research/reui/source-reviews.md',old=await readFile(rp,'utf8'),marker='## Dialog shared implementation and theme audit';
const note='\n### Shared Dialog implementation/theme audit\n\nCompared the Base/Radix dialog wrappers and all eight named theme styles. Hashes, source paths, visual treatments, 100ms fade/zoom motion, primitive composition differences, limitations and Flozio fit are recorded in [shared-implementation-audits.md](shared-implementation-audits.md) and the catalog manifest. No live render was performed.\n';
await writeFile(rp,(old.includes(marker)?old.slice(0,old.indexOf(marker)):old)+note);
console.log('Recorded Dialog shared audit with 2 flavor wrappers and 8 theme sheets.');
