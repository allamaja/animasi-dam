import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../data/facts';
import {f, SCENES} from '../data/timeline';
import {Dim, Label, Pill, Surface, useReveal, Wipe} from './Type';
import {FONT} from './Fonts';
import {BRAND} from '../data/branding';

type Cfg = (typeof SCENES)[number];
const ramp = (frame: number, a: number, b: number) => interpolate(frame, [f(a), f(b)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});

export const Clip: React.FC<{cfg: Cfg; blur?: number; tint?: number; volume?: number}> = ({cfg, blur = 0, tint = 0}) => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile(cfg.file)} startFrom={f(cfg.inSec)} muted style={{width: 1080, height: 1920, objectFit: 'cover', filter: blur ? `blur(${blur}px) saturate(0.9)` : undefined, transform: blur ? 'scale(1.12)' : undefined}} />
    {tint > 0 && <AbsoluteFill style={{background: `linear-gradient(170deg, rgba(9,93,102,${tint}), rgba(4,48,54,${tint + 0.1}))`}} />}
  </AbsoluteFill>
);

const Scrim: React.FC<{inF: number; outF: number; mode?: 'top' | 'bottom'}> = ({inF, outF, mode = 'top'}) => {
  const {o} = useReveal(inF, outF, 14, 8);
  return <AbsoluteFill style={{opacity: o, pointerEvents: 'none', background: mode === 'bottom' ? 'linear-gradient(to top, rgba(9,60,66,0.4) 0%, rgba(9,60,66,0) 30%)' : 'linear-gradient(to bottom, rgba(248,245,236,0.45), rgba(248,245,236,0) 28%)'}} />;
};

