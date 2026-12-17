import React,{useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Player,type PlayerRef} from '@remotion/player';
import {AgentRun,getAgentRunDuration,type AgentRunScript} from '#agent-run';
import {HeroLiquidMetalRoot,HeroLiquidMetalContainer,HeroLiquidMetalContent,HeroLiquidMetalHeading,HeroLiquidMetalDescription,HeroLiquidMetalActions} from '#hero';

const run:AgentRunScript={
 title:'A more relevant opening',
 prompt:'What should I ask this account?',
 plan:['Look for a relevant account change','Bring in lessons from past conversations','Suggest a question for the rep to consider'],
 steps:[
  {name:'Read the account brief',detail:'Fictional example: a sales team expanding into a new region',icon:'search',duration:1.3,sources:['Example account brief']},
  {name:'Review past conversations',detail:'Fictional example: new-rep onboarding came up in past deals',icon:'book',duration:1.6,sources:['Example conversation notes','Example deal lessons']},
  {name:'Connect the evidence',detail:'Expansion context + onboarding questions',icon:'file',duration:1.2}
 ],
 answer:[
  '## Start with how their new reps learn',
  '',
  'The example account is expanding. Past conversations raised a question about onboarding new reps.',
  '',
  '**An opening to consider:**',
  '',
  '“As you build the new region, how are you helping new reps learn from the conversations your experienced team is already having?”',
  '',
  'The rep reviews the evidence and decides what to send.'
 ].join('\n')
};
const compression=5;
const duration=getAgentRunDuration(run,{compression});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function Story(){
 const player=useRef<PlayerRef>(null);
 useEffect(()=>{
   const current=player.current;
   const replay=()=>{if(current && current.getCurrentFrame()>=duration-1){
     current.seekTo(35);
     requestAnimationFrame(()=>{if(!current.isPlaying())current.play()});
   }};
   current?.addEventListener('play',replay);
   if(reduced){current?.seekTo(duration-1);current?.pause()}
   return()=>current?.removeEventListener('play',replay);
 },[]);
 return <HeroLiquidMetalRoot
   srTitle="Flozio lead research: Know the account. Find your opening."
   title="Know the account." subtitle="Find your opening."
   description="Lead research is more than finding a name. Flozio is being built to connect what’s happening at an account with what your team has learned from real conversations."
   showBadges={false}
   ctaProps={{label:"Let's talk about Flozio",href:'mailto:andrew@getflozio.com?subject=Flozio%20walkthrough',target:'_self',rel:undefined,buttonClassName:'study-cta'}}
   className="study-hero sales-story-hero">
   <HeroLiquidMetalContainer className="study-container">
     <HeroLiquidMetalContent>
       <HeroLiquidMetalHeading headingClassName="study-heading" />
       <HeroLiquidMetalDescription descriptionClassName="study-description" />
       <HeroLiquidMetalActions />
     </HeroLiquidMetalContent>
     <div className="sales-story-visual">
       <Player ref={player} component={AgentRun} inputProps={{run,compression,theme:'light',accentColor:'#2563eb'}}
         compositionWidth={880} compositionHeight={800} fps={30} durationInFrames={duration}
         initialFrame={reduced?duration-1:35} autoPlay={!reduced} controls loop={false} moveToBeginningWhenEnded={false}
         showVolumeControls={false} allowFullscreen={true} clickToPlay={true} muted={true}
         style={{width:'100%',aspectRatio:'880 / 800'}}
         aria-label="Illustrative sales-learning workflow: account context and past conversations inform a question for a rep to review." />
       <p className="sales-story-note">Illustrative workflow. Fictional account and conversation.</p>
     </div>
   </HeroLiquidMetalContainer>
 </HeroLiquidMetalRoot>
}
const shadow=document.getElementById('hero-sales-story')!.attachShadow({mode:'open'});
for(const href of ['/features/lead-research/hero-layout.css','/features/lead-research/hero.css']){const link=document.createElement('link');link.rel='stylesheet';link.href=href;shadow.append(link)}
const mount=document.createElement('div');shadow.append(mount);createRoot(mount).render(<Story/>);
