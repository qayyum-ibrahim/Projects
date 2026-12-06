# Progress log

Claude Code: read this at the start of every session. Update it at the end of every phase.

## Current status
- Last completed phase: Phase 9
- Next phase: none. **Gallery complete.**
- Live URL: (owner fills in after the first Vercel deploy)

## Phase checklist
- [x] Phase 1: Scaffold and first deploy
- [x] Phase 2: Theme and header
- [x] Phase 3: Data and filter bar
- [x] Phase 4: Project card
- [x] Phase 5: Pages and grid
- [x] Phase 6: Polish
- [x] Phase 7: Docs and final check
- [x] Phase 8: Bots tab
- [x] Phase 9: Apps tab

## Decisions
(Write each choice you made without asking. One line each, with the phase number.)
- P1: Scaffolded with `npm create vite@latest` (react template) in a temp folder and copied files in, so project docs were not touched.
- P1: Kept the Vite scaffold's oxlint setup and default favicon (favicon is replaced in Phase 6). Skipped the scaffold README (Phase 7 writes one).
- P1: Page title set to "Qayyum · Work".
- P1: Included the owner's pending `/continue` → `/next-phase` command rename in the Phase 1 commit.
- P2: Dark theme is the CSS default (`:root`) so the page is dark if the inline script cannot run.
- P2: localStorage key is `theme`; values `dark` or `light`. Any other stored value falls back to the device setting.
- P2: Components live in `src/components/` with a CSS file next to each. Header logo links to `/`.
- P2: Theme color transitions are turned off under `prefers-reduced-motion`.
- P3: `getProjects(category)` lives in `src/data/getProjects.js`; no argument returns all. Real entries come first, then samples.
- P3: Samples also require `import.meta.env.DEV`, so they never ship even if `.env.local` exists during a local `npm run build` (verified: not in bundle).
- P3: Sample set skips "personal" (12 of 13 website types) plus 3 animations; all use `https://example.com`.
- P3: FilterBar is a pill row rendered in `App.jsx` under the header; active pill is filled with `--text`. "All" uses `end` so it is only active on `/`.
- P4: Card is a 16:10 tile. Fallback block is a gradient whose hue comes from the project `id` (dark and light variants); it also sits under the video while it loads.
- P4: Video `src` is set only after the card is within 200px of the screen; it plays when near and pauses when it leaves. A video or poster error falls back to the block.
- P4: Overlay uses a blurred `--bg` scrim so it follows the theme. Title is an `h3`; the link has an aria-label that says it opens a new tab.
- P4: Touch: the link has `pointer-events: none` until the first tap opens the overlay; a `pointerdown` outside the card closes it. Added `src/hooks/useMediaQuery.js`.
- P5: Grid breakpoints: 2 columns from 640px, 3 from 1024px. Grid is a `ul` of cards.
- P5: Home shows up to 6 cards per category (`PREVIEW_COUNT` in `Home.jsx`). "View all" link is hidden when a category is empty.
- P5: `/websites` and `/animations` share `src/pages/CategoryPage.jsx`. Empty state ("Coming soon") lives in `ProjectGrid`.
- P5: Home has a visually hidden `h1` ("Work"); sections use `h2`. Page styles are in `src/pages/pages.css` (includes `.visually-hidden`).
- P6: Card titles take a `headingLevel` prop (via `ProjectGrid`): `h2` on category pages, `h3` on home, so no heading level is skipped.
- P6: Favicon is a simple "Q" monogram SVG (dark tile). Meta description and OG/Twitter title + description added; no OG image yet.
- P6: Card fade-in is a CSS keyframe on grid items, staggered 50ms each (capped at 8), off under reduced motion.
- P6: Layout and theme contrast reviewed in code at 360/768/1280/1920 (content capped at 1280px and centered); no layout changes were needed. No browser screenshots were taken.
- P7: README covers local run, project fields, Cloudinary links (with optional `q_auto,f_auto` and `.jpg` poster tip), removing samples, and Vercel deploys.
- P7: Final check done with `npm run build` + `vite preview` and HTTP requests, not a browser. Client-side rendering was checked through the built bundle.
- Change (owner request): videos replaced by a full-page screenshot (`imageUrl`) that scrolls down and back up inside the card at 80px/s (`SCROLL_SPEED` in `ProjectCard.jsx`), resting at each end. `videoUrl`/`posterUrl` removed; the 4 old video links were dropped from `projects.js`, so those cards show the colored block until images are added.
- Change (owner request): images are local, not URLs. Card loads `/images/<id>.jpg`; missing file falls back to the colored block. `npm run images` (`scripts/compress-images.mjs`) uses macOS `sips` (no new package): max 1440px wide, JPEG quality 70, original deleted, finished files listed in `public/images/.compressed` and skipped after that.
- P8: The brief says "video preview", but the gallery now uses full-page images, so bot cards use the same scrolling image (`/images/<id>.jpg`) at width 100% and pinned to the top (no `object-fit`, it would stop the scroll). Only the card is taller (4 / 5).
- P8: Chat-bubble fallback is an inline SVG above the title, colored from the card hue (light and dark variants). It sits under the image and shows only when there is no image.
- P8: Overlay button is `inline-flex` for all cards so the bot icon lines up; aria-label for bots says "Open <title> on Telegram".
- P8: Page title is now "Qayyum · Websites, Animations & Bots" (also og:title). Meta and og descriptions mention Telegram bots.
- P8: Sample bots: Corner Shop Bot, BookMe Bot, HelpDesk Bot, all `https://t.me/example`.
- P8: Widths 360/768/1280 and both themes checked in code (grid unchanged; the bot fallback uses the same hue tokens as the other blocks). No browser screenshots taken.
- P9: Apps reuse the website card as-is (16:10, plain title fallback); only the button changes to "View design" (aria-label "View <title> design (opens in a new tab)").
- P9: Home order is Websites, Apps, Animations, Bots (Apps placed after Websites as the brief says); filter bar order is All, Websites, Apps, Bots, Animations as the brief says.
- P9: Filter bar no longer wraps: one line, `overflow-x: auto` with a hidden scrollbar; on phones the scroller runs to the screen edge. Fits on one line from 768px up.
- P9: Sample apps: Stride (Fitness App), Kobo Wallet (Banking App), Chowtime (Food Delivery App), all `https://example.com`.
- P9: Page title is now "Qayyum · Websites, Apps, Animations & Bots"; descriptions say "websites, app designs, animations and Telegram bots".
- P9: Checked in a real browser (Playwright) on a samples build: `/`, `/apps`, `/websites`, `/bots` at 360/768/1280, both themes, no console errors, no sideways overflow, overlay tap/hover shows "View design". Samples need a dev-mode build (`NODE_ENV=development vite build --mode development`) because `getProjects` also checks `import.meta.env.DEV`.

