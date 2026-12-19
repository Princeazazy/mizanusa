# AGENTS.md

- Marketing 3D/scroll experience lives in `src/components/marketing/experience/` and is documented in `docs/3D_SCENE.md`; keep it out of app routes. Why: app pages must not load three/GSAP/Lenis.
- `src/components/brand/MizanBalance3D.tsx` is shared with `/auth`; the marketing hero uses its own `HeroScale3D`. Why: marketing changes must not alter the sign-in page.
- Marketing previews use fictional sample data only, labelled "Sample data". Why: never expose client books publicly.
- GSAP, Lenis and R3F chunks are dynamically imported. Why: first paint stays readable and clickable without 3D.
- Marketing canvases clear to alpha zero without fullscreen postprocessing; mask the expanded scene layer and scope shared-artwork overrides to marketing. Why: the page background must continue behind every scene without changing auth artwork.
- Keep marketing hero and evidence sections in normal document flow with content-driven minimum heights; do not pin them or use negative section margins. Why: scroll animations must never overlay headings, buttons, or subsequent sections.
- Public marketing pages are themed by the `.theme-paper` scope in `src/index.css` (set on the MarketingShell root, `.paper-dark` for dark surfaces inside it); add the class to popovers opened from marketing. Why: the app's global dark tokens must stay untouched.
