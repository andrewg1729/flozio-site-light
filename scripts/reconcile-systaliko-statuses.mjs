import fs from 'node:fs'
const d='component-research/systaliko-ui', p=`${d}/catalog.json`, c=JSON.parse(fs.readFileSync(p,'utf8'))
for(const id of ['ai-conversation-loop-demo','animated-menu-demo','animated-menu-2-demo','container-stagger-demo','container-stagger-2-demo','floating-elements-demo','floating-elements-infinite-demo','magnetic-grid-demo']){const x=c.components.find(x=>x.id===id);if(x){x.sourceStatus=x.reviewStatus='source-reviewed';x.sourceFilesReviewed=true;for(const f of x.files)f.sourceReviewed=true}}
c.counts.reviewedRegistryItems=c.components.filter(x=>x.reviewStatus==='source-reviewed').length
c.counts.reviewedExamples=c.examples.filter(x=>x.sourceReviewed).length
c.counts.sourceReviewedComponents=c.components.filter(x=>x.scope==='visual-component'&&!x.id.endsWith('-demo')&&x.reviewStatus==='source-reviewed').length
c.counts.sourceReviewedPayloads=[...c.components,...c.examples].reduce((s,r)=>s+r.files.filter(f=>f.sourceReviewed).length,0)
const n=c.components.find(x=>x.reviewStatus!=='source-reviewed')??null, e=n?c.examples.find(e=>e.baseId===n.id&&!e.sourceReviewed)?.id??null:null
c.reviewCursor={nextComponent:n?.id??null,nextExample:e}
fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
let r=fs.readFileSync(`${d}/README.md`,'utf8').replace(/Source-reviewed: .*?; live-verified: 0\./,`Source-reviewed: ${c.counts.reviewedRegistryItems}/${c.components.length} registry records; ${c.counts.reviewedExamples}/${c.examples.length} examples; live-verified: 0.`).replace(/Cursor: .*\n/,`Cursor: ${c.reviewCursor.nextComponent}, example ${c.reviewCursor.nextExample}.\n`);fs.writeFileSync(`${d}/README.md`,r)
let t=fs.readFileSync('TODO.md','utf8').replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/,`Source-reviewed ${c.counts.reviewedRegistryItems}/${c.components.length} registry records, ${c.counts.reviewedExamples}/${c.examples.length} examples;`).replace(/Active cursor: .*?\./,`Active cursor: ${c.reviewCursor.nextComponent}.`);fs.writeFileSync('TODO.md',t)
console.log(JSON.stringify({registry:c.counts.reviewedRegistryItems,examples:c.counts.reviewedExamples,visual:c.counts.sourceReviewedComponents,cursor:c.reviewCursor}))
