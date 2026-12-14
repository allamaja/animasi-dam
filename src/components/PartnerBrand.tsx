import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../data/facts';
import {PartnerCfg} from '../data/partner';
import {FONT} from './Fonts';
import {Label} from './Type';

const logoSrc = (p: PartnerCfg) => staticFile(`partners/${p.slug}/logo_render.png`);
const Divider = () => <div style={{width: 2, height: 56, background: 'rgba(9,93,102,0.16)', borderRadius: 1}} />;

// Partner header: partner (primary, largest) | Kemenhaj | BSI | Nurul Hayat (implementation partner, smallest). Original files, original aspect ratios.
export const PartnerHeader: React.FC<{p: PartnerCfg}> = ({p}) => {
  const fr = useCurrentFrame();
  const o = interpolate(fr, [4, 18], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  const y = interpolate(fr, [4, 18], [-14, 0], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  const s = p.headerSizes;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 80, display: 'flex', alignItems: 'center', gap: 28, padding: '10px 32px', borderRadius: 34, background: 'rgba(255,255,255,0.96)',
        border: '1.5px solid rgba(9,93,102,0.10)', opacity: o, transform: `translateY(${y}px)`, boxShadow: '0 6px 16px rgba(9,93,102,0.22)'}}>
        <Img src={logoSrc(p)} style={{height: s.partnerLogoH, width: 'auto', display: 'block'}} />
        <Divider />
        <Img src={staticFile('brand/logo_kemenhaj.png')} style={{width: s.kh, height: s.kh, display: 'block'}} />
        <Divider />
        <Img src={staticFile('brand/logo_bsi.png')} style={{width: s.bsiW, height: 'auto', display: 'block'}} />
        <Divider />
        <Img src={staticFile('brand/logo_nurul_hayat.png')} style={{width: s.nhW, height: 'auto', display: 'block'}} />
      </div>
    </AbsoluteFill>
  );
};

export const PartnerOutro: React.FC<{p: PartnerCfg}> = ({p}) => {
  const fr = useCurrentFrame();
  const o = interpolate(fr, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const rise = interpolate(fr, [0, 20], [24, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const s = p.outroSizes;
  return (
    <AbsoluteFill style={{opacity: o, background: `linear-gradient(170deg, ${C.ivory} 0%, ${C.pale} 60%, #BFE6E4 100%)`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `translateY(${rise}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, fontFamily: FONT}}>
        <div style={{background: '#fff', padding: '30px 52px', borderRadius: 44, boxShadow: '0 24px 50px rgba(9,60,66,0.2)'}}>
          <Img src={logoSrc(p)} style={{width: s.partnerLogoW, height: 'auto', display: 'block'}} />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 40, background: '#fff', padding: '22px 44px', borderRadius: 36, boxShadow: '0 18px 40px rgba(9,60,66,0.16)'}}>
          <Img src={staticFile('brand/logo_kemenhaj.png')} style={{width: s.kh, height: s.kh}} />
          <Img src={staticFile('brand/logo_bsi.png')} style={{width: s.bsiW, height: 'auto'}} />
          <div style={{width: 2, height: 60, background: 'rgba(9,93,102,0.16)'}} />
          <div style={{textAlign: 'center'}}>
            <Label size={24} color={C.dark} weight={600}>Mitra pelaksana DAM</Label>
            <Img src={staticFile('brand/logo_nurul_hayat.png')} style={{width: s.nhW, height: 'auto', marginTop: 4}} />
          </div>
        </div>
        <div style={{textAlign: 'center', marginTop: 10}}>
          <Label size={50} color={C.dark} weight={600}>{F.contactLabel}</Label>
          <div style={{fontSize: 108, fontWeight: 800, color: C.teal, textShadow: `0 6px 0 ${C.dark}33`, whiteSpace: 'nowrap'}}>{F.contact}</div>
        </div>
        <Label size={38} color={C.dark} weight={500}>{F.footer}</Label>
      </div>
    </AbsoluteFill>
  );
};
