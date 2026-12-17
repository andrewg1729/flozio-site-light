// @ts-nocheck -- Isolated esbuild entry; # aliases resolve in build-homepage-v3-examples.mjs.
import React from 'react';
import {createRoot} from 'react-dom/client';
import SyncedTranscript from '#transcript';
import {ApprovalQueuePreview} from '#approval';

const scene = location.pathname.endsWith('/approval.html') ? 'approval' : 'transcript';
const segments = [
  {speaker:'Rep',start:0,end:5,text:'What would make the next conversation useful for your team?'},
  {speaker:'Buyer',start:5,end:13,text:'Please include our operations lead in the demo. She owns the process and will want to see how the follow-up works.'},
  {speaker:'Rep',start:13,end:19,text:'Let us walk through that together. I will send the invitation and make sure she has the context.'},
  {speaker:'Buyer',start:19,end:25,text:'Thursday works. If we can see the handoff and the next task, we can decide what to test.'},
];
document.body.className=scene;
createRoot(document.getElementById('example')!).render(scene==='approval'
  ? <ApprovalQueuePreview variant="compact"/>
  : <SyncedTranscript title="Example sales conversation" segments={segments} duration={25}/>);

let lastHeight=0;
const reportSize=()=>{
  const mount=document.getElementById('example')!;
  const height=Math.ceil(mount.getBoundingClientRect().height);
  if(height>0&&height<6000&&height!==lastHeight){
    lastHeight=height;
    parent.postMessage({type:'flozio-v3-example-size',scene,height},location.origin);
  }
};
new ResizeObserver(reportSize).observe(document.getElementById('example')!);
addEventListener('load',reportSize);
document.fonts.ready.then(reportSize);
