import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const research = path.join(vendor, "src/research");
await fs.mkdir(research, { recursive: true });
const catalog = JSON.parse(await fs.readFile(path.join(root, "component-research/reactbits/catalog.json"), "utf8"));
const officialExampleProps = Object.fromEntries(catalog.items.filter((item) => item.itemKind === "component").map((item) => [item.title, item.officialExampleProps ?? {}]));
await fs.writeFile(path.join(research, "flavor-example-props.json"), `${JSON.stringify(officialExampleProps, null, 2)}\n`);
await fs.writeFile(path.join(vendor, "research/flavor-harness.html"), `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ReactBits source flavor preview</title></head>
<body><div id="root"></div><script type="module" src="/src/research/flavor-harness.jsx"></script></body></html>
`);
await fs.writeFile(path.join(research, "flavor-harness.css"), `@import "tailwindcss";
@source "../content";
@source "../tailwind";
@source "../ts-default";
@source "../ts-tailwind";

:root { color-scheme: dark; background: #111014; color: #f4f4f5; font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
* { box-sizing: border-box; }
html, body, #root { min-height: 100%; margin: 0; }
.flavor-header { padding: 14px 20px; border-bottom: 1px solid #302d35; color: #c4c0ca; font-size: 12px; }
.flavor-stage { min-height: calc(100vh - 48px); display: grid; place-items: center; padding: 32px; overflow: hidden; }
.flavor-error { max-width: 760px; white-space: pre-wrap; color: #fda4af; font: 13px/1.5 ui-monospace, monospace; }
`);
await fs.writeFile(path.join(research, "flavor-harness.jsx"), `import React, { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './flavor-harness.css';
import exampleProps from './flavor-example-props.json';

const modules = import.meta.glob([
  '../content/**/*.{js,jsx,ts,tsx}',
  '../tailwind/**/*.{js,jsx,ts,tsx}',
  '../ts-default/**/*.{js,jsx,ts,tsx}',
  '../ts-tailwind/**/*.{js,jsx,ts,tsx}',
]);

const params = new URLSearchParams(location.search);
const sourcePath = params.get('source') || '';
const id = params.get('id') || 'ReactBits component';
const flavor = params.get('flavor') || 'source';
const propOverrides = JSON.parse(params.get('props') || '{}');
const moduleKey = '../' + sourcePath.replace(/^src\\//, '');
const root = createRoot(document.getElementById('root'));

function FlavorPreview({ Component, id, flavor, props, named }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  let preview;
  if (id === 'LogoLoop') {
    const logos = ['Flozio example', 'Prospect research', 'Deal insights', 'Team learning'].map((title) => ({ title }));
    preview = <Component {...props} logos={logos} labels="inline" renderItem={(item) => <span style={{ padding: '0.2em 0.5em', border: '1px solid currentColor', borderRadius: 8 }}>{item.title}</span>} />;
  } else if (id === 'WarmTooltip') {
    const Group = named.WarmTooltipGroup;
    if (!Group) throw new Error('Official usage requires named export WarmTooltipGroup, but it was not found.');
    preview = <Group delay={400} warmWindow={300} travel={320} lean={0}>
      <Component {...props} content="Bold" shortcut="Ctrl+B"><button type="button">Bold</button></Component>
      <Component content="Italic" shortcut="Ctrl+I"><button type="button">Italic</button></Component>
      <Component content="Add link" shortcut="Ctrl+K"><button type="button">Add link</button></Component>
    </Group>;
  } else if (id === 'TargetCursor') {
    preview = <><Component {...props} container={containerRef} /><div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'center', width: '100%', minHeight: 180 }}><button className="cursor-target" type="button">Lead score</button><button className="cursor-target" type="button">Open deal</button></div></>;
  } else if (id === 'MaskedHeading') {
    // The official snippet uses /reel.mp4; preview the library's own local demo clip.
    preview = <Component {...props} src="/assets/video/masked-heading.mp4" poster="" />;
  } else if (id === 'TextPressure') {
    // TextPressure sizes its variable-font heading from a 100%-sized parent.
    // Give that parent a real stage so the intrinsic width of the nowrap heading
    // cannot expand the generic grid and make the preview disappear off-screen.
    preview = <div style={{ width: 'min(100%, 1100px)', height: 'min(54vh, 460px)', minHeight: 280, overflow: 'hidden' }}><Component {...props} /></div>;
  } else if (id === 'FuzzyText') {
    // Canvas-based FuzzyText needs its official child text; without children it
    // mounts successfully but has nothing to draw in the flavor comparison.
    preview = <div style={{ display: 'grid', justifyItems: 'center', gap: 14 }}><Component {...props} fontSize={140}>404</Component><Component {...props} fontSize={70} fontFamily="Gochi Hand">not found</Component></div>;
  } else if (id === 'GradientText') {
    // This span needs child copy and inherited display typography, as in its
    // official demo, or a successful mount would look like an empty preview.
    preview = <div style={{ fontSize: 48, fontWeight: 600, textAlign: 'center', padding: 16 }}><Component {...props}>Gradient Magic</Component></div>;
  } else if (id === 'FallingText') {
    // Match the official 460px physics stage so the component's 100%-height
    // root has a real world for its Matter.js bodies and collision walls.
    preview = <div style={{ width: 'min(100%, 1100px)', height: 'min(54vh, 460px)', minHeight: 320, overflow: 'hidden' }}><Component {...props} /></div>;
  } else if (id === 'TextCursor') {
    // TextCursor paints into an absolute child, so match the official 400px
    // interaction surface and keep trail stamps within its measured bounds.
    preview = <div style={{ width: 'min(100%, 1100px)', height: 'min(48vh, 400px)', minHeight: 300, overflow: 'hidden' }}><Component {...props} /></div>;
  } else if (id === 'ScrollFloat') {
    // Match the official 400px scroll panel and long lead-in so ScrollTrigger
    // has a real scroller and can be inspected at its start/middle/end points.
    const { previewText, ...scrollProps } = props;
    preview = <div ref={scrollRef} data-scrollfloat-scroller style={{ width: 'min(100%, 900px)', height: 400, overflowY: 'auto', overflowX: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#16141a', padding: '0 48px' }}><div style={{ height: 760 }} /><Component {...scrollProps} scrollContainerRef={scrollRef}>{previewText || 'React Bits'}</Component><div style={{ height: 520 }} /></div>;
  } else if (id === 'ScrollReveal') {
    // Follow the official 400px scroll-panel composition. The phrase is
    // harness copy for readable line/word/character fixtures, not product UI.
    const { previewText, ...scrollProps } = props;
    preview = <div ref={scrollRef} data-scrollreveal-scroller style={{ width: 'min(100%, 900px)', height: 400, overflowY: 'auto', overflowX: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#16141a', padding: '0 48px' }}><div style={{ height: 640 }} /><Component {...scrollProps} scrollContainerRef={scrollRef}>{previewText || 'Every conversation can sharpen the next move.'}</Component><div style={{ height: 480 }} /></div>;
  } else if (id === 'ASCIIText') {
    // ASCIIText absolutely fills its parent and needs a bounded, positioned
    // canvas to match the official 440px demo instead of covering the viewport.
    preview = <div style={{ position: 'relative', width: 'min(100%, 1100px)', height: 'min(440px, 58vh)', minHeight: 260, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12 }}><Component {...props} /></div>;
  } else if (id === 'ScrambledText') {
    // The official preview is a paragraph in a 400px panel; inject its example
    // copy so all four flavors expose the real per-character interaction.
    const { previewText, ...scrambledProps } = props;
    preview = <div style={{ width: 'min(100%, 1000px)', minHeight: 400, maxHeight: '58vh', overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, padding: 32 }}><Component {...scrambledProps}>{previewText || 'Once you hover over me, you will see the effect in action! You can customize the radius, duration, and speed of the scramble effect.'}</Component></div>;
  } else if (id === 'RotatingText') {
    // Bound the sample so width/highlight changes and long mobile text can be
    // inspected without the generic stage hiding intrinsic-size overflow.
    const rotatingRef = useRef(null);
    window.__reactBitsRotatingTextRef = rotatingRef;
    preview = <div style={{ width: 'min(100%, 1000px)', minHeight: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, padding: 32, color: '#f4f4f5', fontSize: 'clamp(40px, 8vw, 96px)', fontWeight: 650, lineHeight: 1.1 }}><Component ref={rotatingRef} {...props} mainClassName={props.mainClassName || 'rotating-audit'} /></div>;
  } else if (id === 'GlitchText') {
    // GlitchText expects string children for its per-character noise mode.
    const { previewText, ...glitchProps } = props;
    preview = <div style={{ width: 'min(100%, 1000px)', minHeight: 260, display: 'grid', placeItems: 'center', overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, padding: 32 }}><Component {...glitchProps} className={glitchProps.className || 'glitch-audit'}>{previewText || 'React Bits'}</Component></div>;
  } else if (id === 'GlowCursor') {
    // Match the official 500px fluid-light surface, with the docs' unobtrusive
    // “Move and click” instruction over the transparent WebGL canvas.
    const { children: ignoredChildren, ...glowProps } = props;
    preview = <div style={{ width: 'min(100%, 720px)', height: 'min(560px, 68vh)', minHeight: 340, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#090a10' }}><Component {...glowProps} style={{ ...(glowProps.style || {}), width: '100%', height: '100%' }}><div style={{ width: '100%', height: '100%', display: 'grid', alignItems: 'end', justifyItems: 'center', padding: 24, color: '#9ca3af', fontSize: 14, pointerEvents: 'none' }}>Move and click</div></Component></div>;
  } else if (id === 'DitherVeil') {
    // The docs' Unsplash image does not load in the isolated browser. Use a
    // bundled ReactBits portrait so the image-dependent dither/reveal can be
    // inspected without a network request; this remains a library fixture.
    const { src: ignoredRemotePhoto, ...ditherProps } = props;
    preview = <div style={{ width: 'min(100%, 720px)', height: 'min(560px, 68vh)', minHeight: 340, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#0d0b12' }}><Component {...ditherProps} src="/assets/demo/person.webp" style={{ ...(ditherProps.style || {}), width: '100%', height: '100%' }} /></div>;
  } else if (id === 'ElectricLogo') {
    // The docs' /logo.svg is a missing placeholder in the source checkout.
    // Omit src to exercise the component's actual built-in lightning-bolt shape.
    const { src: ignoredMissingLogo, ...electricProps } = props;
    preview = <div style={{ width: 'min(100%, 720px)', height: 'min(560px, 68vh)', minHeight: 340, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#0d0b12' }}><Component {...electricProps} style={{ ...(electricProps.style || {}), width: '100%', height: '100%' }} /></div>;
  } else if (id === 'CrystalizedBall') {
    // Bound the OGL canvas so it receives a real resize/visibility box in the
    // harness and remains inspectable at desktop and phone widths.
    preview = <div style={{ width: 'min(100%, 720px)', height: 'min(560px, 68vh)', minHeight: 340, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#0d0b12' }}><Component {...props} style={{ ...(props.style || {}), width: '100%', height: '100%' }} /></div>;  } else if (id === 'CountUp') {
    // Keep the view trigger genuinely below the bounded scroll panel's fold;
    // this exposes view/load timing, replay, and the numeric/odometer modes.
    preview = <div ref={scrollRef} data-countup-scroller style={{ width: 'min(100%, 900px)', height: 400, overflowY: 'auto', overflowX: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#16141a', padding: '0 48px' }}><div style={{ height: 500 }} /><div data-countup-host style={{ minHeight: 180, display: 'grid', placeItems: 'center', color: '#f4f4f5' }}><Component {...props} style={{ ...(props.style || {}), fontSize: 'clamp(48px, 8vw, 80px)', fontWeight: 700 }} /></div><div style={{ height: 500 }} /></div>;  } else if (id === 'VariableProximity') {
    // Supply a measured parent and the documented font face so pointer radius,
    // line wrapping, variable axes, and idleWave can be examined in each flavor.
    const { containerRef: ignoredContainerRef, ...proximityProps } = props;
    preview = <div ref={scrollRef} style={{ width: 'min(100%, 1000px)', minHeight: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, color: '#f4f4f5', fontFamily: 'Roboto Flex, sans-serif', lineHeight: 1.15, overflow: 'hidden' }}><Component {...proximityProps} containerRef={scrollRef} label={proximityProps.label || 'Signals get clearer as you move closer.'} /></div>;  } else if (id === 'ScrollExpand') {
    // Give the component a bounded scroller so the entire crop-to-full-bleed
    // story, title handoff, hold phase, and overlay reveal can be inspected.
    const { src: ignoredSrc, alt: ignoredAlt, useWindowScroll: ignoredWindowScroll, previewWindowScroll, previewMediaType, previewSrc, ...expandProps } = props;
    preview = <div style={{ width: 'min(100%, 1000px)', height: 'min(520px, 70vh)', minHeight: 360, overflow: 'hidden', border: '1px solid #393641', borderRadius: 12 }}><Component {...expandProps} src={previewSrc || '/assets/demo/day-landscape.webp'} mediaType={previewMediaType || 'image'} alt="ReactBits sample landscape" useWindowScroll={Boolean(previewWindowScroll)} title={expandProps.title || 'Built to scale'} scrollHint={expandProps.scrollHint || 'Scroll inside the frame'}><div style={{ maxWidth: 560, color: '#fff', textAlign: 'center' }}><strong style={{ display: 'block', fontSize: 'clamp(24px, 5vw, 52px)', lineHeight: 1.05 }}>Every pixel, everywhere</strong><span style={{ display: 'block', marginTop: 14, color: 'rgba(255,255,255,.78)', fontSize: 16 }}>The frame opens up as you scroll and hands the whole stage to your media.</span></div></Component></div>;  } else if (id === 'ScrollVelocity') {
    // The official effect responds to a real scroll source. Use a bounded
    // harness scroller with lead-in/out space to test scroll velocity and wrap.
    const { scrollContainerRef: ignoredRef, ...velocityProps } = props;
    const velocityScrollRef = useRef(null);
    preview = <div ref={velocityScrollRef} data-scrollvelocity-scroller style={{ width: 'min(100%, 1000px)', height: 'min(420px, 58vh)', minHeight: 300, overflowY: 'auto', overflowX: 'hidden', border: '1px solid #393641', borderRadius: 12, background: '#111014' }}><div style={{ height: 520 }} /><Component {...velocityProps} scrollContainerRef={velocityScrollRef} /><div style={{ height: 540 }} /></div>;
  } else {
    preview = <Component {...props} />;
  }
  return <><header className="flavor-header">{id} · {flavor} · official example props/fixture</header><main ref={containerRef} className="flavor-stage">{preview}</main></>;
}

try {
  const load = modules[moduleKey];
  if (!load) throw new Error('No source module in the official source tree for: ' + moduleKey);
  const loaded = await load();
  const Component = loaded.default;
  if (!Component) throw new Error('Source module has no default component export: ' + moduleKey);
  document.title = id + ' · ' + flavor + ' · ReactBits';
  const props = { ...(exampleProps[id] || {}), ...propOverrides };
  root.render(<FlavorPreview Component={Component} id={id} flavor={flavor} props={props} named={loaded} />);
} catch (error) {
  root.render(<pre className="flavor-error">{String(error?.stack || error)}</pre>);
}
`);
console.log("Generated local ReactBits source-flavor harness (ignored vendor checkout; one selected source module at a time).");
