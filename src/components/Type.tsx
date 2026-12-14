import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C} from '../data/facts';
import {FONT} from './Fonts';

// Reveal helper: spring-in (8-15f), hold, quick exit. Frames relative to the scene Sequence.
export const useReveal = (inF: number, outF: number, enter = 12, exit = 8) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - inF, fps, config: {damping: 16, stiffness: 150, mass: 0.7}, durationInFrames: enter + 6});
  const out = interpolate(frame, [outF - exit, outF], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const vis = frame >= inF && frame <= outF ? 1 : 0;
  return {p: s, o: Math.min(1, s * 1.4) * out * vis, vis};
};

// Dimensional (extruded) text: stacked offset layers form the extrusion.
export const Dim: React.FC<{
  text: string; size: number; inF: number; outF: number; color?: string; depth?: number; x?: number; y?: number;
  align?: 'left' | 'center' | 'right'; weight?: number; width?: number; hi?: string; ext?: string; from?: 'left' | 'right' | 'up' | 'down'; spacing?: number; maxW?: number;
}> = ({text, size, inF, outF, color = C.teal, depth = 6, x = 540, y = 400, align = 'center', weight = 800, width, hi, ext = C.dark, from = 'up', spacing = -1, maxW}) => {
  const {p, o, vis} = useReveal(inF, outF);
  if (!vis) return null;
  const off = (1 - p) * 40;
  const dx = from === 'left' ? -off : from === 'right' ? off : 0;
  const dy = from === 'up' ? off : from === 'down' ? -off : 0;
  const layers = [];
  for (let i = depth; i >= 1; i--) layers.push(
    <div key={i} style={{position: 'absolute', inset: 0, color: ext, transform: `translate(${i * 0.7}px, ${i * 0.9}px)`, opacity: 0.95}}>{text}</div>);
  const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
  return (
    <div style={{position: 'absolute', left: x, top: y, width, maxWidth: maxW, transform: `translate(${tx}, 0) translate(${dx}px, ${dy}px) scale(${0.96 + 0.04 * p})`, opacity: o,
      fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.04, letterSpacing: spacing, textAlign: align, whiteSpace: 'pre',
      filter: 'drop-shadow(0 14px 18px rgba(9,60,66,0.28))'}}>
      <div style={{position: 'relative'}}>
        {layers}
        <div style={{position: 'relative', color, backgroundImage: hi ? `linear-gradient(180deg, ${hi} 0%, ${color} 62%)` : undefined, WebkitBackgroundClip: hi ? 'text' : undefined, backgroundClip: hi ? 'text' : undefined, WebkitTextFillColor: hi ? 'transparent' : undefined}}>{text}</div>
      </div>
    </div>
  );
};

// Soft ivory information surface (card). Used sparingly; always anchored near action.
export const Surface: React.FC<{
  inF: number; outF: number; x: number; y: number; w: number; h?: number; children: React.ReactNode; dark?: boolean; pad?: number; from?: 'left' | 'right' | 'up' | 'down'; radius?: number; tilt?: number;
}> = ({inF, outF, x, y, w, h, children, dark, pad = 36, from = 'up', radius = 40, tilt = 0}) => {
  const {p, o, vis} = useReveal(inF, outF, 14, 8);
  if (!vis) return null;
  const off = (1 - p) * 50;
  const dx = from === 'left' ? -off : from === 'right' ? off : 0;
  const dy = from === 'up' ? off : from === 'down' ? -off : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, padding: pad, boxSizing: 'border-box', borderRadius: radius,
      background: dark ? 'linear-gradient(160deg,#0B6E78,#095D66 70%)' : 'linear-gradient(160deg,#FFFFFF,#F8F5EC)',
      color: dark ? C.ivory : C.ink, fontFamily: FONT, opacity: o,
      transform: `translate(${dx}px, ${dy}px) perspective(1400px) rotateY(${tilt}deg) scale(${0.97 + 0.03 * p})`,
      boxShadow: dark ? '0 26px 50px rgba(9,60,66,0.38), 0 2px 0 rgba(255,255,255,0.25) inset' : '0 24px 48px rgba(23,39,41,0.26), 0 3px 0 #fff inset, 0 -6px 0 rgba(217,179,108,0.55) inset'}}>
      {children}
    </div>
  );
};

export const Label: React.FC<{children: React.ReactNode; size?: number; color?: string; weight?: number; style?: React.CSSProperties}> = ({children, size = 44, color = C.dark, weight = 600, style}) => (
  <div style={{fontFamily: FONT, fontSize: size, color, fontWeight: weight, lineHeight: 1.18, ...style}}>{children}</div>
);

export const Pill: React.FC<{inF: number; outF: number; x: number; y: number; text: string; size?: number}> = ({inF, outF, x, y, text, size = 44}) => {
  const {p, o, vis} = useReveal(inF, outF, 10, 6);
  if (!vis) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translateY(${(1 - p) * 20}px)`, background: C.teal, color: '#fff', fontFamily: FONT, fontWeight: 700,
      fontSize: size, padding: '10px 30px', borderRadius: 999, boxShadow: '0 10px 22px rgba(9,93,102,0.35), 0 -4px 0 rgba(0,0,0,0.12) inset', letterSpacing: 1}}>{text}</div>
  );
};

// Shared-shape wipe: teal slab with ivory leading edge sweeps right→left→off. Content swap should happen at `at` (slab fully covering).
export const Wipe: React.FC<{at: number; dur?: number}> = ({at, dur = 22}) => {
  const frame = useCurrentFrame();
  const a = at - dur / 2;
  if (frame < a || frame > a + dur) return null;
  const x = interpolate(frame, [a, a + dur], [1500, -1800], {easing: Easing.inOut(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'hidden', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: -200, height: 2400, width: 1500, left: x, transform: 'skewX(-12deg)', background: `linear-gradient(90deg, ${C.dark}, ${C.teal})`,
        borderLeft: `26px solid ${C.ivory}`, boxShadow: `-14px 0 0 ${C.gold}`}} />
    </div>
  );
};
