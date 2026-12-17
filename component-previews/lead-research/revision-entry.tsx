import React from 'react';
import {createRoot} from 'react-dom/client';
import RailExample from '#rail-example';
import {ResearchSessionPreview} from '#research-example';
import SyncedTranscript from '#transcript';
import css from '#revision-styles';
for(const match of css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]+)\}/g)){
 const syntax=match[2].match(/syntax:\s*["']([^"']+)["']/)?.[1];if(!syntax)continue;
 const initialValue=match[2].match(/initial-value:\s*([^;}]+)/)?.[1]?.trim();
 try{CSS.registerProperty({name:match[1],syntax,inherits:/inherits:\s*true/.test(match[2]),...(initialValue?{initialValue}:{})})}catch{}
}
const segments=[
 {speaker:'Buyer',start:0,end:8,text:'When we opened the last region, new reps kept asking the same questions our experienced team had already worked through.'},
 {speaker:'Rep',start:8,end:15,text:'How do you share what those experienced reps learn in their sales conversations?'},
 {speaker:'Buyer',start:15,end:23,text:'That is the gap. The lessons stay with the person who took the call.'}
];
function Conversation(){return <SyncedTranscript title="Example conversation · the context behind the question" segments={segments} duration={23}/>}
const components:Record<string,React.ComponentType>={context:RailExample,conversation:Conversation,research:ResearchSessionPreview};
function mount(host:HTMLElement){
 const Component=components[host.dataset.researchVisual!];if(!Component||host.shadowRoot)return;
 const shadow=host.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=css;shadow.append(style);
 const target=document.createElement('div');target.className=host.dataset.researchVisual==='research'?'uai-theme':'library-theme motiq-theme';shadow.append(target);
 createRoot(target).render(<Component/>);
}
const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){mount(entry.target as HTMLElement);observer.unobserve(entry.target)}},{rootMargin:'300px'});
document.querySelectorAll<HTMLElement>('[data-research-visual]').forEach(h=>observer.observe(h));
