# AGENTS.md

- Marketing 3D/scroll experience lives in `src/components/marketing/experience/` and is documented in `docs/3D_SCENE.md`; keep it out of app routes. Why: app pages must not load three/GSAP/Lenis.
- `src/components/brand/MizanBalance3D.tsx` is shared with `/auth`; the marketing hero uses its own `HeroScale3D`. Why: marketing changes must not alter the sign-in page.
- Marketing previews use fictional sample data only, labelled "Sample data". Why: never expose client books publicly.
- GSAP, Lenis and R3F chunks are dynamically imported. Why: first paint stays readable and clickable without 3D.
