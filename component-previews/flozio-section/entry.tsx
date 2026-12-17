import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import Pipeline from '#pipeline';
import { WorkflowTopologyField } from '#topology';
import SyncedTranscript from '#transcript';
import AICitations from '#citations';
import { OrbitalGallery } from '#gallery';
import { Search, MessagesSquare, Phone, Mail, Target, History } from 'lucide-react';
import css from '#styles';

const topics = [
  {title:'Customer fit',Icon:Target,copy:'Patterns in the deals your team wins and loses.'},
  {title:'Account research',Icon:Search,copy:'Context for a relevant first conversation.'},
  {title:'Outreach',Icon:Mail,copy:'A message grounded in a customer’s needs.'},
  {title:'Conversations',Icon:Phone,copy:'Questions and concerns worth following up.'},
  {title:'Deal guidance',Icon:MessagesSquare,copy:'Evidence to help a rep consider the next step.'},
  {title:'Team learning',Icon:History,copy:'New outcomes that inform the next decision.'},
];
const segments = [
  {speaker:'Rep',start:0,end:7,text:'What would need to happen for your team to move forward?'},
  {speaker:'Buyer',start:7,end:17,text:'I need our operations lead involved. They will want to understand how this fits our current process.'},
  {speaker:'Rep',start:17,end:25,text:'Would it help to bring them into the next conversation and walk through that process together?'},
  {speaker:'Buyer',start:25,end:31,text:'Yes. That is the next thing we need to work through.'},
];
const sources = [
  {id:'call',title:'Illustrative conversation excerpt',site:'Conversation',url:location.origin+'/assets/flozio-components/illustrative-conversation.txt',snippet:'Buyer: “I need our operations lead involved. They will want to understand how this fits our current process.”'},
  {id:'followup',title:'Illustrative follow-up note',site:'Follow-up',url:location.origin+'/assets/flozio-components/illustrative-followup.txt',snippet:'Next conversation: include the operations lead and discuss the current process. This is fictional example content, not a real customer record.'},
];
function useNarrow(){const[narrow,set]=React.useState(matchMedia('(max-width:700px)').matches);React.useEffect(()=>{const q=matchMedia('(max-width:700px)');const h=()=>set(q.matches);q.addEventListener('change',h);return()=>q.removeEventListener('change',h);},[]);return narrow;}
function Visual({option}:{option:number}){
  const narrow=useNarrow();
  if(option===0)return <div className="pipeline-instance"><Pipeline/><p className="mt-8 text-center text-sm text-muted-foreground">Deal outcomes · conversations · research → Flozio → prospect focus · outreach · follow-up</p></div>;
  if(option===1){
    const nodes = [
      {id:'outcomes',x:narrow?.22:.12,y:narrow?.12:.24,label:'Deal outcomes',sub:'Learn what fits',status:'completed',icon:'archive',tier:'primary'},
      {id:'calls',x:narrow?.78:.12,y:narrow?.12:.76,label:'Conversations',sub:'Hear what matters',status:'completed',icon:'notify',tier:'primary'},
      {id:'decision',x:.5,y:narrow?.49:.5,label:'Rep judgment',sub:'Consider the next step',status:'active',icon:'branch',tier:'primary'},
      {id:'action',x:.8,y:narrow?.83:.24,label:'Sales activity',sub:'Outreach and follow-up',status:'pending',icon:'deliver',tier:'primary'},
      {id:'learning',x:narrow?.2:.8,y:narrow?.83:.76,label:'New outcomes',sub:'Inform the next decision',status:'idle',icon:'retry',tier:'primary'},
    ] as any;
    return <div className="overflow-hidden rounded-2xl border border-border"><WorkflowTopologyField className="min-h-[570px] sm:min-h-[480px]" nodes={nodes} connections={[{from:'outcomes',to:'decision'},{from:'calls',to:'decision'},{from:'decision',to:'action'},{from:'action',to:'learning'},{from:'learning',to:'outcomes'}]} contentPlacement="none" density={0} depth={0} intensity={.65} interactive={false}/><p className="px-6 pb-5 text-center text-sm text-muted-foreground">Deal outcomes and conversations → rep judgment → action → new learning. An illustrative loop, not live telemetry.</p></div>;
  }
  if(option===2)return <div className="mx-auto max-w-xl"><SyncedTranscript title="Illustrative sales conversation · silent playback" segments={segments} duration={31} className="max-w-none"/><p className="mt-5 text-center text-sm text-muted-foreground">Press play to follow the words, or select a word to seek. This example has no audio recording.</p></div>;
  if(option===3)return <div className="mx-auto max-w-2xl pt-12"><AICitations sources={sources} parts={[
    {text:'A useful follow-up begins with what the buyer actually said. '},
    {text:'In this illustrative conversation, the buyer needs an operations lead involved before moving forward.',cite:['call']},
    {text:' A considered next step is to invite that stakeholder and discuss the current process together.',cite:['followup']},
    {text:' The rep keeps the judgment. The supporting context stays close to the decision.'},
  ]}/><details id="flozio-example-notes" className="mt-8 text-sm text-muted-foreground"><summary className="cursor-pointer">Read the illustrative source notes</summary>{sources.map(s=><p key={s.id} className="mt-3">{s.snippet}</p>)}</details></div>;
  return <OrbitalGallery items={topics.map(({title,Icon,copy},i)=>({id:String(i),caption:title,node:<div className="flex h-full flex-col items-center justify-center gap-5 bg-white px-6 text-center"><Icon className="size-12 text-primary" strokeWidth={1.25}/><p className="text-sm leading-relaxed text-muted-foreground">{copy}</p></div>}))} autoRotate={0} cardWidth={215} cardHeight={275} aria-label="Explore six areas of Flozio’s product vision" hint="Drag to explore · arrow keys to select"/>;
}
const mounts=new WeakMap<HTMLElement,Root>();
(window as any).FlozioLibraryPreview={mount(host:HTMLElement,option:number){let root=mounts.get(host);if(!root){const shadow=host.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=css;shadow.append(style);const target=document.createElement('div');target.className='library-theme';shadow.append(target);root=createRoot(target);mounts.set(host,root);}root.render(<Visual key={option} option={option}/>);}};
