# Steven A. Malnegro - Developer Portfolio

A React + TypeScript + Vite + Tailwind CSS portfolio for Steven A. Malnegro, a web app, mobile app, and desktop app developer based in the Philippines. The original scroll-controlled portrait sequence stays fixed behind the entire portfolio. Selected work, About, development services, Skills, Experience, Education, and Contact scroll over fully transparent sections while the background advances with total page scroll progress. No database or animation library is required.

The design uses neutral black (`#111111`), soft white (`#F2F2F2`), and restrained blue accents (`#577CFF`), self-hosted Space Grotesk headings and Inter body text. Fonts ship with the build and do not require requests to Google Fonts.

## Responsive design

The desktop layout uses an editorial type scale, a two-column project grid with a featured website row, readable text columns, and consistent section spacing. Selected work features Bukidnon Explore, ATELIER., and Water District Connect, with locally stored website screenshots, detail dialogs, and direct live links. All portfolio sections remain transparent so the fixed portrait stays visible.

On screens below 768px, the same navigation moves to a bottom bar with safe-area spacing and touch targets above 44px. The current section is marked with `aria-current`. Projects and content become a single column, footer padding keeps the final content clear of the navigation, and project dialogs retain native focus management and keyboard dismissal. Reduced-motion behavior is preserved.

## Customize portfolio content

- **Personal copy and sections:** edit `src/App.tsx`. The supplied education and experience are included without invented dates, metrics, or testimonials.
- **Technology logos:** the 18 skills use local SVG brand marks in `public/skills/`, rendered by `src/components/SkillLogo.tsx`. Hover, keyboard focus, or tap an icon to reveal its name; accessible names are present for screen readers. Compact logos also identify project stacks. When adding a skill, add its SVG and filename mapping to `SkillLogo.tsx`. Sources and licenses are included in `public/skills/ATTRIBUTION.md`; there are no runtime icon-CDN requests.
- **Skills and projects:** edit `src/portfolio.ts`. The three entries contain website titles, descriptions, preview paths, and live links. Optional `sourceUrl` values show source links inside the detail dialog.
- **Project artwork:** `src/components/ProjectPreview.tsx` renders locally stored screenshots in `public/projects/`. Run `node scripts/capture-projects.mjs` to refresh them from public pages. Previews open an accessible native dialog with Escape-to-close and focus restoration. ATELIER. is an e-commerce portfolio demo; its live product API currently reports an error. Its preview crops to the storefront header and hero.
- **Contact:** the email address and primary email buttons open Gmail compose in a new tab, with `malnegrosteven01@gmail.com` already in the recipient field. Visitors may need to sign in to Gmail. A separate "Use your email app instead" link uses `mailto:` for visitors with a configured email client. Mobile touch tests verify that tapping the address opens the expected compose URL; tests stub Gmail instead of accessing an account. WhatsApp uses `https://wa.me/639273465701`.
- **Colors, layout, typography:** edit `src/style.css`. The animation framing and source imagery are preserved. Section backgrounds and blur are removed; a single subtle page overlay and text shadows improve contrast while leaving the portrait visible. Decorative stars and redundant slogans are removed.
- **Animation:** the component now accepts optional `children` for hero content. The portfolio uses `scrollScope="page"`: frame 1 appears at the top of the document and frame 118 at the bottom. All content, including the footer, supplies the scroll range; there is no extra empty hero runway. The introduction scrolls naturally with the details. The fixed background remains visible from beginning to end. The reusable `scrollScope="section"` mode is also available, with a default scroll length of 500 viewport heights.

Vercel configuration is included; no account deployment has been made.

## 1. Image sequence

The supplied **118 JPEGs**, all **1920 × 1080**, are already copied without modification into:

```text
public/sequence/ezgif-frame-001.jpg
public/sequence/ezgif-frame-002.jpg
...
public/sequence/ezgif-frame-118.jpg
```

The originals at the project root have been retained. The website uses the files inside `public/sequence/`, not the root copies. All 118 copies were verified against the originals using SHA-256.

To replace the sequence, put only the desired sequence images in `public/sequence/` and restart the dev server or rebuild. `scripts/frames.mjs` reads actual JPG/JPEG/PNG/WebP/AVIF files, sorts names numerically, and generates `src/frames.json`. It preserves names, extensions, zero padding, and any numbering gaps; the count comes from those real files. Do not manually edit the generated manifest. Avoid mixing unrelated images into this directory.

