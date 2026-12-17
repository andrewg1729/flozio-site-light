import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const file=path.resolve("component-research/hextaui/catalog.json"), c=JSON.parse(await readFile(file,"utf8"));
const x=c.components.find(x=>x.id==="alert");
Object.assign(x,{
 reviewStatus:"source-reviewed",
 appearance:"An inline grid alert with a leading optional icon, a title/description column, an optional action area and a dismiss control. It has outline or soft surface treatment and default, destructive, success, info and warning semantic color variants.",
 motionAndInteraction:"Starts open by default and may be controlled with open/onOpenChange. AlertClose invokes its caller onClick first; preventDefault cancels dismissal. Closing runs a Web Animations height/padding/border/margin collapse (260ms spring) alongside a 140ms opacity/scale fade, then unmounts. The margin adjustment collapses a vertical sibling gap. If focus was inside, source searches for the nearest visible focusable following element, then preceding. Without WAAPI it immediately unmounts. Enter uses a 200ms fade/slide only after hydration. Reduced-motion makes exit durations zero and suppresses entry motion. Assertive role=alert is assigned only to destructive/warning; others use role=status.",
 variantComparison:"Compared all 11 examples: demo and variants show five semantic colors; soft repeats all five with translucent surfaces; actions puts buttons in the action column; rich-content uses inline icon/link/strong text; partial-content checks icon/title omission; controlled toggles open externally and demonstrates following content sliding up; dismissible remounts after close; inserted tests removal among siblings; cancel-dismiss calls preventDefault to keep it open on the first close request; RTL checks logical layout. The color/appearance examples are configurations of the same implementation, not separate flavors.",
 propsAndDefaults:"Alert accepts polymorphic div props plus variant default=default, appearance default=outline, open, defaultOpen default=true and onOpenChange. AlertTitle, AlertDescription and AlertAction are polymorphic div wrappers. AlertClose forwards Button props, defaults aria-label to Dismiss, calls onClick before closing, and accepts custom children (defaults to an X icon).",
 dependenciesAndAssets:["@base-ui/react/merge-props","@base-ui/react/use-render","class-variance-authority","cn","Hexta easeOut/easeSpring motion helpers","Hexta Button","Tabler X icon"],
 limitations:"Alert is inline and persistent until dismissed; it is not a queued toast. Exit animation uses WAAPI, with immediate unmount fallback. Focus transfer only occurs when focus was inside the closing alert and a visible external focusable candidate exists. User supplies message, icon, actions and any meaningful next-step behavior.",
 flozioFit:"candidate",
 fitRationale:"Use for an in-context outcome or issue that must stay visible beside a real Flozio task or setup flow, with an explicit next action. Reserve assertive destructive/warning roles for genuinely urgent status; routine success is a polite status.",
 tags:["inline-alert","status-feedback","error","warning","success","info","dismissible","focus-management","web-animations","reduced-motion","rtl","action"],
 evidence:"Direct review of pinned implementation and all 11 alert-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; not live-verified."
});
c.counts.reviewedComponents++; c.counts.reviewedExamples+=x.publishedExampleCount; c.reviewCursor={nextComponent:"alert-dialog",nextExample:null};
await writeFile(file,JSON.stringify(c,null,2)+"\n");
const log=path.resolve("component-research/hextaui/source-reviews.md"), s=await readFile(log,"utf8");
await writeFile(log,s.replace("- [ ] alert — Alert (11 examples)","- [x] alert — Alert (11 examples)")+"\n## alert — Alert\n\n"+x.appearance+"\n\n**Motion and input.** "+x.motionAndInteraction+"\n\n**Example comparison.** "+x.variantComparison+"\n\n**Configuration.** "+x.propsAndDefaults+"\n\n**Fit and limits.** "+x.fitRationale+" "+x.limitations+"\n\n**Evidence.** "+x.evidence+"\n");
const rd=path.resolve("component-research/hextaui/README.md"); let r=await readFile(rd,"utf8");
r=r.replace("Source-reviewed: 1/66; 12 examples reviewed; live-verified: 0; cursor: alert.","Source-reviewed: 2/66; 23 examples reviewed; live-verified: 0; cursor: alert-dialog.");
await writeFile(rd,r);
console.log("Reviewed alert and all 11 published examples; next: alert-dialog.");

