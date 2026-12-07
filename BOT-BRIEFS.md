# Bot briefs

One section per bot. `/build bot <slug>` copies the section whose heading is `## <slug>` into the new bot's `BRIEF.md`.
All content is fictional. Each brief has a **Country:** line: use that country's currency, timezone, spelling and names. Prices are stored as integers in the smallest unit (kobo, cents, pence, Rappen). Briefs without a Country line are international (no prices, UTC times).
"Flows" are numbered. The first half (round up) are built in Phase 2 and the rest in Phase 3.
Every bot says in `/start` that it is a demo.

## shop
**Name:** ShopSprint. A small online shop inside Telegram, fictional.
**Country:** United Kingdom. Prices in pounds (£), stored in pence, UK addresses and postcodes.
**Purpose:** browse products, fill a cart, check out and track an order.
**Users:** customers, and one admin (ids in `ADMIN_IDS`).
**Commands:** `/start`, `/help`, `/shop`, `/cart`, `/orders`, `/track <id>`. Admin: `/addproduct`, `/allorders`, `/status <id> <status>`.
**Catalog (use exactly these 12, prices are yours to choose):**
- Fashion: Waxed canvas tote bag, Canvas sneakers, Beaded bracelet, Linen shirt
- Gadgets: Wireless earbuds, Power bank 20,000mAh, Phone stand, Smartwatch strap
- Home: Scented candle, Ceramic mug, Throw pillow, Desk lamp
**Flows:**
1. Browse categories with inline buttons, then products in a paged list.
2. Product card with description, price and "Add to cart".
3. Cart with plus and minus buttons, remove item, subtotal, "Checkout".
4. Checkout asks name, phone, delivery address and delivery method (pickup or delivery). Shows an order summary, then a "Pay now (demo)" button. After payment it shows an order id.
5. Order tracking: statuses Paid, Packed, Shipped, Delivered. The customer gets a message when the admin changes the status.
6. Admin adds a product with a short guided chat, and sees all orders.
**Data:** needs a database (products, carts, orders).
**Rules:** no real payment. No product photos (use emoji and text).
**Avatar (optional prompt for Flow):** A flat, friendly shopping-bag icon with a paper-plane shape, orange and navy, rounded square, no text.

## booking
**Name:** Slotly. Appointment booking for a fictional grooming studio.
**Country:** United States (Brooklyn, New York). Prices in US dollars ($), stored in cents, timezone America/New_York, US English.
**Purpose:** book, view, cancel and reschedule appointments.
**Users:** clients, and one admin.
**Commands:** `/start`, `/help`, `/book`, `/mybookings`, `/cancel`. Admin: `/today`, `/block <date> <time>`, `/closeday <date>`.
**Services (use exactly these 5):** Haircut, Beard trim, Haircut and beard, Hair coloring, Kids cut. Durations are yours to choose.
**Studio hours:** Monday to Saturday, 10:00 to 18:00. Closed on Sunday. Slots every 30 minutes.
**Flows:**
1. Choose a service, then a stylist (or "Any stylist"). Use 3 fictional stylists.
2. Choose a date from the next 7 open days, then a time. Taken or blocked slots are not shown.
3. Confirm screen with a summary. After confirming, the client gets a booking code.
4. "My bookings" lists upcoming bookings with Cancel and Reschedule buttons.
5. A reminder message is sent 1 hour before the appointment.
6. The admin gets a message for every new booking and can see today's list.
**Data:** needs a database. A slot cannot be booked twice (check this).
**Avatar (optional):** A flat calendar icon with a scissors shape, teal and cream, rounded square, no text.

## payments
**Name:** PayDesk. Payment requests and receipts inside Telegram, fictional.
**Country:** Nigeria. Prices in naira (₦), stored in kobo, timezone Africa/Lagos.
**Purpose:** a merchant creates payment requests, payers pay, both get receipts.
**Users:** payers, and merchants (ids in `ADMIN_IDS`).
**Commands:** `/start`, `/help`, `/history`, `/receipt <id>`. Merchant: `/new`, `/invoices`, `/summary`, `/refund <id>`, `/cancel <id>`, `/seed`.
**Flows:**
1. The merchant creates a payment request with `/new`: amount in ₦, description and optional customer name. The bot returns a share link that opens the invoice (`/start inv_<id>`).
2. The payer opens the link and sees the invoice with a "Pay now (demo)" button.
3. Demo payment marks the invoice paid and sends a receipt with a reference code like `PD-7K2M9Q`. The merchant is notified.
4. Payers see their history. The merchant sees a summary (today, this week, unpaid list).
5. The merchant can refund (simulated) or cancel an invoice. Unpaid invoices expire after 24 hours and the payer gets one reminder before that.
6. Optional real mode: if `PAYMENT_PROVIDER_TOKEN` is set, send a Telegram invoice with `sendInvoice` and handle `pre_checkout_query` and `successful_payment`. Keep it behind that setting and test it only with mocks. If you are not sure how the API works, read the types in `node_modules/grammy` and do not guess.
**Data:** needs a database. `/seed` (merchant only) creates 5 fictional invoices.
**Rules:** no real money and no card data in demo mode. Never log provider tokens.
**Avatar (optional):** A flat wallet icon with a checkmark, green and white, rounded square, no text.

