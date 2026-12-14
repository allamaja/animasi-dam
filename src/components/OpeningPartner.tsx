import React from 'react';
import {Img, staticFile} from 'remotion';
import {PartnerCfg} from '../data/partner';
import {f} from '../data/timeline';
import {Dim, Label, Surface, useReveal} from './Type';
import {C} from '../data/facts';

// Config-driven personalised opening: primary partner identity first (synced to the spoken partner name), then title, partnership and bank lines.
export const OpeningPartner: React.FC<{p: PartnerCfg; frames: number}> = ({p, frames}) => {
  const o = p.opening, c = o.cues, end = frames - 3;
  const acc = p.colors.accent, hi = p.colors.accentHi;
  const pos = o.positions ?? {};
  const logo = useReveal(f(c.logoIn), f(c.logoOut), 16, 10);
  return (
    <>
      {logo.vis && (
        <div style={{position: 'absolute', left: pos.logo?.x ?? 650, top: pos.logo?.y ?? 262, width: pos.logo?.width ?? 380, opacity: logo.o, transform: `translateY(${(1 - logo.p) * 40}px) scale(${0.95 + 0.05 * logo.p})`,
          background: 'linear-gradient(160deg,#FFFFFF,#F8F5EC)', borderRadius: 44, padding: '26px 26px 22px', boxSizing: 'border-box', boxShadow: '0 28px 52px rgba(23,39,41,0.30), 0 3px 0 #fff inset, 0 -6px 0 rgba(217,179,108,0.55) inset'}}>
          <Img src={staticFile(`partners/${p.slug}/logo_render.png`)} style={{width: '100%', height: 'auto', display: 'block'}} />
        </div>
      )}
      <Dim text={o.titleLines.join('\n')} size={60} inF={f(c.titleIn)} outF={end} x={pos.title?.x ?? 1030} y={pos.title?.y ?? 262} align="right" from="right" color={acc} hi={hi} depth={5} />
      <Dim text={o.year} size={120} inF={f(c.yearIn)} outF={end} x={pos.year?.x ?? 1030} y={pos.year?.y ?? 452} align="right" from="down" color={acc} hi={hi} depth={9} />
      <Surface inF={f(c.partnerIn)} outF={end} x={pos.partner?.x ?? 640} y={pos.partner?.y ?? 620} w={pos.partner?.width ?? 390} from="right" pad={22}>
        <Label size={30} color={acc} weight={700}>{o.partnerLabel}</Label>
        <Label size={38} color={C.dark} weight={800} style={{whiteSpace: 'nowrap'}}>{o.partnerName}</Label>
      </Surface>
      <Surface inF={f(c.bankIn)} outF={end} x={pos.bank?.x ?? 640} y={pos.bank?.y ?? 770} w={pos.bank?.width ?? 390} dark from="right" pad={22}>
        <Label size={30} color={C.pale} weight={600}>{o.bankLabel}</Label>
        <Label size={36} color={C.ivory} weight={800}>{o.bankName}</Label>
      </Surface>
    </>
  );
};
