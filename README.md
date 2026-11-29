# EcoSousse Campus

Design "EcoSousse" mobile app, iPhone 390x844, auto layout, 8pt grid, Figma variables. English default plus French and Arabic (RTL mirrored) variants.

STYLE: joyful wellbeing look. Bg #FFF9EC, text #14141B. Flat pastel fills, 2px black outline, hard black shadow offset 0/6, radius 32, overlapping stacked cards. Big geometric mascots (simple shape, eyes, smile, round black arms) filling half of each card, pale spiky stars and blobs behind. Extra-bold titles 32-40px, body 16px min, 2px line icons, no emoji, no photos. Black pill buttons 56px high, tap targets 48px+. Floating white pill nav with black outline: Home, Challenges, black center + button, Campus, Me.

THEMES: Water #8FD3F4 drop; Waste #C5E063 bottle; Energy #F7D95C lightning bolt; Mobility #F4A6D7 shoe; Food #FF9B7A fruit; AI/contract #B9A7F5 speech bubble.

FIRST a components page with variants (default, pressed, disabled, selected): pill button, chip, toggle, selectable card, gesture card, progress ring, badge (locked = grey + lock), toast "+10 pts · Undo", bottom sheet, nav, stepper.

THEN 5 screens:

1 Language: full yellow bg, star, big smiling mascot, "Welcome / مرحبا", 3 big cards English, Français, العربية.

2-4 Context, progress bar 1/3 to 3/3, bg pink, blue, coral: "How do you get around?" (Walk, Bus, Car, Bike); "Where do you live?" (Family, Residence, Shared flat); "Which habit to improve?" (Water, Plastic, Energy, Food). Big selectable cards (black border + check), button Continue, link Skip. After Q3 a lavender note: "Fair points: gestures adapt to your life. Harder for you = more points."

5 Consent: lavender top, bubble mascot, "You stay in control", 3 toggles: Notifications on, Personalized tips on, Leaderboard off. Link "See what the coach sees", text "Editable anytime", button Start. Continue EcoSousse, same design system (reuse components): bg #FFF9EC, 2px black outline, hard shadow, radius 32, mascots, black pill buttons, EN/FR/AR RTL, 390x844. Colors: Water #8FD3F4, Waste #C5E063, Energy #F7D95C, Mobility #F4A6D7, Food #FF9B7A, AI #B9A7F5.

1 Home: "Hello Yassine", lavender bulb icon top right with badge 1, day chips (today black), "My contract" + link Edit, stack of 3 overlapping cards: Reusable bottle (green, bottle mascot), Walk (pink, shoe), Short shower (blue, drop), caption "Tap when done". Bottom black banner "Zero-plastic campus 312/1000" with green mini bar. NEW: small chip "Rest day available" (no streak loss).

2 Plus sheet over dimmed bg: "What do you want to do?" 3 colored cards with mascot: Add a gesture (green), Scan QR/NFC (yellow), Sort with camera (lavender).

3 Which gesture: 5 round category pills (selected enlarged), 3 big tiles with mascot: Reusable bottle, Reusable cup, Waste sorting. NEW: each tile has "+10" chip and "x1.5 for you" tag.

4 Scanner: tabs QR/NFC and Photo sort. Dark rounded viewfinder "Scan the fountain code". Success blue card "Reusable bottle +10 pts", button Done. Photo tab: shutter button, result card "Can → metal bin", button Got it, link "Not right?".

5 Home after tap: mascot jumping, check, toast "+10 pts · Undo", gauge +1.

6 Challenges: title, chips Challenges/Workshops. Stacked colored cards, big mascot, mini bar: Zero-plastic campus (green), Less water (blue), Amphi energy (yellow), Active mobility (pink), black card "Inter-department: 2,000 gestures together" with 4 mascots and note "Team gauge only, no ranking".

7 Workshops: cards with date and seats; full one has white "Waitlist" button.

8 Challenge detail: green bg, back arrow, big ring 312/1000 with bottle mascot, "12 days left", "Your contract helped 14 bottles", white card "Cafeteria sorting · Thu 12:00 · 12 seats", black Sign up → "Signed up ✓" + sheet: Reminders on, Leaderboard off, Done.Continue EcoSousse, same design system (reuse components): bg #FFF9EC, 2px black outline, hard shadow, radius 32, big mascots, black pill buttons, EN/FR/AR RTL, 390x844. Colors: Water #8FD3F4, Waste #C5E063, Energy #F7D95C, Mobility #F4A6D7, Food #FF9B7A, AI #B9A7F5.

1 Living Campus: sky-blue bg, full-screen illustrated ISSAT campus with 5 zones: cafeteria (green), fountain (blue), buildings (yellow), paths (pink), garden (coral). Locked zones grey with lock at milestones 25/50/75/100%. Text "Thanks to you and 56 others, 312 bottles avoided". Tapped zone shows bubble "This zone: 120 bottles". Top chips: Campus (active), Rewards, Map. Zones show anonymous collective glow only.