## Blockers
(Write anything that stopped you. Say exactly what the owner must do.)

## TODO (owner)
- OG image: add a 1200×630 image to `public/` and an `og:image` tag in `index.html` (absolute URL, needs the live domain).

## Notes for next session
(Short. Only what the next session needs to know.)
- Final check (P7): `/`, `/websites`, `/animations`, unknown route and `/favicon.svg` all return 200 from the preview server (SPA fallback works). Bundle has UniVibe, no sample entries, the "Coming soon" and not-found text, and `noopener noreferrer` links.
- Git repo root is the parent `projects` folder; the app lives in `gallery/`. In Vercel, set Root Directory to `gallery`.
- Pages are done in `src/pages/`. Router is in `src/App.jsx`, `BrowserRouter` in `src/main.jsx`.
- `App.jsx` renders `<Header />`, `<FilterBar />`, then `<main>` with the routes.
- Use `getProjects('websites' | 'animations')` from `src/data/getProjects.js` in cards/pages. Entries have no `videoUrl` yet, so the fallback block will show.
- `ProjectGrid` renders `ProjectCard`s and passes `headingLevel` to the card title.
- Theme variables: `--bg`, `--surface`, `--text`, `--text-muted`, `--border`, `--accent` (in `src/styles/theme.css`).
