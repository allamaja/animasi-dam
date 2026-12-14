import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BRAND} from '../data/branding';
// Persistent compact header composed from the three ORIGINAL logo files (no redraw/recolour), order NH | Kemenhaj | BSI.
const Divider = () => <div style={{width: 2, height: 54, background: 'rgba(9,93,102,0.16)', borderRadius: 1}} />;
export const Header: React.FC<{hide?: boolean}> = ({hide}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 18], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  const y = interpolate(f, [4, 18], [-14, 0], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  if (hide) return null;
  const h = BRAND.header;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', alignItems: 'center'}}>
      <div style={{position: 'absolute', top: h.top, display: 'flex', alignItems: 'center', gap: h.gap, padding: `${h.padY}px ${h.padX}px`, borderRadius: 34,
        background: 'rgba(255,255,255,0.96)', border: '1.5px solid rgba(9,93,102,0.10)', opacity: o, transform: `translateY(${y}px)`, boxShadow: '0 6px 16px rgba(9,93,102,0.22)'}}>
        <Img src={staticFile('brand/logo_nurul_hayat.png')} style={{width: h.nh, height: 'auto', display: 'block'}} />
        <Divider />
        <Img src={staticFile('brand/logo_kemenhaj.png')} style={{width: h.kh, height: h.kh, display: 'block'}} />
        <Divider />
        <Img src={staticFile('brand/logo_bsi.png')} style={{width: h.bsi, height: 'auto', display: 'block'}} />
      </div>
    </AbsoluteFill>
  );
};
