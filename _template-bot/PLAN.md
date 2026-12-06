# Build plan (same for every demo bot)

Rules are in `CLAUDE.md`. Content is in `BRIEF.md` (Name, Purpose, Users, Commands, Flows, Data, Rules). State is in `PROGRESS.md`.
Each phase ends with: `npm test` passes, `PROGRESS.md` updated, commit, push.

How to split the Flows in `BRIEF.md`:
- The first half of the numbered flows (round up) is Phase 2. The rest is Phase 3.
- Write the split under Decisions in `PROGRESS.md` in Phase 1.

---

## Phase 1: Scaffold, health check and deploy
Goal: a bot that starts, answers `/start` and `/help`, and can be deployed.
- [ ] Check `git remote -v` shows `origin`. If not, this is a hard blocker.
- [ ] Create `package.json` (`"type": "module"`, scripts: `start` = `node src/index.js`, `dev` = `node --watch --env-file=.env src/index.js`, `test` = `node --test`). Install `grammy`, and `mongodb` (and `qrcode` only if the brief says so).
- [ ] Create `.gitignore` (`node_modules`, `.env*` but not `.env.example`) and `.env.example` (placeholders for `BOT_TOKEN`, `ADMIN_IDS`, `MONGODB_URI`, `PORT`, and any env variable the brief names).
- [ ] Create `src/config.js` (reads and checks env variables), `src/index.js` (starts the bot, the health server and the shutdown handlers), `src/bot.js` (builds the bot so tests can import it without starting it), `src/store/` (in-memory and MongoDB implementations of the functions the brief needs, starting with a users collection).
- [ ] Add `/start` (friendly welcome, one line saying it is a demo, a menu of the main actions) and `/help` (all commands). Register the commands with `setMyCommands`.
- [ ] Add `bot.catch` and the helper that escapes HTML.
- [ ] Write tests for `/start` and `/help` using mocks.
- [ ] Write the Phase 2 / Phase 3 flow split under Decisions.
- [ ] Write a short `README.md` stub (what it is, how to run, the env variables).
- [ ] Test, commit, push.

## Phase 2: Core flows
Goal: the first half of the flows work end to end.
- [ ] Build the Phase 2 flows from the split in `PROGRESS.md`, with their commands, buttons and data.
- [ ] Write tests for each flow.
- [ ] Test, commit, push.

## Phase 3: Remaining flows and admin tools
Goal: every flow in the brief works.
- [ ] Build the Phase 3 flows, including admin commands and scheduled jobs (use `setInterval` with a safe check and guard against overlapping runs).
- [ ] Write tests for each flow.
- [ ] Test, commit, push.

## Phase 4: Hardening
Goal: it does not break.
- [ ] Check every user input path: empty text, very long text, wrong numbers, old buttons pressed twice, buttons from deleted messages.
- [ ] Check that two users acting at the same time cannot break the data (for example double booking, double payment, double join).
- [ ] Add simple rate limiting per user (for example 1 action per second for buttons) with a polite message.
- [ ] Check that no log line or message can contain a secret.
- [ ] Check the restart case: after a restart, scheduled things (reminders, expiries) still work from the database.
- [ ] Make sure the in-memory store passes the same tests as the MongoDB store (run the store tests against both when `MONGODB_URI` is set; otherwise only against memory and note it).
- [ ] Test, commit, push.

## Phase 5: Docs and hand-off
Goal: the owner can deploy it, test it live and record the demo.
- [ ] Write `README.md`: what the bot does, commands, env variables, how to run locally with a separate development bot token, how to deploy on an always-on host (build command, start command, env variables).
- [ ] Write `docs/BOTFATHER.md`: a checklist for BotFather: name, about text, description text, command list (ready to paste into `/setcommands`), and a note about the avatar.
- [ ] Write `docs/DEMO-SCRIPT.md`: the exact messages and button presses for a 30 to 45 second screen recording that shows the best parts of the bot, in order.
- [ ] Write `docs/TEST-CHECKLIST.md`: a list of manual checks the owner should do in Telegram (each flow, each admin command, one error case).
- [ ] In `PROGRESS.md` under Notes, write: "Done. Owner: do the live steps, then run `/build bot <slug> https://t.me/<bot_username>` in the projects folder."
- [ ] Mark the bot as "Bot complete" in `PROGRESS.md`. List what was tested with mocks only.
- [ ] Test, commit, push.
