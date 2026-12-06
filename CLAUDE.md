# Projects folder: master rules

This folder holds the owner's portfolio work.
- `gallery/` is the gallery site. It is part of this repo (the `projects` repo). Change it only through `/build` (adding entries and card images) or when the owner asks.
- `site-<slug>/` are the 13 demo websites, `bot-<slug>/` the 10 demo Telegram bots, `app-<slug>/` the 10 app design showcases. Each one is its own private GitHub repo. Sites and apps each have their own Vercel project.
- Trackers: `SITES.md`, `BOTS.md`, `APPS.md`. Briefs: `BRIEFS.md`, `BOT-BRIEFS.md`, `APP-BRIEFS.md`. Templates: `_template/`, `_template-bot/`, `_template-app/`.
- Gallery cards use a full-page screenshot: `gallery/public/images/<gallery id>.jpg`, made by `scripts/screenshot.mjs` and compressed with `npm run images` inside `gallery/`.
- `scripts/screenshot.mjs` (card image) and `scripts/check-site.mjs` (QA: status, console errors, overflow, screenshots) use Playwright with the installed Chrome (`scripts/browser.mjs`). macOS 12 cannot download new Playwright browsers.

- `hattie-portfolio/` is a second portfolio (own private repo and Vercel project) fronted by Hattie Blake, the studio's AI-generated brand character. It shows the same projects as the gallery; `/build` adds each new one there too. Its disclosure lines ("Hattie Blake is our studio's AI-generated character") must stay plainly visible. Never remove, hide or shrink them.

## Accounts
- GitHub: `qayyum-ibrahim` (`gh`).
- Vercel: `qayyumworks`. New sites and apps go to this account. The first 7 sites stay where they are.

## The one command
`/build <site|bot|app> <slug|all> [bot link]` does everything for one project: folder from the template and brief, GitHub repo, Vercel project, every phase (Opus builder + Sonnet reviewer per phase), live check, card screenshot, gallery entry, tracker update, commits and pushes. Run it again to resume after a stop, or on a finished project to refresh its card image. One project at a time.

## Rules
1. Projects are created only with `/build`. Do not create them by hand.
2. Never edit `_template*/` or the briefs files unless the owner asks.
3. Work inside a `site-`, `bot-` or `app-` folder only through `/build` subagents, one folder per subagent.
4. Do not ask the owner questions. Take the most reasonable choice. Stop only for a hard blocker and say exactly what the owner must do.
5. Keep replies short.
6. Never write, print or store a bot token, key or password.
7. All brands, people and data in the demos are fictional, and each demo says so in its footer or `/start`.