## groupadmin
**Name:** GuardPost. A group moderation bot, fictional.
**Purpose:** keep a Telegram group clean and safe.
**Users:** group members and group admins. The bot must be made an admin of the group by the owner.
**Commands:** `/rules`, `/setrules <text>`, `/warn` (reply), `/warns` (reply), `/mute <minutes>` (reply), `/unmute` (reply), `/kick` (reply), `/ban` (reply), `/unban <id>`, `/report` (reply), `/settings`, `/help`.
**Flows:**
1. Welcome new members with the group rules and an "I am human" button. If they do not press it within 2 minutes they are removed.
2. Warnings: `/warn` adds a warning. At 3 warnings the user is muted for 1 hour and warnings reset.
3. Anti-link: delete messages with links from non-admins (can be switched off).
4. Anti-flood: more than 5 messages in 8 seconds means a 5 minute mute.
5. Banned words: `/addword`, `/delword`, `/words` (admin only). Matching messages are deleted and the user gets a warning.
6. `/settings` opens an inline panel with toggles (welcome, captcha, anti-link, anti-flood, banned words).
7. `/report` sends the replied message to the group admins.
**Data:** needs a database (settings and warnings per chat).
**Rules:** only chat admins can use admin commands. The bot never acts on admins or on itself. Handle the case where the bot lacks admin rights and tell the user clearly.
**Avatar (optional):** A flat shield icon with a small checkmark, navy and gold, rounded square, no text.

## signals
**Name:** SignalDeck. A trading signals bot with simulated data, fictional.
**Purpose:** show how a signals service can work. Every signal is simulated.
**Users:** subscribers, and one admin.
**Commands:** `/start`, `/help`, `/subscribe`, `/unsubscribe`, `/latest`, `/history`, `/stats`, `/plans`. Admin: `/push <pair> <buy|sell> <entry> <sl> <tp>`.
**Pairs (use these 4):** EUR/USD, GBP/JPY, BTC/USDT, XAU/USD. Prices are made-up numbers.
**Flows:**
1. `/plans` shows two demo plans: Free (1 pair) and Pro (all pairs). "Upgrade (demo)" switches the plan with no payment.
2. Subscribers get new signals as cards: pair, direction, entry, stop loss, take profit and a risk note. Every card ends with "Simulated demo. Not financial advice."
3. The admin can push a signal by hand. If `DEMO_AUTOSIGNALS=true`, the bot also makes a simulated signal every few minutes.
4. After a while a signal gets a simulated result (take profit hit or stop loss hit) and the original message is edited to show it.
5. `/stats` shows simulated win rate, total signals and a simple text chart. `/history` lists the last 10 signals.
6. Free users see only their allowed pair and a nudge to upgrade.
**Data:** needs a database (users, plans, signals).
**Rules:** never give real market advice. Every statistic is clearly marked as simulated.
**Avatar (optional):** A flat icon of a rising line chart with a small signal wave, dark blue and lime, rounded square, no text.

## support
**Name:** HelpLoop. A customer support desk in Telegram, fictional.
**Country:** Germany. Prices in euro (€) if any, timezone Europe/Berlin, British English replies.
**Purpose:** users ask for help, admins answer, tickets are tracked.
**Users:** customers, and support agents in an admin chat (`ADMIN_CHAT_ID`).
**Commands:** `/start`, `/help`, `/faq`, `/ticket`, `/mytickets`. Agent: `/reply <id> <text>`, `/close <id>`, `/open`, `/stats`.
**Flows:**
1. `/faq` shows 6 fictional FAQ topics as inline buttons with short answers.
2. `/ticket` asks for a category (Billing, Technical, Other) and the message. The bot creates a ticket with an id like `#1042`.
3. The ticket is posted to the admin chat with Reply and Close buttons.
4. Agents answer with `/reply <id> <text>`. The customer receives the answer.
5. When a ticket is closed the customer is asked to rate the help from 1 to 5.
6. `/mytickets` lists the customer's tickets and status. `/stats` shows open, closed and average rating.
**Data:** needs a database (tickets, messages, ratings).
**Avatar (optional):** A flat headset icon with a chat bubble, purple and white, rounded square, no text.