// ---------- icons (illustrative, generic) ----------
const PhoneIcon: React.FC<{size?: number; color?: string}> = ({size = 70, color = C.ivory}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>
);
const DocSearchIcon: React.FC<{size?: number}> = ({size = 120}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="6" width="34" height="46" rx="5" fill={C.ivory} stroke={C.dark} strokeWidth="3" />
    <path d="M17 18h20M17 26h20M17 34h12" stroke={C.teal} strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="41" cy="40" r="11" fill={C.pale} stroke={C.dark} strokeWidth="3.5" />
    <path d="M49 48l9 9" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

// ---------- SCENE 01 ----------
export const S01: React.FC = () => (
  <>
    <Scrim inF={4} outF={256} />
    <Dim text={'Pembayaran\nDAM Haji'} size={86} inF={f(2.0)} outF={256} x={1010} y={262} align="right" from="right" color={C.teal} hi="#2FC4CE" depth={6} />
    <Dim text="2027" size={158} inF={f(3.2)} outF={256} x={1010} y={470} align="right" from="down" color={C.teal} hi="#2FC4CE" depth={10} />
    <Surface inF={f(3.9)} outF={258} x={470} y={1210} w={540} from="right" pad={28}>
      <Label size={34} color={C.teal} weight={700}>Bagi jamaah yang melaksanakan DAM di Indonesia dan memilih</Label>
      <Label size={46} color={C.dark} weight={800} style={{marginTop: 6, whiteSpace: 'nowrap'}}>LAZNAS Nurul Hayat</Label>
    </Surface>
    <Surface inF={f(6.2)} outF={258} x={500} y={810} w={510} dark from="right" pad={26}>
      <Label size={36} color={C.pale} weight={600}>Melalui</Label>
      <Label size={46} color={C.ivory} weight={800}>Bank Syariah Indonesia (BSI)</Label>
    </Surface>
  </>
);

// ---------- SCENE 02 ----------
export const S02: React.FC = () => (
  <>
    <Scrim inF={4} outF={288} />
    <Pill inF={4} outF={f(9.6) - 5} x={330} y={222} text="Cara 1" size={40} />
    <Dim text="Teller BSI" size={122} inF={8} outF={f(9.6) - 5} x={330} y={292} align="left" from="left" depth={7} color={C.teal} hi="#2FC4CE" />
    <Surface inF={f(2.7)} outF={f(6.3)} x={72} y={1250} w={880} from="up" pad={34}>
      <Label size={40} color={C.teal} weight={700}>Pilih</Label>
      <Label size={66} color={C.dark} weight={800} style={{whiteSpace: 'nowrap'}}>LAZ Nurul Hayat</Label>
      <Label size={42} color={C.ink} weight={600}>sebagai pelaksana DAM</Label>
    </Surface>
    <Label size={42} color={C.ivory} weight={700} style={{position: 'absolute', left: 72, top: 1290, opacity: useReveal(f(6.4), f(9.6) - 4, 10, 6).o, textShadow: '0 3px 10px rgba(9,60,66,0.6)'}}>Nominal DAM</Label>
    <Dim text={F.amount} size={150} inF={f(6.45)} outF={f(9.6) - 4} x={72} y={1340} align="left" from="up" color={C.ivory} ext={C.dark} depth={10} spacing={-2} />
  </>
);

// ---------- SCENE 03 ----------
export const S03: React.FC<{cfg: Cfg}> = ({cfg}) => {
  const frame = useCurrentFrame();
  const swap = f(3.25);
  const B = frame >= swap;
  const bgRamp = ramp(frame, 3.2, 3.3);
  return (
    <>
      {B && (
        <AbsoluteFill style={{opacity: bgRamp}}>
          <Clip cfg={cfg} blur={34} tint={0.78} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, rgba(47,196,206,0.28), rgba(0,0,0,0) 62%)'}} />
        </AbsoluteFill>
      )}
      {/* Phase A: presenter */}
      {!B && <Scrim inF={4} outF={f(3.25)} />}
      <Pill inF={4} outF={f(3.15)} x={470} y={262} text="Cara 2" size={40} />
      <Dim text="Transfer" size={112} inF={8} outF={f(3.15)} x={1010} y={330} align="right" from="right" depth={7} color={C.teal} hi="#2FC4CE" />
      <Surface inF={f(1.3)} outF={f(3.15)} x={470} y={520} w={540} from="right" pad={26}>
        <Label size={34} color={C.teal} weight={700}>Nominal DAM</Label>
        <Label size={78} color={C.dark} weight={800} style={{whiteSpace: 'nowrap'}}>{F.amount}</Label>
      </Surface>
      {/* Phase B: purpose-built composition */}
      <Pill inF={swap + 2} outF={f(9.0) - 4} x={72} y={262} text="Cara 2 · Transfer" size={38} />
      <Label size={44} color={C.pale} weight={700} style={{position: 'absolute', right: 80, top: 266, opacity: useReveal(swap + 6, f(9.0) - 4, 10, 6).o}}>{F.amount}</Label>
      <Label size={50} color={C.pale} weight={600} style={{position: 'absolute', left: 0, width: 1080, textAlign: 'center', top: 600, opacity: useReveal(f(3.4), f(9.0) - 4, 10, 6).o}}>Rekening {F.bank}</Label>
      <Dim text={F.account} size={146} inF={f(3.4)} outF={f(9.0) - 4} x={540} y={670} align="center" from="up" color={C.ivory} hi="#FFFFFF" ext="#033C42" depth={14} spacing={0} />
      <Dim text={F.recipient} size={80} inF={f(4.15)} outF={f(9.0) - 4} x={540} y={880} align="center" from="up" color={C.gold} ext="#033C42" depth={6} />
      <Label size={44} color={C.pale} weight={600} style={{position: 'absolute', left: 0, width: 1080, textAlign: 'center', top: 1090, opacity: useReveal(f(5.1), f(9.0) - 4, 10, 6).o}}>Keterangan transaksi:</Label>
      <Surface inF={f(5.55)} outF={f(9.0) - 4} x={110} y={1170} w={860} from="up" pad={30} radius={36}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, flexWrap: 'wrap'}}>
          <Label size={62} color={C.dark} weight={800}>Nama Lengkap</Label>
          <Label size={46} color={C.gold} weight={800} style={{opacity: useReveal(f(6.2), f(9.0), 6, 6).o}}>dan</Label>
          <Label size={62} color={C.teal} weight={800} style={{opacity: useReveal(f(6.35), f(9.0), 10, 6).o, transform: `translateX(${(1 - useReveal(f(6.35), f(9.0), 10, 6).p) * 40}px)`}}>Nomor Porsi</Label>
        </div>
      </Surface>
      <Wipe at={swap} />
    </>
  );
};

