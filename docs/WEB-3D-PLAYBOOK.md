# Cinematic Web 3D Production Playbook
Version 1.0 / 2026-12-02 / BMW VELOCITY

Reuse stable engineering principles; re-check changing APIs, licenses, package peers and browser support. This is not a claim of permanent mastery of all web development. Reading, implementation and runtime verification are separate states.

## 1. Brief and research
Define audience, primary action, device baseline, content hierarchy and success criteria. Photoreal geometry cannot rescue weak composition. Research must yield a camera storyboard, not a checklist of effects. Distinguish award records, inspiration collections, technical demos and commercial case studies. Never label every source an award winner. Deliver moodboard, asset/license inventory, budget, accessible outline and live tracker.

## 2. Stack decision
CSS + Motion suits editorial sites without real camera/material interaction. R3F + drei + Three suits GLB geometry, reflective products and customisation. Raw Three + GSAP suits non-React work but needs manual lifecycle management. Unity suits existing complex game content but adds runtime weight. One owner per animated property: ScrollTrigger measures, R3F moves camera, Motion reveals DOM, Lenis optionally smooths scroll.

## 3. Web foundation
Semantic landmarks/headings/buttons first; Canvas is enhancement. Essential content remains outside WebGL. Responsive grids, fluid bounded typography and keyboard alternatives mandatory. Vite requires index.html, modules and package scripts. This user's mandatory vite.config.jsx must be passed via --config explicitly. VITE_ variables are client-visible, never secrets. Static showcases need no backend; use Supabase with RLS if persistence/auth is required.

## 4. Asset and license gate
Public download is not permission. Preserve title, author, source/license URLs and modifications. Deleted listings reduce provenance confidence: retain embedded metadata and disclose caveat, not newly verified author permission. Inspect GLB extras/extensions/transforms/units/up-axis/bounds/mesh-material names/textures. GLB may reference external files. Validate decoder and use glTF validator when available. Normalise with bounding-box centre, floor and uniform scale.

Optimise hidden interiors only outside the camera storyboard. Keep recognisable silhouette/UVs/wheels/lamps. Meshopt/Draco geometry and WebP/KTX2 textures address different bottlenecks. HTTP success is not decode/render success. Pin revision/checksum and locally serve vetted assets. Build-time download can still fail upstream; maintained release assets are stronger long-term. BMW: 3,886,832 bytes, 26 meshes, Meshopt/WebP M4, embedded CC-BY-4.0; original listing deleted.

## 5. R3F resources
Canvas owns renderer/scene/camera/loop. Hooks belong inside Canvas. Suspense handles loading, boundary handles errors. useGLTF caches by URL: clone scene/selectively clone mutable materials; avoid disposing shared geometry. Refs and mutation for continuous motion, never setState each frame. Preallocate vectors. Delta damping alpha = 1 - exp(-lambda*delta). Clean owned materials/listeners/controls/timelines/audio/targets.

## 6. Paint and colour
Metallic paint needs an environment. Large rectangular lightformers reveal contours; edge lights separate silhouettes. Calibrate neutral paint, exposure, then colours. Avoid discarding important authored texture maps. Colour textures sRGB; normal/roughness/metalness non-colour. Work linear, output conversion once. Tone mapping changes saturation; CSS filters are not a colour pipeline fix.

## 7. Camera choreography
Author position + target together for hero, side, rear, overhead and configurator. Use eased piecewise interpolation/curves, preserve text safe areas across aspects. Prefer geometry-bound camera fitting to magic distance multipliers. ScrollTrigger exposes progress ref; useFrame applies it. Refresh after layout/font changes, kill on cleanup. Suspend script during OrbitControls and blend back. Full-screen Canvas must not cover DOM controls; child z-index cannot escape ancestor stacking context.

## 8. Lenis + GSAP + Motion
Exactly one RAF owner. Lenis scroll event calls ScrollTrigger.update; GSAP ticker seconds*1000 calls lenis.raf. Do not additionally enable autoRaf/second RAF. Remove ticker/destroy Lenis. Preserve anchors/fixed-header offsets/native keyboard; disable smooth scroll under reduced motion. Motion reveals transform/opacity once using stable variants. Never two systems on same transform or width/top animation in hot path.

