// @ts-nocheck -- Library aliases resolve to pinned source in the story build.
import React from 'react';
import {createPortal} from 'react-dom';
import {useReducedMotion} from 'motion/react';
import MeetingNotes from '#meeting-notes';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {MetadataList,MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Text} from '@astryxdesign/core/Text';
import astryxCSS from '#astryx-css';

export function CallNotes(){
  const host = React.useRef(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = React.useState(false);

  React.useEffect(()=>{
    if (reduced) return;
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      setInView(true);
      observer.disconnect();
    }, {threshold:0.5});
    observer.observe(host.current);
    return ()=>observer.disconnect();
  },[reduced]);

  return <div className="v3-notes-library" ref={host}><MeetingNotes animateSummary={inView && !reduced}/></div>;
}

export function DealDetails(){
  const host = React.useRef(null);
  const [shadow, setShadow] = React.useState(null);
  React.useLayoutEffect(()=>{
    const element=host.current;
    setShadow(element.shadowRoot ?? element.attachShadow({mode:'open'}));
  },[]);
  return <div className="v3-deal-details" ref={host}>{shadow && createPortal(<>
    <style>{astryxCSS}</style>
    <Theme theme={neutralTheme} mode="dark">
      <MetadataList title={<Text type="large" weight="semibold">Harborline deal</Text>} label={{position:'start',width:104}}>
        <MetadataListItem label="Stage"><Text type="large" size="2xl" weight="semibold">Proposal</Text></MetadataListItem>
        <MetadataListItem label="Previous stage">Discovery</MetadataListItem>
        <MetadataListItem label="Next step">Send proposal by Friday</MetadataListItem>
      </MetadataList>
    </Theme>
  </>,shadow)}</div>;
}