// ---------- SCENE 04 ----------
const FORM_S = 1.7;
const Ring: React.FC<{inF: number; outF: number; x: number; y: number; w: number; h: number}> = ({inF, outF, x, y, w, h}) => {
  const {p, o, vis} = useReveal(inF, outF, 8, 6);
  const frame = useCurrentFrame();
  if (!vis) return null;
  const pulse = 0.5 + 0.5 * Math.sin((frame - inF) / 5);
  return <div style={{position: 'absolute', left: x * FORM_S - 6, top: y * FORM_S - 6, width: w * FORM_S + 12, height: h * FORM_S + 12, borderRadius: 16, border: `5px solid ${C.gold}`, opacity: o * (0.7 + 0.3 * pulse),
    boxShadow: `0 0 0 ${3 + pulse * 5}px rgba(217,179,108,0.25)`, transform: `scale(${0.96 + 0.04 * p})`}} />;
};
export const S04: React.FC<{cfg: Cfg}> = ({cfg}) => {
  const frame = useCurrentFrame();
  const blur = ramp(frame, 2.0, 2.7);
  const form = useReveal(f(2.6), f(8) + 5, 16, 1);
  const W = 250 * FORM_S, H = 543 * FORM_S;
  return (
    <>
      <AbsoluteFill style={{opacity: blur}}><Clip cfg={cfg} blur={30} tint={0.74} /></AbsoluteFill>
      <Scrim inF={4} outF={f(2.2)} />
      <Pill inF={6} outF={f(2.2)} x={72} y={262} text="Setelah pembayaran" size={40} />
      <Dim text={'Jangan\nLupa\nKonfirmasi!'} size={76} inF={f(2.0)} outF={f(8) + 5} x={72} y={262} align="left" from="left" depth={7} color={C.ivory} hi="#FFFFFF" ext="#033C42" />
      {/* authentic form screenshot as independent interface object */}
      {form.vis && (
        <div style={{position: 'absolute', left: 570, top: 262, width: W, height: H, opacity: form.o, transform: `translateY(${(1 - form.p) * 60}px) perspective(1600px) rotateY(${-7 + (1 - form.p) * -12}deg) scale(${0.95 + 0.05 * form.p})`, transformOrigin: 'left center',
          borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 70px rgba(2,36,40,0.55), 0 0 0 6px rgba(248,245,236,0.95)', background: '#fff'}}>
          <Img src={staticFile('brand/confirmation_form.jpg')} style={{width: W, height: H, display: 'block'}} />
          <Ring inF={f(3.1)} outF={f(4.0)} x={12} y={195} w={226} h={86} />
          <Ring inF={f(3.8)} outF={f(4.7)} x={12} y={292} w={226} h={52} />
          <Ring inF={f(4.5)} outF={f(5.4)} x={12} y={366} w={226} h={52} />
        </div>
      )}
      <Surface inF={f(4.3)} outF={f(8) + 5} x={72} y={720} w={460} from="left" pad={28} radius={34}>
        <Label size={42} color={C.dark} weight={800}>Lengkapi data jamaah dan unggah bukti pembayaran.</Label>
      </Surface>
      <Pill inF={f(0.5)} outF={f(2.0)} x={72} y={330} text="Teller BSI + Transfer" size={34} />
      <Surface inF={f(5.0)} outF={f(8) + 5} x={72} y={1000} w={460} dark from="left" pad={24} radius={30}>
        <Label size={36} color={C.pale} weight={600}>Berlaku untuk pembayaran melalui</Label>
        <Label size={42} color={C.ivory} weight={800}>teller maupun transfer</Label>
      </Surface>
      <Surface inF={f(4.0)} outF={f(8) + 5} x={72} y={1310} w={928} h={230} dark from="up" pad={20}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 6}}>
          <Label size={38} color={C.pale} weight={600}>Formulir konfirmasi</Label>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.ivory, whiteSpace: 'nowrap'}}>{F.confirmUrl}</div>
        </div>
      </Surface>
      <Wipe at={f(2.0)} dur={16} />
    </>
  );
};