2 Rewards chip: huge "240 pts", cards "Cafeteria coffee · 300 pts" and "Bus ticket · 500 pts" with progress bars, disabled Use button, note "No purchase required".

3 Map chip: stylized Sousse map, 5 colored pins (plastic, glass, batteries, paper, compost), tap → address card + button Directions. NEW: button "Report a broken bin or fountain" (sent to the municipality).

4 AI advice: lavender full bg, big bubble mascot, "Try a reusable cup", "1 tip per day". Black Accept, outlined Postpone → menu (Tomorrow, 3 days, 1 week), "…" menu (Edit, Refuse, Never this type of tip). Link "Why this tip?".

5 Why sheet: "Why this tip?" Reason block "4 takeaway drinks this week"; Data used: 3 rows with toggles; Impact range "3 to 5 cups avoided per week" + 3-bar confidence meter; links "Sources" and "Report a useless tip".

6 AI loading skeleton (animated lavender) and AI unavailable state with manual entry button.Continue EcoSousse, same design system (reuse components): bg #FFF9EC, 2px black outline, hard shadow, radius 32, big mascots, black pill buttons, EN/FR/AR RTL, 390x844. Colors: Water #8FD3F4, Waste #C5E063, Energy #F7D95C, Mobility #F4A6D7, Food #FF9B7A, AI #B9A7F5.

1 My contract: "My weekly contract", stack of 3 colored cards with mascot (Bottle, Walk, Short shower), each with Keep / Replace and link "Why this gesture?". Chips Light, Medium, Ambitious. Black "Sign my contract" → confetti + mascot.

2 Weekly recap: lavender bg, happy mascot, "Great week!", huge "2 of 3 gestures", "Your contract helped 14 of the 312 bottles". Soft card "Pause my contract (exams, illness)" with toggle. Button "Adjust my contract", link History. No negative message, ever.

3 Me: avatar, "Level 3", bar "160 pts to level 4". Grid of 6 badges: colored when unlocked, grey + lock when locked (e.g. "50% campus milestone", "Team ISSAT"). Rows: Weekly recap, Privacy, Settings, Leaderboard toggle off with "Anonymizable".

4 Badge detail sheet: big mascot, how it was earned, next goal.

5 Privacy: card "What the coach sees" → read-only view, 3 anonymous totals, no names. Card "What the AI knows about me": 3 data rows each with toggle + Delete. Toggle "Anonymous nickname", links "Sources of calculations", "Export my data", red-outline "Delete my account" with confirmation dialog.

6 Settings: Language (English / Français / العربية, flips RTL), text size slider, dark mode toggle, daily tip time picker, reminders toggle, button "Demo mode: switch to coach".

7 Dark mode variant of Home and Me (bg #14141B, same pastel cards).Continue EcoSousse, coach side. Same system (reuse components): 2px black outline, hard shadow, radius 32, mascots, black pill buttons, EN/FR/AR RTL, 390x844. Bg #8FA3F0 with white rounded cards. Nav: Home, Create, Attendance, Report. Theme colors: Water #8FD3F4, Waste #C5E063, Energy #F7D95C, Mobility #F4A6D7, Food #FF9B7A.

1 Home: "Hello Ms Hela", day chips, big green challenge card with mascot and gauge 312/1000; card "Thursday 12:00 workshop · 18/30 signed up"; black "Create a challenge", outlined "Create an action".

2-4 Create challenge 1/3 to 3/3: "Which theme?" 5 colored cards with mascot, bg takes the theme color on tap, preset chips. "Which goal?" big "1,000 bottles" with live slider, duration chips 1/3/6 weeks, NEW toggle Individual / Collective / Team. "What participants will see" card preview, black "Launch challenge" → animation.

5 New action: title, date, map location picker, seats stepper − 30 +, waitlist toggle, black Publish → toast "Notification sent to participants".

6 Attendance: "18 / 30 present" huge counter, 5 first names with checkboxes that fill, black "Scan QR at entrance".

7 Anonymous report: "1,000 / 1,000 Goal reached", gauge, "57 active participants", "+18% vs previous period", note "Anonymous data. Groups under 5 hidden", bars by theme, no student names, button "See final report".

8 Final report: before/after campus slider, buttons Project (fullscreen) and Export PDF (loading → "Exported ✓").

9 NEW Geolocated mission: pin on campus map, colored by theme, with date and seats.

STATES (participant home variants): empty (encouraging mascot, "First gesture"), offline yellow banner "Offline: synced later" → "Synced ✓", sync error with Retry, paused contract greyed, finished challenge with confetti, full workshop.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eccaef10-ad10-439a-9fa9-80699e4ea73d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
