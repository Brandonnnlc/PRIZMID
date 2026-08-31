# PRYZMID Experience Plan

## 1. Central creative concept

**The inhabited monolith.** PRYZMID’s name behaves like a piece of architecture suspended over a real interior: heavy, calm, and immediately memorable. The image proves taste; the type establishes authorship.

## 2. Brand truth, audience, and primary action

- Brand truth: PRYZMID resolves proportion, light, material, and daily rituals as one spatial system.
- Audience: design-conscious residential, development, and hospitality clients.
- Primary action: “Contact Us,” visible without competing with the wordmark.

## 3. Visual metaphor

The wordmark is a lintel across the room. Fine navigation and supporting copy act like measured annotations around it. A circular image control behaves like a material sample dial: one deliberate click reveals the next spatial atmosphere.

## 4. Page narrative and sequence

The page now moves from atmosphere into authored proof:

1. A thin perimeter header establishes identity and routes.
2. The monumental PRYZMID wordmark claims the upper third.
3. Two small statements explain category and point of view.
4. The room remains the opening proof surface.
5. The lower-right dial changes the active room and exposes the current index.
6. A dark-olive threshold introduces “Selected Projects.”
7. A sticky desktop stage advances through Olive Residence, Stone House, and Courtyard House.
8. Each chapter pairs one architectural view with one tactile material study, a design intention, and concise specifications.
9. Compact and reduced-motion layouts become an ordinary editorial sequence containing all three projects.
10. A cream Selected Clients field resets the palette after the dark project sequence.
11. Two oversized real-world brand-logo bands loop continuously in opposing directions while a central statement frames PRYZMID's imagined range.
12. A visible pause/play control, hover/focus pause behavior, and reduced-motion static index keep autonomous movement optional and controllable.
13. A dark-olive “Voices From Within” chapter adds three clearly fictional customer reviews after the client-logo field.
14. The reviews use a non-sticky asymmetric editorial composition: one wide opening testimony, one offset portrait-led testimony, and one cream closing testimony arranged as a loose spatial sequence.
15. Compact layouts retain the deliberate differences between the three reviews while returning them to ordinary document flow.

## 5. Foundation tokens

- Surface/base: `#2c3323` dark olive fallback.
- Text/primary and action surface: `#f2ead9` warm cream.
- Text/muted: cream at 78% opacity.
- Border/subtle: cream at 48% opacity.
- Display: Bowlby One SC, optically spaced as seven independent glyphs across the available measure; no container-scale distortion.
- Utility: DM Sans Variable, regular/medium.
- Desktop gutter: `clamp(18px, 1.7vw, 28px)`.
- Display scale: viewport-driven, capped to protect cropping.
- Motion: 700ms image dissolve, 180ms UI feedback, brand ease `cubic-bezier(.22,.8,.22,1)`.

## 6. Selected vault patterns and source notes

1. **Cinematic viewport** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Cinematic viewport]]`, evidenced there by Il Capo. Reused purpose: full-bleed media with immediately available navigation. Original translation: still interiors, PRYZMID typography, and a user-controlled material dial.
2. **Perimeter identity shell** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Section patterns]]`, with source evidence in `[[07 Design Intelligence/Clone Sources/Glitch and Grit Puma Running]]`. Reused purpose: sparse fixed orientation over changing media. Original translation: a top hairline header and central architectural wordmark rather than an edge logo system.
3. **Shared selected-media state** — SOURCE principle in `[[07 Design Intelligence/Motion Architecture#Translation ladder]]` and stateful carousel examples. Reused purpose: one semantic index owns imagery, counter, and accessible announcement. Original translation: a simple three-image still carousel without scroll, canvas, audio, or autonomous timing.
4. **Natural-luxury role palette and display/utility split** — SOURCE synthesis in `[[07 Design Intelligence/Foundation System#Typography roles]]` and `[[07 Design Intelligence/Foundation System#Color roles]]`. Reused purpose: olive/cream restraint and strong role separation. Exact colors, fonts, copy, and composition are project-original.

Selected-project extension:

5. **Sticky chapter** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Section patterns]]`. Reused purpose: one stable visual stage whose semantic project state advances with scroll. Original translation: an architectural contact-sheet stage with one alternate room image and one material detail per project.
6. **Focus field** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Section patterns]]`, evidenced by Produx. Reused purpose: the active project owns clarity and elevation while outgoing media recedes. Original translation: restrained opacity, crop, and scale changes without blur-heavy pointer effects or canvas.
7. **Responsive reauthoring** — SOURCE rule in `[[07 Design Intelligence/Foundation System#Grid and composition]]` and `[[07 Design Intelligence/Motion Architecture#Translation ladder]]`. Reused purpose: compact layouts change narrative form rather than shrink desktop choreography. Original translation: three full editorial project articles with native vertical scrolling.
8. **Controlled client-logo loop** — PARTIAL adaptation of the vault's duplicated trust-logo rail and timed-carousel constraints. Reused purpose: a broad client roster supplies social proof through one continuous typographic field. Original translation: maintained third-party brand symbols paired with quiet text labels, two opposing CSS loops, explicit pause/play, hover/focus pausing, duplicate copies removed from the accessibility tree, and a static reduced-motion index.

