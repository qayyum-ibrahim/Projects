# App design showcase: project rules

Read this file first in every session. Then read `BRIEF.md` (what this app is) and `PROGRESS.md` (where we stopped).

## What this is
One of 10 app design concepts for the owner's portfolio. It appears in the owner's gallery under Apps, with a link to this page.
- It is NOT a working app. It is one scrolling web page that shows the app's screens, drawn with HTML and CSS inside device frames, grouped into user flows with short captions.
- A client who scrolls the page must understand what the app does, who it is for and how it works, without a call.
- The screens must look like real, polished, high-end product design: believable data, tight spacing, clear hierarchy, consistent components.
- Nothing on the screens is interactive except light hover effects. No routing inside the screens, no forms that submit, no network calls.

## Source of truth
- `BRIEF.md` decides the name, device, pitch, mood, colors, fonts, screens, flows and highlights.
- Draw every screen listed under Screens, in that order. Do not add screens that are not in the brief.
- If the brief is silent on a detail, choose believable fictional content that fits. Record it in `PROGRESS.md` under Decisions.
- Never use real brand names, real logos, real people or real phone numbers. Use `.example` email domains and fictional phone numbers in the brief's country format: US `+1 555 0100`, UK `+44 20 7946 0000`, Nigeria `+234 800 000 0000`, other countries the country code with zeros. Avatars are initials or SVG shapes. Maps are SVG.
- Footer line: "Design concept. Not a live product."

## Credit and ownership
- Footer, bottom row: `© <current year> Designed & built by Ibrahim Qayyum. All rights reserved.` Visible and readable.
- `index.html`: `<meta name="author" content="Ibrahim Qayyum">` and an HTML comment at the top: `<!-- Designed & built by Ibrahim Qayyum. All rights reserved. -->`.
- `LICENSE` at the root: "Copyright (c) <current year> Ibrahim Qayyum. All rights reserved. This code and design may not be copied, modified, redistributed or used for any purpose without written permission."
- `package.json`: `"author": "Ibrahim Qayyum"`, `"license": "UNLICENSED"`, `"private": true`.

## Stack (do not change it)
- Vite + React. Plain JavaScript. Plain CSS with CSS variables. No router (one page). No UI library. No Tailwind.
- Allowed packages: `react`, `react-dom`, the `@fontsource/*` packages named in `BRIEF.md`, and what `npm create vite@latest` (React, JavaScript) installs. Nothing else. If you think you need another package, write it under Blockers in `PROGRESS.md` and stop.
- No images at all. Everything is HTML, CSS and inline SVG. Never invent or hotlink an image URL.
- Hosting: Vercel.

## Page structure (one page)
1. Hero: app name, pitch, 3 key screens in device frames arranged with depth (overlap, slight rotation or offset).
2. "The problem" and "The idea": two short blocks, written from the Pitch in `BRIEF.md` (problem from its first part, idea from its second). Note the wording under Decisions.
3. One section per flow from the brief: flow name, caption, its screens in order in device frames, each with a numbered label and one short line under it. On mobile the screens of a flow scroll sideways (scroll-snap); on desktop they sit in a row or grid.
4. Highlights: the feature list from the brief, with small SVG icons.
5. "All screens": every screen in a compact grid.
6. Footer with the concept line and the credit line.
The page around the screens uses a neutral presentation style that suits the app's palette. The screens themselves use the app's own colors and fonts.

## Device frames
- Phone: a 390x844 screen inside a frame with rounded corners, a status bar (9:41, signal, battery) and a home indicator. Desktop: a 1440x900 screen inside a simple browser frame (three dots, address bar with a fictional `.example` URL).
- Desktop frames on viewports under 768px: show them at a scale of 0.5 or more inside a sideways scroll row (scroll-snap), so the text stays readable.
- Build each screen at its real size, then scale the whole frame with CSS (`transform: scale` inside a wrapper sized to the scaled box, or container units), so text and layout keep their real proportions. No layout shift.
- One `DeviceFrame` component, one file per screen in `src/screens/`, shared screen parts (tab bar, list row, card, button, chart) in `src/screens/ui/`.

## Design quality bar
- Follow Mood, Colors and Fonts in `BRIEF.md` closely. This app must not look like the owner's other apps.
- Real UI detail: tab bars, headers, badges, empty and success states where the brief lists them, charts drawn with SVG, money in the brief's currency (₦, $, £, €, CHF) with thousand separators.
- Text inside screens is real text (not images), at real sizes (body 15 to 17px at screen scale).
- The presentation page is responsive: check 360px, 768px, 1280px and 1920px. Nothing overflows the viewport sideways except the intended scroll rows.
- Small entrance animations as sections enter the view. Respect `prefers-reduced-motion`.
- Accessibility: one `h1`, real headings per section, each device frame has `role="img"` and an `aria-label` that describes the screen. Good contrast on the page text.
- SEO basics: `<title>`, meta description, Open Graph title and description (no `og:image`), inline SVG favicon in the app's accent color.

## How to work (anti-mistake rules)
1. Work on ONE phase at a time. The phases are in `PLAN.md`. The state is in `PROGRESS.md`.
2. Do only what the current phase says. Do not add features that are not in the brief.
3. Before every commit run `npm run build`. If it fails, fix it. Never push a broken build.
4. Update `PROGRESS.md` in the same commit.
5. Do not ask the owner questions. Take the most reasonable choice and write it under Decisions. Stop only for a hard blocker; write it under Blockers with exactly what the owner must do.
6. Keep replies short. Do not print whole files back.
7. Every push to `main` goes live on Vercel.

## Git
- Branch `main`. One commit per phase. Message: `phase N: short title`. Then `git push origin main`.
- No force push. No history rewrite. Never commit `.env*`, `node_modules` or `dist`.

## Commands
- `/next-phase` runs the next unfinished phase (manual fallback; the owner normally runs `/build app <slug>` in the projects folder).
