# BMW / VELOCITY - Atelier 04
Independent BMW M4 cinematic 3D fan concept.

Vite + React 19 + React Three Fiber 9 + drei 10 + Three.js. Motion for accessible DOM reveals; GSAP ScrollTrigger for camera chapter progress; Lenis smooth scrolling. No overlapping animation ownership.

## Run
npm install
node scripts/fetch-model.mjs
npm run dev

## Production
npm run build
npm run preview

Build fetches a pinned 3.89MB CC-BY-4.0 BMW M4 GLB into public/models, checks SHA-256 and embedded license, then builds Vite with mandatory vite.config.jsx.

## Experience
Cinematic live-3D introduction, scroll camera orbit, procedural studio lightformers and environment reflections, contact shadows, desktop bloom, five paint finishes, two wheel finishes, four camera studies, free orbit, configuration JSON download, opt-in synthesised ambient audio. Heritage timeline, M family, electric editorial, engine/technology, gallery navigation, configurator, finale and attribution footer.

## Performance / accessibility
3.89MB compressed model served locally; mobile DPR capped 1.2, desktop 1.6; bloom omitted on mobile; lower-resolution mobile environment/shadows; adaptive DPR. Reduced-motion mode disables Lenis and CSS loops and honours MotionConfig preference. Keyboard buttons, labelled paint choices, skip link, readable editorial fallback on render error. Loader exits on ready/error or after 14s to avoid trapping visitors.

## Verification
Vercel build and live browser QA required after each commit. Current status in project Google Sheet. Gallery is graphic viewpoint selectors, not photography. Electric chapter is editorial; only M4 is rendered. Reference specifications reflect a 2021 M4 Competition Coupe, not current sales information.

## Credits
See ATTRIBUTION.md and live footer. Research library in project tracker distinguishes award sites, Three.js demos and Codrops technical references. Not all references are award winners.
