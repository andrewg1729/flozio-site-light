import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const file=path.resolve("component-research/hextaui/catalog.json"), c=JSON.parse(await readFile(file,"utf8"));
const x=c.components.find(x=>x.id==="alert-dialog");
Object.assign(x,{
 reviewStatus:"source-reviewed",
 appearance:"A confirmation overlay that behaves as a bottom sheet on narrow screens and a centered modal on desktop. It combines a heading, optional icon tile, descriptive copy and action footer; default footer reverses button order on phones, while the compact size uses a two-column footer.",
 motionAndInteraction:"Built on Base UI Drawer and Hexta Sheet. Pointer dismissal is disabled by default. Initial focus targets the cancel control when present. Footer arrow keys move spatially between enabled buttons, wrap around, and reverse horizontal order under RTL. Synchronous actions close unless prevented. Promise-returning actions mark one button loading, disable the others and cancel/cancel-pointer dismissal while pending; fulfillment closes, rejection clears pending state and leaves the dialog open. Nested drawers scale/offset the outer panel. Motion and swipe behavior are delegated to the Sheet/Drawer implementation; this wrapper source sets responsive bottom-sheet/centered-modal styles and reduced-motion-aware desktop transitions.",
 variantComparison:"Compared all 9 published examples: demo is a standard delete confirmation; async-action shows pending, success close and retry-after-rejection; controlled drives open state externally; detached-triggers separates trigger from portal; long-content checks scrollable copy; media adds an icon tile; nested opens a second confirmation; RTL changes direction and action order; small uses the compact size with two-column actions. Only default/sm sizes are component style variants; responsive surface behavior comes from the shared Sheet.",
 propsAndDefaults:"Root forwards Base UI Drawer root props/actionsRef and defaults disablePointerDismissal=true. Trigger, Portal and Overlay reuse Sheet wrappers. Content forwards Drawer Popup props, adds size default=default (or sm), defaults initialFocus to the cancel slot then Base UI fallback, forces role=alertdialog, bottom side and no close button. Header/Footer/Media/Title/Description provide composition; Media variant is default or destructive. Action accepts sync or PromiseLike onClick; Cancel defaults outline and disables during pending work. A createAlertDialogHandle is exported.",
 dependenciesAndAssets:["@base-ui/react/drawer","class-variance-authority","cn","Hexta Button","Hexta Sheet/SheetContent/SheetOverlay/SheetPortal/SheetTrigger"],
 limitations:"This is a destructive/important confirmation pattern, not a general dialog or notification. It needs explicit title, consequence, and safe cancel action. Promise rejection remains visible only if caller renders its own error; the wrapper clears pending and keeps open but does not render an error message. Mobile swipe details rely on the shared Sheet; browser behavior was not live-verified.",
 flozioFit:"candidate",
 fitRationale:"Use before irreversible Flozio actions such as deleting a workspace item, with a clear consequence and cancel-first mobile action order. Keep routine confirmations inline when an overlay would interrupt the workflow.",
 tags:["alert-dialog","confirmation","destructive-action","async-action","loading-state","bottom-sheet","modal","nested-overlay","keyboard-navigation","rtl","responsive"],
 evidence:"Direct review of pinned implementation and all 9 alert-dialog-folder examples plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Sheet source reviewed for delegated surface behavior; source-inferred, not live-verified."
});
c.counts.reviewedComponents++; c.counts.reviewedExamples+=x.publishedExampleCount; c.reviewCursor={nextComponent:"aspect-ratio",nextExample:null};
await writeFile(file,JSON.stringify(c,null,2)+"\n");
const log=path.resolve("component-research/hextaui/source-reviews.md"), s=await readFile(log,"utf8");
await writeFile(log,s.replace("- [ ] alert-dialog — Alert dialog (9 examples)","- [x] alert-dialog — Alert dialog (9 examples)")+"\n## alert-dialog — Alert dialog\n\n"+x.appearance+"\n\n**Motion and input.** "+x.motionAndInteraction+"\n\n**Example comparison.** "+x.variantComparison+"\n\n**Configuration.** "+x.propsAndDefaults+"\n\n**Fit and limits.** "+x.fitRationale+" "+x.limitations+"\n\n**Evidence.** "+x.evidence+"\n");
const rd=path.resolve("component-research/hextaui/README.md"); let r=await readFile(rd,"utf8");
r=r.replace("Source-reviewed: 2/66; live-verified: 0; cursor: alert-dialog.","Source-reviewed: 3/66; 32 examples reviewed; live-verified: 0; cursor: aspect-ratio.");
await writeFile(rd,r);
console.log("Reviewed alert-dialog and all 9 published examples; next: aspect-ratio.");

