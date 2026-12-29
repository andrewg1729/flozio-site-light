// Reuse the working local reference component; extract its renderer and CSS, never redraw it.
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';

export async function prepareClickupFlow({root,cache,out}) {
  const require=createRequire(path.join(root,'package.json'));
  const deps=createRequire(path.join(root,'component-previews/homepage-v3/build-deps/package.json'));
  const ts=require('typescript'),postcss=require('postcss');
  const React=deps('react'),{renderToStaticMarkup}=deps('react-dom/server'),icons=deps('lucide-react');
  const files=['public/assets/clickup-reference/next/chunks/7227-7fc431dbaf6f712f.js','public/assets/clickup-reference/next/chunks/pages/_app-cb5d6468faa1ef36.js','public/assets/clickup-reference/next/chunks/7630-cfd335b3b6a13a62.js','public/assets/clickup-reference/next/chunks/7684-ed6a6c061bc05fa9.js','public/assets/clickup-reference/next/chunks/586-7d33d12c40d8a7a2.js','public/assets/clickup-reference/next/chunks/2889-6aa2a05a8655589b.js','public/assets/clickup-reference/next/chunks/main-7b938394a677bf1c.js','public/assets/clickup-reference/next/chunks/981-f9a640549a08e587.js','public/assets/clickup-reference/next/chunks/5056-8516b2e080296d6d.js','public/assets/clickup-reference/next/chunks/4053-4ebe631286ac9a56.js','public/assets/clickup-reference/next/chunks/framework-fb7c428fa7b4a71d.js','public/assets/clickup-reference/next/chunks/9286-7bcbcc3faae3dab9.js'];
  const modules={};
  for(const file of files){
    const context={self:{webpackChunk_N_E:[]}};
    vm.runInNewContext(await fs.readFile(path.join(root,file),'utf8'),context);
    for(const chunk of context.self.webpackChunk_N_E)Object.assign(modules,chunk[1]);
  }
  const declaration=(factory,name)=>{
    const source=ts.createSourceFile('reference.js','const factory='+factory.toString()+';',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    const body=source.statements[0].declarationList.declarations[0].initializer.body;
    for(const statement of body.statements){
      if(!ts.isVariableStatement(statement))continue;
      for(const item of statement.declarationList.declarations)if(item.name.getText(source)===name)return item.initializer.getText(source);
    }
    throw Error('Missing original reference declaration: '+name);
  };
  const moduleDependencies=factory=>{
    const source=ts.createSourceFile('reference.js','const factory='+factory.toString()+';',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    const loader=source.statements[0].declarationList.declarations[0].initializer.parameters[2]?.name.getText(source);
    if(!loader)return [];
    return [...factory.toString().matchAll(new RegExp('\\b'+loader+'\\((\\d+)\\)','g'))].map(match=>Number(match[1]));
  };
  const classMap=id=>{const module={exports:{}};modules[id](module);return module.exports};
  const original=modules[65201];
  const g=declaration(original,'g'),R=declaration(original,'R'),K=declaration(original,'K'),X=declaration(original,'X'),I=declaration(original,'I');
  const ids=declaration(modules[36208],'s');
  const widths=declaration(modules[99816],'c');
  const labels=['Research','Intro email','First call','Follow-up','SMS','Meeting','Next step'];
  const iconNames=['Search','Mail','Phone','MailOpen','MessageSquare','CalendarDays','ArrowRight'];
  await fs.mkdir(path.join(out,'flow-icons'),{recursive:true});
  const items=[];
  for(let index=0;index<labels.length;index++){
    const filename=String(index)+'.svg';
    await fs.writeFile(path.join(out,'flow-icons',filename),renderToStaticMarkup(React.createElement(icons[iconNames[index]],{width:24,height:24,color:'#fff',strokeWidth:1.75})));
    items.push({id:'touch-'+index,name:labels[index],icon:{src:'/v3/examples/flow-icons/'+filename,width:16,height:16,alt:index===3?'Follow-up email':labels[index]}});
  }
  // Keep the original four-slot renderer and its prep/transition cycle. Only the
  // content window changes so seven touches can pass through those same four slots.
  let flowR=R;
  const adaptations=[
    ['F=(0,r.useRef)(null);','F=(0,r.useRef)(null),flowOffset=(0,r.useRef)(0);'],
    ['t=()=>{V(e=>{','t=()=>{flowOffset.current=(flowOffset.current+1)%flowItems.length;V(e=>{'],
    ['I.map((e,a)=>{let t=(a-M+I.length)%I.length,i=1===t','I.map((slot,a)=>{let t=(a-M+I.length)%I.length,e=flowItems[(flowOffset.current+t)%flowItems.length],i=1===t']
  ];
  for(const [from,to] of adaptations){if(!flowR.includes(from))throw Error('Reference data-window integration point changed');flowR=flowR.replace(from,to)}
  const adminModule=modules[54596],adminCard=declaration(modules[15522],'B');
  const adminLabels=['Save notes','Draft follow-up','Update deal','Create task'];
  const adminIcons=['NotebookPen','Mail','RefreshCw','ListTodo'];
  await fs.mkdir(path.join(out,'admin-icons'),{recursive:true});
  const adminItems=[];
  for(let index=0;index<adminLabels.length;index++){
    await fs.writeFile(path.join(out,'admin-icons',index+'.svg'),renderToStaticMarkup(React.createElement(icons[adminIcons[index]],{width:16,height:16,color:'#eee',strokeWidth:1.5})));
    adminItems.push({id:'admin-'+index,name:adminLabels[index],icon:{src:'/v3/examples/admin-icons/'+index+'.svg',width:16,height:16}});
  }
  const originalAdmin=adminModule.toString();
  const adaptedAdmin=originalAdmin.replace(declaration(adminModule,'h'),JSON.stringify(adminItems)).replaceAll('Best models','After the call');
  const factoryIds=new Set([64903,90012,97393,95131,90642,54596,31094,87334,64918,40946,96520]);
  const factories=Object.fromEntries([...factoryIds].map(id=>[id,modules[id].toString()]));
  factories[545960]=adaptedAdmin;
  const runtime=`import * as r from 'react';
import * as s from 'react/jsx-runtime';
import * as i from 'react/compiler-runtime';
import {AnimatePresence,motion} from 'motion/react';
const factories={${Object.entries(factories).map(([id,code])=>JSON.stringify(id)+':'+code).join(',')}};
const memo={};
function nativeRequire(id){
 if(id===67002)return s;if(id===15058)return i;if(id===16466)return r;if(id===99816)return {BZ:${widths}};
 if(memo[id])return memo[id].exports;
 if(!factories[id])throw new Error('Missing embedded ClickUp module '+id);
 const module={exports:{}};memo[id]=module;factories[id](module,module.exports,nativeRequire);return module.exports;
}
nativeRequire.n=value=>()=>value;
nativeRequire.d=(target,definitions)=>{for(const key in definitions)Object.defineProperty(target,key,{enumerable:true,get:definitions[key]})};
nativeRequire.r=target=>{Object.defineProperty(target,Symbol.toStringTag,{value:'Module'});Object.defineProperty(target,'__esModule',{value:true})};
const c=nativeRequire(90012),C=nativeRequire(95131),A=nativeRequire(90642),l=nativeRequire(97393);
const modelClasses=${JSON.stringify(classMap(25656))},cardClasses=${JSON.stringify(classMap(37344))};
const O=()=>modelClasses,Z=()=>cardClasses,f={o:${ids}},h={xN:value=>value};
const g=${g},D='[data-card-id="every-model"]';
const flowItems=${JSON.stringify(items)};

`;
  // The source dispatcher is bounded to its original every-model case. The card
  // renderer, viewport observer, hover hook, image helper and playback policy are original code.
  const variant=(name,renderer)=>`export const ${name}=(()=>{const I=${I};const R=${renderer};const J=(card,a)=>s.jsx(R,{scrollDrivenPlayback:a.scrollDrivenPlayback,isNarrow:a.isNarrow,prefersReducedMotion:a.prefersReducedMotion});const K=${K};return ${X};})();`;
  const generated=path.join(cache,'clickup-every-model.js');
  const adminRuntime=`
const adminClasses=${JSON.stringify(classMap(31107))};
const NativeAdminCard=(()=>{const r=s,o=ReactAlias(),j=()=>adminClasses;return ${adminCard};})();
function ReactAlias(){return r;}
function originalAdminCards(props){
 const visuals=nativeRequire(54596).C;
 const cards=[
  {id:'context',label:'Context',description:"Brain\u00b2 sees your tasks, docs, and conversations. It doesn't need a brief because it knows what's happening in real-time.",asset:visuals.context},
  {id:'intelligence',label:'Intelligence',description:'Brain\u00b2 picks the best AI model for each job. One subscription. Every frontier model running with full context.',asset:visuals.intelligence},
  {id:'personality',label:'Personality',description:'Brain\u00b2 learns how you and your team talk: your tone, your shorthand, your preferences.',asset:visuals.personality}
 ];
 return s.jsx('ul',{className:adminClasses.cards,children:cards.map(card=>s.jsx(NativeAdminCard,{card,...props},card.id))});
}
export const NativeWorkflowCard=props=>s.jsx(NativeAdminCard,{...props,card:{
 id:'intelligence',label:'The busywork moves.',
 description:'Follow-ups and configured deal updates keep moving after the call.',
 asset:nativeRequire(545960).C.intelligence
}});
export const OriginalAdminCards=originalAdminCards;
`;
  await fs.writeFile(generated,runtime+variant('OriginalEveryModelCard',R)+'\n'+variant('OutreachEveryModelCard',flowR)+adminRuntime);

  // Copy rules with their media ancestry intact, including the native mobile and reduced-motion rules.
  const sourceCss='public/assets/clickup-reference/next/css/33a73236ab6f2164.css';
  const css=postcss.parse(await fs.readFile(path.join(root,sourceCss),'utf8'));
  const visualClasses=/(?:ContextCardVisual|IntelligenceCardVisual|PersonalityCardVisual|EveryModelCardVisual)_/;
  const visualKeyframes=/(?:ContextCardVisual|IntelligenceCardVisual|PersonalityCardVisual)_/;
  function prune(parent){for(const node of [...parent.nodes||[]]){if(node.type==='rule'){if(!visualClasses.test(node.selector))node.remove()}else if(node.type==='atrule'&&node.name==='keyframes'&&visualKeyframes.test(node.params)){}else if(node.type==='atrule'&&node.nodes&&['media','supports','layer'].includes(node.name)){prune(node);if(!node.nodes.length)node.remove()}else node.remove()}}
  prune(css);
  const adminCssFile='public/assets/clickup-reference/responses/5b37efb62de1e86b1e5f.css';
  const adminCss=postcss.parse(await fs.readFile(path.join(root,adminCssFile),'utf8'));
  function pruneAdmin(parent){for(const node of [...parent.nodes||[]]){if(node.type==='rule'){if(!/HomeBrain2Section_(cards__|card__|cardCopy|cardLabel|cardTitle|cardDescription|cardVisual)/.test(node.selector))node.remove()}else if(node.type==='atrule'&&node.nodes&&node.name==='media'){pruneAdmin(node);if(!node.nodes.length)node.remove()}else node.remove()}}
  pruneAdmin(adminCss);css.append(adminCss.nodes);
  const typeCss='public/assets/clickup-reference/responses/278eee329e464fb6ef70.css';
  const type=postcss.parse(await fs.readFile(path.join(root,typeCss),'utf8'));
  const pruneType=parent=>{for(const node of [...parent.nodes||[]]){if(node.type==='rule'){if(!(node.selector.includes('.v5')&&/caption-regular|text-sm/.test(node.selector)))node.remove()}else if(node.type==='atrule'&&node.nodes&&['media','supports','layer'].includes(node.name)){pruneType(node);if(!node.nodes.length)node.remove()}else node.remove()}};
  pruneType(type);css.append(type.nodes);
  // Preserve the actual font-face used by the source label, when declared in the local stylesheets.
  const responseDir=path.join(root,'public/assets/clickup-reference/responses');
  const fonts=[];
  for(const file of await fs.readdir(responseDir)){
    if(!file.endsWith('.css'))continue;
    const text=await fs.readFile(path.join(responseDir,file),'utf8');
    if(!text.includes('Sometype'))continue;
    postcss.parse(text).walkAtRules('font-face',rule=>{if(/Sometype/.test(rule.toString())){const local=rule.clone();local.walkDecls('src',decl=>{decl.value='url("/assets/clickup-reference/original/assets/fonts/subset/SometypeMono.latin.woff2") format("woff2")'});fonts.push(local)}});
  }
  for(const font of fonts)css.prepend(font);
  await fs.writeFile(path.join(out,'clickup-flow.css'),css.toString());
  const hashes=Object.fromEntries(await Promise.all([...files,sourceCss,typeCss,adminCssFile].map(async file=>[file,crypto.createHash('sha256').update(await fs.readFile(path.join(root,file))).digest('hex')])));
  return {generated,sourceFiles:[...files,sourceCss,typeCss,adminCssFile],visualInputFiles:[],sourceModules:[...new Set([25656,37344,64903,90012,95131,97393,90642,15522,54596,31107,31094,87334,64918,65201,...factoryIds])],hashes,adminReuse:'The accepted checklist keeps its original Brain card renderer and playback.',adaptations:'The accepted middle card is mounted in the lower media slot.'};
}
