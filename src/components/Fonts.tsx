import {staticFile, continueRender, delayRender} from 'remotion';
import {useEffect} from 'react';
export const FONT = "'PoppinsLocal', 'Segoe UI', sans-serif";
export const useFonts = () => {
  useEffect(() => {
    const h = delayRender('fonts');
    Promise.all([500, 600, 700, 800].map((w) => {
      const f = new FontFace('PoppinsLocal', `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)})`, {weight: String(w)});
      return f.load().then((l) => document.fonts.add(l));
    })).then(() => continueRender(h)).catch(() => continueRender(h));
  }, []);
};
