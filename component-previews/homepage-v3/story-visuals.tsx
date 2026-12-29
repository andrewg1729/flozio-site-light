// @ts-nocheck -- Complete pinned examples. These fixtures supply content, not visual markup.
import React from 'react';
import {createRoot} from 'react-dom/client';
import {MotionConfig,useReducedMotion} from 'motion/react';
import {GridFrameHero} from '#hero';
import {EventScheduler} from '#daily';
import {SplitFeatureShowcase} from '#outreach';
import {Mockup, MockupFrame} from '#floor';
import {OutreachEveryModelCard,OriginalEveryModelCard,OriginalAdminCards,NativeWorkflowCard} from '#reference-flow';
import PostCallLayout from '#post-call-layout';
import {CallNotes,DealDetails} from './admin-library';

const params = new URLSearchParams(location.search);
const scene = params.get('scene') || 'overview';
document.getElementById('example').dataset.storyScene=scene;
document.documentElement.dataset.library = scene === 'sales-floors' ? 'launchui' : 'ruixen';
if(scene === 'intelligence'||scene === 'outreach') document.documentElement.classList.add('dark');
function OutreachVisual(){
  const reduced=useReducedMotion();
  const [narrow,setNarrow]=React.useState(matchMedia('(max-width: 900px)').matches);
  React.useEffect(()=>{const media=matchMedia('(max-width: 900px)');const update=()=>setNarrow(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
  const reference=new URLSearchParams(location.search).get('reference')==='1';
  const Card=reference?OriginalEveryModelCard:OutreachEveryModelCard;
  const rightVisual=<div className="v5 w-full"><Card card={{id:'every-model',label:reference?'Every AI, Unlimited':'Keep the next touch.',description:reference?'GPT, Claude Opus, Gemini, and more. Every model runs with full knowledge of your work.':'Email, calls, and SMS. One flow.'}} isNarrow={narrow} prefersReducedMotion={reduced}/></div>;
  return <SplitFeatureShowcase className="text-foreground" rightVisual={rightVisual} rightVisualIncludesCopy leftTitle="Keep the conversation." leftDescription="The context comes with it." rightTitle="Keep the next touch." rightDescription="Email, calls, and SMS. One flow."/>;
}
function AdminVisual(){
  const reduced=useReducedMotion();
  const [narrow,setNarrow]=React.useState(matchMedia('(max-width: 900px)').matches);
  React.useEffect(()=>{const media=matchMedia('(max-width: 900px)');const update=()=>setNarrow(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
  const reference=new URLSearchParams(location.search).get('reference')==='1';
  const props={isMobileViewport:narrow,prefersReducedMotion:reduced};
  return reference ? <OriginalAdminCards {...props}/> :
    <PostCallLayout notes={<CallNotes/>} followThrough={<ul className="v3-workflow-list"><NativeWorkflowCard {...props}/></ul>} deal={<DealDetails/>}/>;
}
function Visual(){
  if(scene === 'outreach') return <OutreachVisual/>;
  if(scene === 'sales-floors') return <MockupFrame><Mockup><img src="/v3/placeholders/sales-floor.webp" alt="Orum Sales Floor reference screenshot. Temporary placeholder for Flozio Sales Floors." className="block h-auto w-full"/></Mockup></MockupFrame>;
  if(scene === 'intelligence') return <AdminVisual/>;
  if(scene === 'daily-work') return <div style={{display:'flex',justifyContent:'center',padding:'24px 16px'}}><EventScheduler sound={false} events={[{id:'call',title:'Call Dana',hour:9,minute:0},{id:'email',title:'Email Owen',hour:10,minute:0},{id:'recap',title:'Send recap',hour:11,minute:30}]}/></div>;
  return <GridFrameHero title={<>Give your team<br/>more time to sell.</>} description="Calls, email, follow-ups, and deals in one sales platform. Flozio takes care of the busywork." primaryAction={{href:'https://calendly.com/andrew-outsales/website-follow-up',label:'Book a demo'}}/>;
}
createRoot(document.getElementById('example')!).render(<MotionConfig reducedMotion="user"><Visual/></MotionConfig>);
let last=0;
const notifySize=()=>{const height=Math.ceil(document.getElementById('example')!.getBoundingClientRect().height);if(height!==last){last=height;parent.postMessage({type:'flozio-v3-example-size',height},location.origin)}};
new ResizeObserver(notifySize).observe(document.getElementById('example')!);
addEventListener('load',notifySize);
document.fonts.ready.then(notifySize);
