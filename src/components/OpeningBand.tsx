import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {PartnerCfg} from '../data/partner';
import {f} from '../data/timeline';
import {Dim, Label, useReveal} from './Type';
import {C} from '../data/facts';
import {FONT} from './Fonts';

// Opening for footage where the presenter is centred and close (little side negative space):
// graphics live in the torso band (y≈860–1260), between face and hands, over a soft teal scrim; the logo card appears beside the head.
export const OpeningBand: React.FC<{p: PartnerCfg; frames: number}> = ({p, frames}) => {
  const o = p.opening, c = o.cues, end = frames - 2;
  const fr = useCurrentFrame();
  const acc = p.colors.accent, hi = p.colors.accentHi;
  const pos = o.positions ?? {};
  const logo = useReveal(f(c.logoIn), f(c.logoOut), 16, 12);
  const scrim = useReveal(f(c.titleIn) - 6, end, 14, 1);
  const part = useReveal(f(c.partnerIn), end, 14, 1);
  const name = useReveal(f(c.partnerNameIn ?? c.partnerIn + 1), end, 10, 1);
  const bank = useReveal(f(c.bankIn), end, 14, 1);
  const pulse = interpolate(fr - f(c.partnerNameIn ?? c.partnerIn + 1), [0, 8, 20], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      {/* soft teal scrim behind the lock-up so ivory type reads over the white dress */}
      {scrim.vis && <AbsoluteFill style={{opacity: scrim.o, background: 'linear-gradient(to bottom, rgba(4,48,54,0) 40%, rgba(4,48,54,0.62) 49%, rgba(4,48,54,0.62) 64%, rgba(4,48,54,0) 70%)'}} />}
      {/* KBIH identity: logo card tucked in the lower torso band, then leaves as the title lands (header keeps the identity) */}
      {logo.vis && (
        <div style={{position: 'absolute', left: pos.logo?.x ?? 450, top: pos.logo?.y ?? 870, width: pos.logo?.width ?? 290, opacity: logo.o, transform: `translateY(${(1 - logo.p) * 50}px) scale(${0.94 + 0.06 * logo.p})`, background: 'linear-gradient(160deg,#FFFFFF,#F8F5EC)',
          borderRadius: 40, padding: '22px 22px 18px', boxSizing: 'border-box', boxShadow: '0 28px 52px rgba(23,39,41,0.34), 0 3px 0 #fff inset, 0 -6px 0 rgba(217,179,108,0.55) inset'}}>
          <Img src={staticFile(`partners/${p.slug}/logo_render.png`)} style={{width: '100%', height: 'auto', display: 'block'}} />
        </div>
      )}
      <Dim text={o.titleLines[0]} size={86} inF={f(c.titleIn)} outF={end} x={pos.title?.x ?? 540} y={pos.title?.y ?? 872} align="center" from="up" color={C.ivory} hi="#FFFFFF" ext="#033C42" depth={8} />
      <Dim text={o.titleLines[1]} size={86} inF={f(c.yearIn)} outF={end} x={pos.year?.x ?? 540} y={pos.year?.y ?? 966} align="center" from="up" color={'#7FE3EA'} hi="#C9F6F8" ext="#033C42" depth={8} />
      {part.vis && (
        <div style={{position: 'absolute', left: pos.partner?.x ?? 90, top: pos.partner?.y ?? 1090, width: pos.partner?.width ?? 900, opacity: part.o, transform: `translateY(${(1 - part.p) * 40}px)`, background: 'linear-gradient(160deg,#FFFFFF,#F8F5EC)', borderRadius: 40, padding: '16px 30px', boxSizing: 'border-box',
          boxShadow: '0 22px 44px rgba(2,36,40,0.45), 0 -6px 0 rgba(217,179,108,0.6) inset', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 18, fontFamily: FONT, whiteSpace: 'nowrap'}}>
          <Label size={36} color={C.dark} weight={600}>{o.partnerLabel}</Label>
          <span style={{fontSize: 50, fontWeight: 800, color: acc, opacity: name.o, transform: `translateX(${(1 - name.p) * 30}px) scale(${1 + pulse * 0.05})`, display: 'inline-block', transformOrigin: 'left center'}}>{o.partnerName}</span>
        </div>
      )}
      {bank.vis && (
        <div style={{position: 'absolute', left: pos.bank?.x ?? 170, top: pos.bank?.y ?? 1190, width: pos.bank?.width ?? 740, opacity: bank.o, transform: `translateY(${(1 - bank.p) * 40}px)`, background: 'linear-gradient(160deg,#0B6E78,#095D66 70%)', color: C.ivory, borderRadius: 32, padding: '12px 28px', boxSizing: 'border-box', textAlign: 'center',
          boxShadow: '0 20px 40px rgba(2,36,40,0.4), 0 2px 0 rgba(255,255,255,0.25) inset', fontFamily: FONT, whiteSpace: 'nowrap', fontSize: 38, fontWeight: 700}}>
          {o.bankLabel} <span style={{fontWeight: 800}}>{o.bankName}</span>
        </div>
      )}
    </>
  );
};
