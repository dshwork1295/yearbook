# Our Little Memories

A complete, frontend-only kindergarten yearbook demo for fictional **TK Pelita Ceria**, academic year **2025 / 2026**. Built with Next.js App Router, React, TypeScript, Tailwind CSS, StPageFlip via react-pageflip, Motion, Lottie, Lucide, and jsPDF.

## Run locally

Use Node.js 22.13+ (Node 24 recommended).

```bash
npm ci
npm run dev
```

Open the Local URL printed by Next.js, normally `http://localhost:3000`. Both `/` and `/yearbook/demo/` show the book. No environment variables, accounts, database, or API are needed.

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The production build is a static website in `out/`, suitable for a static host. Fonts, illustrations, films, animation data, and audio are local; the reader makes no external asset requests. The WhatsApp action opens WhatsApp only when selected.

## Reader features

- Twenty authored pages with hard covers and StPageFlip's actual paper-fold renderer, corner dragging, touch gestures, shadows, and cancelled partial turns.
- Two-page desktop spreads and one-page portrait reading. Resizing keeps the existing engine and reading position.
- Keyboard arrows, Home/End, actual-page thumbnail previews, clickable contents, fullscreen, focused reading with 60–200% zoom, and optional generated paper-turn sound.
- Illustrated photo lightboxes, two local MP4 memory films with native media controls and captions, an original classroom melody, and a local Lottie star.
- Five questionnaire questions across pages 16–17. Submission validates all answers, displays a confirmation and confetti, and saves only to this browser under `pelita-ceria-yearbook-2026-answers`. Nothing is sent to a server.
- Copy link, WhatsApp, optional native sharing, and QR previews. Shared links retain the page via `#page=16`.
- Client-generated 20-page PDF, one 180 × 240 mm book page per PDF page. A dedicated static tree uses the same page designs, with embedded fonts, local images, static media posters, QR codes, internal chapter links, and clickable online links. The viewer itself is never captured. The PDF uses high-resolution raster page artwork; text is not selectable. Form text answers are omitted from the static export.

## Source map

- `src/data/yearbook.ts` — typed publication, student, and activity content.
- `src/components/yearbook/Flipbook.tsx` — engine adapter, stable page references, responsive sizing, and interactive-content pointer guards.
- `src/components/yearbook/BookPage.tsx` — shared physical-page and static-page renderer.
- `src/components/yearbook/YearbookViewer.tsx` — reader controls, dialogs, local storage, media lifecycle, and export flow.
- `src/components/yearbook/Questionnaire.tsx` — the two-part questionnaire.
- `src/lib/pdf-export.ts` — sequential static PDF export and link annotations.
- `public/yearbook/` — original local media.
- `scripts/create-assets.mjs` — reproducible original SVG illustrations and Lottie data.
- `tests/content.test.mjs` — publication and asset integrity checks.

## Demo content and accessibility

All school names, profiles, messages, and characters are fictional. Portraits and activity pictures are deliberately illustrated rather than real children's photographs. The films are eight-second animated illustration keepsakes, not footage of an actual school. See `ASSETS.md` for asset provenance.

Dialogs use the native modal focus trap and Escape support. Input focus and pointer interactions are isolated from page turning. Media never autoplays, and closing its dialog removes playback. Off-page audio pauses. Decorative motion respects reduced-motion preferences; a focused reading view makes small printed text easier to read.

Fullscreen and native sharing depend on browser support. Phones without fullscreen support use focused reading. Pinch zoom uses the browser's native zoom; explicit zoom is available in focused reading. Local storage may be disabled by browser privacy settings; failed writes show an error rather than a success message.

## Verification

Type checking, ESLint, the production static build, and publication/asset tests are run before delivery. Browser checks cover desktop and 390px portrait layouts, resize continuity, cover opening, full and cancelled corner drags, thumbnail jumps, questionnaire persistence, media playback, lightboxes, copying a share link, focused zoom, and PDF download. The generated PDF is checked for its twenty pages, page dimensions, link annotations, and rendered page layout.

The broader PRD describes a future creation platform. This demo intentionally implements only the published reader requested in the build brief.
