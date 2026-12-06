# Gallery update: add the Apps tab

For the gallery folder (`projects/gallery`). This is a new phase. Rules in `CLAUDE.md` still apply (one phase, build before commit, no questions).

## Phase 9: Apps tab
Goal: the gallery has a fourth category, `apps`, for app design showcases. An app's `liveUrl` is its showcase page: one long page that shows the app's screens in device frames. Its card works like a website card (full-page screenshot that scrolls).

- [ ] Add `/apps` as a new route. It shows only projects with `category: "apps"`. Empty state: "Coming soon". It must work on direct open and on refresh.
- [ ] Add "Apps" to the filter bar: All, Websites, Apps, Bots, Animations. Check it still fits on one line or scrolls cleanly at 360px.
- [ ] On the home page `/`, add an "Apps" section with the same layout as the others and a "View all" link to `/apps`, placed after Websites.
- [ ] App cards use the same card, image, scroll and fallback logic as website cards, with the same aspect ratio.
- [ ] The overlay button for apps says "View design" (websites keep "Visit live site", bots keep "Open bot on Telegram"). It opens in a new tab with `rel="noopener noreferrer"`.
- [ ] Add 3 sample apps to `src/data/projects.sample.js` (category `apps`, live URL `https://example.com`). Samples still show only when `VITE_SHOW_SAMPLES=true`.
- [ ] Update the page title and meta description so they mention apps.
- [ ] Edit `.claude/commands/add-project.md` in place, keeping every step: accept `apps` as a category (argument hint: `<websites, apps, bots or animations>`); for `apps` the live URL starts with `http`.
- [ ] Update `CLAUDE.md`: categories now include `apps`; routes include `/apps`; the filter bar order; the "View design" button.
- [ ] Add Phase 9 to `PLAN.md` and `PROGRESS.md`, check it when done.
- [ ] Update `README.md`: how to add an app.
- [ ] Check at 360px, 768px and 1280px in both themes. Run `npm run build`.
