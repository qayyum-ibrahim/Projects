# Start here (for you, not for Claude Code)

## What is in this folder
- Trackers: `SITES.md` (13 websites), `BOTS.md` (10 Telegram bots), `APPS.md` (10 app design showcases).
- Briefs: `BRIEFS.md`, `BOT-BRIEFS.md`, `APP-BRIEFS.md`. Templates: `_template/`, `_template-bot/`, `_template-app/`.
- `gallery/`: the gallery site (tabs: Websites, Apps, Bots, Animations).
- `scripts/`: `screenshot.mjs` (gallery card images) and `check-site.mjs` (checks used by the reviewers).

## One-time setup
- GitHub CLI logged in: `gh auth status`.
- Vercel CLI logged in as `qayyumworks`: `vercel whoami`. If not, run `vercel login`.
- In this folder, `npm install` once (Playwright for screenshots).

## The one command
Start `claude` in `projects` and type one of:
- `/build site <slug>`: for example `/build site business`
- `/build app <slug>`: for example `/build app savings`
- `/build bot <slug>`: for example `/build bot shop`
- `/build <kind> all`: every unfinished row of that tracker, one after another.

It does all of this by itself: creates the folder from the template and brief, creates the private GitHub repo, creates and links the Vercel project, builds every phase (an Opus builder writes it, a Sonnet reviewer checks it with screenshots, the builder fixes what the reviewer finds), commits and pushes, checks the live site, takes the full-page screenshot, adds the card to the gallery, marks the tracker done and pushes the gallery.

If it stops (a blocker, a closed session, a limit), type the same command again. It picks up where it stopped.
On a finished project, the same command takes a new card screenshot (use this after you add real photos).

## What only you can do
- **Site photos.** Each site's `IMAGE-PROMPTS.md` has the prompts. Save the images with the exact file names in `site-<slug>/public/images/`, commit and push in that folder, then run `/build site <slug>` again to refresh the gallery card. Sites look fine without photos (styled placeholders).
- **Bots.** `/build bot <slug>` builds and tests the bot, then stops with your steps: make the tokens in @BotFather (never paste a token into Claude Code), create the service on Render or Railway with the env variables, set up BotFather from `docs/BOTFATHER.md`, test with `docs/TEST-CHECKLIST.md`. Then run `/build bot <slug> https://t.me/<bot_username>` to add it to the gallery. The card is a drawn chat screen, so no screen recording is needed.
- **Vercel and GitHub.** If the Vercel GitHub app cannot see a new repo, `/build` deploys with the CLI instead and tells you. You can connect GitHub in the Vercel dashboard later, so pushes deploy by themselves.

## Notes
- Every demo is a fictional brand with fake data, and says so in its footer (bots: in `/start`; apps: "Design concept").
- `/next-phase` still works inside a project folder as a manual fallback.
- macOS 12 cannot download new Playwright browsers. The scripts use your installed Chrome.
