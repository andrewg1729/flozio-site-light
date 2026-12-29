// Compile complete pinned library examples. Source visual markup and styles stay intact.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {prepareClickupFlow} from './build-homepage-v3-clickup-flow.mjs';
const root=process.cwd();
const deps=path.join(root,'component-previews/homepage-v3/build-deps');
const require=createRequire(path.join(deps,'package.json'));
const esbuild=require('esbuild'),postcss=require('postcss'),tailwind=require('@tailwindcss/postcss');
const cache=path.join(root,'.component-lab-cache/homepage-v3/reset');
const out=path.join(root,'public/v3/examples');
const entry=path.join(root,'component-previews/homepage-v3/story-visuals.tsx');
const motiq=path.join(root,'.component-lab-cache/motiq-source');
const uaiThemeFile=path.join(root,'.component-lab-cache/uaiblocks-git/src/registry/uai/uai-theme.json');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const portable=x=>x.replaceAll('\\','/');
const index=(await fs.readFile('component-index.jsonl','utf8')).trim().split('\n').map(JSON.parse);
const definitions=[
 ['grid-frame-hero.tsx','ruixen','Grid Frame Hero','https://raw.githubusercontent.com/ruixenui/ruixen.com/f6b20860623fa39122ac2b5f0e5bd29a9eb10941/registry/ruixenui/grid-frame-hero.tsx'],
 ['event-scheduler.tsx','ruixen','Event Scheduler','https://raw.githubusercontent.com/ruixenui/ruixen.com/f6b20860623fa39122ac2b5f0e5bd29a9eb10941/registry/ruixenui/event-scheduler.tsx'],
 ['split-feature-showcase.tsx','ruixen','Split Feature Showcase','https://raw.githubusercontent.com/ruixenui/ruixen.com/f6b20860623fa39122ac2b5f0e5bd29a9eb10941/registry/ruixenui/split-feature-showcase.tsx'],
 ['mockup.tsx','launchui-components','Mockup','https://raw.githubusercontent.com/launch-ui/launch-ui/b0d4d5bce91d13523450416ce1797109076b2787/components/ui/mockup.tsx','07ee1a74664856d10c795e3f8b51928f99ec70b3fbc681baa508196b1bb284a3'],
];
await fs.mkdir(cache,{recursive:true});await fs.mkdir(out,{recursive:true});
for(const [file,lib,name,url,pinnedHash] of definitions){
 const record=index.find(x=>x.librarySlug===lib&&x.name===name&&(!pinnedHash||!x.sourceFiles?.length||x.sourceFiles.some(file=>file.hash===pinnedHash)));
 const expected=record?.sourceFiles?.[0]?.hash||pinnedHash;
 if(!record||!expected)throw Error('Missing source evidence: '+name);
 let bytes=await fs.readFile(path.join(cache,file)).catch(()=>lib==='launchui-components'?fs.readFile(path.join(root,'.component-lab-cache/homepage-v3/published-sources',file)).catch(()=>null):null);
 if(bytes&&lib==='launchui-components')await fs.writeFile(path.join(cache,file),bytes);
 if(!bytes){let response=await fetch(url);if(!response.ok)throw Error('Source unavailable: '+name);bytes=Buffer.from(await response.arrayBuffer());if(url.endsWith('.json')){const payload=JSON.parse(bytes.toString());const source=payload.files.find(file=>file.path===record.sourcePath);if(!source?.content)throw Error('Missing registry implementation: '+name);bytes=Buffer.from(source.content)}await fs.writeFile(path.join(cache,file),bytes)}
 // Motiq's local catalog fingerprints CRLF checkouts; GitHub raw serves LF.
 if(sha(bytes)!==expected && sha(bytes.toString('utf8').replace(/\r?\n/g,'\r\n'))!==expected)throw Error('Pinned source mismatch: '+name);
}
const referenceFlow=await prepareClickupFlow({root,cache,out});
const theme=JSON.parse(await fs.readFile(uaiThemeFile,'utf8'));
const adminDir=path.join(cache,'admin-library');
await fs.mkdir(adminDir,{recursive:true});
const kit='https://raw.githubusercontent.com/bundui/shadcn-ui-kit/2b9cac0795ead5b7e3975d4ad43ec3d08b72fc6b/';
const adminSourcesByFile={
 'meeting-notes.tsx':[kit+'contents/components/card/6/index.tsx','92febb8860faef77b40193148bd4b2ae3287d69f654a37a840fdd3641a4541a4'],
 'card.tsx':[kit+'components/ui/card.tsx','bbb460ae572236c6bf5133104d27043c7bc3e54b0190fe3b4d165be657e5f1fa'],
 'avatar.tsx':[kit+'components/ui/avatar.tsx','d165dd2ad5ea1b990c34182fba97ca33cbedb558e52faeec4315bc0d9f640bf0'],
 'text-generate.tsx':['https://ui.aceternity.com/registry/text-generate-effect.json','f2a73f7adcb16395da2323b2485b2eed0c59caddcdb3b6ac2c0fadae81d1c22f'],
 'post-call-layout.tsx':['https://raw.githubusercontent.com/ruixenui/ruixen.com/f6b20860623fa39122ac2b5f0e5bd29a9eb10941/registry/ruixenui/integration-and-stats-section.tsx','971c1d721932d050521dbdf136fd4d8fee74da5c871abe0deea1564d1877ad8f'],
};
for(const [file,[url,expected]] of Object.entries(adminSourcesByFile)){
 const target=path.join(adminDir,file);
 const bytes=await fs.readFile(target).catch(async ()=>{
  const response=await fetch(url);
  if(!response.ok)throw Error('Missing admin visual source: '+url);
  return url.endsWith('.json')?Buffer.from((await response.json()).files[0].content):Buffer.from(await response.arrayBuffer());
 });
 if(![bytes,bytes.toString().replace(/\r?\n/g,'\n'),bytes.toString().replace(/\r?\n/g,'\r\n')].some(source=>sha(source)===expected))throw Error('Pinned admin source mismatch: '+file);
 await fs.writeFile(target,bytes);
}
const files={
 '#hero':path.join(cache,'grid-frame-hero.tsx'),
 '#daily':path.join(cache,'event-scheduler.tsx'),
 '#outreach':path.join(cache,'split-feature-showcase.tsx'),
 '#floor':path.join(cache,'mockup.tsx'),
 '#reference-flow':referenceFlow.generated,
 '#meeting-notes':path.join(adminDir,'meeting-notes.tsx'),
 '#post-call-layout':path.join(adminDir,'post-call-layout.tsx'),
 '#text-generate':path.join(adminDir,'text-generate.tsx'),
 '@/components/ui/card':path.join(adminDir,'card.tsx'),
 '@/components/ui/avatar':path.join(adminDir,'avatar.tsx'),
 '@/lib/utils':path.join(motiq,'packages/registry/registry/lib/utils.ts'),
};
const changes=[];
const astryxPaths=['@astryxdesign/core/astryx.css','@astryxdesign/theme-neutral/theme.css'].map(specifier=>require.resolve(specifier));
const astryx=(await Promise.all(astryxPaths.map(file=>fs.readFile(file,'utf8')))).join('\n');
const buildOptions={entryPoints:[entry],outfile:path.join(out,'story-visuals.js'),bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',nodePaths:[path.join(deps,'node_modules'),path.join(root,'node_modules')],alias:{...files,react:path.join(deps,'node_modules/react'),'react-dom':path.join(deps,'node_modules/react-dom')},define:{'process.env.NODE_ENV':'"production"'},metafile:true,legalComments:'linked',plugins:[{name:'supplied-content-only',setup(build){
 build.onResolve({filter:/^#astryx-css$/},()=>({path:'astryx-css',namespace:'admin-theme'}));
 build.onLoad({filter:/^astryx-css$/,namespace:'admin-theme'},()=>({contents:astryx,loader:'text'}));
 build.onResolve({filter:/^lucide-react$/},args=>{
  if(args.importer.includes('theme-neutral'))return {path:path.join(deps,'node_modules/lucide-react/dist/esm/lucide-react.js')};
 });
 build.onLoad({filter:/(?:grid-frame-hero|event-scheduler|split-feature-showcase|meeting-notes|post-call-layout|avatar|text-generate|approval-fixture)\.tsx$/},async args=>{
  const original=await fs.readFile(args.path,'utf8');let content=original;
  if(args.path===files['#post-call-layout']){
   // Keep the source card grid, shell geometry and reveal; supply the three media slots.
   content=original.replace(/\r\n/g,'\n')
    .replace('function IntegrationAndStatsSection()','function IntegrationAndStatsSection({notes, followThrough, deal})')
    .replace('<section className="mx-auto','<section className="v3-post-call-layout mx-auto');
   content=content.replace(/(<FeatureCard index=\{(0|1|2)\}[^>]*>)([\s\S]*?)(<\/FeatureCard>)/g,(_,open,index,parts,close)=>{
    if(index==='1')return '<FeatureCard index={1} className="grid-rows-1"><div className="-m-5 sm:-m-6">{followThrough}</div></FeatureCard>';
    const media=parts.indexOf('          <div\n            className="-m-5');
    if(media<0)throw Error('Missing Ruixen media slot '+index);
    let copy=parts.slice(0,media);
    copy=index==='0'
     ? copy.replace('Create in unison.','Stay with the buyer.').replace(/See every cursor[\s\S]*?leaving the canvas\./,'Flozio writes the recap while the details are fresh.')
     : copy.replace('Ship with a prompt.','The deal is ready for the next step.').replace(/Generate components[\s\S]*?heavy lifting\./,'Flozio applies the configured updates to the same deal.');
    return open+copy+'<div className="-m-5 flex flex-col justify-end p-5 sm:-m-6 sm:p-6">'+(index==='0'?'{notes}':'{deal}')+'</div>'+close;
   });
  }else if(args.path===files['#text-generate']){
   content=content.replace('  duration = 0.5,','  duration = 0.5,\n  active = true,')
    .replace('  duration?: number;','  duration?: number;\n  active?: boolean;')
    .replace('  useEffect(() => {','  useEffect(() => {\n    if (!active) return;')
    .replace('}, [scope.current]);','}, [active, scope.current]);')
    .replace('className="dark:text-white text-black opacity-0"','className={cn("dark:text-white text-black", active && "opacity-0")}')
    .replace('filter: filter ? "blur(10px)" : "none"','filter: active && filter ? "blur(10px)" : "none"');
  }else if(args.path===files['@/components/ui/avatar']){
   content=content.replace('import { Avatar as AvatarPrimitive } from "radix-ui"','import * as AvatarPrimitive from "@radix-ui/react-avatar"');
  }else if(args.path===files['#meeting-notes']){
   content='import {TextGenerateEffect} from "#text-generate";\n'+content.replace(/\r\n/g,'\n');
   content=content.replace('function CardComponent()','function CardComponent({animateSummary})')
    .replace('Transcript from the meeting with the client.','Harborline discovery call')
    .replace(/<p>\s*Client requested[\s\S]*?<\/p>/,'<TextGenerateEffect key={String(animateSummary)} words="Harborline needs pricing for 12 seats." duration={0.35} active={animateSummary} />')
    .replace(/<li>New analytics widgets[\s\S]*?<li>Follow-up meeting scheduled for next Tuesday<\/li>/,'<li>Send a proposal before Friday.</li>\n          <li>Include the rollout timeline.</li>');
   ['olivia','isabella','sofia'].forEach((name,index)=>{content=content.replace('https://i.pravatar.cc/150?u='+name,'/v3/examples/people/person-'+(index+1)+'.jpg');});
  }else if(args.path.endsWith('grid-frame-hero.tsx')){
   // The source's sole Link points to the external demo. Preserve its anchor output in this static host.
   content=content.replace('import Link from "next/link";','const Link = "a";');
   content=content.replace('ArrowUp, Blocks, Palette, Paperclip','ArrowUp, Blocks, Palette, Paperclip, Phone, Mail, Repeat, CalendarDays, ContactRound, NotebookPen');
   const replacements=[
    ['label: "Buttons"','label: "Calls"'],['label: "Cards"','label: "Email"'],['label: "Inputs"','label: "Flows"'],['label: "Hero Sections"','label: "Meetings"'],['label: "Navbars"','label: "Deals"'],['label: "All"','label: "Sales"'],
    ['Component Registry','Your sales day'],['200+ components ready for production.','Your team does the selling.'],['Add any block to your project with a single shadcn CLI command.',''],
    ['Themeable by Design','The busywork, handled'],['Adapt instantly to your brand.','Flozio handles the follow-through.'],['Semantic tokens drive every component, so light and dark just work.',''],
    ['Workflow completed. 847 tasks processed.','Call notes saved.'],['Deploy to production','Draft the follow-up.'],['Deployed. All systems operational.','Ready for your review.'],['Message your agent...','Review your follow-up...'],['>Agents<','>Follow-ups<'],
    ['              Buttons','              Call Dana'],['Primary Variant','Next up'],['Install any component with a single shadcn CLI command — themed by\n              your tokens, no configuration required.','Notes ready. You’re up.'],
    ['>Salesforce<','>Call<'],['>Hubspot<','>Email<'],['>Sheets<','>Follow-up<'],
    ['<SalesforceLogo />','<Phone className="size-3" />'],['<HubspotLogo />','<Mail className="size-3" />'],['<SheetsLogo />','<Repeat className="size-3" />'],
    ['<ClipboardDataIcon','<Phone'],['<FileDotsIcon','<Mail'],['<FeatherIcon','<Repeat'],['<PointerUpIcon','<CalendarDays'],['<FilterSearchIcon','<ContactRound'],['icon: <Blocks','icon: <Phone'],['icon: <Palette','icon: <NotebookPen'],
    ['/avatar-images/avatar-01.jpg','/v3/examples/people/person-1.jpg'],['/avatar-images/avatar-02.jpg','/v3/examples/people/person-2.jpg'],['/avatar-images/avatar-03.jpg','/v3/examples/people/person-3.jpg'],['alt="AI Agent"','alt=""'],['alt="You"','alt=""']
   ];
   for(const [from,to] of replacements)content=content.replaceAll(from,to);
   content=content.replace(/>\s*Agents\s*</,'>Follow-ups<');
  }else if(args.path.endsWith('split-feature-showcase.tsx')){
   content=content.replace(/const WORKFLOW_ITEMS = \[[\s\S]*?\];/, 'const WORKFLOW_ITEMS = '+JSON.stringify(['Research','Intro email','First call','Follow-up email','SMS','Meeting','Next step'])+';');
   for(const [from,to] of [['@bernard','@Maya'],[', I&apos;ve updated the dashboard metrics.',', can we see a demo?'],['The conversion rate looks great','Does Tuesday work for you?'],['Irung','Dana'],['/avatar-images/avatar-01.jpg','/v3/examples/people/person-1.jpg'],['/avatar-images/avatar-02.jpg','/v3/examples/people/person-2.jpg']])content=content.replaceAll(from,to);
   // Expose only the original right-hand illustration as an optional content slot.
   // Everything around it, including the complete left conversation, stays source-authored.
   content=content.replace('  rightDescription?: string;','  rightDescription?: string;\n  rightVisual?: React.ReactNode;\n  rightVisualIncludesCopy?: boolean;');
   content=content.replace('  className,\n}: SplitFeatureShowcaseProps)','  className,\n  rightVisual,\n  rightVisualIncludesCopy,\n}: SplitFeatureShowcaseProps)');
   const start=content.indexOf('              <div\n                aria-hidden="true"\n                className="flex flex-col items-center gap-3"');
   const end=content.indexOf('\n            </div>',start);
   if(start<0||end<0)throw Error('Missing source right-visual slot');
   content=content.slice(0,start)+'              {rightVisual ?? (\n'+content.slice(start,end)+'\n              )}'+content.slice(end);
   const summary=content.indexOf('            <motion.div',content.indexOf('{rightVisual ??'));
   const summaryEnd=content.indexOf('</motion.div>',summary)+13;
   content=content.slice(0,summary)+'{!rightVisualIncludesCopy && ('+content.slice(summary,summaryEnd)+')}'+content.slice(summaryEnd);
  }else if(args.path.endsWith('event-scheduler.tsx')){
   content=content.replace('onClick={() => handleRemove(event.id)}','type="button" aria-label={`Remove ${event.title}`} onClick={() => handleRemove(event.id)}');
   content=content.replace('ref={inputRef}','aria-label="New sales task" ref={inputRef}');
   content=content.replace('onClick={handleAdd}','type="button" disabled={!title.trim()} onClick={handleAdd}');
   content=content.replace('key={h}','key={h} type="button" aria-pressed={selHour === h} aria-label={`Hour ${fmtHour(h)}${fmtPeriod(h)}`}');
   content=content.replace('key={m}','key={m} type="button" aria-pressed={selMinute === m} aria-label={`${m} minutes`}');
  }else{
   const requests=[
    {id:'EX-01',title:'Update the deal',description:'Demo booked. Stage change ready.',risk:'low',owner:'Sales rep',age:'Today',ageGroup:'Today',impact:'Deal record',team:'Sales'},
    {id:'EX-02',title:'Create the follow-up',description:'Recap sent. Book the next call.',risk:'medium',owner:'Sales rep',age:'Today',ageGroup:'Today',impact:'Follow-up task',team:'Sales'},
   ];
   content=content.replace(/const requests: Request\[\] = \[[\s\S]*?\];/,'const requests: Request[] = '+JSON.stringify(requests)+';');
   content=content.replace('Review proposed actions','Ready for your review').replace('Fictional workflow example. Decisions affect this preview only.','Illustrative actions. Your decision.').replace('in this fictional example','illustrative actions').replace('<MetricCardValue>Approve</MetricCardValue>','<MetricCardValue>Review</MetricCardValue>').replace('useState<Grouping>("risk")','useState<Grouping>("owner")');
  }
  changes.push({file:portable(path.relative(root,args.path)),sourceHash:sha(original),contentAdapterHash:sha(content),scope:args.path.endsWith('integration-and-stats-section.tsx')?'Three visual-content slots replace the original canvas, metrics and AI-prompt illustrations. Published bento grid, card shells, wrapper classes, header typography and entrance motion are unchanged. Supplied headings shortened; decorative aria-hidden removed only from interactive visual wrappers.':args.path.endsWith('notification-stack.tsx')?'Supplied fictional follow-up labels, times and one native icon input only. Full notification stacking, geometry, styles, hover/focus expansion, dismissal and reduced-motion behavior unchanged.':'Supplied copy, fixed sample data, icons/avatar inputs, initial grouping, accessible control attributes, right-visual content slot and static external-anchor portability only. Complete source composition/classes/motion retained.'});
  return {contents:content,loader:'tsx',resolveDir:path.dirname(args.path)};
 });
}}]};
const result=await esbuild.build(buildOptions);
const heroBuild=await esbuild.build({...buildOptions,entryPoints:[path.join(cache,"grid-frame-hero.tsx")],outfile:path.join(cache,"hero-render.cjs"),platform:"node",format:"cjs",minify:false});
const {GridFrameHero}=createRequire(path.join(cache,"hero-render.cjs"))(path.join(cache,"hero-render.cjs"));
const React=require("react");
const {renderToStaticMarkup}=require("react-dom/server");
const heroCopy=JSON.parse(await fs.readFile("component-previews/homepage-v3/more-sections-copy.json","utf8"))[0];
const heroTitle=React.createElement(React.Fragment,null,...heroCopy.headingLines.flatMap((line,i)=>i?[React.createElement("br",{key:i}),line]:[line]));
await fs.writeFile(path.join(out,"hero-markup.html"),renderToStaticMarkup(React.createElement(GridFrameHero,{title:heroTitle,description:heroCopy.body,primaryAction:{href:"https://calendly.com/andrew-outsales/website-follow-up",label:"Book a demo"}})));
const sources=Object.keys(result.metafile.inputs).filter(f=>!f.includes('node_modules')&&!f.endsWith('clickup-every-model.js')&&!f.startsWith('admin-theme:')).map(f=>path.resolve(f));
const adminSources=sources.filter(file=>path.dirname(file)===adminDir||path.basename(file)==='admin-library.tsx');
const storySources=sources.filter(file=>!adminSources.includes(file));
const decl=obj=>Object.entries(obj).map(([k,v])=>'--'+k+':'+v+';').join('');
const rules=obj=>Object.entries(obj).map(([k,v])=>typeof v==='string'?k+':'+v+';':k+'{'+rules(v)+'}').join('');
const ruiCssFile=path.join(cache,'ruixen-globals.css');
const ruiCss=postcss.parse(await fs.readFile(ruiCssFile,'utf8'));
let ruiVars='',ruiDarkVars='';ruiCss.walkRules(rule=>{if(rule.selector===':root')ruiVars=rule.nodes.map(n=>n.toString()).join(';');if(rule.selector==='.dark')ruiDarkVars=rule.nodes.map(n=>n.toString()).join(';')});
if(!ruiVars)throw Error('Missing published Ruixen theme');
const tokens=path.join(motiq,'packages/tokens/styles.css');
const motiqCss=postcss.parse(await fs.readFile(tokens,'utf8'));
motiqCss.walkRules(rule=>{rule.selector=rule.selector.split(',').map(selector=>selector.trim()===':root'?'html[data-library="motiq"]':'html[data-library="motiq"]'+selector.trim()).join(',')});
const css='@import '+JSON.stringify(portable(require.resolve('tailwindcss/index.css')))+' source(none);\n@import '+JSON.stringify(portable(path.join(deps,'node_modules/tw-animate-css/dist/tw-animate.css')))+';\n'+storySources.map(f=>'@source '+JSON.stringify(portable(f))+';').join('\n')+'\n@custom-variant dark (&:where(.dark,.dark *));\n@theme inline{'+decl(theme.cssVars.theme)+'}\nhtml[data-library="ruixen"]{'+ruiVars+'}\nhtml[data-library="ruixen"].dark,html[data-library="ruixen"] .dark{'+ruiDarkVars+'}\nhtml[data-library="launchui"]{--background:oklch(1 0 0);--foreground:oklch(.145 0 0);--border:oklch(.922 0 0)}\n'+motiqCss.toString()+'\n'+rules(theme.css)+'\nhtml,body{margin:0;padding:0;background:transparent;font-family:Inter,ui-sans-serif,system-ui,sans-serif}*,::before,::after{box-sizing:border-box;border-color:var(--border)}#example{--color-white:#fff;--color-black:#000;display:flow-root;width:100%}#example .AmbientIntelligenceCardVisual_pill__lIjaw{--color-white:255,255,255}\n@font-face{font-family:Inter;src:url("/assets/clickup-reference/responses/502bdc9821d77ec42358.woff2") format("woff2");font-weight:100 900;font-display:swap}\n@media(prefers-reduced-motion:reduce){*,::before,::after{animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}';
const built=await postcss([tailwind({base:deps,optimize:true})]).process(css,{from:path.join(deps,'reset-story.css')});
// Keep the admin library utilities isolated from the unchanged hero and outreach.
const adminCSS=(await postcss([tailwind({base:deps,optimize:true})]).process(
 '@import '+JSON.stringify(portable(require.resolve('tailwindcss/index.css')))+' source(none);\n'+
 adminSources.map(file=>'@source '+JSON.stringify(portable(file))+';').join('\n')+
 '\n@custom-variant dark (&:where(.dark .v3-post-call-layout :not(.v3-notes-library *)));\n@theme inline{'+decl(theme.cssVars.theme)+'}',
 {from:path.join(deps,'story-admin.css')}
)).root;
const adminUtilities=adminCSS.nodes.find(rule=>rule.type==='atrule'&&rule.name==='layer'&&rule.params==='utilities');
const adminTheme=adminCSS.nodes.find(rule=>rule.type==='atrule'&&rule.name==='layer'&&rule.params==='theme').nodes[0].clone();
adminTheme.selector='#example[data-story-scene="intelligence"]';
const adminScope=postcss.atRule({name:'scope',params:'(#example[data-story-scene="intelligence"])'}).append(adminUtilities.nodes.map(rule=>rule.clone()));
const adminLayer=postcss.atRule({name:'layer',params:'utilities'}).append(adminScope);
const placement='.v3-post-call-layout{--background:#000}.v3-notes-library{'+ruiVars+';color:var(--foreground);width:100%;max-width:512px;align-self:center}'
 +' .v3-workflow-list{list-style:none;margin:0;padding:0}.v3-post-call-layout .v3-workflow-list>li{height:100%}'
 +' .v3-deal-details{padding-block:16px}@media (min-width:640px){.v3-deal-details{min-block-size:180px}}';
