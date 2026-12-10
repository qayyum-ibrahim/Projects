# App briefs

One section per app. `/build app <slug>` copies the section whose heading is `## <slug>` into the app's `BRIEF.md`.
Each app is a one-page design showcase (Vite + React, plain CSS). It is not a working app. The screens are drawn in HTML and CSS inside device frames and grouped into flows with captions.
All content is fictional. Each brief has a **Country:** line. Use that country's currency, number format, spelling (US or UK English) and names. Prices are in that currency (Nigeria: naira ₦). Briefs without a Country line are set in Nigeria.
Every showcase page footer says: "Design concept. Not a live product."
Fonts are `@fontsource` packages. Screen numbers in **Flows** refer to the numbered **Screens** list.

## savings
**Name:** CirclePot. A group savings circle (ajo / esusu) app, fictional.
**Device:** phone (390x844 frame).
**Pitch:** Ajo groups run on trust, WhatsApp and memory; CirclePot puts the circle, the payout order and every contribution in one place.
**Mood:** warm, light and friendly. Cream background, deep green with marigold. Round shapes everywhere: circles, pills, rings.
**Colors:** background #fbf6ec, surface #ffffff, text #1d2b24, muted #6e7a72, accent green #1f6b4f, marigold #f2a93b, soft rose #e8796b.
**Fonts:** `@fontsource/bricolage-grotesque` (headings), `@fontsource/dm-sans` (body).
**Screens:**
1. Welcome: "Save together, collect in turns", a ring of 6 initial avatars, "Get started" and "I have an invite code".
2. Home: total saved ₦1,240,000 across 3 circles, next payout card "Your turn: 14 Feb", circle list with progress rings.
3. Create circle: name "Yaba Market Women", ₦20,000 per member, weekly, 10 members, start date 6 Jan.
4. Invite members: share code CP-7Q4K, WhatsApp share button, 6 of 10 joined with initials and "pending" chips.
5. Payout order: draggable list 1 to 10 (Bisi, Chinedu, Halima, you at 6), a "Shuffle fairly" button.
6. Circle detail: big ring at round 4 of 10, pot ₦200,000, this round's receiver Halima A., member list with paid and late ticks.
7. Contribute: ₦20,000 due Friday, pay from wallet or bank transfer, account number to copy, "I have paid" button.
8. Payment success: green check, ₦20,000 to Yaba Market Women, reference CP-88213, "Share receipt".
9. Reminders: toggles for 2 days before, on the day, late notice; a preview of the push note.
10. Activity: feed of the circle, "Chinedu paid ₦20,000, 9:12 am", "Round 3 paid out to Bisi".
**Flows:**
- Start a circle (3, 4, 5): set the amount and rules, invite people, agree the payout order.
- Pay your share (2, 7, 8): see what is due and pay it in two taps, with a receipt to share.
- Stay on track (6, 9, 10): everyone sees who has paid, who is next and gets a nudge before the due day.
**Highlights:**
- Payout order everyone can see, with a fair shuffle.
- Progress rings for each round and each circle.
- Gentle reminders before the due day.
- Shared activity feed so no one argues about who paid.
- Receipts with a reference code.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG).

