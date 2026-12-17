(() => {
  const motiq='https://github.com/RMahammad/motiq/blob/7b1cf5e596b53be801b2a13a2b015678b71f2d44/packages/registry/registry/';
  const kokonut='https://github.com/kokonut-labs/kokonutui/blob/0f74d07da5da529668efe971b7a0fd983b234549/components/kokonutui/';
  const options=[
    ['Evidence into action','Turn sales experience into your next move.','Flozio is being built to connect what your team learns from deals, conversations, and research with the work a rep does next.','Integration Pipeline · Hirael','https://hirael.com/','https://github.com/MohammadShehadeh/hirael.com/blob/306000d7b017d766615beb85edbabd9adf146126/blocks/integrations-05/integrations-05.tsx','Original cubic paths, travelling dots, tiles and hover/focus treatment. Sales labels, icons, mark and contact destinations replace vendor content.'],
    ['The learning loop','Your next move, informed by your last deal.','Deal outcomes, conversations, and sales activity belong in one learning loop. Flozio’s vision is to make that context useful to the person making the next decision.','Workflow Topology Field · Motiq','https://motiq.dev/components/workflow-topology-field',motiq+'backgrounds/workflow-topology-field.tsx','Imported unchanged. Custom illustrative nodes and connections; original geometry, status glyphs, active paths, responsiveness and reduced-motion behavior.'],
    ['Conversation context','The next step starts with listening.','A buyer’s questions and concerns give a rep a reason to follow up. Conversation intelligence is part of Flozio’s vision for keeping that context connected to the work.','Synced Transcript · Kokonut UI','https://kokonutui.com/docs/media/synced-transcript',kokonut+'synced-transcript.tsx','Imported unchanged. Fictional sales conversation supplied through segments. Original word timing, playback, seeking, speed control and scroll-follow. Silent illustrative playback.'],
    ['Evidence in reach','Keep the reason close to the recommendation.','Flozio is being built to help reps understand what needs attention and why. This illustrative example keeps a suggested follow-up connected to its supporting context.','AI Inline Citations · Kokonut UI','https://kokonutui.com/docs/ai/ai-citations',kokonut+'ai-citations.tsx','Imported unchanged. Illustrative sales text and fictional source notes replace the demo. Original source chips, sentence emphasis, moving preview and expandable source list.'],
    ['Explore the sales work','A closer look at the work Flozio connects.','Explore the sales jobs in Flozio’s product vision—from understanding customer fit to bringing new outcomes back into the next decision.','Orbital Gallery · Motiq','https://motiq.dev/components/orbital-gallery',motiq+'media/orbital-gallery.tsx','Imported unchanged. Supported custom-node inputs contain Lucide icons and product-vision text. Original perspective ring, depth, drag inertia, focus spring and keyboard selection; idle rotation disabled.'],
  ];
  let root;
  function render(index){
    const o=options[index];root.querySelector('h2').textContent=o[1];root.querySelector('.fo-intro').textContent=o[2];
    root.querySelectorAll('[data-option]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    window.FlozioLibraryPreview.mount(root.querySelector('.fo-library-host'),index);
    const evidence=root.querySelector('.fo-evidence p');evidence.replaceChildren();evidence.append(o[3]+' — '+o[6],document.createElement('br'));
    for(const [label,url]of [[index===0?'Official library site (not a direct component page)':'Official component page',o[4]],['Pinned official source',o[5]],['Source hashes and adaptation record','/assets/flozio-components/provenance.json'],['MIT licenses','/assets/flozio-components/LICENSES.txt']]){const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noreferrer';evidence.append(a);}
    const url=new URL(location.href);url.searchParams.set('section-option',index+1);history.replaceState(null,'',url);
  }
  async function mount(){
    if(document.getElementById('flozio-section-options'))return;
    const agents=document.querySelector('[data-testid="lp4-agents-section"]');if(!agents)return;
    const response=await fetch('/flozio-section-options.html');if(!response.ok)throw new Error('Cannot load section template');
    const template=document.createElement('template');template.id='flozio-section-library-template';template.innerHTML=await response.text();document.body.append(template);
    root=template.content.firstElementChild.cloneNode(true);
    const heading=agents.querySelector('h2');if(heading)root.style.fontFamily=getComputedStyle(heading).fontFamily;
    const host=document.createElement('div');host.className='fo-library-host';root.querySelector('.fo-visual').append(host);
    root.querySelector('nav').innerHTML=options.map((o,i)=>`<button type="button" data-option="${i}" aria-pressed="false">${i+1}. ${o[0]}</button>`).join('');
    root.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>render(+b.dataset.option));
    agents.after(root);agents.hidden=true;agents.style.display='none';
    render(Math.max(0,Math.min(4,(Number(new URLSearchParams(location.search).get('section-option'))||1)-1)));
    if(new URLSearchParams(location.search).has('section-option'))root.scrollIntoView({block:'start'});
  }
  async function start(){
    try{if(!window.FlozioLibraryPreview){await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/assets/flozio-components/library.js?v=1';script.onload=resolve;script.onerror=reject;document.body.append(script);});}await mount();}catch(error){console.error('Flozio library section could not mount',error);}
  }
  const schedule=()=>setTimeout(start,1600);if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
})();
