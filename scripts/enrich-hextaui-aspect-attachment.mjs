import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const file=path.resolve("component-research/hextaui/catalog.json"), c=JSON.parse(await readFile(file,"utf8"));
const reviews={
"aspect-ratio":{
appearance:"A rounded, overflow-clipped media frame that keeps a fixed ratio before media loads. Images/videos fill and cover the frame; default loading uses a shimmer skeleton, failure leaves a neutral placeholder and overlays a photo-off fallback. Children can add overlays or captions.",
motionAndInteraction:"ratio parses a positive number, decimal, W/H or W:H string; invalid values warn in development and fall back to 1:1. With placeholder=true, a layout effect finds only a direct img, picture>img or video, reads its loading/error state, and listens to captured load/loadeddata/error plus subtree/source mutations. Loading/error media opacity is zero; successful load fades opacity in over 300ms. Loading shimmer persists only while loading; error state uses a static skeleton plus fallback. Reduced motion disables the media fade. aria-busy reflects loading.",
variantComparison:"Compared all 12 examples: 16:9 demo, four numeric/string ratios, responsive CSS sizing, figure/caption, overlay label/action, flex-column constraint, slow-loading placeholder, failed image with default/custom fallback, invalid ratio fallback, rich text children, RTL caption, and placeholder=false. These vary ratio/content/media readiness; no alternate implementation flavor.",
propsAndDefaults:"Polymorphic div props plus ratio default=1, placeholder default=true and fallback default=Tabler photo-off icon. Ratio accepts number, numeric string, decimal fraction with slash or colon. Children are caller-supplied media/content. placeholder=false disables media-state detection as well as placeholder UI.",
dependenciesAndAssets:["@base-ui/react/merge-props and use-render","Hexta Skeleton","Tabler IconPhotoOff default fallback","cn"],
limitations:"Media detection intentionally excludes iframes although iframe is positioned by CSS; an iframe does not participate in load/error placeholder state. Only direct img, picture>img and video are tracked. If placeholder=false, there is no aria-busy/state detection. Fallback uses animate-in without a local reduced-motion guard. Actual media URLs, alt text and overlay semantics come from the caller.",
flozioFit:"conditional",
fitRationale:"Use to reserve stable geometry for truthful product screenshots, user images or video and avoid layout shift; only use when the page has approved real media to show.",
tags:["aspect-ratio","media-frame","image","video","loading-skeleton","shimmer","error-fallback","fade-in","fixed-geometry","media"],
examples:"demo, ratios, responsive, figure, overlay, flex-column, slow-load, broken-image, invalid-ratio, text-content, rtl, without-placeholder."
},
"attachment":{
appearance:"Compact bordered file/media cards in horizontal or portrait layouts. A square icon/image tile sits beside filename, secondary state text and action buttons; vertical cards put media above content. Error/idle states recolor or dash the border; uploading adds a thin progress bar along the bottom.",
motionAndInteraction:"State is caller-controlled among idle/uploading/processing/error/done; only uploading plus a numeric progress shows the clamped (0–100) Progress bar. Title shimmers during processing/uploading; image media fades to full opacity at done/idle. Mount adds a 200ms fade/zoom after hydration. AttachmentGroup is a horizontal snap scroller: Resize-like layout measurement detects left-position changes and applies a spring translate; removed items are cloned inert/aria-hidden and fade/scale out for 180ms. Motion is skipped when reduced motion is preferred or WAAPI is missing. The full-card trigger is a real button overlay at z-10; action controls sit above it at z-20. Vertical actions reveal on hover/focus on hover-capable devices.",
variantComparison:"Compared all 12 examples: default card, image/icon media, horizontal group, full-card trigger, three sizes, horizontal/vertical states, uploading progress flow, composer integration, long filenames with extension retained, RTL, broken image fallback and a stress group. The variants change layout/state/media; all use one compound component. State does not upload or retry files by itself.",
propsAndDefaults:"Attachment defaults state=done, size=default, orientation=horizontal; optional progress applies only in uploading. Sizes are default/sm/xs; orientations horizontal/vertical. Compound slots provide Media (icon/image), Content, Title, Description, Actions, Action, Trigger and Group. Media defaults to icon; Action defaults to ghost/icon-xs. String titles split the final extension except leading-dot, trailing-dot or suffixes longer than seven characters.",
dependenciesAndAssets:["Hexta motion duration/ease helpers","Hexta AspectRatio (image media fallback)","Hexta Button","Hexta Progress","Hexta ScrollArea","@base-ui/react/merge-props and use-render","@tabler/icons-react IconFile"],
limitations:"This is presentation/state UI, not an uploader: caller must implement selection, upload, cancellation, retry and state updates. Image examples require caller media and accessible alt text. Group FLIP animates horizontal left changes; it does not compare top/size changes. Vertical actions are hover-hidden only on hover-capable devices and appear on focus. Motion is source-inferred and not live-verified.",
flozioFit:"conditional",
fitRationale:"Use only if Flozio has a real file/media attachment workflow; the presentation maps well to upload progress, error/retry and completed-file states but the component supplies no upload behavior.",
tags:["attachment","file-card","image-thumbnail","upload-progress","error-state","processing","horizontal-scroll","snap-carousel","drag-free-scroll","layout-motion","reduced-motion","keyboard-focus"],
examples:"demo, states, sizes, group, image, trigger, upload-flow, composer, long-names, broken-image, stress, rtl."
}};
for(const [id,r] of Object.entries(reviews)){
 const x=c.components.find(v=>v.id===id); Object.assign(x,r,{reviewStatus:"source-reviewed",dependenciesAndAssets:r.dependenciesAndAssets,evidence:"Direct review of pinned implementation and all "+x.publishedExampleCount+" component-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; not live-verified."});
 c.counts.reviewedComponents++; c.counts.reviewedExamples+=x.publishedExampleCount;
}
c.reviewCursor={nextComponent:"avatar",nextExample:null};
await writeFile(file,JSON.stringify(c,null,2)+"\n");
const log=path.resolve("component-research/hextaui/source-reviews.md");
let s=await readFile(log,"utf8");
for(const [id,r] of Object.entries(reviews)){
 const x=c.components.find(v=>v.id===id);
 s=s.replace("- [ ] "+id+" — "+x.title+" ("+x.publishedExampleCount+" examples)","- [x] "+id+" — "+x.title+" ("+x.publishedExampleCount+" examples)");
 s+="\n## "+id+" — "+x.title+"\n\n"+r.appearance+"\n\n**Motion and input.** "+r.motionAndInteraction+"\n\n**Example comparison.** "+r.variantComparison+"\n\n**Configuration.** "+r.propsAndDefaults+"\n\n**Fit and limits.** "+r.fitRationale+" "+r.limitations+"\n\n**Evidence.** "+x.evidence+"\n";
}
await writeFile(log,s);
const rd=path.resolve("component-research/hextaui/README.md"); let t=await readFile(rd,"utf8");
t=t.replace(/Source-reviewed: \d+\/66;[^\\n]*/, "Source-reviewed: "+c.counts.reviewedComponents+"/66; "+c.counts.reviewedExamples+" examples reviewed; live-verified: 0; cursor: avatar.");
await writeFile(rd,t);
console.log("Reviewed aspect-ratio and attachment; compared all 24 published examples. Cursor: avatar.");

