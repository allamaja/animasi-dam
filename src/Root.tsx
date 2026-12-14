import React from 'react';
import {AbsoluteFill, Composition, Sequence} from 'remotion';
import {Header} from './components/Header';
import {useFonts} from './components/Fonts';
import {Clip, Outro, S01, S02, S03, S04, S05, S06} from './components/Scenes';
import {OpeningPartner} from './components/OpeningPartner';
import {OpeningBand} from './components/OpeningBand';
import {Wipe} from './components/Type';
import {PartnerHeader, PartnerOutro} from './components/PartnerBrand';
import {OUTRO_FRAMES} from './data/timeline';
import {makeTimeline, PartnerCfg} from './data/partner';

type Props = {partner?: PartnerCfg | null};
const Master: React.FC<Props> = ({partner}) => {
  useFonts();
  const {scenes: cfg, starts, scenesEnd} = makeTimeline(partner);
  const first = partner ? (partner.opening.layout === 'band' ? <OpeningBand p={partner} frames={cfg[0].frames} /> : <OpeningPartner p={partner} frames={cfg[0].frames} />) : <S01 />;
  const body = [first, <S02 />, <S03 cfg={cfg[2]} />, <S04 cfg={cfg[3]} />, <S05 />, <S06 />];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {cfg.map((s, i) => (
        <Sequence key={s.id} from={starts[i]} durationInFrames={s.frames}>
          {i !== 4 && <Clip cfg={s} />}
          {body[i]}
        </Sequence>
      ))}
      <Sequence from={scenesEnd - 10} durationInFrames={OUTRO_FRAMES + 10}>{partner ? <PartnerOutro p={partner} /> : <Outro />}</Sequence>
      {partner?.opening.layout === 'band' && <Sequence from={starts[1] - 12} durationInFrames={24}><Wipe at={12} dur={22} /></Sequence>}
      <Sequence from={0} durationInFrames={scenesEnd}>{partner ? <PartnerHeader p={partner} /> : <Header />}</Sequence>
    </AbsoluteFill>
  );
};
const total = (p?: PartnerCfg | null) => makeTimeline(p).scenesEnd + OUTRO_FRAMES;
export const Root: React.FC = () => (
  <>
    <Composition id="Master" component={Master} durationInFrames={total()} fps={30} width={1080} height={1920} defaultProps={{partner: null} as Props} />
    <Composition id="Partner" component={Master} durationInFrames={total()} fps={30} width={1080} height={1920} defaultProps={{partner: null} as Props}
      calculateMetadata={({props}) => ({durationInFrames: total((props as Props).partner)})} />
  </>
);
