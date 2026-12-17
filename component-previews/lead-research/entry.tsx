import React from 'react';
import {createRoot} from 'react-dom/client';
import Overview from '#overview';
import Comparison from '#comparison';
import AICitations from '#citations';
import {Accordion,AccordionItem,AccordionTrigger,AccordionContent} from '#accordion';
import css from '#styles';

// Preserve the vendor/Tailwind @property defaults inside the isolated roots.
if(typeof CSS!=='undefined'&&'registerProperty'in CSS){
 for(const match of css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]+)\}/g)){
  const syntax=match[2].match(/syntax:\s*["']([^"']+)["']/)?.[1];if(!syntax)continue;
  const initialValue=match[2].match(/initial-value:\s*([^;}]+)/)?.[1]?.trim();
  try{CSS.registerProperty({name:match[1],syntax,inherits:/inherits:\s*true/.test(match[2]),...(initialValue?{initialValue}:{})})}catch{}
 }
}
const sources=[
 {id:'account',title:'Example account brief',site:'Account context',url:'/features/lead-research/examples/account.txt',snippet:'Fictional account: a sales team is expanding into a new region and preparing new reps.'},
 {id:'lessons',title:'Example conversation notes',site:'Past conversations',url:'/features/lead-research/examples/conversations.txt',snippet:'Fictional lesson: helping new reps learn from experienced teammates came up in past sales conversations.'}
];
function Evidence(){return <AICitations sources={sources} parts={[
 {text:'This example account is expanding into a new region.',cite:['account']},
 {text:' Past conversations raised questions about how new reps learn from experienced teammates.',cite:['lessons']},
 {text:' An opening for the rep to consider: “As you build the new region, how are you helping new reps learn from the conversations your experienced team is already having?”'}
 ]} className="text-base"/>}
const faqs=[
 ['What does lead research mean in Flozio?','The vision is to connect account context with lessons from past deals and conversations, so a rep has a relevant reason to reach out. Lead research is part of Flozio’s sales engagement system.'],
 ['Is the research example a live Flozio screen?','No. The animation and interactive examples illustrate the product vision with fictional account and conversation data. They are not screenshots of a released Flozio interface.'],
 ['Does the rep review the suggested opening?','Human judgment is central to this workflow. The example ends with a question for the rep to consider, check and refine before using it.'],
 ['What sources and features are available today?','Contact andrew@getflozio.com to discuss current availability, supported research sources and a walkthrough. This page does not promise particular integrations or data coverage.']
];
function FAQ(){return <Accordion type="single" collapsible className="w-full">{faqs.map(([question,answer],i)=><AccordionItem value={String(i)} key={question}><AccordionTrigger className="py-5 text-base leading-relaxed">{question}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion>}
function Workflow(){return <div className="source-feature"><Overview/></div>}
const components:Record<string,React.ComponentType>={workflow:Workflow,comparison:Comparison,evidence:Evidence,faq:FAQ};
for(const host of document.querySelectorAll<HTMLElement>('[data-lead-component]')){
 const Component=components[host.dataset.leadComponent!];if(!Component)continue;
 const shadow=host.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=css;shadow.append(style);
 const mount=document.createElement('div');mount.className='library-theme';shadow.append(mount);createRoot(mount).render(<Component/>);
}