// ---------- SCENE 05 (fully Remotion-built) ----------
export const S05: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / 30;
  const flip = interpolate(t, [2.25, 2.85], [0, -180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const cal = spring({frame: frame - 8, fps, config: {damping: 15, stiffness: 120, mass: 0.8}});
  const press = spring({frame: frame - f(2.75), fps, config: {damping: 10, stiffness: 160}});
  const url = useReveal(f(3.9), 245, 14, 1);
  const leaf = (children: React.ReactNode, hdr: string) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 46, background: 'linear-gradient(170deg,#FFFFFF,#F8F5EC)', overflow: 'hidden', boxShadow: '0 30px 60px rgba(2,36,40,0.45)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'}}>
      <div style={{height: 120, background: `linear-gradient(90deg, ${C.dark}, ${C.teal})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: C.ivory, letterSpacing: 3}}>{hdr}</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'calc(100% - 120px)'}}>{children}</div>
    </div>
  );
  return (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, #0E8A94 0%, ${C.dark} 55%, #042F34 100%)`}} />
      {/* arch motif echoing the lobby architecture */}
      <div style={{position: 'absolute', left: 140, top: 150, width: 800, height: 1100, borderRadius: '400px 400px 0 0', border: '6px solid rgba(224,243,242,0.18)', background: 'linear-gradient(180deg, rgba(224,243,242,0.10), rgba(224,243,242,0))'}} />
      <Dim text={'Cek Bukti\nPembayaran DAM'} size={72} inF={4} outF={f(2.3)} x={540} y={262} align="center" from="up" color={C.ivory} hi="#FFFFFF" ext="#033C42" depth={6} />
      {/* calendar: leaf 'H' flips to reveal 'H+1' */}
      <div style={{position: 'absolute', left: 150, top: 560, width: 780, height: 600, opacity: Math.min(1, cal * 1.4), transform: `translateY(${(1 - cal) * 60}px) perspective(1800px) rotateX(${4 - press * 4}deg) scale(${0.96 + 0.04 * cal + press * 0.015})`}}>
        <div style={{position: 'absolute', inset: 0}}>{leaf(<Label size={250} color={C.teal} weight={800} style={{letterSpacing: -4, textShadow: `0 10px 0 ${C.dark}`}}>H+1</Label>, 'HARI PEMBAYARAN +1')}</div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: 'top center', transform: `rotateX(${flip}deg)`, transformStyle: 'preserve-3d', pointerEvents: 'none'}}>
          {leaf(<Label size={250} color={C.dark} weight={800} style={{letterSpacing: -4}}>H</Label>, 'HARI PEMBAYARAN')}
        </div>
        {[150, 350, 550].map((x) => <div key={x} style={{position: 'absolute', left: x - 12 + 40, top: -26, width: 24, height: 70, borderRadius: 14, background: `linear-gradient(90deg, ${C.gold}, #F2DDAA, ${C.gold})`, boxShadow: '0 6px 10px rgba(0,0,0,0.35)'}} />)}
      </div>
      <Surface inF={f(2.9)} outF={245} x={90} y={1205} w={900} from="up" pad={22} radius={34}>
        <Label size={48} color={C.dark} weight={800} style={{textAlign: 'center', whiteSpace: 'nowrap'}}>Satu hari setelah pembayaran</Label>
      </Surface>
      {url.vis && (
        <div style={{position: 'absolute', left: 72, top: 1340, width: 928, opacity: url.o, transform: `translateY(${(1 - url.p) * 50}px)`, display: 'flex', alignItems: 'center', gap: 22, background: `linear-gradient(160deg,#FFFFFF,${C.ivory})`, padding: '30px 36px', borderRadius: 40, boxSizing: 'border-box',
          boxShadow: '0 28px 50px rgba(2,36,40,0.5), 0 -8px 0 rgba(217,179,108,0.8) inset'}}>
          <DocSearchIcon size={120} />
          <div>
            <Label size={38} color={C.teal} weight={700}>Cek bukti pembayaran DAM</Label>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84, color: C.dark, whiteSpace: 'nowrap', textShadow: `0 4px 0 ${C.pale}`}}>{F.proofUrl}</div>
          </div>
        </div>
      )}
    </>
  );
};

