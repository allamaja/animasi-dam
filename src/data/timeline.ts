import tl from './timeline.json';
export const FPS = 30;
export const SCENES = tl.scenes;
export const OUTRO_FRAMES = Math.round(tl.outroSec * FPS);
export const f = (s: number) => Math.round(s * FPS);
export const starts = SCENES.reduce<number[]>((a, s, i) => (a.push(i ? a[i - 1] + SCENES[i - 1].frames : 0), a), []);
export const SCENES_END = starts[5] + SCENES[5].frames;
export const TOTAL = SCENES_END + OUTRO_FRAMES;