If changing the first filename or sequence directory, update the first-image preload URL in `index.html` too. If changing the directory, update `framePath` in `src/App.tsx` and the scanner directory in `scripts/frames.mjs`.

## 2. Run and build

Use Node.js **22.12+** (Node 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

Open the Local URL Vite prints, normally `http://localhost:5173`.

```sh
npm run build
npm run preview
```

The production build is in `dist/`; preview normally runs at `http://localhost:4173`. `npm run build` regenerates the frame manifest, checks TypeScript, and builds the static application. Tailwind uses its Vite plugin and the CSS import in `src/style.css`; no separate Tailwind configuration is needed.

## 3. Adjust animation settings

Edit the component props in `src/App.tsx`. `src/components/ScrollSequence.tsx` is reusable; indexes passed to callbacks are **zero-based**.

| Prop | Default | Purpose |
| --- | --- | --- |
| `framePath` | Required | Index-to-URL callback, or string template containing `{frame}`. |
| `frameCount` | Required | Actual number of frames; the app uses the generated manifest length. |
| `startNumber` | `1` | First file number when using a string template. |
| `padding` | `3` | Filename number padding for string templates. |
| `scrollLength` | `500` | Section mode only: scroll travel in `svh`, in addition to the sticky viewport. Ignored in page mode. |
| `scrollScope` | `"section"` | `"page"` fixes the canvas behind the entire document and maps total page scroll to the sequence. `"section"` uses a standalone sticky section. |
| `smoothing` | `0.24` | Fraction of remaining frame distance covered per 60 Hz animation frame. Higher values respond faster; `1` disables interpolation. Timing adjusts to refresh rate. |
| `framing` | `{ x: 0.5, y: 0.22 }` | Desktop cover alignment, from `0` (left/top) to `1` (right/bottom). |
| `mobileFraming` | `{ x: 0.52, y: 0.15 }` | Portrait-focused mobile alignment. |
| `mobileBreakpoint` | `768` | Viewport width below which mobile framing applies, in CSS pixels. |
| `dprCap` | `2` | Maximum canvas device-pixel ratio. |
| `preloadRadius` | `5` | Nearby frames on each side to prioritize and decode; clamped to 1–12. |
| `loadConcurrency` | `4` | Maximum concurrent frame fetches, clamped to 1–8. The immediate HTML poster loads separately. |
| `reducedMotionFrame` | `0` | Zero-based static frame for visitors requesting reduced motion. |

For a regular filename pattern, you can use:

```tsx
<ScrollSequence
  framePath="/sequence/ezgif-frame-{frame}.jpg"
  frameCount={118}
  startNumber={1}
  padding={3}
  scrollLength={500}
  smoothing={0.24}
  framing={{ x: 0.5, y: 0.22 }}
  mobileFraming={{ x: 0.52, y: 0.15 }}
/>
```

The manifest callback used by the app is preferable when file numbers have gaps or extensions vary. When changing the mobile breakpoint, also update the initial poster's CSS media breakpoint in `src/style.css` for correct framing before JavaScript starts; runtime framing uses the prop automatically.

The canvas scales proportionally to cover the viewport. Portrait screens necessarily crop the landscape originals. Horizontal alignment keeps the face in view; no filters, recoloring, retouching, or image recompression are applied. The supplied JPEGs already contain compression artifacts, most noticeable in the close-up; the implementation preserves their original quality.

### Loading and rendering

- The browser preloads the original first image directly from HTML, and an image poster remains visible until a decoded canvas frame is ready.
- Native scrolling determines progress between the top and bottom of the page (or the section in section mode). It runs forward and backward, with exact first/last endpoints and the final image remaining visible at the bottom.
- A passive scroll listener updates refs. `requestAnimationFrame` smooths the frame position without React state updates per scroll. The callback stops when settled and wakes on scroll, resize, or image availability.
- Nearby frames receive priority. The remaining compressed files download progressively with limited concurrency. Only two images decode simultaneously, and a 28-image LRU bounds the decoded frame cache instead of retaining all full-resolution decoded frames. Compressed blobs remain available for reverse scrolling without another network download.
- A pending or failed target leaves the last rendered image untouched. If the very first frame fails, a successfully loaded neighbor supplies the initial canvas image. Failed frames are skipped with a console warning; a later available frame resumes rendering. If every source is unavailable, no replacement artwork is fabricated.
- Canvas resize redraws the retained image synchronously, caps pixel density, and adjusts cover framing. Event listeners, ResizeObserver, fetches, object URLs, and animation callbacks are cleaned up.
- `prefers-reduced-motion` loads only the static frame. Portfolio details remain accessible through native scrolling; standalone section mode removes its extra scroll runway. Changes to the preference are handled live. A failed static image falls forward through the real sequence until an image succeeds.

## 4. Deploy to Vercel

1. Push this project to a Git repository, including `public/sequence/`, `src/frames.json`, and `package-lock.json`. Exclude `node_modules/`, `dist/`, and test outputs via the included `.gitignore`. The root-level original JPEG copies are optional; `public/sequence/` is required.
2. Import the repository into Vercel and select this folder as the root directory.
3. Use **Vite**, Node.js **24.x**, install command `npm ci`, build command `npm run build`, and output directory `dist`. The included `vercel.json` supplies the framework, install/build commands, output directory, and frame cache policy.
4. Deploy. No environment variables or database are required.

Alternatively, from the project folder, run `npx vercel` and follow its prompts; use `npx vercel --prod` for production. Authentication is handled by the Vercel CLI. This deliverable is prepared for Vercel; it has not been deployed to an account.

The sequence cache is intentionally revalidated after one hour so replacing an image under an existing filename does not leave visitors with a year-long immutable cache. Version the directory or filenames when you want longer immutable caching.

References: [Vite deployment](https://vite.dev/guide/static-deploy.html), [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build), [Tailwind with Vite](https://tailwindcss.com/docs/installation/using-vite).

## Verification

```sh
npm test
```

This builds production output and runs the Playwright suite against the production preview. The test configuration uses installed Google Chrome. On a machine without Chrome, install it with `npx playwright install chrome`, or change `channel: 'chrome'` in `playwright.config.ts` to use an installed browser. Browser tooling is development-only and is absent from the website bundle.

The suite checks:

- Exact first, midpoint, and last frames; forward and reverse scrolling; final-frame hold; no autoplay; portfolio title rendering.
- Mobile 390 × 844 at DPR 3, capped to DPR 2; rotation to 844 × 390; no horizontal overflow.
- Delayed frame responses, a missing middle image, retained canvas visibility, and a maximum of four concurrent frame fetches.
- A missing first image recovering to a real neighboring frame.
- Reduced-motion static rendering, no long hero scroll runway or background sequence preload, and live preference changes.
- A fixed full-viewport canvas across About, Work, and Contact on desktop/mobile, continuing frame progression between sections and reversing when returning up the page.
- All 17 local logo images loading successfully, keyboard/mobile name tooltips, and touch-target sizes.
- Desktop/mobile anchor navigation; project dialogs, Escape-to-close, and restored focus; correct email/WhatsApp destinations; no page overflow at 320, 390, and 768 pixels.

Screenshots are saved under the ignored `test-results/` directory. Desktop and mobile screenshots were visually inspected. Mobile checks use Chrome emulation; physical iOS/Android devices, Safari, Firefox, and an actual Vercel deployment have not been verified. Network delay and HTTP failures are simulated, not measurements of a real mobile connection.

## Mobile app projects

Audivelle and CheckMate appear after the three websites. App entries have no live or download links until public release URLs are supplied. Audivelle uses the home-screen design reference from its Flutter project (`design_references/home_screen.png`); CheckMate shows a representative board against the AI, rendered in `ChessPreview.tsx` using the original app piece assets. This is a static board preview rather than a captured app session. Feature descriptions come from the local source projects. Firebase and Room appear as text badges alongside the technology logos, including Kotlin. Edit their `features`, `preview`, and link fields in `src/portfolio.ts` to update the cards.

## Portfolio layout refinement

The section order is Hero, Selected work, About and services, Skills, Experience, and Contact. The animated portrait remains visible; a content-state overlay darkens it behind the reading sections. Space Grotesk and Inter remain the heading/body fonts, with 16px mobile and 17px desktop body copy. Blue is reserved for actions and navigation. Project cards use consistent website crops, mobile-specific website screenshots, matching app frames, visible technology names, and actions after the stack. Website detail dialogs show the complete preview. Skills show permanent labels, and mobile navigation retains touch targets of at least 44px in a slimmer bar. `scripts/capture-mobile-websites.mjs` refreshes mobile website previews.
