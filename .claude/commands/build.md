---
description: Build a site, bot or app from its brief, check it, deploy it, mark it done and add it to the gallery (resumes where it stopped)
argument-hint: <site|bot|app> <slug|all> [https://t.me/bot_username]
---

The arguments are: `$ARGUMENTS`

First word: the kind (`site`, `bot` or `app`). Second word: the slug, or `all`. Third word (bots only, optional): the bot link.

You are the coordinator. You run in `projects`. Builders and reviewers are subagents. Do not ask the owner questions. Stop only for a hard blocker and say exactly what the owner must do. Keep replies short. Finish one project before starting another.

## Kinds

| Kind | Tracker | Briefs | Template | Folder | Gallery category | Done marker in PROGRESS.md | Live line in PROGRESS.md | Check |
|------|---------|--------|----------|--------|------------------|----------------------------|--------------------------|-------|
| site | `SITES.md` | `BRIEFS.md` | `_template/` | `site-<slug>` | `websites` | "Site complete" | `- Live URL:` | `npm run build` |
| bot | `BOTS.md` | `BOT-BRIEFS.md` | `_template-bot/` | `bot-<slug>` | `bots` | "Bot complete" | `- Host URL / bot link:` | `npm test` |
| app | `APPS.md` | `APP-BRIEFS.md` | `_template-app/` | `app-<slug>` | `apps` | "App complete" | `- Live URL:` | `npm run build` |

`<F>` is the absolute path of the project folder (`/Users/qayyumibrahim/Desktop/projects/<folder>`). The gallery id is the fictional name in lowercase with dashes, `&` written as `and` (for example `saffron-and-smoke`). `<tmp>` is a fresh folder from `mktemp -d`.

## `all`
Take the tracker rows in order whose status is not `done`, and run the steps below for each, one at a time. A bot that is built but has no link yet: save its owner steps (Step 4), skip it, go on. At the end print every saved list. Rows that are `done` but "In gallery" `no`: name them in the reply, do not re-run them.

## Step 0: Checks
1. The kind is one of the three. The slug matches a tracker row. The briefs file has a heading exactly `## <slug>`. If not, say what is wrong in one sentence and stop.
2. `gh auth status` works. If not: tell the owner to run `! gh auth login`, and stop.
3. Sites and apps: `vercel whoami` prints the Vercel account named under "Accounts" in `CLAUDE.md`. If not: tell the owner to run `! vercel login` and sign in as that account, then run this command again. Stop. Find the scope with `vercel teams list`: if there is one team, use its id; else the team whose slug starts with the account name. Use `--scope <scope>` on every `vercel` command.
4. If the row is `done` and "In gallery" is `yes`: this is a refresh. Go to Step 5.

## Step 1: Setup (when `<F>/.git` does not exist)
1. If `<F>` exists without `.git`, nothing was built yet: `rm -rf <F>`.
2. `cp -R <template> <F>`. Check with `ls -A <F>` that `.claude` was copied.
3. Copy the slug's section from the briefs file into `<F>/BRIEF.md`: the lines after `## <slug>` up to (not including) the next line that starts with `## `, word for word. Start the file with `# Brief: <Type>` (Type column of the tracker) and a blank line.
4. In `<F>/PROGRESS.md`, replace the line starting with `- Site:`, `- Bot:` or `- App:` with that label followed by `<Fictional name> (<Type>)`.
5. Sites only: if `image-prompts/<slug>.md` exists, copy it to `<F>/IMAGE-PROMPTS.md`.
6. Write `<F>/.gitignore` with `node_modules`, `dist`, `.env*`, `!.env.example`, `.vercel`, `.DS_Store`.
7. In the tracker set the row status to `in progress`.
8. `git init -b main <F>`, then in `<F>`: `git add -A && git commit -m "init: instruction files"`.

## Step 2: Repo and deploy link (only what is missing)
1. If `git -C <F> remote -v` is empty: `gh repo create <folder> --private --source=<F> --remote=origin --push`. If the name is taken on GitHub, stop and tell the owner.
2. Sites and apps, if `<F>/.vercel/project.json` does not exist:
   - In `<F>`: `vercel link --yes --project <folder> --scope <scope>`. Make sure `.vercel` is still in `.gitignore`; if `vercel link` changed `.gitignore`, commit it (`chore: ignore .vercel`) and push.
   - In `<F>`: `vercel git connect --scope <scope>` (it may already be connected by `link`). Then check: `vercel project inspect <folder> --scope <scope>` or the next push's deploy. If it is not connected (usually the Vercel GitHub app cannot see the repo), deploys go through the CLI (Step 3.6). Write this under Decisions in `PROGRESS.md` and tell the owner in the final reply.

## Step 3: Phases
1. **Resume check.** Run `git -C <F> status --porcelain`. If there are uncommitted changes, the last phase was built but not committed: find it (the last checked phase in `PROGRESS.md`, or the first unchecked one if the builder stopped mid-way), and run 3.3 to 3.6 for it before anything else. If the builder had not finished it, run 3.2 first with the same phase.
2. **Builder.** For the first unchecked phase, start an Agent with `model: "opus"`, `subagent_type: "general-purpose"`, prompt:
   > Work only inside `<F>` (cd there in every shell command). Read `CLAUDE.md`, `BRIEF.md`, `PROGRESS.md`, `PLAN.md` and `.claude/commands/next-phase.md`. Do steps 1 to 6 of next-phase.md for phase <N> only: do the work, run the check (<Check>), and update `PROGRESS.md` (check the phase box). Ignore every commit, push and deploy line in `PLAN.md`, `CLAUDE.md` and next-phase.md: the coordinator does those. Do not run `git commit`, `git push` or `vercel`. Keep `.vercel` in `.gitignore`. Never run an interactive command: to create a Vite app use `npx --yes create-vite@latest tmp-app --template react --no-interactive`, move its files into the folder without overwriting `CLAUDE.md`, `PLAN.md`, `PROGRESS.md`, `BRIEF.md`, `IMAGE-PROMPTS.md`, `.gitignore` or `.claude/`, then delete `tmp-app`. Never leave a server running. Do not ask questions. Do not touch any folder outside `<F>`. Reply in at most 8 lines: phase number and title, what you built, decisions, anything unfinished or any blocker.
   After it replies, check that phase <N> is now checked in `PROGRESS.md`. If not, and there is no blocker, send it back once with SendMessage to finish. If the builder reports a hard blocker, write it under Blockers in `PROGRESS.md`, tell the owner exactly what to do, and stop.
3. **Reviewer.** Start an Agent with `model: "sonnet"`, `subagent_type: "general-purpose"`, prompt:
   > You review phase <N> of the project in `<F>`. Do not edit any file. Read `CLAUDE.md`, `BRIEF.md`, `PLAN.md` (phase <N>) and `PROGRESS.md`. Run `git -C <F> status` and `git -C <F> diff`, and read the new untracked files.
   > Sites and apps: run `npm run build` in `<F>`. Run `lsof -ti :4317 | xargs kill 2>/dev/null`, then start `npx vite preview --port 4317 --strictPort` in the background and save its PID. Make a folder with `mktemp -d` and run `node /Users/qayyumibrahim/Desktop/projects/scripts/check-site.mjs http://localhost:4317 <that folder> <every route built so far>` (apps: add `--widths=360,768,1280,1920`). Read the JSON report (a 404 on `favicon.ico` alone is not a problem) and look at the screenshots. For sites, also test the mobile menu at 360px with a short Playwright script that imports `launch` from `/Users/qayyumibrahim/Desktop/projects/scripts/browser.mjs`: open, scroll, tap a link, open again, `Escape`. Kill the preview server when done.
   > Bots: run `npm test`. Check that no token, key or password is in any file, and that every flow of this phase has a test.
   > Check every item of phase <N> in `PLAN.md` (ignore its commit, push and deploy lines) and the matching part of `BRIEF.md`: missing pieces, wrong colors, fonts, names or data, broken layout, console errors, sideways overflow, anything that looks unfinished or cheap.
   > Reply with `PASS` on the first line, or `FIX` and a numbered list of concrete problems (file or route, what is wrong, what it should be). Only real problems. No style opinions the brief does not support.
4. If the reviewer says `FIX`, send the list to the builder with SendMessage (same agent, it keeps its context; if it is gone, start a new builder with the list) and ask it to fix every item, re-run the check, and leave the changes uncommitted. Then review again with a new reviewer. At most 2 fix rounds. After that, write what is still open under Notes in `PROGRESS.md` and go on.
5. **Commit.** In `<F>`, run the check yourself. If it fails, send the error to the builder and fix it first; never commit a broken build. Then `git add -A && git commit -m "phase <N>: <title from PLAN.md>" && git push origin main`.
6. **Deploy (sites and apps).** If git is connected, the push deploys. Otherwise run `vercel deploy --prod --yes --scope <scope>` in `<F>`.
7. Go back to 3.2 until every phase is checked and `PROGRESS.md` has the done marker.

## Step 4: Live check
**Sites and apps.**
1. Make sure nothing is unpushed (`git -C <F> status -sb`); push if needed.
2. In `<F>`: `vercel ls --environment production --scope <scope>` and take the newest deployment. Run `vercel inspect <its url> --wait --scope <scope>`. If it failed, read `vercel inspect <url> --logs --scope <scope>`, fix with a builder, commit, push and try again (once). If the framework preset is wrong (not Vite), fix it with `vercel project` settings or a `vercel.json` `"framework": "vite"` and redeploy.
3. The live URL is the shortest `*.vercel.app` alias in the inspect output with no hash in it. Write it on the live line of `PROGRESS.md` and in the tracker. Commit `docs: live url` in `<F>` and push.
4. Run `node scripts/check-site.mjs <live url> <tmp> <every route>`. Look at the screenshots at 360 and 1280. A 401 or 403 means Vercel deployment protection: tell the owner to turn off "Vercel Authentication" in the project's Settings > Deployment Protection, then run this command again. Stop.
5. If anything else fails, one fix round: a builder (opus) fixes the list, you check, commit `fix: <short>`, push, deploy, check again. If it still fails, report it and stop before the gallery.
6. Sites: compare `<F>/public/images/` with the Images list in `BRIEF.md`. Note the missing file names for the final reply (not a blocker; the site has fallbacks).

**Bots.** The bot needs things only the owner has. If no link starting with `https://t.me/` was given, stop (in `all`, save it and go on) with only:
   > `bot-<slug>` is built and tested with mocks. Your steps:
   > 1. In @BotFather create two bots (production and testing). Keep both tokens private; never paste them here.
   > 2. On an always-on host (Render or Railway) create a web service from the GitHub repo `bot-<slug>`: build `npm install`, start `npm start`, env `BOT_TOKEN` (production token), `ADMIN_IDS` (your Telegram user id), and `MONGODB_URI` if the brief needs a database.
   > 3. Set the name, about, description and commands from `bot-<slug>/docs/BOTFATHER.md`.
   > 4. Test it in Telegram with `bot-<slug>/docs/TEST-CHECKLIST.md`.
   > 5. Then run `/build bot <slug> https://t.me/<bot_username>`.
If the link was given, write it on the live line of `PROGRESS.md` and in the "Bot link" column of `BOTS.md`, commit `docs: bot link` in `<F>` and push.

## Step 5: Card image and gallery
1. **Refresh only.** Sites and apps: wait for the newest production deploy first (Step 4.2, `--wait`), so the card shows the latest push.
2. **Image.**
   - Sites and apps: `node scripts/screenshot.mjs <live url> gallery/public/images/<id>.png`.
   - Bots: if `<F>/docs/card.html` does not exist, start an Agent (`model: "sonnet"`) to write it: one self-contained HTML file (inline CSS, no external files) that draws a phone-sized chat screen (480px wide) with the conversation from `docs/DEMO-SCRIPT.md`: bot messages, user messages and inline buttons, with the bot's name and an initials avatar in the header. A generic chat design in the bot's own colors, not a copy of any real app's look. Commit it in `<F>` (`docs: gallery card`) and push. Then `node scripts/screenshot.mjs file://<F>/docs/card.html gallery/public/images/<id>.png --width=480`.
   - In `gallery/` run `npm run images` (it replaces an old `<id>.jpg`). Look at `gallery/public/images/<id>.jpg`. If a section is blank or broken, find out why and fix it before going on.
3. **Gallery entry.** In `gallery/src/data/projects.js` follow steps 1, 2, 3, 4, 5 and 7 of `gallery/.claude/commands/add-project.md`: title = fictional name, type = Type column, category from the Kinds table, the live URL, and `id` = the gallery id (the image name). If the entry exists (same live URL or id), update it. Do not run its steps 8 and 9; you commit below.
4. **Trackers.** In the tracker row set status `done`, the live URL or bot link, and "In gallery" `yes`.
5. **Commit** in `projects` (the gallery is part of this repo): `git add gallery/src/data/projects.js gallery/public/images <tracker file>`, commit `add project: <Fictional name>` (refresh: `update image: <Fictional name>`), then `git push origin main`.
6. **Hattie Blake portfolio** (`hattie-portfolio/`, its own repo): copy `gallery/public/images/<id>.jpg` to `hattie-portfolio/public/work/<id>.jpg`, and add or update the same entry (same fields) in `hattie-portfolio/src/data/projects.js`. Run `npm run build` there, commit `add project: <Fictional name>` (refresh: `update image: <Fictional name>`) and `git push origin main`. If git is not connected to Vercel for it, run `vercel deploy --prod --yes --scope <scope>` there.

## Step 6: Reply
At most 6 lines: the name, the live URL or bot link, the phases built, review rounds that found problems, anything still open (missing photos with file names, git not connected, open review items), and the next row in the tracker.