// ---------- SCENE 06 ----------
export const S06: React.FC = () => {
  const {p, o, vis} = useReveal(f(2.0), 230, 16, 1);
  return (
    <>
      <Scrim inF={4} outF={226} mode="bottom" />
      {vis && (
        <div style={{position: 'absolute', left: 72, top: 1290, width: 928, opacity: o, transform: `translateY(${(1 - p) * 60}px)`, background: 'linear-gradient(160deg,#0B6E78,#095D66 70%)', borderRadius: 44, padding: '28px 34px', boxSizing: 'border-box',
          boxShadow: '0 28px 50px rgba(9,60,66,0.45), 0 2px 0 rgba(255,255,255,0.25) inset', fontFamily: FONT, color: C.ivory}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <div style={{width: 108, height: 108, borderRadius: 54, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 0 rgba(0,0,0,0.2)'}}><PhoneIcon size={62} /></div>
            <div>
              <Label size={40} color={C.pale} weight={600}>Butuh bantuan? · {F.contactLabel}</Label>
              <div style={{fontSize: 100, fontWeight: 800, whiteSpace: 'nowrap', lineHeight: 1.08, fontVariantNumeric: 'tabular-nums', textShadow: '0 5px 0 rgba(2,36,40,0.45)'}}>{F.contact}</div>
              <Label size={38} color={C.gold} weight={700}>Layanan Nurul Hayat</Label>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const rise = interpolate(frame, [0, 20], [24, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const logo = (n: string, w: number) => <img src={staticFile(`brand/${n}`)} style={{width: w, height: 'auto'}} />;
  return (
    <AbsoluteFill style={{opacity: o, background: `linear-gradient(170deg, ${C.ivory} 0%, ${C.pale} 60%, #BFE6E4 100%)`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `translateY(${rise}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 64, fontFamily: FONT}}>
        <div style={{display: 'flex', alignItems: 'center', gap: BRAND.outro.gap, background: '#fff', padding: '34px 48px', borderRadius: 44, boxShadow: '0 24px 50px rgba(9,60,66,0.2)'}}>
          {logo('logo_nurul_hayat.png', BRAND.outro.nh)}{logo('logo_kemenhaj.png', BRAND.outro.kh)}{logo('logo_bsi.png', BRAND.outro.bsi)}
        </div>
        <div style={{textAlign: 'center'}}>
          <Label size={50} color={C.dark} weight={600}>{F.contactLabel}</Label>
          <div style={{fontSize: 108, fontWeight: 800, color: C.teal, textShadow: `0 6px 0 ${C.dark}33`, whiteSpace: 'nowrap'}}>{F.contact}</div>
        </div>
        <Label size={38} color={C.dark} weight={500}>{F.footer}</Label>
      </div>
    </AbsoluteFill>
  );
};
