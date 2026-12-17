import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve('.component-lab-cache/vault-hyperiux-git');
const rev = '88a7b2e04f9fb78bf88918f6b5f529b0ae9ac73a';
const sha256 = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const indexPath = 'registry/index.json';
const index = JSON.parse(fs.readFileSync(path.join(root,indexPath),'utf8'));
const reviewsPath = path.resolve('component-research/vault-hyperiux/reviews.json');
const reviews = fs.existsSync(reviewsPath) ? JSON.parse(fs.readFileSync(reviewsPath,'utf8').replace(/^\uFEFF/,'')) : {};
const records = index.map((entry, order) => {
 const manifest = JSON.parse(fs.readFileSync(path.join(root,entry.registryPath),'utf8'));
 const review = reviews[entry.name] ?? null;
 const sources = (manifest.files ?? []).map(file => {
   const p = path.join(path.dirname(entry.registryPath),file.path).replaceAll('\\','/');
   return {path:p,target:file.target,sourceUrl:`https://github.com/Hyperiux-Immersion-Labs/hyperiux-components/blob/${rev}/${p}`,sha256:fs.existsSync(path.join(root,p))?sha256(path.join(root,p)):null};
 });
 sources.unshift({path:entry.registryPath,target:null,sourceUrl:`https://github.com/Hyperiux-Immersion-Labs/hyperiux-components/blob/${rev}/${entry.registryPath}`,sha256:sha256(path.join(root,entry.registryPath)),kind:'registry-manifest'});
 const primary = manifest.main ? path.join(path.dirname(entry.registryPath),manifest.main).replaceAll('\\','/') : sources[0]?.path ?? null;
 const primaryHash = primary && fs.existsSync(path.join(root,primary)) ? sha256(path.join(root,primary)) : null;
 return {
   id:entry.name,order,title:manifest.title ?? entry.title,category:manifest.category ?? entry.category,tier:manifest.tier ?? 'free',version:manifest.version ?? null,
   description:manifest.description ?? null,recordType:manifest.type ?? entry.type,sourceStatus:review?'source-reviewed':'discovered',
   sourcePath:primary,sourceUrl:primary?`https://github.com/Hyperiux-Immersion-Labs/hyperiux-components/blob/${rev}/${primary}`:null,
   sourceRevision:rev,sourceHash:primaryHash,sourceFiles:sources,
   officialEffectUrl:`https://vault.hyperiux.com/effects/${manifest.name}`,
   officialPreviewUrl:manifest.previewUrl?`https://vault.hyperiux.com${manifest.previewUrl}`:null,
   registryPath:entry.registryPath,registryManifestHash:sha256(path.join(root,entry.registryPath)),
   dependencies:manifest.dependencies ?? [],registryDependencies:manifest.registryDependencies ?? [],
   props:manifest.props ?? [],remixer:manifest.remixer ?? null,changelog:manifest.changelog ?? [],
   sourceReviewed:Boolean(review),sourcePartiallyReviewed:false,liveVerified:false,
   appearance:review?.appearance??null,behavior:review?.behavior??null,propsDefaults:review?.propsDefaults??null,limitations:review?.limitations??null,variantComparison:review?.variantComparison??null,flozioFit:review?.flozioFit??null,tags:review?.tags??[],
   evidence:review?'Direct implementation and pinned registry manifest inspected; source paths and hashes are recorded. Live verification not performed.':'Pinned free-source inventory metadata only; direct implementation review pending.'
 };
});
const next=records.find(r=>!r.sourceReviewed);
const result={library:'Vault Hyperiux',officialSite:'https://vault.hyperiux.com/',officialRepository:'https://github.com/Hyperiux-Immersion-Labs/hyperiux-components',inventoryRetrievedAt:'2026-10-29',sourceRevision:rev,license:'MPL-2.0 for free effect source; MIT applies only to CLI/MCP tooling',licensePath:'LICENSE_EFFECTS',registryIndexPath:indexPath,registryIndexHash:sha256(path.join(root,indexPath)),sourceCheckout:'.component-lab-cache/vault-hyperiux-git (pinned official public checkout)',scope:{officialCatalogue:'https://vault.hyperiux.com/ai-components.json',catalogueTotals:{effects:175,free:70,pro:105,categories:11},inScope:'70 effects listed in pinned public registry/index.json; free source is MPL-2.0.',paidBoundary:'105 Pro effects are private/protected and excluded from source review. Official catalogue metadata is the inventory reference; no Pro source is present in the public checkout.',inventoryNote:'Official LLM-info page and AI JSON disagree on some category subtotals; both report 175 overall. The AI JSON lists 70 free/105 Pro and is the detailed catalogue snapshot used here.'},counts:{records:records.length,sourceReviewed:records.filter(r=>r.sourceReviewed).length,sourcePartiallyReviewed:records.filter(r=>r.sourcePartiallyReviewed).length,liveVerified:0},cursor:{phase:'direct-source-review',nextItem:next?.id??null,nextIndex:next?.order??null,status:`${records.filter(r=>r.sourceReviewed).length}/${records.length} free-source records reviewed; 105 Pro items excluded; live verification 0`},records};
fs.writeFileSync(path.resolve('component-research/vault-hyperiux/catalog.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({records:records.length,first:records[0]?.id,last:records.at(-1)?.id,withSource:records.filter(r=>r.sourceFiles.length&&r.sourceFiles.every(f=>f.sha256)).length,categories:Object.fromEntries([...new Set(records.map(r=>r.category))].map(c=>[c,records.filter(r=>r.category===c).length]))},null,2));
