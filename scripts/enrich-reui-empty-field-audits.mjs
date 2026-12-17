import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
const manifestPath='component-research/reui/catalog.json';
const catalog=JSON.parse(await readFile(manifestPath,'utf8'));
const root='.component-lab-cache/reui-source/registry/bases';
const specs=[
  {name:'Empty',category:'empty',files:['ui/empty.tsx'],nextAudit:'field'},
  {name:'Field',category:'field',files:['ui/field.tsx'],nextAudit:'filters'},
];
for(const spec of specs){
  const files=[];
  for(const file of spec.files) for(const flavor of ['base','radix']){
    const sourcePath=`${root}/${flavor}/${file}`;
    const bytes=await readFile(sourcePath);
    files.push({flavor,sourcePath,sourceSha256:createHash('sha256').update(bytes).digest('hex')});
  }
  const audit={name:spec.name,category:spec.category,status:'complete',sourceRevision:catalog.sourceRevision,license:catalog.repositoryLicense,sharedFlavorImplementationFiles:files,counts:{flavorFiles:files.length,examplePairs:spec.category==='empty'?20:11,namedThemes:8},directDependencies:{'class-variance-authority':'0.7.1'},themeStyles:[],nextAudit:spec.nextAudit};
  catalog.sharedImplementationAudits=[...(catalog.sharedImplementationAudits??[]).filter(x=>x.category!==spec.category),audit];
}
catalog.sharedAuditCursor='filters';
catalog.counts.sharedImplementationAuditsComplete=catalog.sharedImplementationAudits.filter(x=>x.status==='complete').length;
catalog.counts.sharedImplementationAuditsPending=9-catalog.counts.sharedImplementationAuditsComplete;
await writeFile(manifestPath,JSON.stringify(catalog,null,2)+'\n');

const docPath='component-research/reui/shared-implementation-audits.md';
let doc=await readFile(docPath,'utf8');
const sections=[
`## Empty shared implementation and theme audit\n\nAudited Base and Radix ui/empty.tsx at the pinned MIT revision; paths and hashes are in the catalog. This is a six-part semantic layout kit: Empty (full-width, flexible centered column), EmptyHeader (centered max-width stack), EmptyMedia (icon/default variant), EmptyTitle, EmptyDescription, and EmptyContent (max-width vertical action/content stack). It has no data, state, events or motion. The icon variant is a presentation class switch, not an icon renderer. Default appearance is centered, text-balanced, muted copy with links underlined and highlighted on hover; theme classes and tokens shape icon well, spacing, surface, typography and radius. All content and actions are caller-owned. The 20 examples cover onboarding, no-results, empty collections, errors, setup and custom SVG/skeleton artwork; examples must not imply those CTA actions or SVGs are functional.\n\nBase/Radix implementations match after import normalization and forward native div/p elements; no package primitive or extra runtime dependency is used beyond class-variance-authority and cn. There is no built-in ARIA live/status role, heading semantics, CTA, icon, skeleton animation, responsive breakpoint or reduced-motion handling. Add appropriate heading/role/status semantics at the composition level; do not treat Empty as a complete error/recovery flow. Candidate for evidence-backed no-data states (search, projects, inbox) when the CTA navigates to a real workflow; conditional for an informational blank state; reject for generic decorative illustration or a fake empty product screen. Source-derived; no live render. Next shared audit cursor: field.`,
`## Field shared implementation and theme audit\n\nAudited Base and Radix ui/field.tsx at the pinned MIT revision; paths and hashes are in the catalog. The compound kit exports FieldSet/FieldLegend, FieldGroup, Field, FieldContent, FieldLabel/FieldTitle, FieldDescription, FieldSeparator and FieldError. Field defaults to a vertical role=group and accepts vertical, horizontal or responsive layout. Responsive switches at the field-group container md breakpoint. FieldGroup stacks with larger spacing and smaller nested/checkbox gaps. FieldSeparator draws a line through the center and optionally overlays a label. FieldError deduplicates messages by message string, renders one message directly or a list, returns null when empty, and uses role=alert.\n\nNo validation, form state, save behavior or automatic control association is created by the group: consumer must connect label htmlFor/id, set aria-invalid/aria-describedby and pass errors. The data-invalid marker is a styling convention; it does not itself change child control ARIA state. FieldDescription and FieldError are presentational. FieldTitle is a div, not a heading. FieldSet/Legend supply native grouping only when consumers choose them. Theme styling comes from ReUI classes/tokens plus child Label/Separator and control styles; there are no standalone Field theme stylesheets. The source uses React useMemo and class-variance-authority.\n\nFlavor comparison: structures and layout logic match; Base Label/Separator children are imported from Base primitives, Radix from Radix. Any focus/slot details belong to those primitive implementations; Field itself forwards attrs and does not clone child controls. There is no built-in motion or reduced-motion branch. The 11 source-reviewed form examples are static composition snapshots and most do not submit, persist or validate. Candidate as form-layout scaffolding only when paired with real labels, validation, save, and accessible relationships; conditional for grouped preferences; reject as a complete form solution. Source-derived; no live render. Next shared audit cursor: filters.`
];
for(const section of sections){const title=section.slice(0,section.indexOf('\n'));if(doc.includes(title))doc=doc.slice(0,doc.indexOf(title)).trimEnd();doc+=`\n\n${section}`;}
await writeFile(docPath,doc.trimEnd()+'\n');
console.log('Recorded shared Empty and Field audits; next cursor filters.');
