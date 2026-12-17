import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';

const root=process.cwd();
const deps=path.join(root,'.component-lab-cache/kokonutui-source');
const uai=path.join(root,'.component-lab-cache/uaiblocks-git/src');
const fixtures=path.join(root,'component-previews/homepage-v3');
const output=path.join(root,'public/v3/examples');
const require=createRequire(path.join(deps,'package.json'));
const esbuild=require('esbuild'),postcss=require('postcss'),tailwind=require('@tailwindcss/postcss');
const read=file=>fs.readFile(file,'utf8');
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const portable=file=>file.replaceAll('\\','/');
await fs.mkdir(output,{recursive:true});
const preview=path.join(uai,'components/registry/operations-blocks/approval-queue-preview.tsx');
let approval=(await read(preview)).replace(/\r\n/g,'\n');
const requests=[
  {id:'EX-01',title:'Update the deal to Demo booked',description:'The buyer booked a demo. Review the proposed stage update.',risk:'low',owner:'Sales rep',age:'Today',ageGroup:'Today',impact:'Deal record',team:'Sales'},
  {id:'EX-02',title:'Add the operations lead to the next demo',description:'The buyer asked to include the person who owns the process. Review the follow-up task.',risk:'medium',owner:'Sales rep',age:'Today',ageGroup:'Today',impact:'Follow-up task',team:'Sales'},
  {id:'EX-03',title:'Refine the next flow step',description:'Review a proposed email asking which handoff the operations lead wants to see.',risk:'medium',owner:'Sales manager',age:'Today',ageGroup:'Today',impact:'Flow refinement',team:'Sales'},
];
approval=approval.replace(/const requests: Request\[\] = \[[\s\S]*?\n\];/,`const requests: Request[] = ${JSON.stringify(requests,null,2)};`)
 .replace('useState<string | null>("Finance")','useState<string | null>(null)')
 .replace('(["Finance", "Platform", "Sales"] as const)','(["Sales"] as const)')
 .replace('ApprovalQueueTitle>Approvals','ApprovalQueueTitle>Review proposed actions')
 .replace('Requests that need a second reviewer before they run.','Fictional workflow example. Decisions affect this preview only.')
 .replace('across 3 teams','in this fictional example')
 .replace('need two reviewers','flagged for review')
 .replace('Oldest request','Action setting')
 .replace('<MetricCardValue>4 days</MetricCardValue>','<MetricCardValue>Approve</MetricCardValue>')
 .replace('target is 2 days','review before applying');
