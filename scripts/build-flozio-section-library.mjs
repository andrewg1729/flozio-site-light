import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const deps=path.join(root,'.component-lab-cache/kokonutui-source');
const require=createRequire(path.join(deps,'package.json'));
const esbuild=require('esbuild');
const postcss=require('postcss');
const tailwind=require('@tailwindcss/postcss');
const cache=path.join(root,'.component-lab-cache/flozio-section-library');
const out=path.join(root,'public/assets/flozio-components');
await fs.mkdir(cache,{recursive:true});await fs.mkdir(out,{recursive:true});
const sources={
 pipeline:'.component-lab-cache/hirael-source/registry/hirael/bases/radix/blocks/integrations-05/integrations-05.tsx',
 topology:'.component-lab-cache/motiq-source/packages/registry/registry/backgrounds/workflow-topology-field.tsx',
 transcript:'.component-lab-cache/kokonutui-source/components/kokonutui/synced-transcript.tsx',
 citations:'.component-lab-cache/kokonutui-source/components/kokonutui/ai-citations.tsx',
 gallery:'.component-lab-cache/motiq-source/packages/registry/registry/media/orbital-gallery.tsx',
};
const provenance=[];
for(const [name,rel]of Object.entries(sources)){const source=await fs.readFile(path.join(root,rel),'utf8');provenance.push({name,path:rel,sha256:crypto.createHash('sha256').update(source).digest('hex'),implementation:name==='pipeline'?'Original component, copy/icons/brand/link inputs changed; same geometry and animation.':'Imported directly, implementation unchanged.'});}
let pipeline=await fs.readFile(path.join(root,sources.pipeline),'utf8');
pipeline=pipeline.replace(/const BrandMark = \(\{ className \}: BrandMarkProps\) => \{[\s\S]*?\n\};/,`const BrandMark = ({ className }: BrandMarkProps) => <img src="/Flozio_Logo_32x32.png" className={className} alt="Flozio" />;`);
for(const[a,b]of [["name: 'Postgres'","name: 'Deal outcomes'"],["name: 'Calendar'","name: 'Conversations'"],["name: 'Docs'","name: 'Research'"],["name: 'Email'","name: 'Outreach'"],["name: 'Alerts'","name: 'Prospect focus'"],["name: 'Billing'","name: 'Follow-up'"],["href: '#'","href: 'mailto:andrew@getflozio.com'"],['Hirael syncing data between your tools','Illustrative sales evidence informing sales action through Flozio']])pipeline=pipeline.replaceAll(a,b);
// Ambient glow is decorative; keep the supplied tile/path design and remove
// only the unfocused background glow to honor Flozio's design guardrails.
pipeline=pipeline.replace('rounded-full bg-primary/20 blur-3xl','rounded-full bg-transparent');
// Keep Lucide as the vendor's icon system, selecting sales-relevant icons.
pipeline=pipeline.replace('Bell, Calendar, CreditCard, Database, FileText, Mail','Target as Bell, Phone as Calendar, MessagesSquare as CreditCard, History as Database, Search as FileText, Mail');
await fs.writeFile(path.join(cache,'pipeline.tsx'),pipeline);
const cssPath=path.join(root,'component-previews/flozio-section/theme.css');
let css=await fs.readFile(cssPath,'utf8');
css=css.replace('"tailwindcss"',JSON.stringify(require.resolve('tailwindcss/index.css').replaceAll('\\','/'))).replace('"tw-animate-css"',JSON.stringify(path.join(deps,'node_modules/tw-animate-css/dist/tw-animate.css').replaceAll('\\','/')));
const result=await postcss([tailwind({base:root,optimize:true})]).process(css,{from:cssPath});
await fs.writeFile(path.join(cache,'styles.css'),result.css);
const aliases={...Object.fromEntries(Object.entries(sources).map(([name,rel])=>['#'+name,path.join(root,rel)])),'#pipeline':path.join(cache,'pipeline.tsx'),'#styles':path.join(cache,'styles.css'),'@/lib/utils':path.join(deps,'lib/utils.ts'),'@/lib/motiq':path.join(root,'.component-lab-cache/motiq-source/packages/registry/registry/lib/motion.ts'),'react':path.join(deps,'node_modules/react'),'react-dom':path.join(deps,'node_modules/react-dom')};
await esbuild.build({entryPoints:[path.join(root,'component-previews/flozio-section/entry.tsx')],outfile:path.join(out,'library.js'),bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',nodePaths:[path.join(deps,'node_modules')],alias:aliases,loader:{'.css':'text'},define:{'process.env.NODE_ENV':'"production"'},legalComments:'linked',metafile:true}).then(async r=>fs.writeFile(path.join(cache,'bundle-metafile.json'),JSON.stringify(r.metafile,null,2)));
await fs.writeFile(path.join(out,'provenance.json'),JSON.stringify({builtFrom:'scripts/build-flozio-section-library.mjs',sources:provenance},null,2)+'\n');
const licenses=[];for(const slug of ['hirael-source','motiq-source','kokonutui-source']){licenses.push(slug+'\n'+await fs.readFile(path.join(root,'.component-lab-cache',slug,'LICENSE'),'utf8'));}
await fs.writeFile(path.join(out,'LICENSES.txt'),licenses.join('\n\n'));
console.log('Built actual library components; source hashes and MIT licenses saved in '+out);
