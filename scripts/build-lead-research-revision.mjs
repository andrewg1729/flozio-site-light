import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const root=process.cwd(),deps=path.join(root,'.component-lab-cache/kokonutui-source');
const require=createRequire(path.join(deps,'package.json'));
const esbuild=require('esbuild'),postcss=require('postcss'),tailwind=require('@tailwindcss/postcss');
const cache=path.join(root,'.component-lab-cache/lead-research/revision'),output='public/features/lead-research';
await fs.mkdir(cache,{recursive:true});
const protectedPaths=['public/clickup-reference.html','next.config.mjs','app/globals.css','app/layout.tsx','package.json'];
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const hashes={};for(const file of protectedPaths)hashes[file]=hash(await fs.readFile(file));
await fs.writeFile(path.join(cache,'protected-hashes.json'),JSON.stringify(hashes,null,2));
const uai=path.join(root,'.component-lab-cache/uaiblocks-git/src');
let research=(await fs.readFile(path.join(uai,'components/registry/ai-blocks/research-session-preview.tsx'),'utf8')).replace(/\r\n/g,'\n');
research=research.replace(/const tasks = \[[\s\S]*?\n\];/,`const tasks = ${JSON.stringify([
 {title:'Understand the account',detail:'Fictional team expanding into a new region',start:0,end:1},
 {title:'Find a relevant change',detail:'New sales reps need to get up to speed',start:1,end:3},
 {title:'Read past conversations',detail:'A previous buyer described how lessons get lost',start:3,end:5},
 {title:'Connect the evidence',detail:'Separate the account facts from the possible need',start:5,end:6},
 {title:'Prepare a question to review',detail:'The rep decides what to say',start:6,end:7}
])};`);
research=research.replace(/const searches = \[[\s\S]*?\n\] as const;/,`const searches = ${JSON.stringify([
 {at:1,type:'search',query:'Example account: new-region expansion',text:'Reviewed the account context'},
 {at:2,type:'file',path:'examples/account-brief.txt',text:'Read the fictional account brief'},
 {at:3,type:'search',query:'Example deal lessons: new-rep onboarding',text:'Looked for a relevant conversation lesson'},
 {at:4,type:'file',path:'examples/conversation-notes.txt',text:'Read the fictional conversation notes'}
])} as const;`);
research=research.replace(/const sources = \[[\s\S]*?\n\];/,`const sources = ${JSON.stringify([
 {index:1,at:2,title:'Account expansion brief',meta:'Fictional account context',excerpt:'The example sales team is opening a new region and preparing new reps.'},
 {index:2,at:3,title:'New-rep onboarding conversation',meta:'Fictional buyer conversation',excerpt:'The buyer said that lessons from experienced reps stayed with the person who took the call.'},
 {index:3,at:4,title:'Rep review note',meta:'Illustrative research judgment',excerpt:'Expansion may make onboarding relevant. Check that assumption with a question rather than treating it as a known problem.'}
])};`);
for(const[a,b]of [
 ['Electronic shelf labels in European grocery','What gives this account a reason to talk?'],
 ['How far have mid-size grocers adopted them, and what does a rollout cost?','Explore a fictional research run. Inspect the sources as the evidence comes together.'],
 ['Synthesis ready','Opening ready for review'],['Write the synthesis','Prepare the opening'],
 ['ResearchSessionPanelTitle>Synthesis','ResearchSessionPanelTitle>Research brief'],
 ['Adoption is past the pilot stage: 38% of grocers with 50 to 400 stores now run\n                labels in at least one region','The account is expanding into a new region, bringing new reps into the team'],
 ['Cost is the main brake. Installed cost averages €41,000 per store, and half of that\n                is integration with pricing systems','An earlier buyer described how experienced reps’ lessons can stay with the person who took the call'],
 ['. Retailers that finish a rollout report large labor savings on\n                price changes','. A useful question to review: “How are you helping new reps learn from the conversations your experienced team is already having?”'],
 ['href="#sources"','href="/features/lead-research/examples/research.txt"']
])research=research.replaceAll(a,b);
research=research.replace('useState(0)','useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches ? LAST_STEP : 0)');
await fs.writeFile(path.join(cache,'research-example.tsx'),research);
let rail=(await fs.readFile('.component-lab-cache/motiq-source/apps/docs/app/_previews/catalog/source-citation-rail.tsx','utf8')).replace(/\r\n/g,'\n');
rail=rail.replace(/const SOURCES: CitationSource\[\] = \[[\s\S]*?\n\];/,`const SOURCES: CitationSource[] = ${JSON.stringify([
 {id:'s1',index:1,title:'A new region. A new team.',domain:'Fictional account brief',url:'/features/lead-research/examples/account.txt',type:'docs',excerpt:'The example company is expanding into a new region and preparing new sales reps.'},
 {id:'s2',index:2,title:'The lesson in the conversation',domain:'Fictional conversation notes',url:'/features/lead-research/examples/conversations.txt',type:'docs',excerpt:'The buyer described how new reps miss the knowledge already held by experienced teammates.'}
])};`);
rail=rail.replace('AI answer workspace','Illustrative account context').replace('How should a product stream AI answers with low latency?','Is there a relevant reason to reach out?');
rail=rail.replace('Flush tokens to the client as soon as they are produced instead of buffering the whole\n            response, and apply backpressure when the read buffer fills','The example account is expanding into a new region').replace('. In a field study, readers trusted answers more when inline\n            markers were clearly tied to a source list they could open and inspect','. Past conversations raised a useful question about how new reps learn from experienced teammates');
await fs.writeFile(path.join(cache,'rail-example.tsx'),rail);
if(/38%|grocers|€41|labor savings/.test(research)||/Flush tokens|field study|backpressure/.test(rail))throw Error('Original example content remains in the adapted source.');
const theme=JSON.parse(await fs.readFile(path.join(uai,'registry/uai/uai-theme.json'),'utf8'));
const declarations=vars=>Object.entries(vars).map(([k,v])=>`--${k}:${v};`).join('');
const rules=obj=>Object.entries(obj).map(([k,v])=>typeof v==='string'?`${k}:${v};`:`${k}{${rules(v)}}`).join('');
const existingCss=await fs.readFile('component-previews/lead-research/theme.css','utf8');
const themePart=existingCss.slice(existingCss.indexOf('@custom-variant'));
const css=`@import ${JSON.stringify(require.resolve('tailwindcss/index.css').replaceAll('\\','/'))} source(none);
@import ${JSON.stringify(path.join(deps,'node_modules/tw-animate-css/dist/tw-animate.css').replaceAll('\\','/'))};
@source ${JSON.stringify(path.join(cache,'*.tsx').replaceAll('\\','/'))};
@source ${JSON.stringify(path.join(uai,'registry/uai/blocks/research-session.tsx').replaceAll('\\','/'))};
${['citation','progress-summary','response-status','task-list','thinking'].map(name=>'@source '+JSON.stringify(path.join(uai,'registry/uai/components',name+'.tsx').replaceAll('\\','/'))+';').join('\n')}
@source ${JSON.stringify(path.join(uai,'components/ui/{button,collapsible}.tsx').replaceAll('\\','/'))};
@source ${JSON.stringify(path.join(root,'.component-lab-cache/motiq-source/packages/registry/registry/ai/source-citation-rail.tsx').replaceAll('\\','/'))};
@source ${JSON.stringify(path.join(deps,'components/kokonutui/synced-transcript.tsx').replaceAll('\\','/'))};
${themePart}
@theme inline{${declarations(theme.cssVars.theme)}}
.uai-theme{${declarations(theme.cssVars.light)}font-family:Inter,sans-serif}
.uai-theme *,.uai-theme ::before,.uai-theme ::after{border-color:var(--border)}
${rules(theme.css)}
`;
const compiled=await postcss([tailwind({base:root,optimize:true})]).process(css,{from:path.join(cache,'input.css')});
await fs.writeFile(path.join(cache,'styles.css'),compiled.css);
const cult=path.join(root,'.component-lab-cache/cult-ui-source/apps/www'),runtime=path.join(root,'.component-lab-cache/lead-research-motion-deps/node_modules');
const alias={
 '#rail-example':path.join(cache,'rail-example.tsx'),'#research-example':path.join(cache,'research-example.tsx'),'#revision-styles':path.join(cache,'styles.css'),
 '#transcript':path.join(deps,'components/kokonutui/synced-transcript.tsx'),
 '#hero':path.join(cult,'registry/default/ui/hero-liquid-metal.tsx'),'#agent-run':path.join(root,'.component-lab-cache/remocn-source/registry/remocn/agent-run/index.tsx'),
 '@/lib/utils':path.join(deps,'lib/utils.ts'),'@/lib/motiq':path.join(root,'.component-lab-cache/motiq-source/packages/registry/registry/lib/motion.ts'),
 '@/lib/uai-utils':path.join(uai,'lib/uai-utils.ts'),
 '@/registry/ai/source-citation-rail':path.join(root,'.component-lab-cache/motiq-source/packages/registry/registry/ai/source-citation-rail.tsx'),
 '@/components/uai/research-session':path.join(uai,'registry/uai/blocks/research-session.tsx'),
 '@/components/ui/button':path.join(uai,'components/ui/button.tsx'),'@/components/ui/collapsible':path.join(uai,'components/ui/collapsible.tsx'),
 '@/components/ui/badge':path.join(cult,'components/ui/badge.tsx'),
 'radix-ui':path.join(root,'component-previews/lead-research/revision-radix.ts'),
 '@radix-ui/react-avatar':path.join(root,'.component-lab-cache/lead-research-ui-deps/node_modules/@radix-ui/react-avatar'),
 '@radix-ui/react-progress':path.join(root,'.component-lab-cache/lead-research-deps/node_modules/@radix-ui/react-progress'),
 '@paper-design/shaders-react':path.join(root,'.component-lab-cache/lead-research-ui-deps/node_modules/@paper-design/shaders-react/dist/index.js'),
 'remotion':path.join(runtime,'remotion'),'@remotion/player':path.join(runtime,'@remotion/player'),
 'react':path.join(deps,'node_modules/react'),'react-dom':path.join(deps,'node_modules/react-dom')
};
for(const name of ['citation','progress-summary','response-status','task-list','thinking'])alias['@/components/ui/uai/'+name]=path.join(uai,'registry/uai/components/'+name+'.tsx');
const build={bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',nodePaths:[path.join(deps,'node_modules'),runtime],alias,loader:{'.css':'text'},define:{'process.env.NODE_ENV':'"production"'},legalComments:'linked'};
await esbuild.build({...build,entryPoints:['component-previews/lead-research/revision-entry.tsx'],outfile:output+'/library.js'});
const hero=await fs.readFile('component-previews/lead-research/agent-run-hero.tsx','utf8');
await fs.writeFile(path.join(cache,'hero.tsx'),hero);
// The approved hero retains its original Cult button implementation.
await esbuild.build({...build,alias:{...alias,'@/components/ui/button':path.join(cult,'components/ui/button.tsx')},entryPoints:[path.join(cache,'hero.tsx')],outfile:output+'/hero.js'});
await fs.copyFile('component-previews/lead-research/agent-run-hero.css',output+'/hero.css');
// Extract the actual feature-page modules, preserving their rules and media queries.
const sourceCss=postcss.parse(await fs.readFile('public/assets/clickup-sales-reference/a38250de86c615bd.css','utf8'));
const modulePattern=/_o5dei_|_xi0l5_|_1k29h_|_1wm9k_|_10iw9_|_sazky_|_1t8e3_|\.display-|\.text-lg|\.white-text|\.ui.*title-(?:subtext|wrapper)|:root/;
function prune(parent){for(const node of [...parent.nodes||[]]){
 if(node.type==='rule'){if(!modulePattern.test(node.selector))node.remove()}
 else if(node.type==='atrule'&&node.nodes){if(['media','supports','layer','container'].includes(node.name)){prune(node);if(!node.nodes.length)node.remove()}else node.remove()}
 else node.remove();
}}
prune(sourceCss);await fs.writeFile(output+'/reference.css','/* Exact ClickUp sales-page modules; original URL in source manifest. */\n'+sourceCss.toString());
const {chromium}=require('playwright-core');const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
 const page=await browser.newPage();
 const html=await page.evaluate(({sales,existing})=>{
  const d=new DOMParser().parseFromString(sales,'text/html'),old=new DOMParser().parseFromString(existing,'text/html');
  const pick=(r,p)=>r.querySelector(`[class*="${p}"]`);
  const clean=e=>{e.querySelectorAll('script,iframe').forEach(n=>n.remove());for(const n of [e,...e.querySelectorAll('*')])for(const a of [...n.attributes])if(a.name.startsWith('data-')||a.name.startsWith('on'))n.removeAttribute(a.name);return e};
  const byTitle=t=>[...d.querySelectorAll('h2,h3')].find(h=>h.textContent===t);
  const host=name=>{const h=document.createElement('div');h.dataset.researchVisual=name;h.className='research-component';return h};
  const intro=clean(byTitle('Every sales workflow in one connected system').closest('[data-testid="cu-call-out"]').cloneNode(true));intro.id='context';intro.querySelector('h2').innerHTML='Find the reason.<br>Then write the opening.';
  const rowData=[
   ['Your pipeline updates itself','ACCOUNT CONTEXT','A change worth<br>a closer look.','A new region can mean new priorities. Bring that account change into the research, then look for a relevant connection to the problems your team has heard before.','context','Fictional account context. Select a citation to inspect its source.'],
   ['Your deal prep lives in ClickUp','CONVERSATION INTELLIGENCE','The clue is in<br>what buyers say.','The account gives you a signal. Your team’s conversations give it meaning. Look for the buyer’s own words before assuming you know what they need.','conversation','Fictional conversation. Silent playback; select any word to seek.']
  ];
  const rows=rowData.map(([original,label,title,copy,name,note])=>{
   const row=clean(byTitle(original).closest('[data-testid="ui-two-column-content-box"]').cloneNode(true));
   const titleNode=row.querySelector('h2');titleNode.innerHTML=title;
   const labelNode=pick(row,'_labelContainer_10iw9_');(labelNode.lastElementChild||labelNode).textContent=label;
   const copyNode=pick(row,'_contentSubtext_o5dei_');copyNode.textContent=copy;
   const media=pick(row,'_mediaWrapper_o5dei_');media.replaceChildren(host(name));
   const caption=document.createElement('p');caption.className='research-caption';caption.textContent=note;media.append(caption);
   if(name==='conversation')row.id='conversations';
   return row.outerHTML;
  }).join('');
  const suite=clean(d.querySelector('[class*="_wrapper_1wm9k_"]').cloneNode(true));suite.id='explore';
  const suiteHeader=pick(suite,'_header_1wm9k_');suiteHeader.querySelector('h2').innerHTML='Open the research.<br>Make up your own mind.';
  const suiteLabel=pick(suiteHeader,'_labelContainer_10iw9_');(suiteLabel.lastElementChild||suiteLabel).textContent='AN ILLUSTRATIVE RESEARCH RUN';
  pick(suiteHeader,'_subText_1wm9k_').textContent='A question, the work behind it, and the sources behind the answer. Explore this fictional example from start to finish.';
  const panel=pick(suite,'_tabContentActive_1wm9k_');panel.replaceChildren(host('research'));
  const panelWrapper=pick(suite,'_tabContentWrapper_1wm9k_').cloneNode(false);panelWrapper.append(panel);suite.replaceChildren(suiteHeader,panelWrapper);
  const closing=clean(d.querySelector('[class*="_wrapper_xi0l5_"]').cloneNode(true));closing.id='contact';
  const title=closing.querySelector('h3');title.innerHTML='Turn the research<br>into a conversation.';
  const originalLogo=pick(closing,'_logo_xi0l5_'),logo=document.createElement('div');logo.className=originalLogo.className;logo.innerHTML='<span class="research-cta-brand">Flozio</span>';originalLogo.replaceWith(logo);
  pick(closing,'_description_xi0l5_').textContent='Talk through the product vision with us.';
  const oldButton=pick(closing,'_button_xi0l5_'),button=document.createElement('a');button.className=oldButton.className;button.href='mailto:andrew@getflozio.com?subject=Flozio%20lead%20research';button.textContent='Let’s talk about Flozio';oldButton.replaceWith(button);
  pick(closing,'_imageWrapper_xi0l5_').innerHTML='<img src="/logo.png" width="450" height="512" alt="Flozio" class="research-cta-mark">';
  const header=old.querySelector('.site-header').cloneNode(true),footer=old.querySelector('.footer').cloneNode(true);
  const links=[['#main','Lead research'],['#context','The context'],['#conversations','The conversation'],['#explore','Explore an example']];
  for(const nav of header.querySelectorAll('.desktop-nav,.mobile-menu nav'))nav.innerHTML=links.map(([href,text])=>`<a href="${href}">${text}</a>`).join('');
  footer.querySelector('nav').innerHTML='<a href="/v3">Flozio home</a><a href="#explore">Explore the example</a><a href="mailto:andrew@getflozio.com">Get in touch</a>';
  return{header:header.outerHTML,body:intro.outerHTML+rows+suite.outerHTML+closing.outerHTML,footer:footer.outerHTML};
 },{sales:await fs.readFile('.component-lab-cache/lead-research/reference/sales.html','utf8'),existing:await fs.readFile('component-previews/lead-research/shell.html','utf8')});
 const head=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lead research | Flozio</title><meta name="description" content="Explore Flozio’s vision for lead research: account context, conversation intelligence and a relevant reason to reach out."><link rel="icon" href="/Flozio_Logo_32x32.png"><link rel="stylesheet" href="/features/lead-research/reference.css"><link rel="stylesheet" href="/features/lead-research/shell.css"><link rel="stylesheet" href="/features/lead-research/hero-layout.css"><link rel="stylesheet" href="/features/lead-research/page.css"></head>`;
 await fs.writeFile(output+'/index.html',`${head}<body class="lead-research-page"><a class="skip" href="#main">Skip to content</a>${html.header}<main id="main"><div id="hero-sales-story"></div>${html.body}</main>${html.footer}<script src="/features/lead-research/hero.js" defer></script><script src="/features/lead-research/library.js" defer></script><script src="/features/lead-research/navigation.js" defer></script></body></html>`);
}finally{await browser.close()}
await fs.writeFile(output+'/page.css',`/* Page integration only. Composition, type and surfaces come from the exact feature-page modules. */
.lead-research-page{--spacing-desktop-padding-gutter:20px;--spacing-mobile-padding-gutter:20px}
.research-component{width:100%;min-width:0}
[class*="_mediaWrapper_o5dei_"]{flex-direction:column;justify-content:center;gap:16px;padding:32px}
.research-caption{font:12px/1.6 Inter,sans-serif;color:#646464;text-align:center}
#explore{margin-block:0}
#explore [class*="_tabContentActive_"]{padding:40px;min-height:660px}
.research-cta-brand{font:650 28px/1.2 'Plus Jakarta Sans',sans-serif;letter-spacing:-1px;color:white}
.research-cta-mark{object-fit:contain!important;max-height:300px;width:100%!important;position:static!important}
@media(max-width:700px){[class*="_mediaWrapper_o5dei_"]{padding:24px 12px}#explore [class*="_tabContentActive_"]{padding:20px;min-height:0}}
`);
await fs.writeFile(output+'/examples/research.txt','FICTIONAL EXAMPLE — not a real customer, product screen or research finding.\n\nAccount: a sales team is expanding into a new region.\nConversation lesson: a previous buyer described how experienced reps’ knowledge stays with the person who took the call.\nRep judgment: ask how new reps learn, rather than assuming onboarding is a confirmed problem.\n');
const files=['component-previews/lead-research/revision-entry.tsx','.component-lab-cache/motiq-source/packages/registry/registry/ai/source-citation-rail.tsx','.component-lab-cache/motiq-source/apps/docs/app/_previews/catalog/source-citation-rail.tsx',path.join(uai,'registry/uai/blocks/research-session.tsx'),path.join(uai,'components/registry/ai-blocks/research-session-preview.tsx'),path.join(cache,'research-example.tsx'),path.join(cache,'rail-example.tsx')];
await fs.writeFile(output+'/component-sources.json',JSON.stringify({page:'Flozio lead research — feature-page revision',reference:'https://clickup.com/teams/sales',referenceCss:'https://clickup.com/_next/static/css/a38250de86c615bd.css',sources:await Promise.all(files.map(async f=>({path:path.relative(root,path.resolve(f)),sha256:hash(await fs.readFile(f))})))},null,2));
await fs.writeFile(output+'/LICENSES.txt',(await Promise.all(['component-previews/lead-research/hero-LICENSES.txt','.component-lab-cache/motiq-source/LICENSE','.component-lab-cache/kokonutui-source/LICENSE','.component-lab-cache/uaiblocks-git/LICENSE','.component-lab-cache/lead-research-deps/node_modules/@radix-ui/react-progress/LICENSE'].map(f=>fs.readFile(f,'utf8')))).join('\n\n'));
console.log('Rebuilt the feature page with actual sales-page modules and complete published examples.');
