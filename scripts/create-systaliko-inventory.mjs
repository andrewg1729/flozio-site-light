import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const root='.component-lab-cache/systaliko-ui-source'
const out='component-research/systaliko-ui'
const commit='ed82dae1ed03605ceea1415f92a45399eb76b111'
const readJson=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'))
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')
const repo='https://github.com/YoucefBnm/Systaliko-UI'
const registry=readJson('public/r/registry.json')
const itemByName=new Map(registry.items.map(x=>[x.name,x]))
const demos=[]
for(const file of walk(path.join(root,'registry/demo')).filter(x=>path.basename(x)==='registry-item.json')){
  const metaPath=path.relative(root,file).replaceAll('\\','/')
  const meta=readJson(metaPath)
  const base=(meta.registryDependencies??[]).map(x=>x.split('/').at(-1).replace(/\.json$/,''))[0]??null
  demos.push({id:meta.name,baseId:base,category:metaPath.split('/').at(-2),title:meta.title??meta.name,description:meta.description??'',registryDependencies:meta.registryDependencies??[],dependencies:meta.dependencies??[],files:(meta.files??[]).map(f=>({path:f.path,type:f.type,target:f.target,sha256:hash(f.path),sourceUrl:`${repo}/blob/${commit}/${f.path}`})),registryMetadataPath:metaPath,registryMetadataSha256:hash(metaPath),sourceReviewed:false,reviewStatus:'pending'})
}
const examplesByBase=new Map()
for(const d of demos){if(d.baseId){if(!examplesByBase.has(d.baseId))examplesByBase.set(d.baseId,[]);examplesByBase.get(d.baseId).push(d.id)}}
const components=registry.items.map(item=>{
  const registryMetadataPath=`public/r/${item.name}.json`
  const metadata=fs.existsSync(path.join(root,registryMetadataPath))?readJson(registryMetadataPath):item
  const files=(metadata.files??[]).map(f=>({path:f.path,type:f.type,target:f.target,sha256:fs.existsSync(path.join(root,f.path))?hash(f.path):null,sourceUrl:`${repo}/blob/${commit}/${f.path}`}))
  const registryMetadataSha256=fs.existsSync(path.join(root,registryMetadataPath))?hash(registryMetadataPath):null
  const category=files[0]?.path?.split('/')[1]??(item.type==='registry:style'?'style':'support')
  const isStyle=item.type==='registry:style'
  return {id:item.name,title:item.title??item.name,category,registryType:item.type,scope:isStyle?'support-style':(['registry:block','registry:ui','registry:component'].includes(item.type)?'visual-component':'supporting-registry-item'),description:item.description??'',dependencies:item.dependencies??[],registryDependencies:item.registryDependencies??[],files,registryMetadataPath,registryMetadataSha256,examples:examplesByBase.get(item.name)??[],sourceStatus:'source-located',reviewStatus:'pending',flavorComparison:'single published React/TypeScript source flavor; examples reviewed separately',appearance:'',motionAndInteraction:'',propsAndDefaults:'',dependenciesAndAssets:'',limitations:'',flozioFit:'',fitRationale:'',tags:[],evidence:''}
})
const docsRoot=path.join(root,'content/docs')
const docs=[]
for(const file of walk(docsRoot).filter(x=>x.endsWith('.mdx'))){const p=path.relative(root,file).replaceAll('\\','/');const body=fs.readFileSync(file,'utf8');const slug=p.replace(/^content\/docs\//,'').replace(/\.mdx$/,'');if(slug.startsWith('templates/'))docs.push({id:slug.split('/').at(-1),slug,title:(body.match(/^title:\s*(.+)$/m)?.[1]??slug),sourceDoc:p,sourceDocSha256:hash(p),kind:'template',sourceStatus:'external-template-source',livePreview:(body.match(/TemplatePreview url="([^"]+)/)?.[1]??null),externalSource:(body.match(/TemplateOpen\s+url="([^"]+)/)?.[1]??null),sourceReviewed:false,availability:'free claim in docs; template repository license not checked'})}
const counts=Object.fromEntries([...new Set(registry.items.map(x=>x.type))].sort().map(type=>[type,registry.items.filter(x=>x.type===type).length]))
const catalog={library:'Systaliko UI',homepage:'https://systaliko-ui.vercel.app/',repository:`${repo}.git`,documentation:'https://systaliko-ui.vercel.app/',revision:commit,revisionDate:'2026-08-31',license:'MIT',licensePath:'LICENSE',scope:{pinnedRepositoryCommit:commit,registryJsonPath:'public/r/registry.json',registryMetadataCount:registry.items.length,registryJsonFiles:fs.readdirSync(path.join(root,'public/r')).filter(x=>x.endsWith('.json')&&x!=='registry.json').length,registryTypeCounts:counts,sourceComponents:components.filter(x=>x.scope==='visual-component').length,supportingItems:components.filter(x=>x.scope!=='visual-component').length,examples:demos.length,templates:docs.length,beta:true,paidItems:'No paid registry boundary found in pinned registry; eight free-labeled template listings tracked separately, their external repositories/licenses are not covered by the core MIT license.'},counts:{registryItems:components.length,reviewedRegistryItems:0,examples:demos.length,reviewedExamples:0,sourceReviewedComponents:0,sourceReviewedPayloads:0,liveVerifiedComponents:0},reviewCursor:{nextComponent:components[0]?.id??null,nextExample:demos.find(x=>x.baseId===components[0]?.id)?.id??null},components,examples:demos,templates:docs,excludedOrUnverified:[{id:'templates-external-repositories',status:'separate-source-license-not-checked',reason:'The docs list template repositories and preview sites outside the pinned Systaliko-UI repository; these are whole-site templates, not component registry payloads. Track separately and do not assume MIT applies.'}]}
fs.mkdirSync(out,{recursive:true})
fs.writeFileSync(`${out}/catalog.json`,JSON.stringify(catalog,null,2)+'\n')
let checklist='# Systaliko UI source reviews\n\nPinned MIT source: '+commit+'. Registry entries and examples are inventoried from the pinned official source. Source-inferred unless explicitly marked live-verified.\n\n## Registry items\n\n'+components.map(x=>`- [ ] ${x.id} (${x.registryType}; ${x.scope})`).join('\n')+'\n\n## Published example configurations\n\n'+demos.map(x=>`- [ ] ${x.id} → ${x.baseId??'unmapped'} (${x.category})`).join('\n')+'\n'
fs.writeFileSync(`${out}/source-reviews.md`,checklist)
const readme=`# Systaliko UI source research\n\n- Pinned repository commit: \`${commit}\` (2026-08-31)\n- License: MIT for source in this repository; template repositories are separate and their licenses have not been checked.\n- Isolated checkout: \`${root}/\` (gitignored)\n- Repository identifies the library as beta.\n- Registry inventory: ${components.length} records (${components.filter(x=>x.scope==='visual-component').length} visual blocks/components and ${components.filter(x=>x.scope!=='visual-component').length} supporting/style records); official type counts: ${Object.entries(counts).map(([k,v])=>`${k} ${v}`).join(', ')}.\n- Published example configurations: ${demos.length}; whole-site template listings tracked separately: ${docs.length}.\n- Source-reviewed: 0/${components.length} registry records; 0/${demos.length} examples; live-verified: 0.\n- Cursor: ${catalog.reviewCursor.nextComponent}, example ${catalog.reviewCursor.nextExample}.\n\nThe manifest retains registry metadata, per-file hashes/source URLs, dependencies, example mappings, and the external-template boundary.\n`
fs.writeFileSync(`${out}/README.md`,readme)
let todo=fs.readFileSync('TODO.md','utf8').replace(/15\. \[ \] Systaliko UI - https:\/\/systaliko-ui\.vercel\.app\//,`15. [~] Systaliko UI - https://systaliko-ui.vercel.app/\n   Pinned MIT repo ${commit}: ${components.length} registry records, ${demos.length} published example configurations, ${docs.length} external whole-site templates separately tracked. Source-reviewed 0/${components.length} registry records, 0/${demos.length} examples; live-verified 0. Repository marks itself beta. Active cursor: ${catalog.reviewCursor.nextComponent}. See component-research/systaliko-ui/README.md and catalog.json.`)
fs.writeFileSync('TODO.md',todo)
console.log(JSON.stringify({commit,counts,registryItems:components.length,visualComponents:catalog.scope.sourceComponents,supporting:catalog.scope.supportingItems,examples:demos.length,templates:docs.length,cursor:catalog.reviewCursor},null,2))

function* walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())yield*walk(p);else yield p}}