await fs.writeFile(path.join(fixtures,'approval-fixture.tsx'),'// @ts-nocheck -- Published preview compiled in its isolated esbuild workspace.\n'+approval);
const theme=JSON.parse(await read(path.join(uai,'registry/uai/uai-theme.json')));
const declarations=obj=>Object.entries(obj).map(([key,value])=>`--${key}:${value};`).join('');
const rules=obj=>Object.entries(obj).map(([key,value])=>typeof value==='string'?`${key}:${value};`:`${key}{${rules(value)}}`).join('');
const transcript=path.join(deps,'components/kokonutui/synced-transcript.tsx');
const approvalBlock=path.join(uai,'registry/uai/blocks/approval-queue.tsx');
const children=['approval-card','empty-state','filter-bar','metric-card'];
const css=`@import ${JSON.stringify(portable(require.resolve('tailwindcss/index.css')))} source(none);
@import ${JSON.stringify(portable(path.join(deps,'node_modules/tw-animate-css/dist/tw-animate.css')))};
@source ${JSON.stringify(portable(fixtures)+'/*.tsx')};
@source ${JSON.stringify(portable(transcript))};
@source ${JSON.stringify(portable(approvalBlock))};
${children.map(name=>`@source ${JSON.stringify(portable(path.join(uai,'registry/uai/components',name+'.tsx')))};`).join('\n')}
@source ${JSON.stringify(portable(path.join(uai,'components/ui'))+'/*.tsx')};
@custom-variant dark (&:where(.dark,.dark *));
@theme inline{${declarations(theme.cssVars.theme)}}
:root{${declarations(theme.cssVars.light)}}
${rules(theme.css)}
@font-face{font-family:Inter;src:url('/assets/clickup-reference/responses/502bdc9821d77ec42358.woff2') format('woff2');font-weight:100 900;font-display:swap}
html,body{margin:0;padding:0;background:transparent;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
*,::before,::after{box-sizing:border-box;border-color:var(--border)}
#example{display:flow-root;width:100%}
body.transcript #example{display:flex;justify-content:center}
`;
const compiled=await postcss([tailwind({base:root,optimize:true})]).process(css,{from:path.join(fixtures,'examples.css')});
await fs.writeFile(path.join(output,'examples.css'),compiled.css);
const alias={
 '#transcript':transcript,'#approval':path.join(fixtures,'approval-fixture.tsx'),
 '@/lib/utils':path.join(deps,'lib/utils.ts'),'@/lib/uai-utils':path.join(uai,'lib/uai-utils.ts'),
 '@/components/uai/approval-queue':approvalBlock,
 '@/components/ui':path.join(uai,'components/ui'),
 'radix-ui':path.join(root,'.component-lab-cache/site-preview-deps/node_modules/radix-ui'),
 'react':path.join(deps,'node_modules/react'),'react-dom':path.join(deps,'node_modules/react-dom'),
};
for(const name of children)alias['@/components/ui/uai/'+name]=path.join(uai,'registry/uai/components',name+'.tsx');
const bundle=await esbuild.build({metafile:true,bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',nodePaths:[path.join(deps,'node_modules')],alias,define:{'process.env.NODE_ENV':'"production"'},legalComments:'linked',entryPoints:[path.join(fixtures,'examples-entry.tsx')],outfile:path.join(output,'examples.js')});
for(const scene of ['transcript','approval'])await fs.writeFile(path.join(output,scene+'.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Flozio — ${scene==='transcript'?'fictional conversation playback example':'fictional action approval example'} — not a product screenshot</title><link rel="stylesheet" href="/v3/examples/examples.css"></head><body><div id="example"></div><script src="/v3/examples/examples.js" defer></script></body></html>`);
const sources=[preview,approvalBlock,transcript,...children.map(name=>path.join(uai,'registry/uai/components',name+'.tsx')),path.join(uai,'registry/uai/uai-theme.json')];
const sourceInputs=Object.keys(bundle.metafile.inputs).filter(file=>!file.includes('node_modules/')).map(file=>path.resolve(root,file));
for(const input of sourceInputs)if(!sources.includes(input)&&!input.startsWith(fixtures))sources.push(input);
await fs.writeFile(path.join(output,'provenance.json'),JSON.stringify({description:'Complete published examples; content fixtures adapted only. Local preview interactions, no backend. Transcript playback is simulated.',sources:await Promise.all(sources.map(async file=>({path:portable(path.relative(root,file)),sha256:sha(await fs.readFile(file))}))),publishedSources:{transcript:'https://kokonutui.com/docs/media/synced-transcript',approval:'https://uaiblocks.dev/components/approval-queue'},fixtures:await Promise.all(['examples-entry.tsx','approval-fixture.tsx'].map(async file=>({path:'component-previews/homepage-v3/'+file,sha256:sha(await fs.readFile(path.join(fixtures,file)))})))},null,2));
await fs.writeFile(path.join(output,'LICENSES.txt'),(await Promise.all(['.component-lab-cache/uaiblocks-git/LICENSE','.component-lab-cache/kokonutui-source/LICENSE','.component-lab-cache/site-preview-deps/node_modules/radix-ui/LICENSE'].map(read))).join('\n\n'));
console.log('Built v3 transcript and approval examples without changing root dependencies or protected pages.');
