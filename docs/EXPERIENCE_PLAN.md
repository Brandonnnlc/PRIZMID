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

This is a single hero rather than a multi-section page:

1. A thin perimeter header establishes identity and routes.
2. The monumental PRYZMID wordmark claims the upper third.
3. Two small statements explain category and point of view.
4. The room remains the proof surface.
5. The lower-right dial changes the active room and exposes the current index.

## 5. Foundation tokens

- Surface/base: `#2c3323` dark olive fallback.
- Text/primary and action surface: `#f2ead9` warm cream.
- Text/muted: cream at 78% opacity.
- Border/subtle: cream at 48% opacity.
- Display: Bowlby One SC, tightly tracked and optically stretched.
- Utility: DM Sans Variable, regular/medium.
- Desktop gutter: `clamp(18px, 1.7vw, 28px)`.
- Display scale: viewport-driven, capped to protect cropping.
- Motion: 700ms image dissolve, 180ms UI feedback, brand ease `cubic-bezier(.22,.8,.22,1)`.

## 6. Selected vault patterns and source notes

1. **Cinematic viewport** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Cinematic viewport]]`, evidenced there by Il Capo. Reused purpose: full-bleed media with immediately available navigation. Original translation: still interiors, PRYZMID typography, and a user-controlled material dial.
2. **Perimeter identity shell** — SOURCE pattern definition in `[[07 Design Intelligence/Experience Pattern Library#Section patterns]]`, with source evidence in `[[07 Design Intelligence/Clone Sources/Glitch and Grit Puma Running]]`. Reused purpose: sparse fixed orientation over changing media. Original translation: a top hairline header and central architectural wordmark rather than an edge logo system.
3. **Shared selected-media state** — SOURCE principle in `[[07 Design Intelligence/Motion Architecture#Translation ladder]]` and stateful carousel examples. Reused purpose: one semantic index owns imagery, counter, and accessible announcement. Original translation: a simple three-image still carousel without scroll, canvas, audio, or autonomous timing.
4. **Natural-luxury role palette and display/utility split** — SOURCE synthesis in `[[07 Design Intelligence/Foundation System#Typography roles]]` and `[[07 Design Intelligence/Foundation System#Color roles]]`. Reused purpose: olive/cream restraint and strong role separation. Exact colors, fonts, copy, and composition are project-original.

The supplied screenshot remains GUESS-level visual reference for its original implementation. No proprietary assets, copy, CSS, font files, or inferred code are reused.

## 7. Media direction

- Three original wide interior images form one coherent dark-olive/cream collection.
- Each image keeps a comparatively quiet upper field for legibility.
- A uniform olive veil preserves contrast without a gradient.
- Images use cover cropping; the subject-specific focal point may shift at compact widths.

## 8. Motion ownership and formulas

- React owns only the selected image index.
- CSS owns the dissolve through `opacity(active ? 1 : 0)` over 700ms.
- CSS owns hover, focus, and press feedback for links and controls.
- No timer, RAF loop, smooth scroll, or motion library is needed.
- Reduced motion collapses the image dissolve and rotating-letter feedback to near-instant state changes.

## 9. Desktop/mobile differences

- Desktop 1440: one-line wordmark nearly edge-to-edge, centered three-link nav, two-column supporting copy, 96px lower-right dial.
- Compact desktop/tablet: reduce wordmark scale and move supporting copy lower while preserving the same order.
- Mobile: wordmark remains one line at a safe viewport width; center nav hides in favor of the three essential destinations remaining available below the brand block; text blocks stack; the dial stays clear of copy and safe-area insets.

## 10. Accessibility, performance, and fallback strategy

- Navigation uses semantic links and the image control is a native button.
- Strong `:focus-visible` treatment is independent of hover.
- The control announces the next room and a polite live region reports the current room.
- No autonomous image changes; users control all state.
- Reduced-motion mode removes non-essential interpolation.
- A dark olive background and visible text survive missing image assets.
- Three local PNGs avoid remote loading dependencies. Optimization can later convert them to AVIF/WebP without changing the component contract.

## 11. Implementation architecture

- `app/page.tsx`: client-side semantic hero and selected-image state.
- `app/globals.css`: all composition, tokens, transition states, responsive reauthoring, and logo/badge drawing.
- `app/layout.tsx`: local font imports and PRYZMID metadata.
- `public/images/`: three project-owned generated hero images.

## 12. Verification checklist

- [ ] 1440px desktop composition and wordmark span.
- [ ] Compact/mobile layout with no horizontal overflow.
- [ ] All header links and image dial reachable by keyboard.
- [ ] Visible focus state on every interactive element.
- [ ] Image index, counter, and live region update together.
- [ ] Reduced-motion mode removes long transitions.
- [ ] All three assets load; fallback remains legible.
- [ ] No console or runtime errors.
- [ ] Production build succeeds.
- [ ] Hero remains the only page section.