await fs.writeFile(path.join(out,'story-visuals.css'),built.css+'\n'+await fs.readFile(path.join(out,'clickup-flow.css'),'utf8')+'\n'+adminLayer+'\n'+adminTheme+'\n'+placement);
// Native server-rendered hero: isolate published CSS in a declarative shadow root.
// This prevents the saved reference's global typography/important utilities from restyling source markup.
const nativeCss=postcss.parse(built.css);
nativeCss.walkRules(rule=>{
 if(/html\[data-library=["']?motiq/.test(rule.selector)){rule.remove();return}
 rule.selector=rule.selector.replace(/html\[data-library=["']?ruixen["']?\]/g,':host');
 rule.selector=rule.selector.replace(/(^|,)(:root|html|body)(?=,|$)/g,'$1:host');
});
const pageCss=postcss.parse(await fs.readFile('public/v3/page.css','utf8'));
let captionCss='';pageCss.walkRules(rule=>{if(rule.selector==='.v3-caption')captionCss+=rule.toString()});
await fs.writeFile(path.join(out,'hero-native.css'),':host{all:initial;display:block;color:CanvasText;line-height:1.5}'+nativeCss.toString()+captionCss);
await fs.writeFile(path.join(out,'story-visuals.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Illustrative sales workflows</title><link rel="stylesheet" href="story-visuals.css"></head><body><div id="example"></div><script src="story-visuals.js"></script></body></html>');
const all=[...new Set([...sources,...referenceFlow.sourceFiles.map(file=>path.join(root,file)),...referenceFlow.visualInputFiles.map(file=>path.join(root,file)),path.join(root,'scripts/build-homepage-v3-clickup-flow.mjs'),tokens,ruiCssFile,...astryxPaths])];
const provenance={status:'complete-published-implementations',originalVisualCompositionPreserved:true,contentAdapters:[...new Map(changes.map(x=>[x.file,x])).values()],adminReference:{source:'Ruixen Integration and Stats Section shell inside the saved ClickUp dark band',layoutSource:adminSourcesByFile['post-call-layout.tsx'][0],visuals:[{slot:'call-notes',component:'Shadcn UI Kit Meeting Notes with Aceternity Text Generate Effect in the summary text slot',source:adminSourcesByFile['meeting-notes.tsx'][0],animationSource:adminSourcesByFile['text-generate.tsx'][0]},{slot:'follow-through',component:'IntelligenceCardVisual',source:'Saved ClickUp modules 15522 and 54596',adaptation:'Accepted renderer, copy, duration and icons'},{slot:'deal-fields',component:'Astryx MetadataList 0.7.5',source:'https://astryx.atmeta.com/',adaptation:'Native definition list of saved stage, previous stage and next action for Harborline'}]},outreachReference:{...referenceFlow,sectionReference:{source:"Saved ClickUp HomeBrain2Section pillarsBand / pillarsHeader, Brain2WhatsNew container",css:"public/assets/clickup-reference/responses/5b37efb62de1e86b1e5f.css",theme:"Ruixen published dark tokens enabled for outreach only; original split showcase geometry and original flow renderer retained"}},hero:{source:'Ruixen Grid Frame Hero',host:'Static source render in declarative shadow DOM; native source CSS isolated without overriding other sections',linkAdapter:'The source Next Link renders the same external demo anchor without a Next runtime',benchmarkUrls:['https://www.apollo.io/','https://attio.com/'],cssHostReset:'UA default text color and Tailwind source line height retained at the host boundary'},reviews:['component-research/ruixen/source-reviews.md','component-research/uaiblocks/source-reviews.md','component-research/vault-hyperiux/source-reviews.md','component-research/launchui-components/source-reviews.md','component-research/spectrum-hq/source-reviews.md','component-research/kokonutui/catalog.json'],mediaInputs:[{file:'public/v3/placeholders/sales-floor.webp',source:'Previously authorized Orum Sales Floor screenshot; restored at founder request',actualFlozioInterface:false,sha256:sha(await fs.readFile('public/v3/placeholders/sales-floor.webp'))}],files:await Promise.all(all.map(async file=>({file:portable(path.relative(root,file)),sha256:sha(await fs.readFile(file))}))),references:[...definitions.map(x=>x[3])],people:{source:'Spectrum HQ bundled stock avatars; illustrative profiles, not Flozio employees',files:await Promise.all([1,2,3,4,5].map(async n=>({file:'public/v3/examples/people/person-'+n+'.jpg',sha256:sha(await fs.readFile('public/v3/examples/people/person-'+n+'.jpg'))})))} };
provenance.reviews=provenance.reviews.filter(item=>!item.includes('uaiblocks')&&!item.includes('vault-hyperiux'));
await fs.writeFile(path.join(out,'story-provenance.json'),JSON.stringify(provenance,null,2));
const licenses=[path.join(root,'.component-lab-cache/homepage-v3/published-sources/launch-LICENSE.md'),path.join(cache,'ruixen-LICENSE.md'),path.join(motiq,'LICENSE'),path.join(root,'.component-lab-cache/spectrum-hq-source/LICENSE'),path.join(root,'.component-lab-cache/shadcn-ui-kit-source/LICENSE'),path.join(root,'.component-lab-cache/shadcnspace-source/LICENSE')];
await fs.writeFile(path.join(out,'story-LICENSES.txt'),(await Promise.all(licenses.map(f=>fs.readFile(f,'utf8')))).join('\n\n-----\n\n')+'\n\nClickUp reference components: locally saved original renderers and CSS reused at the founder?s explicit request. Original ownership retained; no MIT license is asserted for that source.\nAceternity Text Generate Effect is used in the local homepage preview under https://ui.aceternity.com/licence.');
console.log('Built complete source examples for the homepage sections.');