Customer Reviews extension:

9. **Agency social-proof job** — SOURCE-backed pattern in `[[07 Design Intelligence/Patterns/Agency Proof Mosaic]]`. Reused purpose: answer “What was it like to live with the result?” through attributed testimonials and portraits. The fictional review copy and customer identities are clearly labeled as concept content.
10. **Numbered section ledger** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Section patterns]]`. Reused purpose: a hairline header and review indices orient a long editorial field without another progress bar or carousel control.
11. **Asymmetric spatial abundance** — SOURCE synthesis in `[[07 Design Intelligence/Foundation System#Grid and composition]]`, including the principle that asymmetry should control tension rather than avoid alignment. Original translation: three testimonials deliberately occupy different 12-column spans and never repeat the same image/quote arrangement.
12. **One-shot viewport reveal** — SOURCE ownership guidance in `[[07 Design Intelligence/Motion Architecture#Translation ladder]]`. Reused purpose: each testimony resolves once from a small offset into document flow. No sticky runway, scrubbed scene, horizontal carousel, or autonomous timer is introduced.

The supplied screenshot remains GUESS-level visual reference for its original implementation. No proprietary assets, copy, CSS, font files, or inferred code are reused.

## 7. Media direction

- Three original wide hero images form one coherent dark-olive/cream collection.
- Three alternate wide project views become the sticky chapter’s dominant media.
- Three portrait material studies provide tactile foreground evidence.
- Three original editorial customer portraits show fictional homeowners naturally inhabiting PRYZMID-like interiors.
- Each image keeps a comparatively quiet upper field for legibility.
- A uniform olive veil preserves contrast without a gradient.
- Images use cover cropping; the subject-specific focal point may shift at compact widths.

## 8. Motion ownership and formulas

- React owns the selected hero image and selected project chapter indices.
- CSS owns the dissolve through `opacity(active ? 1 : 0)` over 700ms.
- CSS owns hover, focus, and press feedback for links and controls.
- Native scroll measurement maps the Selected Projects section to one normalized `0..1` progress value. A visibility-gated RAF writes section CSS variables and updates React only when the semantic project index changes.
- CSS keyframes own the two infinite client-logo loops; no JavaScript timer or RAF drives their position.
- React owns only the user-controlled pause state and deliberate client selection from hover, focus, or press.
- Hover, focus-within, the pause button, and `prefers-reduced-motion` each stop the loop without hiding any client information.
- One IntersectionObserver adds a one-shot visible state to each review article; it disconnects after every article has entered.
- CSS owns only the short reveal, portrait crop response, and hover-level image emphasis. Testimonial text remains fully readable before enhancement.
- Reduced motion removes all review translation and transition duration. There is no RAF, sticky progress, autoplay, or timed state in the section.
- No smooth-scroll or third-party motion library is needed.
- Reduced motion removes the sticky runway and renders all projects in normal flow.

## 9. Desktop/mobile differences

- Desktop 1440: one-line wordmark nearly edge-to-edge, centered three-link nav, two-column supporting copy, 96px lower-right dial.
- Compact desktop/tablet: reduce wordmark scale and move supporting copy lower while preserving the same order.
- Desktop Selected Projects: a multi-viewport runway holds one sticky project stage with direct numbered controls, large active project typography, an alternate room view, and an overlapping portrait material study.
- Desktop Selected Clients: two wide real-world brand-logo bands bracket a central three-line trust statement; the bands autoplay in opposing directions and direct focus reveals category metadata.
- Mobile: wordmark remains one line at a safe viewport width; center nav hides in favor of the three essential destinations remaining available below the brand block; text blocks stack; the dial stays clear of copy and safe-area insets. Selected Projects becomes three readable media-first articles with no pinning or hidden project states.
- Mobile Selected Clients: all brand names and sectors become a static two-column index with no clipping, pinning, or continuous movement.
- Desktop Customer Reviews: three differently authored testimonial compositions occupy an asymmetric 12-column field; portrait scale, quote measure, alignment, and color allocation vary by review while gutters, hairlines, and typography remain invariant.
- Mobile Customer Reviews: reviews become a vertical editorial sequence, but preserve their wide/portrait/cream character through different image ratios and type scales rather than identical cards.

## 10. Accessibility, performance, and fallback strategy

- Navigation uses semantic links and the image control is a native button.
- Strong `:focus-visible` treatment is independent of hover.
- The control announces the next room and a polite live region reports the current room.
- No autonomous image changes; users control all state.
- Reduced-motion mode removes non-essential interpolation.
- A dark olive background and visible text survive missing image assets.
- Nine local WebPs avoid remote loading dependencies and keep each image independently lazy-loadable.
- Method photography is stored locally as compressed WebP, loaded through semantic `next/image`, and paired with solid-color fallbacks.

## 11. Implementation architecture

- `app/page.tsx`: client-side semantic hero, selected-project and testimonial data, project scroll state, third-party brand-icon data, and compact editorial fallbacks.
- `app/globals.css`: all composition, tokens, sticky stage states, responsive reauthoring, and logo/badge drawing.
- `app/layout.tsx`: local font imports and PRYZMID metadata.
- `public/images/`: three project-owned hero images, three alternate wide views, and three portrait material studies.
- `public/images/`: project-owned interiors and material studies, plus three original fictional-customer portraits.

## 12. Verification checklist

- [x] 1440px desktop composition and wordmark span.
- [x] Compact/mobile layout with no horizontal overflow.
- [x] All header links and image dial use native keyboard-reachable elements.
- [x] Visible focus state is defined for every interactive element.
- [x] Image index, counter, and live region update together.
- [x] Reduced-motion mode removes long transitions.
- [x] All three assets load; fallback remains legible.
- [x] No console or runtime errors.
- [x] Production build succeeds.
- [x] Hero remained the only page section in the 2026-08-24 hero-only release.

Verified on 2026-08-24 against the production build at 1440 × 900 and 390 × 844.

## 13. Refinement pass — 2026-08-24

This pass implements five compatible improvements without adding a new experience pattern:

1. Replace source PNG delivery with visually equivalent WebP masters and request only the active room, preloading the next room on dial intent.
2. Replace the transformed wordmark container with glyph-level optical distribution so the visible letters—not an oversized invisible box—own the near-edge span.
3. Give each room explicit desktop/mobile focal positions and one slide-specific solid olive veil.
4. Clarify the material dial with a larger circular label, a direct `NEXT` center, a persistent count, and visible room context.
5. Verify navigation, wordmark, supporting copy, room label, and dial contrast in all three selected-media states.
6. Turn the dial into a locally owned timed carousel control: the orbit rotates continuously, the room advances every 6.5 seconds, manual Next resets the timer, and a visible Pause/Play control stops autoplay. The timer pauses offscreen or in a hidden tab and is not scheduled under reduced motion.

Evidence boundary: the performance, overflow, shared-state, and contrast requirements are SOURCE rules from the vault. Exact crop coordinates, veil alpha values, glyph spacing, and dial proportions are project-specific GUESS decisions to be validated in the rendered build.

## 14. Selected Projects implementation — 2026-08-25

The sticky chapter, focus-field behavior, and mobile reauthoring are adaptations of SOURCE-backed vault patterns. Project names, copy, generated imagery, layout proportions, section duration, crop positions, and timing are project-original GUESS decisions pending rendered validation.

Verification requirements:

- [ ] Desktop sticky runway advances through all three projects in order.
- [x] Direct numbered controls and scroll use one selected-project state.
- [x] Compact and reduced-motion layouts expose all projects in normal flow.
- [ ] Material studies never obscure project titles, controls, or conversion copy.
- [ ] No horizontal overflow at 1440px, 900px, 390px, or 360px.
- [x] Project media retains a solid-color fallback and semantic mobile alt text.
- [x] The scroll RAF is visibility-gated, cancels on teardown, and runs only when requested.
- [x] Production build, lint, asset-path checks, and the local HTTP response succeed.

## 15. Selected Clients implementation — 2026-08-25

The duplicated logo-loop structure is a PARTIAL adaptation of trust-logo rail evidence, while its accessibility controls follow SOURCE requirements from the performance gate. The sectors, phrase, travel speed, typography, and section pacing are original mock-project decisions and therefore GUESS until rendered validation.

### Real-world concept roster update — 2026-08-25

- SOURCE assets: selected symbols are imported from the pinned `simple-icons@16.28.0` package. The package supplies each SVG path, title, source URL, and available brand-guideline metadata; PRYZMID does not redraw or infer the marks.
- Legal boundary: this remains a fictional concept portfolio. A visible disclaimer states that the marks belong to their respective owners and that no affiliation, endorsement, or actual client relationship is implied.
- Selected roster: IKEA, Airbnb, Hilton Hotels & Resorts, Marriott, Houzz, SketchUp, Autodesk Revit, Philips Hue, Bosch, Polestar, Apple, and Pinterest.
- Art direction: marks remain single-color dark olive so the field reads as one designed chapter rather than twelve competing ads. Hover/focus emphasizes the full lockup without recoloring or distorting the source paths.
- Fallback: every symbol is paired with readable brand text; icon failure does not remove the client name or category.

Verification requirements:

- [ ] Both logo bands loop seamlessly and move in opposing directions.
- [x] Pause/play, hover, focus-within, and offscreen state stop and resume the loops.
- [x] Duplicate logo copies are removed from keyboard and screen-reader navigation.
- [x] The reduced-motion branch removes animation and exposes one semantic copy of all twelve names.
- [x] A visible concept-project disclaimer prevents the mock roster from being presented as a factual client claim.
- [x] Production build, lint, and local HTTP response succeed.

### Kinetic client index revision — 2026-08-25

The infinite marquee is replaced by one finite, shared client index. The selected client owns every dependent output: opposing logo-rail positions, three-line headline, faint architectural image, ordinal, category, name, location, and year.

Selected compatible patterns:

1. **Shared-state product world** — SOURCE pattern adapted from a product selector to a client-proof selector. One client index drives every medium.
2. **Focus field** — SOURCE/PARTIAL adaptation. The centered or hovered logo remains crisp while distance lowers surrounding marks to a controlled secondary emphasis.
3. **Direct chapter index** — SOURCE pattern. Every logo is a native button; click and keyboard selection reach the same state as autoplay and drag snapping.

Motion ownership:

- React owns the selected client, outgoing client, drag distance, velocity projection, hover preview, engagement/pause state, and transition cleanup.
- CSS owns the 800ms opposing rail snap, line-masked headline exchange with 70ms stagger, 1.1s low-opacity image handoff, and delayed metadata entrance.
- Pointer events update rail position freely during drag. Release projects velocity, decelerates conceptually to a bounded index delta, and snaps to the nearest client without spring/bounce easing.
- Autoplay advances after 4.6 seconds of inactivity and pauses on section hover, focus, drag, explicit pause, offscreen state, hidden document, or reduced motion.

Responsive and fallback behavior:

- Desktop exposes grab-anywhere interaction on the non-control beige field plus direct logo selection.
- Compact/touch keeps the direct buttons and opposing indexed rails but removes the custom grab surface and high-cost transitional filtering.
- Reduced motion disables autoplay, inertia, line travel, image scaling, and long transitions; client selection remains immediate.
- The visible concept/no-affiliation disclosure remains unchanged, and the architectural images are project-local concept media rather than evidence of real client work.

## 16. Customer Reviews implementation — 2026-08-25

Central idea: **what remains after handover**. Instead of another sticky split stage, the page opens into a loose editorial testimony field where each customer voice receives a different spatial treatment.

Concept reviews:

1. Elena & Marcus Tan — Olive Residence — the design translated their evening rhythm into physical form.
2. Nadia Rahman — Stone House — deliberate rooms that remain calm for two and generous for twenty.
3. Adrian Koh — Courtyard House — a home that changed how the family moves, gathers, and uses forgotten space.

Evidence boundary:

- SOURCE: agency social-proof job, numbered ledger, semantic testimonial structure, one-shot observer ownership, reduced-motion requirements, and asymmetric-grid principles from the vault.
- SOURCE: the implementation that lands in this repository and the original fictional-customer portraits generated for this concept project.
- PARTIAL: the Google symbol is sourced from the pinned `simple-icons` package, while the `4.9` score and `200+` review count are fictional concept data rather than a verified business listing.
- GUESS: fictional identities, quotes, project relationships, portrait direction, grid spans, typography scale, offsets, and reveal timing until rendered validation.

Verification requirements:

- [x] The section is ordinary document flow with no sticky stage, carousel, autoplay, or scroll RAF.
- [x] Reviews use semantic `blockquote`, `figure`, `figcaption`, and `cite` elements.
- [x] A visible concept-testimonial disclosure prevents fictional quotes from being presented as real claims.
- [x] Google-style aggregate proof remains non-interactive and sits beside the visible fictional-concept disclosure.
- [x] Reduced motion exposes the same content without translation or transition delay.
- [ ] The three desktop reviews remain compositionally distinct with no portrait/quote overlap at 1440px and 901px.
- [ ] Mobile preserves readable quote measures with no horizontal overflow at 390px and 360px.
- [x] All three portrait WebPs load with no broken asset path.
- [x] Production build, lint, local asset checks, and local HTTP response succeed.

## 17. Services implementation — 2026-08-25

### Central creative concept

**The material aperture.** Each service begins as a precise specification line. As that capability becomes active, the row physically opens and reveals the lived interior behind the process. The visual metaphor connects disciplined planning with an atmospheric result without introducing another card grid, carousel, or sticky project stage.

### Brand truth, audience, and action

- Brand truth: PRYZMID composes homes from movement, material, and everyday ritual rather than surface decoration alone.
- Audience: design-conscious homeowners commissioning a complete residential interior.
- Primary action: understand the studio's three responsibilities, then begin a project conversation.

### Foundation tokens

- Surface: warm cream; text and rules: dark olive; media supplies the only broader color range.
- Typography: the existing character display face owns service names; quiet utility sans owns indices, scope, and explanatory copy.
- Grid: twelve columns, invariant project gutters, and one-pixel hairlines. The image aperture deliberately occupies the middle columns between title and explanation.
- Motion: existing brand ease, `700–850ms` cinematic row expansion, and short opacity/clip transitions. No new animation dependency.

### Selected vault patterns and evidence notes

1. **Agency Proof Mosaic** — SOURCE-backed. The services chapter answers the buyer question “can this studio lead the work?” and uses a presentation grammar distinct from projects, clients, and reviews. Backlink: `07 Design Intelligence/Patterns/Agency Proof Mosaic.md`.
2. **Editorial data rows** — SOURCE pattern from the Experience Pattern Library. Index, capability, visual evidence, scope, and explanation collapse progressively rather than shrinking into cards.
3. **Focus field** — SOURCE/PARTIAL adaptation from the Experience Pattern Library and Produx evidence. One active capability expands while siblings quiet down; pointer, keyboard focus, click, and scroll-center observation share the same selected index.

The exact service copy, image mapping, row proportions, aperture placement, and timing are project-original GUESS decisions until rendered validation.

### Motion ownership

- IntersectionObserver may update only the active service when a desktop row crosses the viewport center band.
- React owns the selected index; CSS alone owns row growth, image clipping, opacity, and text emphasis.
- Hover, focus, and click set the same state. No scroll RAF, smooth-scroll dependency, timer, canvas, or autoplay media is introduced.

### Responsive reauthoring

- Desktop: an elastic three-row ledger fills a large editorial field; the active row opens a central image aperture.
- Compact/touch: each service becomes an ordinary article-like row with its image and explanation always visible. Nothing depends on hover or scroll state.
- Reduced motion: all content remains visible and state changes become immediate; expansion and clip choreography are removed.

### Quality tiers and fallbacks

- Standard tier uses existing compressed project WebPs through `next/image`.
- Image failure leaves every service title, scope, and explanation readable against the cream field.
- No high-cost rendering tier is required; the awards-level effect comes from composition, typography, and locally owned CSS motion.

### Verification requirements

- [ ] Desktop scroll, hover, keyboard focus, and click all select the same service state.
- [ ] Mobile exposes all three images and descriptions without horizontal overflow.
- [x] Reduced motion removes elastic expansion and clipping transitions without removing content.
- [x] Service controls have visible focus and accurate accessible labels.
- [x] Existing WebP assets load and retain useful alternative text.
- [x] Production build, lint, and local HTTP response succeed.

## 18. Sketch-to-final process implementation — 2026-08-25

### Central creative concept

**One room, three realities.** A single camera and spatial composition moves from line, to matter, to life. The visitor does not browse three unrelated images; scroll progressively resolves one authored idea into a finished interior.

### Brand truth, audience, and action

- Brand truth: PRYZMID carries one spatial intention continuously from measured drawing through material testing and final installation.
- Audience: homeowners who need confidence that conceptual taste can survive documentation, construction, procurement, and handover.
- Primary action: understand the transformation, then continue toward a project conversation.

### Visual metaphor and foundation

- The entire frame acts like one drawing coming to life: linework gains mass, plaster gains light, and the completed room gains material and atmosphere without changing camera position.
- The generated triptych is project-original SOURCE once committed to this repository; its labels and scroll choreography are project-specific GUESS decisions until rendered validation.
- Dark olive provides a quiet cinematic field; cream typography, hairlines, existing gutters, and the established display/utility type roles keep it inside the PRYZMID system.

### Selected vault patterns and source notes

1. **Progressive Media Assembly** — SOURCE-backed extracted pattern. One source image is progressively resolved with a `clip-path` reveal, and the compact/reduced-motion branch presents the meaningful static image without a long spacer. Backlink: `07 Design Intelligence/Patterns/Progressive Media Assembly Hero.md`.
2. **Sticky chapter** — SOURCE pattern from the Experience Pattern Library. A visual stage remains stable while one normalized progress value advances three semantic steps.
3. **Process path + direct chapter index** — SOURCE patterns from the Experience Pattern Library and performance gate. The process has explicit numbered controls so visitors can jump without replaying the full scroll journey.

### Motion ownership and formulas

- Native document scroll is measured only while the section is near the viewport.
- One requestAnimationFrame write maps `section progress 0..1` through two smoothstep phase overlaps: sketch → plaster and plaster → final. It writes three layer opacities, a restrained shared scale, chapter index `floor(progress × 3)`, and the active semantic label.
- React owns the active chapter; CSS owns full-frame opacity, scale, and typography emphasis. No directional wipe, GSAP, smooth-scroll layer, canvas, timer, or perpetual render loop is introduced.
- Direct controls scroll to the center of the corresponding third using the same chapter state model.

### Responsive reauthoring

- Desktop: a `300svh` runway with one pinned, full-bleed room whose complete frame cross-resolves from sketch to plaster to final.
- Compact/touch: no sticky spacer. The triptych is reauthored as three vertically stacked, precisely cropped images with their own headings and descriptions.
- Reduced motion: the three static stages and descriptions remain visible in normal document flow; scroll morphing is removed.

### Performance, accessibility, and fallbacks

- Deliver the generated source as a compressed local WebP through `next/image`; no remote media dependency.
- Three project-local crops preserve the same geometry. The sketch layer is the baseline, so JavaScript failure cannot erase the process.
- Direct controls are native buttons with `aria-current`, visible focus, and a polite current-stage status.
- The RAF is visibility-gated, event-driven, cancelled on teardown, and disabled for compact/reduced-motion layouts.

### Verification requirements

- [ ] Desktop scroll cross-resolves the whole room from sketch through plaster to final without directional travel or scroll trapping.
- [x] Direct controls and scroll use one selected chapter state.
- [ ] Mobile exposes three correctly cropped stages with no horizontal overflow.
- [x] Reduced motion removes the runway and shows the complete process immediately.
- [x] The compressed local asset loads and preserves a semantic fallback.
- [x] Production build, lint, and local HTTP response succeed.

## 19. Client work visibility revision — 2026-08-26

### Problem and creative response

The kinetic client index clearly communicates identity and selection, but its faint atmospheric background is too quiet to function as project evidence. The revision turns the selected client into a compact editorial case-study stage: a visible main project aperture, one supporting material/detail crop, and a project caption all follow the same shared client index.

### Selected vault patterns

1. **Shared-state product world — SOURCE pattern:** one selected-client state owns the rails, headline, metadata, background, project aperture, detail crop, and caption.
2. **Focus field — SOURCE pattern:** the selected work becomes crisp and visually elevated while the full-frame copy remains atmospheric.
3. **Split editorial feature — SOURCE pattern:** one dominant room view and one hard-edged detail crop provide evidence without adding a card grid or second carousel.

### Translation and ownership

- Keep the full-frame image as environmental context, but raise its visibility enough to establish room and material.
- Add one unrounded project aperture on the right and a smaller overlapping detail crop. These are image planes, not cards.
- React continues to own only the selected client. CSS owns the existing clip, opacity, scale, and caption transitions; no new timer or animation library is introduced.
- The headline remains the typographic anchor and can overlap the image plane. Media becomes legible without turning the client chapter into another hero.
- Mobile uses one wide project view and hides the secondary crop. Reduced motion swaps images immediately.

### Evidence boundary

- Client relationships, work titles, and image pairings are **GUESS / fictional concept content**.
- The local PRYZMID photography and implementation committed to this project are **SOURCE**.
- The persistent no-affiliation disclosure remains visible.

## 20. Client-stage collision correction — 2026-08-26

- Reserve the left 52% of the desktop field for the masked headline and the right media column for the selected work.
- Vertically center the project aperture at 50% of the clear mechanism area, equidistant from the top and bottom logo rails.
- Move client metadata below the headline inside the copy column rather than placing it over the project image.
- Keep the supporting crop attached to the media column and prevent it from protruding into the headline measure.
- Preserve the existing stacked mobile composition and reduced-motion document-flow fallback.

## 21. Single-frame process morph — 2026-08-26

### Central concept

**One room being built.** The process chapter presents one fixed camera and one fixed image frame. Scroll does not browse three slides; it progressively resolves the same composition from drawing to mass, then from mass to material and atmosphere.

### Narrative mapping

- `0–30%`: sketch remains fully visible — `01 — Concept / Sketch`.
- `30–65%`: sketch lines recede while the white clay render resolves — `02 — Form / Clay render`.
- `65–100%`: light, texture, timber, olive upholstery, and foliage materialize — `03 — Atmosphere / Finished interior`.
- Final statement: `The drawing becomes a room.`

### Composition

- One centered, hard-edged image frame remains identical in position and dimensions throughout the pinned sequence.
- Minimal perimeter copy: current stage at top-left, scroll cue at top-right, one statement at bottom-left, and a compact direct stage index at bottom-right.
- No horizontal translation, carousel rail, side-by-side triptych, or alternate mobile gallery.

### Motion ownership

- Native scroll supplies normalized progress; one visibility-gated RAF writes opacity/mask variables and the semantic chapter index.
- React owns the current chapter text. CSS owns the stacked image layers, masks, and copy transitions.
- Desktop and mobile use the same pinned state model. Reduced motion removes the runway and exposes only the final room with the final statement and direct semantic content.

### Evidence boundary

- The three aligned local images and implementation are **SOURCE**.
- The phase timings, crop, typography placement, and reveal masks are project-original **GUESS** decisions until rendered validation.

## 22. Scroll-scrubbed process film — 2026-08-27

### Central concept

**The drawing acquires time.** The final process chapter no longer crossfades three stills. One fixed-camera film is pre-rendered into a compact WebP frame sequence, then held inside a pinned architectural frame while native scroll selects the exact visual state from graphite concept to finished interior. The visitor is not watching an autoplay reel; they are physically resolving the room.

### Asset and evidence boundary

- The supplied local `1280 × 720`, approximately `8.1s` MP4, its 80 extracted WebP frames, and the two generated PNG endpoints are project **SOURCE** once copied into the repository.
- **VERSIONED RUNTIME EVIDENCE:** direct `video.currentTime` seeking failed in the local Vinext production server because the MP4 response exposed no usable seekable range (`0 → 0s`) even after the entire file buffered. The frame-sequence implementation replaces that unreliable runtime path.
- The exact scroll distance, chapter thresholds, copy, frame scale, and playhead mapping are project-original **GUESS** decisions until rendered verification.
- No behavior is claimed as recovered from an outside site.

### Selected vault patterns

1. **Sticky chapter — SOURCE pattern:** one visual stage pins while a small semantic state model advances.
2. **Normalized scroll state — SOURCE motion rule:** `section progress 0..1 → frame index + chapter index + progress line`; one RAF owns all scroll-linked writes.
3. **Direct chapter index with media fallback — SOURCE pattern/gate:** three native buttons jump to drawing, becoming, and room states; a local sketch poster and finished-room image survive frame-loading failure or reduced motion.

### Motion ownership and formulas

- Native scroll supplies normalized process progress. A visibility-gated RAF writes the progress CSS variable and draws `round(progress × 79)` into one fixed `1280 × 720` canvas.
- React owns only the semantic chapter label. The canvas owns one decoded frame at a time; CSS owns the fixed frame, typography, and progress line.
- The MP4 never loads in the page and has no autoplay/audio lifecycle. Its compressed WebP frames begin loading only as the section approaches the viewport; the sketch endpoint remains visible beneath the canvas until a frame is ready.
- Chapter thresholds are editorial rather than equal: opening drawing, long materialisation hold, then completed atmosphere.

### Responsive reauthoring

- Desktop preserves the full `16:9` camera inside a large centered frame with perimeter labels.
- Compact viewports retain the full camera composition in a smaller `16:9` frame rather than cropping the generated geometry into a different shot.
- Reduced motion removes the long runway, hides the frame renderer, and presents the finished endpoint as a static image with the final statement.

### Verification plan

- [x] Scroll maps from the sketch frame through the resolved-room frames without autonomous playback or horizontal movement.
- [ ] Direct stage buttons seek the same shared scroll state.
- [x] Representative first, middle, and final WebP frames and both endpoint PNGs return successful responses.
- [ ] Reduced motion preserves the final room and readable process meaning.
- [ ] Mobile keeps the complete `16:9` composition without horizontal overflow.
- [x] Lint, production build, and the exact `#process` local URL succeed.

## 23. Closing threshold footer — 2026-08-27

### Central concept

**The studio threshold.** The dark process chapter ends in a warm cream field that behaves like stepping out of the finished room and into a direct conversation with the studio. The footer is not another showcase section: it restores ordinary retrieval, presents one decisive enquiry action, and closes with PRYZMID as a monumental edge-to-edge signature.

### Brand truth, audience, and action

- Brand truth: PRYZMID carries one interior intention from spatial planning through material and final installation.
- Audience: design-conscious homeowners ready to discuss a substantial residential project.
- Primary action: start a project enquiry by email.

### Selected vault patterns and evidence notes

1. **Utility footer — SOURCE evidence from Produx:** immersive pages should return to conventional contact, location, navigation, policy/copyright, and identity retrieval at the end.
2. **Identity continuity / monumental footer wordmark — SOURCE evidence from Dragonfly and Glitch & Grit:** the closing mark repeats the identity established at the opening without replaying the hero composition.
3. **Editorial data rows — SOURCE pattern:** enquiry, navigation, location, and availability use aligned hairline-separated columns rather than cards.

The exact copy, proportions, cream-field transition, CTA treatment, and wordmark scale are project-original **GUESS** decisions until rendered verification.

### Foundation and motion ownership

- Cream becomes `surface/base`; dark olive becomes text, rules, focus, and CTA fill. No new color role or decorative media is introduced.
- Existing display type owns the closing proposition and PRYZMID signature; the quiet UI sans owns contact and studio details.
- CSS alone owns link underline/fill feedback and restrained letter movement. No timer, RAF, observer, or animation dependency is added.

### Responsive reauthoring and accessibility

- Desktop uses a twelve-column enquiry statement, three-column utility ledger, and full-width signature.
- Compact layouts reflow progressively into a two-column, then single-column reading order: proposition → email CTA → details → back-to-top wordmark.
- Every action remains a native link with visible focus. Email, navigation, location/availability, and copyright remain readable without motion.

### Verification plan

- [ ] Desktop preserves intentional hierarchy without CTA/detail collision.
- [ ] Mobile has no horizontal overflow from the monumental wordmark.
- [x] Footer navigation and enquiry targets are semantic native links.
- [x] Reduced motion removes nonessential transform feedback.
- [x] Production build, lint, and exact `#contact` response succeed.

## 24. Editorial project-enquiry dialog — 2026-08-29

### Central concept

**A project brief as the first design conversation.** Contact opens as a full-viewport studio threshold rather than a floating card. A dark-olive editorial panel establishes fit and tone; a cream working panel asks for only the information needed to begin a useful conversation.

### Brand truth, audience, and primary action

- Brand truth: PRYZMID treats the room as an authored atmosphere, so the first enquiry should begin with intent rather than generic lead capture.
- Audience: homeowners and collaborators considering a meaningful residential interior commission.
- Primary action: prepare a structured project note and hand it to the visitor's email client; retain the direct studio email as the no-form alternative.

### Selected vault patterns and evidence notes

1. **Full-screen overlay / distinct navigation state — SOURCE pattern contract:** the modal becomes a dedicated task surface while preserving a clear close action and the user's place underneath.
2. **Qualified-access overlay — SOURCE pattern from the Experience Pattern Library, supported by Farm Minerals:** high-consideration work benefits from a few fit signals rather than email-only capture. PRYZMID reauthors the fields around rooms, location, timing, and investment without copying source branding or copy.
3. **Editorial data rows — SOURCE pattern:** labeled rules and aligned fields create a measured studio brief without rounded cards.

The split composition, copy, field sequence, typography scale, and CSS reveal are project-original **GUESS** decisions until rendered verification.

### Interaction and motion ownership

- Native `dialog` owns modality and background interaction containment. React owns open/close state, trigger restoration, Escape/cancel behavior, and email handoff.
- CSS owns one short split-panel entrance and control feedback. There is no timer, RAF, scroll interception, or new animation dependency.
- Interaction grammar: closed → available trigger → open/engaged → required-field validation → email handoff. A direct mail link remains available if the form path is unsuitable.

### Responsive reauthoring and accessibility

- Desktop uses an asymmetric olive/cream split; the statement and qualification cues stay fixed while the form panel scrolls internally.
- Mobile becomes one vertical surface: compact olive context first, then the cream form. Controls remain at least 44px high and the close button stays visible.
- The dialog has an accessible name/description, visible labels, native required validation, Escape close, a real close button, background inertness through `showModal()`, initial focus, and explicit focus restoration.
- Reduced motion removes panel entrance transforms without hiding any content or control.

### Quality and fallback strategy

- No backend is implied for this mock project. Submit prepares a prefilled email in the visitor's configured mail client; `hello@pryzmid.studio` remains a normal link.
- The modal adds no imagery, remote assets, or runtime dependencies.

### Verification plan

- [x] Header and footer triggers open the same dialog state.
- [ ] Escape, close button, backdrop, focus containment, and trigger restoration work.
- [ ] Required validation and email handoff preserve entered values.
- [ ] Mobile form scrolls internally without page bleed or horizontal overflow.
- [x] Reduced-motion presentation is immediate and complete.
- [x] Lint, production build, and exact local response succeed.

## 25. Compact liquid-glass enquiry — 2026-08-29

### Direction change

The user explicitly replaces the full-screen split enquiry with a **small liquid-glass modal**. The interaction contract remains, but the visual and content scope compress into a single centered object. The page underneath stays perceptible so the enquiry feels contextual rather than like a route change.

### Selected patterns and evidence boundary

1. **Contextual reversible task / native dialog — SOURCE pattern contract:** preserve the current page position, focus containment, Escape close, background inertness, and focus restoration.
2. **Qualified-access overlay — SOURCE pattern, simplified:** retain only name, email, location, space type, timing, and a short vision note; remove the long studio narrative and investment qualification from the first contact.
3. **Single material depth language — SOURCE foundation rule:** translucency, blur, a bright edge, and restrained shadow define the modal. No additional imagery, gradients, or decorative card stack is added.

The liquid-glass proportions, blur amount, highlight edge, radius, copy, and compact field order are project-original **GUESS** decisions until rendered verification. The user's newer liquid-glass request intentionally supersedes the earlier no-rounded-card direction for this modal only.

### Motion, responsive, and fallback

- CSS owns a short scale/translate entrance and micro feedback; native dialog and React retain behavioral ownership.
- Desktop caps the object near `560px`; mobile uses the viewport minus safe gutters and permits internal scrolling.
- `backdrop-filter` supplies the enhanced material. A high-opacity cream surface preserves contrast and usability when blur is unsupported.
- Reduced motion removes the spatial entrance. All fields, validation, close behavior, and email handoff remain unchanged.

### Verification plan

- [ ] Dialog remains compact at desktop and mobile widths without clipped controls.
- [x] Glass fallback retains readable contrast without `backdrop-filter`.
- [ ] Escape, close, backdrop, focus containment, and trigger restoration remain intact.
- [x] Email handoff contains every retained field.
- [x] Lint, production build, and exact local response succeed.