## food
**Name:** Bukka Run. Food delivery from bukas and small local restaurants, fictional, in Lagos.
**Device:** phone (390x844 frame).
**Pitch:** The best local food is at the buka down the road, not on the big apps; Bukka Run brings those kitchens online and delivers in under 40 minutes.
**Mood:** loud, hungry and playful. Light background, tomato red and pepper yellow, chunky sticker shapes with thick dark outlines and offset shadows.
**Colors:** background #fff8ef, surface #ffffff, text #231a14, muted #7d6e62, accent tomato #e63d2f, pepper yellow #ffc93c, leaf green #2e8b57.
**Fonts:** `@fontsource/syne` (headings), `@fontsource/figtree` (body).
**Screens:**
1. Home: address "Ojuelegba, Surulere", search bar, category chips (Swallow, Rice, Grills, Small chops), "Near you" buka cards with time and rating.
2. Buka page: Mama Tee's Kitchen, 4.8 stars, 25 to 35 min, ₦500 delivery, menu sections with item rows and "+" buttons.
3. Item sheet: Amala with ewedu and gbegiri, ₦2,800, add-ons (extra assorted meat ₦1,200, ponmo ₦400), quantity stepper.
4. Cart: 3 items, subtotal ₦7,900, delivery ₦500, service ₦150, total ₦8,550, note "No pepper in the ewedu".
5. Checkout: saved address, delivery time "ASAP", pay with card, transfer or cash on delivery.
6. Order placed: sticker "Food don land for kitchen!", order #BR-4471, estimated 7:42 pm.
7. Live tracking: SVG street map with a route line, rider Tunde on a bike icon, steps Accepted, Cooking, On the way, Delivered.
8. Rate order: stars for food and rider, quick tags (Hot food, Fast, Good portion), tip ₦200, ₦500 or ₦1,000.
9. Search results: "jollof" with 6 results sorted by distance, price range chips.
**Flows:**
- Find food (1, 9, 2): browse nearby bukas or search for a dish.
- Order (3, 4, 5, 6): build a plate with add-ons and pay the way you like.
- Track and rate (7, 8): watch the rider arrive and rate the meal.
**Highlights:**
- Small local kitchens, not only chains.
- Add-ons that match how people really order (extra meat, ponmo, swallow choice).
- Cash on delivery and bank transfer.
- Live rider tracking on a drawn map.
- Tips go 100% to the rider.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). Food is shown with simple SVG bowls and plates, not photos.

## artisans
**Name:** Fixfolk. Book checked local tradespeople for home repairs, fictional, in Manchester and Leeds.
**Country:** United Kingdom (Manchester). Prices in pounds (£), British English, UK addresses and postcodes.
**Device:** phone (390x844 frame).
**Pitch:** Finding a plumber or electrician you can trust is hard; Fixfolk shows checked tradespeople, fixed quotes and live job tracking.
**Mood:** practical and solid, like a good toolbox. Light grey with workwear orange and charcoal. Square-ish cards (6px radius), clear icons, strong labels.
**Colors:** background #f1f2f4, surface #ffffff, text #1c1f24, muted #646b75, accent orange #f26a1b, charcoal #2b3038, verified blue #2266d8.
**Fonts:** `@fontsource/space-grotesk` (headings), `@fontsource/inter` (body).
**Screens:**
1. Home: "What needs fixing?", service grid (Plumbing, Electrical, Boiler repair, Carpentry, Painting, Locksmith), "Recent jobs" strip.
2. Describe job: Boiler repair, "No hot water, boiler makes a banging noise", photo slots drawn as dashed boxes, address in Chorlton, Manchester M21.
3. Tradespeople list: 4 tradespeople with a checked badge, rating, jobs done, distance, "from £45" (Daniel R., 4.9, 312 jobs).
4. Tradesperson profile: ID and qualifications checked, skills, reviews, response time 12 min, "Request quote".
5. Quotes: 3 quotes side by side (£120, £145, £98) with what each includes and arrival time.
6. Booking confirmed: Daniel R., Saturday 10:00 am, job code FF-2290, payment held until done.
7. Job tracking: steps On the way, Arrived, Working, Done; SVG map with ETA 14 min; call and chat buttons.
8. Chat: short thread about a worn pressure valve, extra part £38 added to the bill for approval.
9. Pay and release: total £158, "Release payment" button, 7-day work guarantee note.
10. Rate tradesperson: stars, tags (On time, Neat work, Fair price), written review.
**Flows:**
- Find the right person (1, 2, 3, 4): describe the problem and compare checked tradespeople.
- Get a fair price (5, 6): compare quotes before anyone shows up.
- Job day (7, 8, 9, 10): track arrival, approve extra costs in chat, pay only when the job is done.
**Highlights:**
- ID and qualification-checked tradespeople.
- Compare quotes before booking.
- Payment held until the job is done.
- Extra costs need your approval in the app.
- 7-day work guarantee.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG).

