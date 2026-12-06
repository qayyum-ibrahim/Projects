# Build plan (same for every app showcase)

Rules are in `CLAUDE.md`. Content and design are in `BRIEF.md` (Name, Device, Pitch, Mood, Colors, Fonts, Screens, Flows, Highlights). State is in `PROGRESS.md`.
Each phase ends with: `npm run build` passes, `PROGRESS.md` updated, commit, push.

How to split the Screens list in `BRIEF.md`:
- The first half of the numbered screens (round up) is Phase 2. The rest is Phase 3.
- Write the split under Decisions in `PROGRESS.md` in Phase 1.

---

## Phase 1: Scaffold, design system and frames
Goal: the page shell and an empty device frame are live.
- [ ] Check `git remote -v` shows `origin`. If not, this is a hard blocker.
- [ ] Create the Vite + React (JavaScript) app in the current folder (non-interactive: create it in `tmp-app` and move the files in). Do not overwrite `CLAUDE.md`, `PLAN.md`, `PROGRESS.md`, `BRIEF.md` or `.claude/`.
- [ ] Install the `@fontsource/*` packages from the brief. Remove the Vite demo content.
- [ ] Add `.gitignore` (`node_modules`, `dist`, `.env*`), the favicon, meta description and Open Graph tags.
- [ ] Add the credit and ownership items from `CLAUDE.md`.
- [ ] Create `src/styles/tokens.css` (page tokens and the app's screen tokens: colors, fonts, spacing, radius, shadow) and `src/styles/base.css`.
- [ ] Build `DeviceFrame` (phone or desktop, from the brief) with correct scaling at 360px, 768px and 1280px, and the shared screen parts the brief clearly needs (status bar, tab bar or sidebar, header, button, list row, card).
- [ ] Build the page sections from "Page structure" in `CLAUDE.md` with real headings and copy from the brief, and empty frames where screens will go.
- [ ] Write the Phase 2 / Phase 3 screen split under Decisions.
- [ ] Build, commit, push.

## Phase 2: Screens, first half
Goal: the first half of the screens are finished and placed.
- [ ] Draw the Phase 2 screens from the split, each in its own file, with believable data in `src/data/`.
- [ ] Place them in the hero, their flow sections and the "All screens" grid.
- [ ] Build, commit, push.

## Phase 3: Screens, second half
Goal: every screen in the brief is drawn and placed.
- [ ] Draw the Phase 3 screens and place them the same way.
- [ ] Check the flows read in the right order and every caption matches its screens.
- [ ] Build, commit, push.

## Phase 4: Polish and hand-off
Goal: it feels like a top studio's case study.
- [ ] Check the page at 360px, 768px, 1280px and 1920px. Fix overflow, cramped text and scaling problems.
- [ ] Check every screen for consistency: same spacing scale, same component styles, aligned edges, no clipped text, no lorem ipsum.
- [ ] Add the entrance animations; check `prefers-reduced-motion`.
- [ ] Check headings, `aria-label` on frames, contrast, title and meta tags, the footer lines, `LICENSE`.
- [ ] Run `npm run build`, start `npx vite preview` in the background, check there are no console errors, then stop it.
- [ ] Write `README.md`: what the concept is, how to run, where each screen lives.
- [ ] Mark "App complete" in `PROGRESS.md`.
- [ ] Build, commit, push.
