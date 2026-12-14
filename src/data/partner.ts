import {SCENES, f} from './timeline';
export type PartnerCfg = {
  slug: string; name: string; logo: string; variant?: string;
  scene01: {file: string; inSec: number; outSec: number; gainDb: number};
  opening: {positions?: Partial<Record<'logo'|'title'|'year'|'partner'|'bank', {x?: number; y?: number; width?: number}>>; layout?: string; titleLines: string[]; year: string; partnerLabel: string; partnerName: string; bankLabel: string; bankName: string;
    cues: {partnerNameIn?: number; logoIn: number; logoOut: number; titleIn: number; yearIn: number; partnerIn: number; bankIn: number}; sfx: {t: number; type: string}[]};
  colors: {accent: string; accentHi: string};
  headerSizes: {partnerLogoH: number; kh: number; bsiW: number; nhW: number};
  outroSizes: {partnerLogoW: number; kh: number; bsiW: number; nhW: number};
  srt?: [number, number, string][];
  output?: {directory?: string; filename?: string};
  brandingHierarchy?: string[];
};
// Timeline computed from the config: scene 01 duration comes from the personalised clip's trim points; scenes 02–06 reused as-is.
export const makeTimeline = (p?: PartnerCfg | null) => {
  const scenes = SCENES.map((s) => ({...s}));
  if (p) {
    scenes[0] = {...scenes[0], file: `partners/${p.slug}/${p.scene01.file}`, inSec: p.scene01.inSec, gainDb: p.scene01.gainDb,
      frames: Math.round((p.scene01.outSec - p.scene01.inSec) * 30), audio: [[p.scene01.inSec, p.scene01.outSec]]};
  }
  const starts: number[] = [];
  let acc = 0;
  scenes.forEach((s) => { starts.push(acc); acc += s.frames; });
  return {scenes, starts, scenesEnd: acc};
};
export {f};
