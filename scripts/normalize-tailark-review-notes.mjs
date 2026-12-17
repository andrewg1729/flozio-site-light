import fs from 'node:fs'
const p='component-research/tailark/source-reviews.md', s=fs.readFileSync(p,'utf8')
const re=/^## ([^\n]+)\n/gm, hits=[...s.matchAll(re)]
if(!hits.length) throw Error('No cataloged note sections found')
const idOf=h=>{const code=h.match(/^`([^`]+)`/);if(code)return code[1];const plain=h.match(/^([a-z0-9-]+)\s+\u2014/);return plain?.[1]??null}
const prefix=s.slice(0,hits[0].index), sections=hits.map((h,i)=>({id:idOf(h[1]),text:s.slice(h.index,hits[i+1]?.index??s.length)})), last=new Map()
if(sections.some(x=>!x.id)) throw Error(`Unidentified review heading: ${sections.find(x=>!x.id)?.text.slice(0,100)}`)
for(const x of sections) last.set(x.id,x.text)
const ord={one:'One',two:'Two',three:'Three',four:'Four',five:'Five',six:'Six',seven:'Seven',eight:'Eight',nine:'Nine',ten:'Ten'}
const acronym={faqs:'FAQs',faq:'FAQ',cta:'CTA',ui:'UI'}
let out=prefix
for(const id of [...new Set(sections.map(x=>x.id))]){
  let title=id.replace(/^veil-/,'').split('-').map(w=>acronym[w]??ord[w]??(w[0]?.toUpperCase()+w.slice(1))).join(' ')
  const body=last.get(id).replace(/^## `[^`]+`[^\n]*/m,`## \`${id}\` — Veil ${title}`)
  out+=body
}
fs.writeFileSync(p,out)
const headings=[...out.matchAll(/^## (?:`([^`]+)`|([^\u2014\n]+) \u2014)/gm)].map(m=>(m[1]??m[2]).trim())
const duplicateIds=headings.filter((id,i)=>headings.indexOf(id)!==i)
console.log(JSON.stringify({generatedSectionsBefore:sections.length,after:last.size,duplicatesRemoved:sections.length-last.size,allRecordHeadings:headings.length,duplicateHeadingIds:[...new Set(duplicateIds)]},null,2))