## 9. Shaders
Vertex shader transforms positions through model/view/projection. Fragment shader computes fragment output. Uniforms shared, attributes per vertex, varyings interpolated. UV != pixels; correct aspect for screen effects. Bound loops/samples. Prototype isolated ShaderMaterial and validate colour conversion. Prefer physical materials/light when equivalent. This build uses standard PBR + postprocessing, not a bespoke paint shader.

## 10. Postprocessing
Every pass costs bandwidth/targets/fill rate. Start correct without effects, then low-intensity bloom on bright lamps and subtle vignette. Avoid washing body detail. Effect order/tone mapping/output conversion matter. Reduce passes on weak/mobile GPUs. Renderer AA and composer multisampling are separate costs; benchmark.

## 11. Loading/failure
Real transfer progress != first usable frame. Ready should include render opportunity, not only fetched bytes. Timeout avoids trap but isn't successful load. Handle model/decoder/network/context failure; essential content stays usable. Static poster preferable to blank fallback. Don't aria-hide useful error content.

## 12. Performance
Project targets: ~4MB model, mobile DPR 1-1.2, desktop cap 1.6, bounded shadows/environment. Targets aren't guarantees. Measure transfer/decode/compile/GPU/draw-calls/triangles/texture-memory/frame-time/layout/battery separately. Viewport emulation != real mobile GPU. Demand rendering saves idle energy but external mutation requires invalidate; Drei controls handle it. Keep invalidating until damping settles. Pause hidden/occluded scenes. AdaptiveDpr alone isn't benchmarking: connect regression/PerformanceMonitor to tiers. Reuse/instance and preallocate.

## 13. Accessibility
Reduced motion affects camera/Lenis/DOM/loops. Instant scroll-camera jumps aren't automatically safe: stable or user-controlled views preferred. Opt-in audio from gesture, mute, no flashes/traps/mandatory dragging. aria-pressed, labels, visible focus, contrast, skip links, correct headings. Error fallback readable and exposed.

## 14. Configuration
Keep paint/wheels/view/sound/orbit as data. Concept visuals aren't inventory/pricing. Camera buttons replace mandatory drag. Test paint/wheel independence. Don't recreate body material for unrelated state. Concept-labelled JSON downloads, revoke URLs after initiation without racing.

## 15. Deployment gates
Verify repo/branch/SHA and exact production build. Commit/queued deploy != live release. Inspect install/build logs/assets/direct refresh/production alias. Vite dist and SPA paths consistent. No local Node means no local build claim; use Vercel logs honestly. Pending action cards aren't committed files/updated sheets. Never bypass review through browser/API writes.

## 16. QA ledger
Hero framing, scroll cameras, every paint/trim/view, orbit enter/exit, anchors/top return, loader termination, model fetch/decode/render, credits, sound/download. Check 390/768/wide widths, overflow, focus/menu. Where possible test reduced-motion/WebGL-unavailable/model404/slow-network/context-loss/visibility. Screenshots > loaded flags > HTTP. Record environment/viewport/commit/time/expected/actual/evidence. Unrun tests stay unrun; spot-checks aren't comprehensive audits.

## 17. Lessons / reuse
First SVG didn't meet real-3D objective. Never silently substitute illustration when geometry interaction is the goal. Section count isn't quality: framing/product detail/type/pacing dominate. Reuse architecture but recheck changing dependencies, licenses, auth and art direction.

## Sources consulted
https://r3f.docs.pmnd.rs/advanced/scaling-performance
https://drei.docs.pmnd.rs/loaders/gltf-use-gltf
https://gsap.com/docs/v3/Plugins/ScrollTrigger/
https://github.com/darkroomengineering/lenis
https://threejs.org/manual/en/color-management.html
https://threejs.org/manual/en/fundamentals.html
https://threejs.org/manual/en/shadertoy.html
https://vite.dev/guide/build.html
https://vercel.com/docs/frameworks/frontend/vite
https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

Status: principles documented; production verification evidence belongs in live tracker and must match current commit.
