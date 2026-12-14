> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# Creative implementation — how the approved video was actually built
All techniques are plain React/CSS inside Remotion (`src/`), no extra animation library. Deterministic: everything derives from `useCurrentFrame()`.

| Technique | Where / how |
|---|---|
| **Timeline from audio** | `src/data/timeline.json` (in-points, frame counts, audio ranges, SFX) — cuts chosen from `ffmpeg silencedetect` (-40 dB, 0.12 s) on each raw clip, optionally ASR word timings. Partner edition: `makeTimeline()` in `src/data/partner.ts` recomputes starts/total from the partner clip trim. |
| **Audio-driven reveals** | cue times in seconds inside each scene component (`src/components/Scenes.tsx`, `OpeningBand.tsx`, `OpeningPartner.tsx`) → `f(sec)` frames; reveals land on the spoken word. |
| **Kinetic typography** | `useReveal(inF,outF)` in `Type.tsx`: spring entrance (damping 16/stiffness 150), hold, 8-frame exit; directional offsets (`from='left|right|up|down'`). Exact strings appear whole (no count-up) and stay static. |
| **Dimensional typography / simulated extrusion** | `Dim` in `Type.tsx`: N stacked offset copies of the text in dark teal behind the face layer (`depth` 5–14 px), `drop-shadow`, optional top-lit gradient face (`background-clip:text`). |
| **Perspective transforms** | CSS `perspective() rotateY/rotateX` on the confirmation-form frame (S04) and calendar (S05); `Surface` cards tilt/slide in. |
| **Calendar flip (H → H+1)** | two absolutely-positioned leaves, front leaf `rotateX(0→-180°)`, `backface-visibility:hidden` (S05). |
| **Masking / compositing** | blurred + teal-tinted duplicate of the same footage as background (S03 phase B, S04) to hide blank generated objects; torso-band scrim gradient for the personalised opening; `Wipe` (skewed teal slab with ivory/gold edge) as motivated transition. No tracking, no masks on moving objects (deliberately: footage objects were unstable/blank). |
| **Authentic interface** | `assets/reference/confirmation_form.jpg` (250×543) used as-is in a rounded frame at 1.7×, aspect preserved, gold focus rings animated over visible fields; no invented fields. |
| **Gesture/position-aware layout** | positions chosen per clip by inspecting contact sheets: faces/hands kept clear (right column for wide shots; torso band for close shots). Re-inspect every new clip — framing differs. |
| **Narrative pacing** | trim leading/trailing silence, 0.3–0.7 s between narration blocks, scene 05 pause shortened 0.35 s; no voice speed change. |
| **Sound design** | `tools/build_audio.py` synthesises 4 SFX with ffmpeg (`thud`, `tick`, `swish`, `paper`), places 15 events from `timeline.json`, 25–32 dB under speech; high-pass 60 Hz on dialogue; `loudnorm I=-16 TP=-1.5`. No music. |
| **Partner branding** | `PartnerBrand.tsx`: header = partner logo (tallest) | Kemenhaj | BSI | Nurul Hayat (smallest), sizes in `partner.json`; outro hierarchy likewise. General header/outro: `Header.tsx`, `Outro` in `Scenes.tsx`; sizes in `src/data/branding.ts`. |
| **Facts** | `src/data/facts.ts` imports `brief/payment_facts.json` — single source of truth. |

**Reusable code:** everything under `src/` and `tools/`. **AI-specific creative guidance** (not code): the rules in `CLAUDE.md` and `brief/*` (palette, logo rules, safe areas, "no fabricated UI", "financial text never animates"). Reproduce them by giving those files to any assistant.
Lessons from production worth keeping: verify generated clips' real dialogue before designing (scene01_V2 was 8 s and missing its last sentence); check every new clip for face/hand zones; never trust ASR spellings; always listen to final audio.