## power
**Name:** LightDey. Tracks grid power, solar and inverter battery at home, fictional.
**Device:** phone (390x844 frame).
**Pitch:** Nobody knows when light will come or how long the inverter will last; LightDey logs grid power, solar and battery so you can plan your day.
**Mood:** dark, technical, glowing. Near-black with electric yellow, grid green and outage red. Thin lines, charts and monospace numbers, like a control panel.
**Colors:** background #0d0f12, surface #171a20, text #eef1f4, muted #8a929e, accent electric yellow #ffd23f, grid green #3ddc84, outage red #ff5a5a.
**Fonts:** `@fontsource/sora` (headings), `@fontsource/jetbrains-mono` (numbers and data).
**Screens:**
1. Now: big status "Grid ON since 2:14 pm", battery 86%, solar 1.8 kW, home load 640 W, power flow diagram in SVG.
2. Today timeline: 24-hour bar with green on and red off blocks, total grid 9h 40m, longest outage 5h 12m.
3. Battery: 5 kWh battery at 86%, "About 6h 30m left at current load", charge and drain curve.
4. Solar: today 7.4 kWh, hourly bar chart with peak at 1 pm, ₦ saved today ₦2,960.
5. Outage alert: lock-screen style notice "Grid off at 8:05 pm. Battery 92%, about 7h left."
6. Weekly report: grid hours per day bar chart, Band B feeder "Ikeja Feeder 11", average 11h a day.
7. Usage tips: "Run the pumping machine between 12 and 2 pm on solar", "Your freezer uses 22% of the battery at night".
8. Appliances: list with watts (Fridge 150 W, TV 90 W, Pumping machine 750 W) and on/off toggles for the estimate.
9. Settings: inverter model "Demo 5kVA", battery size, alert rules, tariff ₦225 per kWh.
**Flows:**
- At a glance (1, 2): see right now whether the grid is on and how today has gone.
- When light goes (5, 3, 8): get an alert, see how long the battery will last and what to switch off.
- Spend less (4, 6, 7): see solar savings, grid patterns by week and simple tips.
**Highlights:**
- Grid on and off timeline, logged by the minute.
- Battery time left, based on what is switched on.
- Solar output and naira saved.
- Instant outage alerts.
- Weekly grid report by feeder.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). Charts are SVG.

## health
**Name:** Clinova. Telehealth for everyday care, fictional.
**Country:** Germany (Berlin). Prices in euro (€), British English UI copy, German names.
**Device:** phone (390x844 frame).
**Pitch:** Getting a GP appointment can take weeks and a morning in the waiting room; Clinova checks symptoms, books a doctor and runs the consult by video.
**Mood:** calm, clean and reassuring. Off-white with soft teal and pale lilac, large soft corners, airy spacing, an elegant serif for headings.
**Colors:** background #f7f9f8, surface #ffffff, text #17302e, muted #6b7f7c, accent teal #1a9e8f, lilac #b9a7f0, alert coral #ef6f5e.
**Fonts:** `@fontsource/instrument-serif` (headings), `@fontsource/plus-jakarta-sans` (body).
**Screens:**
1. Home: "Good morning, Mia", quick actions (Check symptoms, Book doctor, Prescriptions, Records), next appointment card.
2. Symptom check: chat-style questions, chips for "Headache", "Fever", "3 days", body diagram in SVG.
3. Symptom result: "Likely a common viral fever. See a GP within 24 hours", with red-flag list and "Book a GP" button.
4. Choose doctor: Dr. Katrin Vogel (GP, 9 yrs, 4.9), Dr. Jonas Richter (GP, 6 yrs, 4.8), fee €39, next slots.
5. Book slot: date strip, times 10:30, 11:00, 11:30, video or audio, pay €39.
6. Waiting room: "Dr. Vogel will join in 2 min", connection check, notes field.
7. Video consult: full-screen call UI drawn in CSS, doctor tile with initials, self view, mute, camera, end, chat.
8. Prescription: Ibuprofen 400 mg, 1 tablet 3 times daily with food, 3 days; partner pharmacy list with delivery €3.90.
9. Records: timeline of visits, lab results (Blood count: normal, 12 Nov), blood group O+, allergies.
10. Visit summary: doctor's notes, diagnosis, follow-up in 5 days, "Share PDF".
**Flows:**
- Check first (1, 2, 3): answer a few questions and get clear advice on what to do next.
- See a doctor (4, 5, 6, 7): book a verified doctor and talk by video in minutes.
- After the visit (8, 10, 9): get the prescription delivered and keep every record in one place.
**Highlights:**
- Guided symptom check with red-flag warnings.
- Verified doctors with fees shown up front.
- Video or audio consults.
- Prescriptions sent to a partner pharmacy for delivery.
- Health records and visit summaries in one timeline.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG).

