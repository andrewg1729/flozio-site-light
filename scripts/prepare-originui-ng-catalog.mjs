import { createHash } from 'node:crypto';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root='.component-lab-cache/originui-ng-source';
const manifest=JSON.parse(await readFile(`${root}/apps/origin-ui/src/registry.json`,'utf8'));
let previous={};try{previous=JSON.parse(await readFile('component-research/originui-ng/catalog.json','utf8'))}catch{}
const revision=(await (await import('node:child_process')).execFileSync('git',['-c','safe.directory=*','-C',root,'rev-parse','HEAD'],{encoding:'utf8'})).trim();
async function fileRow(rel){const bytes=await readFile(`${root}/${rel}`);return {sourcePath:`${root}/${rel}`,sha256:createHash('sha256').update(bytes).digest('hex')}}
const components=[];const examples=[];const other=[];
for(const item of manifest.items){
  if(item.type==='registry:ui'){
    const pkgDir=`packages/components/${item.name}`;
    const all=[];
    async function walk(dir){for(const ent of await readdir(`${root}/${dir}`,{withFileTypes:true})){const rel=`${dir}/${ent.name}`;if(ent.isDirectory())await walk(rel);else if(/\.(ts|html|css|scss)$/.test(ent.name)&&!/(spec|test)\./.test(ent.name))all.push(await fileRow(rel))}}
    await walk(pkgDir);
    const prior=previous.sharedComponents?.find(x=>x.id===item.name)??{};
    components.push({...prior,id:item.name,type:item.type,officialStatus:'published-registry-ui',license:'MIT',dependencies:item.dependencies??[],sourceFiles:all,sourceReview:prior.sourceReview??'pending',flavorComparison:'single Angular implementation; no published flavor',description:prior.description??'',appearance:prior.appearance??'',behavior:prior.behavior??'',propsAndDefaults:prior.propsAndDefaults??'',limitations:prior.limitations??'',flozioFit:prior.flozioFit??'',tags:prior.tags??[]});
  }else if(item.type==='registry:component'){
    const category=item.name.replace(/-\d+$/,'');
    const sources=[];
    for(const file of item.files??[])sources.push({...(await fileRow(`apps/origin-ui/src/${file.path}`)),type:file.type,path:file.path});
    const prior=previous.examples?.find(x=>x.id===item.name)??{};
    examples.push({...prior,id:item.name,category,type:item.type,officialStatus:'published-registry-example',license:'MIT',dependencies:item.dependencies??[],sourceFiles:sources,sourceReview:prior.sourceReview??'pending',flavorComparison:'single Angular example; no published flavor',description:prior.description??'',appearance:prior.appearance??'',behavior:prior.behavior??'',propsAndDefaults:prior.propsAndDefaults??'',assets:prior.assets??[],limitations:prior.limitations??'',flozioFit:prior.flozioFit??'',tags:prior.tags??[]});
  }else other.push({id:item.name,type:item.type,files:item.files??[],status:'inventory-only'});
}
const packageOnly=[];
for(const ent of await readdir(`${root}/packages/components`,{withFileTypes:true}))if(ent.isDirectory()&&ent.name!=='utils'&&!components.some(c=>c.id===ent.name)){const files=[];async function walk(dir){for(const f of await readdir(`${root}/${dir}`,{withFileTypes:true})){const rel=`${dir}/${f.name}`;if(f.isDirectory())await walk(rel);else if(/\.(ts|html|css|scss)$/.test(f.name)&&!/(spec|test)\./.test(f.name))files.push(await fileRow(rel))}}await walk(`packages/components/${ent.name}`);packageOnly.push({id:ent.name,status:'source-present-registry-ui-missing',license:'MIT',sourceFiles:files,description:'Not a registry:ui item at this pinned revision; inspect usage/docs before classifying as published or released.'})}
const catalog={library:'Origin UI NG',officialHomepage:'https://www.originui-ng.com/',officialRepository:'https://github.com/radix-ng/origin-ui',retrievedAt:'2026-10-27',sourceRevision:revision,repositoryLicense:'MIT',sourceTerms:'The site README says examples/tutorial demos may not be redistributed or resold. Source checkout remains in the ignored cache; tracked catalog stores source links, hashes, and analysis only.',framework:'Angular 20 + Tailwind CSS 4; Radix NG 0.50.0 and Angular CDK where declared',counts:{registryUiComponents:components.length,registryExamples:examples.length,packageOnlyComponents:packageOnly.length,otherRegistryItems:other.length,sourceReviewedComponents:0,sourceReviewedExamples:0,liveVerified:0},reviewCursor:{phase:'shared-component-source',nextItem:components.length?'component/'+components[0].id:(examples[0]?.id??null)},sharedComponents:components,examples,packageOnlyComponents:packageOnly,otherRegistryItems:other};
await writeFile('component-research/originui-ng/catalog.json',JSON.stringify(catalog,null,2)+'\n');
console.log(JSON.stringify({revision,counts:catalog.counts,cursor:catalog.reviewCursor.nextItem},null,2));
