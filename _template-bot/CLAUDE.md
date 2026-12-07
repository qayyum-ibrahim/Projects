# Demo Telegram bot: project rules

Read this file first in every session. Then read `BRIEF.md` (what this bot is) and `PROGRESS.md` (where we stopped).

## What this is
One of 10 demo Telegram bots for the owner's portfolio. It will appear in the owner's gallery under Bots, with a link to the bot and a short screen recording.
- The bot is a demo. The brand, data and users are fictional. No real money, no real advice.
- `/start` must say that this is a demo, in one short line.
- The goal: a bot that feels polished and reliable, with clear messages, tidy buttons and no crashes.

## Source of truth
- `BRIEF.md` decides the name, purpose, commands, flows, data and rules.
- Do not invent features that are not in the brief. If the brief is silent, choose the simplest sensible behavior and write it under Decisions in `PROGRESS.md`.
- Never use real brand names, real people or real contact details.

## Stack (do not change it)
- Node.js 20 or newer, ES modules (`"type": "module"`), plain JavaScript. No TypeScript.
- Library: `grammy`. Allowed extra packages: `mongodb` (official driver), and `qrcode` only if the brief says so. Everything else must be built with Node's own modules (`http`, `crypto`, `node:test`, `Intl`, and so on). If you think you need another package, do not install it. Write it under Blockers in `PROGRESS.md` and stop.
- The bot uses long polling (`bot.start()`). It also runs a tiny `http` server on `PORT` that answers `GET /health` with `ok`, so hosting services can check it.
- Env variables are read from the process. For local runs use `node --env-file=.env`. Do not add `dotenv`.
- Hosting: an always-on Node host (for example Render or Railway). Build command `npm install`. Start command `npm start`.

## Secrets (strict)
- Never put a token, key or password in code, in docs, in commit messages or in logs.
- All secrets come from env variables: `BOT_TOKEN`, `MONGODB_URI`, and any others the brief names.
- `.env` is git-ignored. Keep a `.env.example` with fake placeholder values and a comment for each.
- At startup, if `BOT_TOKEN` is missing, stop with one clear message that says what to set.

## Data
- Use a small store layer in `src/store/`. It has two implementations behind the same functions: in-memory (used when `MONGODB_URI` is not set, so the bot runs locally with no setup) and MongoDB (used when it is set).
- Only bots whose brief says "needs a database" need the MongoDB version to be complete.
- Money is stored as integers in the smallest unit of the brief's currency (kobo, cents, pence, Rappen) and shown in that currency (₦, $, £, €, CHF) with thousand separators.
- Create MongoDB indexes at startup where the brief needs uniqueness (for example one booking per slot).

## Quality bar
- Short, friendly, clear messages. Use HTML parse mode and escape all user text before putting it in a message.
- Every inline button press must call `answerCallbackQuery`.
- Register the commands with `setMyCommands` at startup, with short descriptions.
- Use `bot.catch` so one bad update never stops the bot. Log the error without secrets and reply with a short apology if there is a chat.
- Ignore the harmless error "message is not modified" when editing messages.
- Respect Telegram limits: do not send more than about 25 messages per second in total, and add small delays in loops that message many users.
- Validate every input from users (numbers, dates, text length). Never trust callback data: parse it and check it.
- Admin-only commands check the user id against `ADMIN_IDS` (comma separated env variable) or the rule in the brief. Non-admins get a polite refusal.
- Clean shutdown: stop the bot and close the database on `SIGINT` and `SIGTERM`.

## Tests
- Use Node's built-in runner: `node --test`. The script is `npm test`.
- Tests must never call the real Telegram API. Use grammY's API transformer (`bot.api.config.use(...)`) to catch outgoing calls and return fake results, and feed the bot fake updates with `bot.handleUpdate(...)`. If you are not sure how a grammY API works, read the types in `node_modules/grammy`. Do not guess.
- Each flow in the brief needs at least one test. Write the tests in the same phase as the flow.

## How to work (anti-mistake rules)
1. Work on ONE phase at a time. The phases are in `PLAN.md`. The state is in `PROGRESS.md`.
2. Do only what the current phase says. Do not start the next phase.
3. Before every commit run `npm test` and make sure the app starts without a token problem (a missing token message is fine). Never push failing tests.
4. Update `PROGRESS.md` in the same commit.
5. Do not ask the owner questions. Take the most reasonable choice and write it in `PROGRESS.md` under Decisions. Stop and ask only for a hard blocker (no git remote, push fails, something only the owner has). Write it under Blockers, say exactly what the owner must do, and stop.
6. Keep replies short. Do not print whole files back.
7. You cannot talk to Telegram and you do not have a bot token. The owner does the live test. Say clearly in `PROGRESS.md` what has been tested with mocks only.

## Git
- Branch `main`. One commit per phase. Message: `phase N: short title`.
- After the commit run `git push origin main`.
- No force push. No history rewrite. Never commit `.env*` or `node_modules`.

## Commands
- `/next-phase` runs the next unfinished phase.
- If the owner types plain text like "do the next phase", do the same steps as in `.claude/commands/next-phase.md`.