## habits
**Name:** Tallyfire. Habit and fitness streaks with friends, fictional.
**Country:** United States. US English, miles and US date format.
**Device:** phone (390x844 frame).
**Pitch:** Most people quit a new habit in the second week; Tallyfire keeps the fire going with daily check-ins, clear stats and friendly challenges.
**Mood:** dark and energetic. Charcoal with a flame gradient (coral to amber), chunky progress rings, bold numbers, small bursts of motion.
**Colors:** background #121214, surface #1e1e22, text #f6f4f1, muted #9a97a0, accent flame coral #ff5e3a, amber #ffb224, cool mint #4fd1c5.
**Fonts:** `@fontsource/lexend` (headings), `@fontsource/outfit` (body).
**Screens:**
1. Today: date, flame icon with 23-day streak, habit list with rings (Drink 64 oz water, 30 min walk, Read 10 pages, No sugar).
2. Check-in: tap a habit to fill the ring, "+1" burst, "4 of 5 done today".
3. New habit: name "Morning push-ups", target 20 reps, days Mon to Sat, reminder 6:30 am, color pick.
4. Habit detail: 23-day streak, best 41, month heatmap grid, completion 87%.
5. Stats: weekly bar chart, total check-ins 412, best day Tuesday, steps average 7,840.
6. Workout log: 3.1 mi run, 31:12, pace 10:03 per mile, calories 380, simple SVG route shape.
7. Friends: list with streaks (Maya 54, Jordan 19, Priya 33), "Nudge" button.
8. Challenge: "10K steps for 14 days", 6 friends, leaderboard, day 9 of 14, entry free.
9. Streak saved: "Streak freeze used. Your 23-day streak is safe."
10. Milestone: badge "30 days", share card with the flame and the number.
**Flows:**
- Daily check-in (1, 2, 9): open the app, tap what you did, keep the streak alive.
- Build a habit (3, 4, 5): set a clear target and watch the stats grow.
- Move with friends (6, 7, 8, 10): log workouts, join challenges and share milestones.
**Highlights:**
- One-tap daily check-ins.
- Streaks, best streaks and streak freezes.
- Heatmaps and weekly stats.
- Friend challenges with a live leaderboard.
- Shareable milestone cards.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG).

## language
**Name:** SpeakHome. Learn your family's language: Spanish, Vietnamese or Tagalog, fictional.
**Country:** United States. US English UI copy, US date format.
**Device:** phone (390x844 frame).
**Pitch:** Many kids of immigrant families in the US understand their parents' language but cannot speak it; SpeakHome teaches it in short daily lessons with real pronunciation and tone practice.
**Mood:** warm, playful and cultural. Cream background with indigo and leaf green, soft rounded cards, simple woven-pattern SVG borders.
**Colors:** background #fdf7ee, surface #ffffff, text #1f1d3a, muted #6f6c86, accent indigo #3b3fa8, leaf green #3fa65b, sunset orange #f08a3c.
**Fonts:** `@fontsource/fraunces` (headings), `@fontsource/nunito` (body).
**Screens:**
1. Pick a language: three cards Spanish, Vietnamese, Tagalog with a greeting on each (Buenos días, Xin chào, Magandang umaga).
2. Goal: "Why are you learning?" (Talk with family, Travel, Culture), daily goal 5, 10 or 15 min.
3. Path: unit map with lessons as nodes (Greetings, Family, Market, Food, Numbers), unit 2 in progress. Vietnamese is the chosen language from here on.
4. Lesson: "How do you say 'Thank you'?", 4 answer tiles, Vietnamese "Cảm ơn", progress bar 6 of 12.
5. Tone practice: the syllable "ma" with three tone curves drawn in SVG (ma: ghost, má: mother, mà: but), "Hold to speak", pitch line.
6. Pronunciation result: 82% match, tone 2 needs work, replay and try again.
7. Lesson done: +40 XP, 12-day streak, "You learned 8 new words".
8. Phrasebook: categories (Greetings, Market, Respect, Food) with phrases, audio buttons, saved stars.
9. Market phrase card: "How much is this?" → "Cái này bao nhiêu tiền?", tip "Add 'ạ' at the end when you speak to an elder".
10. Profile: 12-day streak, 340 words, weekly goal calendar, level "Can greet elders".
**Flows:**
- Get started (1, 2, 3): choose a language and a goal, then see the path ahead.
- Learn and speak (4, 5, 6, 7): short lessons plus real tone practice with feedback.
- Use it today (8, 9, 10): a phrasebook for the market and family calls, and progress you can see.
**Highlights:**
- Spanish, Vietnamese and Tagalog.
- Tone practice with a visual pitch line.
- Short daily lessons and streaks.
- Phrasebook with respect and culture tips.
- Lessons built around family, market and food.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). Use correct accents and tone marks in all Spanish, Vietnamese and Tagalog text.

