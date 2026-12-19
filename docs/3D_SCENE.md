# Marketing 3D experience

Public marketing pages only (`/`, `/services`, `/about`, `/quote`). App routes and `src/components/brand/MizanBalance3D.tsx` (used by `/auth` and `/about`) are untouched.

Files live in `src/components/marketing/experience/`.

## Hero balance — `HeroScale3D.tsx` + `HeroStory.tsx`
Procedural R3F scale. All tunables are in `PARAMS` at the top of `HeroScale3D.tsx`:

| Param | Meaning |
|---|---|
| `lighting` | Exposure 1.65, ambient 0.45, key 3, fill 1.1; adjust these to tune visibility without lifting the page background. |
| `obsidian` | Physical material for plinth, column, beam, pans (clearcoat 1). |
| `gold` | Polished warm gold (metalness 1, roughness 0.16). |
| `teal` | Beam inlay emissive; `base` resting intensity, `pulse` peak added when the books tie. |
| `startTilt` | Beam angle (rad) at story progress 0 — cash pan heavier. |
| `cursorTilt` | Max extra dip toward the cursor side. |
| `spring` | Beam spring `stiffness` / `damping`. |
| `beamHalf`, `pivotY`, `hang` | Proportions: half beam length, pivot height, hanger length. |
| `sheets` | Number of paper statements that fall into the ledger pan. |
| `camera` | Base position, fov, `pushIn` distance at the end of the story. |
| `maxYaw` | Drag-rotate limit (±60°); releases ease back to 0. |

Lighting: drei `Environment` with brighter lightformers (cool top strip 5.5, warm gold side 3.6, faint teal rim 1.4, front ring 2), directional key and fill, and a warm point light sweeping slowly across the gold. ACES Filmic tone mapping, exposure 1.65.

Transparency: `alpha: true`, `premultipliedAlpha: true`, clear colour alpha 0, no scene background. No EffectComposer, Bloom, Vignette, Noise or contact-shadow plane; the model floats on the existing page gradients and grid. Native antialiasing is enabled. `.marketing-scene-layer` extends 12% beyond each column edge (20% desktop), with a radial alpha mask reaching zero at the ellipse boundary. Camera distance fits the pans inside the fade on narrow aspect ratios.

Performance: DPR `[1, 2]` desktop / `[1, 1.5]` mobile, `AdaptiveDpr`, frameloop set to `never` when offscreen (IntersectionObserver), three/R3F and GSAP are lazy chunks.

### Scroll-controlled balance story
`HeroStory` writes `story.progress` (0→1) from the dedicated scene track's scroll position:
- The scale is CSS-sticky 104px below the viewport top only within its own track, which reserves the scene height plus 320–560px of scroll travel. Progress advances while the entire scene remains in view, reverses when scrolling back, and holds when scrolling stops. There is no autoplay loop.
- Whole sections are never pinned. The stage card uses `overflow: clip` so it does not become a sticky-blocking scroll container. Later sections remain in normal flow.
- The hero scene uses an unmasked canvas with width-and-height camera fitting; its subtle push-in never exceeds the fit distance and never targets a needle-only close-up.
- Reduced motion: no 3D, poster only, progress fixed at 1.

The scene damps toward the target (`MathUtils.damp`, λ=4), so jumps/fast scrolls animate and the end state is always reached. Timeline (in progress units): sheets fall 0.06–0.68 (staggered 0.12), beam levels 0.05–0.72, teal pulse fires once at 0.74 (re-arms below 0.6), camera push-in toward the needle 0.74–1. The section after the hero (`.handoff-sheet`) follows it in normal flow without negative margins or overlay transitions.

Poster: `BalancePoster` (SVG) is shown until the scene has rendered 4 frames, then crossfades (700ms out / 1000ms in). It is also the permanent fallback with no WebGL or reduced motion.
Marketing-only CSS removes the shared poster's halo and SVG filter, and places it inside the same transparent scene mask. The About scale already clears to alpha zero; `.marketing-balance` masks its bounds and disables its CSS glows/filtered poster without changing the shared auth scene. Evidence and portal stage wrappers have no background, border or shadow; individual document/report layers retain their translucent material surfaces.

Cursor: mouse only. `px/py` drive camera parallax and the beam dip; drag rotates (yaw). Touch never captures scroll (`touch-action: pan-y`).

## Evidence documents — `EvidenceDocs.tsx`
CSS 3D, framer-motion and a lazy GSAP/ScrollTrigger timeline. The `DOCS` array owns every fictional transaction, source reference, matched row and journal line; no client data is imported. Three sharp DOM panels fan out from a stack (`x` position %, `rot` rotateY°). Desktop scrubs the Evidence standard section from `top 80%` to `bottom 35%` with 0.45s scrub, without pinning. Card → bank → invoice activate at timeline positions 0 / 0.31 / 0.62: rows reveal, the matched row highlights, a token follows the SVG connector with MotionPathPlugin, and the coded ledger line appears. At 0.94 all panels remain lit and “Ties to statement” appears. Stage tilt follows the cursor, max 6° (`useTilt(6)`). Phone layouts stack each document over its own ledger line with viewport-triggered reveals and no pin. Reduced motion skips GSAP and shows the complete matched state.

## Portal preview — `PortalPreview.tsx`
Glass panel; `rotateX` 25°→0 driven by `useScroll` (spring-smoothed). Layers separate in Z (60/36/18px at peak) then settle to 35%. Cursor tilt max 4°. Data is the fictional `SAMPLE_MONTHS` / `SAMPLE_EXPENSES`, labelled "Sample data".

## Typography & motion — `Reveal.tsx`, `SmoothScroll.tsx`
- `RevealText`: word masks, 700ms ease-out-expo `[0.16,1,0.3,1]`, once. Used by marketing `Section` titles and page h1s.
- `CountUp`: counts once on view.
- `listParent` / `listItem`: sequenced list reveals.
- `.text-sheen`: slow sheen on the hero's teal word.
- Lenis smooth scroll mounted in `MarketingShell` (desktop, motion allowed), synced to ScrollTrigger via `gsap.ticker`.