## reminders
**Name:** Nudge. A personal reminder bot, fictional.
**Country:** Switzerland.
**Purpose:** set, list and snooze reminders in plain words.
**Users:** anyone. Default timezone is Europe/Zurich.
**Commands:** `/start`, `/help`, `/remind <when> <text>`, `/list`, `/delete <id>`, `/timezone <name>`.
**Supported "when" formats (support exactly these and document them in `/help`):** `in 10m`, `in 2h`, `in 3d`, `today 18:30`, `tomorrow 9:00`, `daily 7:00`, `weekly mon 8:00`.
**Flows:**
1. `/remind` creates a reminder and replies with a confirmation showing the exact time in the user's timezone.
2. A scheduler checks for due reminders every 20 seconds and sends them with buttons: Done, Snooze 10 min, Snooze 1 hour.
3. `/list` shows upcoming reminders with a delete button each.
4. Daily and weekly reminders repeat.
5. `/timezone` changes the timezone using valid IANA names. Reject invalid names.
6. If the format is not understood, reply with 3 examples.
**Data:** needs a database. Reminders must survive a restart.
**Avatar (optional):** A flat bell icon with a clock, yellow and charcoal, rounded square, no text.

## giveaway
**Name:** Raffly. A giveaway and referral bot for communities, fictional.
**Purpose:** run fair giveaways with join buttons and referral links.
**Users:** participants, and giveaway hosts (`ADMIN_IDS`).
**Commands:** `/start`, `/help`, `/join`, `/mylink`, `/leaderboard`. Host: `/newgiveaway`, `/draw`, `/cancelgiveaway`, `/entries`.
**Flows:**
1. The host creates a giveaway with a guided chat: title, prize, end time and number of winners. The bot posts a message with a "Join" button.
2. A user can join once. The message shows the live number of entries (update it at most every few seconds).
3. If `REQUIRED_CHANNEL` is set, users must be a member of that channel to join (check with `getChatMember`).
4. Referral: each user gets a personal link (`/start ref_<id>`). Each valid new joiner through that link gives the referrer one extra entry, up to 5 extra entries.
5. `/leaderboard` shows the top referrers.
6. When the end time comes (or the host runs `/draw`) winners are chosen with `crypto.randomInt`, announced in the message and sent a private message.
**Data:** needs a database.
**Avatar (optional):** A flat gift box icon with confetti, magenta and gold, rounded square, no text.

## tickets
**Name:** GatePass. Event tickets with QR codes in Telegram, fictional.
**Country:** Nigeria (Lagos). Prices in naira (₦), stored in kobo, timezone Africa/Lagos.
**Purpose:** list events, sell tickets in demo mode, send QR tickets, check people in.
**Users:** attendees, and organizers (`ADMIN_IDS`).
**Commands:** `/start`, `/help`, `/events`, `/mytickets`. Organizer: `/verify <code>`, `/attendees <event id>`, `/addevent`.
**Events (use exactly these 3):** Lagos Afro Night (concert), Campus Tech Summit (conference), Sunset Comedy Live (comedy show). Dates, venues (fictional) and prices are yours to choose.
**Flows:**
1. `/events` lists events with date, venue and price tiers (for example Regular and VIP).
2. The user chooses an event, a tier and a quantity (1 to 5). The bot shows a summary and a "Pay now (demo)" button.
3. After payment the bot sends one QR code image per ticket with a unique code. Use the `qrcode` package to make the image in memory.
4. `/mytickets` shows tickets again.
5. The organizer sends `/verify <code>`. The bot answers valid and marks it used, or says already used, or invalid. A ticket can be used only once.
6. Capacity per event. Sold-out events show "Sold out". The attendee gets a reminder the day before.
**Data:** needs a database.
**Avatar (optional):** A flat ticket icon with a QR pattern, coral and black, rounded square, no text.

## quiz
**Name:** QuizBee. A quiz bot using Telegram quiz polls, fictional.
**Purpose:** play short quizzes and compete on a leaderboard.
**Users:** players.
**Commands:** `/start`, `/help`, `/play`, `/daily`, `/score`, `/leaderboard`, `/subscribe`, `/unsubscribe`.
**Categories (use exactly these 4):** World history, Technology, Football, General knowledge.
**Flows:**
1. `/play` asks for a category, then sends 10 questions one after another as Telegram quiz polls (type `quiz`, with a correct answer and a short explanation). The next question comes after the previous one is answered or after a timeout.
2. At the end the bot shows the score and a message based on the score.
3. `/score` shows personal stats and the current streak of days played.
4. `/leaderboard` shows the top 10 this week and all time.
5. `/daily` gives one question of the day. Subscribers get it automatically at 09:00 UTC.
**Question bank:** write 10 questions per category in `src/data/questions.js`. Write only questions you are fully sure about. No trick questions, no questions whose answer changes over time. Each has 4 options, one correct, and a one-line explanation. The owner will review them.
**Data:** needs a database (scores, streaks, subscribers).
**Avatar (optional):** A flat bee icon wearing a graduation cap, yellow and navy, rounded square, no text.