## wallet
**Name:** Stillvault. A calm self-custody crypto wallet, fictional and simulated (no real assets, no real keys).
**Country:** Switzerland (Zug). Balances in Swiss francs (CHF), British English.
**Device:** phone (390x844 frame).
**Pitch:** Crypto wallets feel risky and confusing; Stillvault keeps your keys on your phone and makes sending, swapping and backing up clear and calm.
**Mood:** dark, quiet and secure. Deep blue-black with frosted glass cards, silver lines and a mint accent. Thin strokes, generous space, no hype.
**Colors:** background #0a0f1a, surface #131b2b, text #e8edf5, muted #8693a8, accent mint #5ef2c2, silver #c3ccd9, warning amber #f5b14c.
**Fonts:** `@fontsource/manrope` (headings and body), `@fontsource/ibm-plex-mono` (addresses and amounts).
**Screens:**
1. Home: total balance CHF 1,136.40 (about $1,284.50), token list (USDT 820.00, BTC 0.0041, ETH 0.052, SOL 1.9) with small sparklines.
2. Token detail: USDT, balance 820.00, 7-day line chart, Send, Receive, Swap buttons.
3. Send: to address "0x7a3F…c91E", amount 120 USDT, network Tron (TRC-20), fee 1.00 USDT, review button.
4. Confirm send: summary, "Hold to confirm" ring, warning "Sends cannot be reversed".
5. Receive: QR code drawn in SVG, address in mono with copy button, network label, "Only send USDT on Tron".
6. Swap: 0.01 ETH to 31.42 USDT, rate, slippage 0.5%, route shown as a line.
7. Activity: list (Sent 120 USDT, Received 0.002 BTC, Swapped ETH to USDT) with times and status chips.
8. Security: Face ID on, auto-lock 1 min, "Recovery phrase: not backed up" warning card.
9. Back up phrase: 12 blurred word tiles, "Tap to reveal", tips (write on paper, never share, no screenshots).
10. Verify phrase: "Pick word #4, #9 and #11" from shuffled tiles, then "Backed up" check.
**Flows:**
- See your money (1, 2, 7): balances, charts and a clear activity history.
- Move funds (3, 4, 5, 6): send, receive by QR and swap, with plain-language checks before anything leaves.
- Stay safe (8, 9, 10): back up and verify the recovery phrase step by step.
**Highlights:**
- Self-custody: keys stay on the device.
- QR receive and network warnings that prevent lost funds.
- Hold-to-confirm sends.
- Built-in swap with the rate and fee shown.
- Guided recovery phrase backup and check.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). Token icons are simple SVG circles with letters, not real logos. Addresses and phrases are fake; the page says the wallet is simulated.

