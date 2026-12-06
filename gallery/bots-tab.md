# Gallery update: add the Bots tab

For the gallery folder (`projects/gallery`). Claude Code: this is a new phase. Follow it exactly.
Rules in `CLAUDE.md` still apply (one phase, build before commit, commit and push, no questions).

## Phase 8: Bots tab
Goal: the gallery has a third category, `bots`, for Telegram bots.

- [ ] Add `/bots` as a new route. It shows only projects with `category: "bots"`. Empty state: "Coming soon".
- [ ] Add "Bots" to the filter bar (All, Websites, Animations, Bots). The link goes to `/bots`.
- [ ] On the home page `/`, add a third section "Bots" with the same layout as the others and a "View all" link to `/bots`.
- [ ] Bot cards use the same video preview. Use a taller card for bots: `aspect-ratio: 4 / 5` and `object-fit: cover`, because the previews are phone screen recordings. Website and animation cards stay as they are.
- [ ] The overlay button for bots says "Open bot on Telegram" and has a small inline SVG paper-plane icon. The type line under the title still shows the project `type` (for example "Shop Bot"). For other categories the button text stays "Visit live site".
- [ ] For bots, `liveUrl` is a Telegram link that starts with `https://t.me/`. It opens in a new tab with `rel="noopener noreferrer"`.
- [ ] Fallback block (no video): for bots show the title and a small chat-bubble shape drawn with CSS or SVG. It must look good in both themes.
- [ ] Add 3 sample bots to `src/data/projects.sample.js` (category `bots`, live URL `https://t.me/example`, no video). Samples still show only when `VITE_SHOW_SAMPLES=true`.
- [ ] Bot cards use the same image and video logic as the other cards. Read how the existing cards use `public/images/<id>.jpg` and the video link, and do the same for bots. The chat-bubble fallback is shown only when a bot has neither a video nor an image.
- [ ] Update the page title and meta description so they mention bots.
- [ ] Edit the existing `.claude/commands/add-project.md` in place. Do not replace it and keep every step it already has (including the image step). Only change two things: accept `bots` as a third category (argument hint: `<websites, animations or bots>`), and for `bots` check that the live URL starts with `https://t.me/`.
- [ ] Update `CLAUDE.md`: categories are now `websites`, `animations` and `bots`. Routes include `/bots`. The `liveUrl` of a bot is a `t.me` link.
- [ ] Add Phase 8 to `PLAN.md` and `PROGRESS.md`, check it when done.
- [ ] Update `README.md`: how to add a bot.
- [ ] Check at 360px, 768px, 1280px in both themes. Run `npm run build`, commit with `phase 8: bots tab`, push.