## campus
**Name:** Lectro. A student app for UK universities, fictional.
**Country:** United Kingdom. British English, UK degree terms (modules, credits, terms, degree classes).
**Device:** phone (390x844 frame).
**Pitch:** Timetables, past papers and course rep messages are scattered across group chats, emails and the student portal; Lectro puts a student's whole semester in one app.
**Mood:** bright, studious and fresh. Paper white with a faint notebook grid, royal blue and highlighter yellow, sticky-note cards with a slight tilt.
**Colors:** background #fafbff, surface #ffffff, text #141a33, muted #5f6787, accent royal blue #2747d6, highlighter yellow #ffe14d, mint #39c491.
**Fonts:** `@fontsource/poppins` (headings), `@fontsource/urbanist` (body).
**Screens:**
1. Today: "Year 2 Computer Science, Autumn term", next lecture COMP201 at 10:00 in Lecture Theatre 2, two announcements.
2. Timetable: week grid Mon to Fri with colour blocks (COMP201, MATH207, COMP211, PHYS205), room under each.
3. Past papers: module list with years, COMP201 2019 to 2024, download size, "Answers by final-years" tag.
4. Past paper viewer: question paper drawn as a page, Question 3 highlighted, "Show worked answer".
5. Course rep board: posts from "Year 2 CS Rep, Ellie", "MATH207 class test moved to Thursday, 2 pm, Hall B", read count.
6. Campus news: cards (Students' Union elections next week, Library open 24/7 in exam period, Careers fair on Wednesday).
7. Grade tracker: modules with credits and marks, weighted average 66%, "On track for a 2:1" badge.
8. Module detail: COMP201, 15 credits, lecturer Dr. A. Patel, materials, assessment dates, attendance 11 of 13.
9. Exam countdown: "First paper in 12 days", exam timetable list, study plan checklist.
**Flows:**
- Plan the week (1, 2, 8): see today's classes, the full timetable and each course's details.
- Study smarter (3, 4, 9): past papers with worked answers, and a countdown to exams.
- Stay informed and on track (5, 6, 7): rep announcements, campus news and a live grade average.
**Highlights:**
- Timetable with venues and reminders.
- Past papers with worked answers.
- Course rep announcement board.
- Grade tracker with the expected degree class.
- Exam countdown and study checklist.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). The university is unnamed or fictional.

## fleet
**Name:** Fleetline. A web dashboard for running a delivery fleet, fictional.
**Country:** Netherlands (Amsterdam). Prices in euro (€), British English UI copy, riders on e-bikes.
**Device:** desktop (1440x900 browser frame).
**Pitch:** Dispatchers juggle riders, orders and phone calls all day; Fleetline shows every rider on a live map and assigns orders in a click.
**Mood:** serious, dense and calm, like an operations room. Light grey workspace with a navy sidebar, signal teal and amber status colours, tight data tables.
**Colors:** background #eef1f5, surface #ffffff, text #121826, muted #5d6678, accent teal #0fa3a3, navy sidebar #14213d, amber #f0a202, alert red #d64545.
**Fonts:** `@fontsource/ibm-plex-sans` (UI), `@fontsource/ibm-plex-mono` (ids, times and numbers).
**Screens:**
1. Overview: KPI tiles (Orders today 1,284, On time 94.2%, Active riders 86, Avg delivery 31 min), orders-by-hour chart, alerts panel.
2. Live map: drawn SVG map of central Amsterdam with the canal rings and the IJ, rider dots coloured by status, side list of riders.
3. Rider panel: rider Daan K., e-bike EB-482, 3 active orders, battery 64%, today 18 drops, €86.40 earned, route on the map.
4. Orders table: 20 rows (FL-30418, pickup De Pijp, drop Jordaan, status, ETA, rider), filters and search.
5. Dispatch: unassigned order FL-30422 with 3 suggested riders by distance and load, "Assign" button.
6. Order detail: timeline Created 12:04, Picked 12:19, Delayed 12:40 (bridge open on the Amstel), customer contact, proof of delivery.
7. Riders: table with shift, rating, on-time %, status (Online, Break, Offline), add rider button.
8. Analytics: weekly deliveries bar chart, on-time trend line, heatmap of busy zones, top 5 riders.
9. Zones and pricing: drawn zone map (Zone A to E), base fee €3.50, €0.60 per km, surge rules.
**Flows:**
- Watch the fleet (1, 2, 3): see the whole operation and any rider's day at a glance.
- Move orders fast (4, 5, 6): filter orders, assign the best rider and follow each delivery.
- Run the business (7, 8, 9): manage riders, read the trends and set zone pricing.
**Highlights:**
- Live map of every rider by status.
- Smart dispatch suggestions by distance and load.
- Order timelines with delay reasons.
- Rider performance and earnings.
- Analytics and zone-based pricing.
**Images:** none. Everything is drawn with HTML, CSS and inline SVG (avatars are initials or SVG shapes, maps are SVG). The map is a stylised drawing, not a real map service.
