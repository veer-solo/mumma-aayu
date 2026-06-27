# Mumma & Aayu — project brief

A love-letter app for my mother, delivered as an installable Android app (PWA → APK).
Two halves living side by side, navigated by sliding panels:
1. **Mumma's Corner** — a warm daily home screen for her.
2. **Aayu** — a baby she nurtures (feed, bathe, sleep, play, dress) who grows and adores her.

The whole point is to make her feel like the most loved person on earth. Keep that the north star.

## Tech & workflow (no build step)
- Static PWA: `index.html` (app + logic), `manifest.json`, `sw.js`, `icon-*.png`. Plain HTML/CSS/JS, no framework.
- **Preview locally:** from this folder run `python -m http.server 8000` then open `http://localhost:8000` (a server is needed so the service worker + manifest work; opening the file directly won't register them).
- **Deploy:** push to a GitHub Pages repo (same as the ARISE site).
- **Make the APK:** paste the GitHub Pages URL into PWABuilder.com → it generates a signed `.apk` → install on her Android.

## Conventions (follow these)
- **All customizable content lives in the `CONFIG` object** at the top of the `<script>` in index.html. Add to CONFIG, don't hardcode in logic.
- **Aayu is original SVG art.** Never use copyrighted/branded characters. The character markup is the `aayuSVG()` function.
- **SVG class changes MUST use `el.setAttribute("class", …)`, never `el.className`** (setting `.className` on an SVG element silently fails). `classList.add/remove` is fine.
- Warm, rounded, nostalgic aesthetic. Palette tokens are the CSS `:root` vars (gold/rose/mint/cream). Big tap targets, large readable text (she's ~50s).
- Persist state in `localStorage` via the `store` helper, wrapped in try/catch.

## Emotional safety rules (non-negotiable)
- Aayu **never gets sick and never "dies."** No health/decay punishment.
- When uncared-for, the worst he does is a gentle **"Aayu misses you"** with teary eyes — never guilt or pressure, never "you neglected me."
- Every caring action shows one of the love lines (Aayu loves you, you're the best mother…). Keep these abundant so they don't repeat soon.

## Locked spec (from her son's answers — build to this, don't re-ask)
**Aayu:** baby boy, fair skin, brunette hair, soft pink cheeks, chubby/healthy. Name said aloud as "AA-yu" (आयु).

**Rooms, slide order (left→right):** Mumma's Corner → Kitchen → **Bichroom** (bedroom — spelled exactly "Bichroom", an intentional family word) → Bathroom → Garden (play) → Wardrobe → Game Room. Mumma's Corner is the landing panel.

**Mumma's Corner (keep all of it):** time-of-day living sky + greeting ("good morning momma / afternoon mumma / evening mummy / night mumma", English only, with love emoji), date, live weather, note of the day, gentle reminders with custom time + notifications, memory of the day, a thought to carry, Call/WhatsApp buttons.

**Kitchen (done):** Aayu in highchair with bib, kitchen background, tap-to-feed. Foods: milk bottle, baby food, pancakes, chickpea gravy, dry moong dal sabji, noodles, veggies, carrot — **add kheer and khichdi** (and similar she'd love). Feeding → laugh + giggle + love line + tummy fills.

**Bichroom:** baby-themed bedroom, a lamp on the slide; tap the lamp → Aayu cuddles a soft toy and sleeps. **Bedtime lullaby = her son's recorded voice** (audio file in /voice, referenced in CONFIG) — emotional bridge to the voice-note idea.

**Bathroom:** baby bathtub with floating toys; wash with soap + shampoo, wipe with towel, pop soap bubbles for fun. Giggles throughout.

**Garden (play):** outdoor garden background; tap toys → giggles + sounds; **"talk to Aayu"** → he babbles a cute line back (Web Speech API ok, keep it baby-cute).

**Wardrobe:** 12–15 baby outfits incl. animals: dinosaur, tiger, lion, cat, dog, hippo, pig, fox, elephant + add bunny & bear. Plus the special **Kanhaji outfit**: peacock feather (mor-pankh) in hair, small crown/mukut, yellow dhoti, beaded jewelry, little flute (bansuri). Also 5–6 hats and 5–6 glasses (sunglasses, round "Gandhi" glasses, party hat, topi, winter beanie, etc.). **Everything unlocked from day one** (no paywalled outfits).

**Game Room:** 1–2 simple joyful mini-games (e.g. catch the falling stars, peekaboo) that earn coins.

**Growth/leveling:** Aayu levels up as she cares for him and slowly grows (newborn → baby → toddler). Keep progression **slow — a few days per stage** (she should not blitz through it).

**Wallpapers:** a few themed wallpapers per room she can switch between. **No family-photo option** (she declined).

**Personal "happy tears" layer:**
- One-time opening from her son: "Mumma, meet Aayu. I made him so you're never without love nearby. — your son."
- **Love streak:** "You've loved Aayu for 7 days straight 💛."
- **Hidden letters** that unlock at milestones (level 5, 10, …) — longer heartfelt notes she discovers over time.
- **Milestone moments:** e.g. "Aayu said his first word… Mumma!" tied to her care.
- Expand the love-lines list to many entries so it never repeats soon.

**Sound:** gentle baby giggle on feed/play/new-outfit, soft "Aayu misses you" sob when hungry, warm calming background music (toggle). Real audio files go in `/sounds` and `/voice`; reference them in `CONFIG.sounds`. The built-in synth tones are placeholders until real clips are added. Good free source: Pixabay (no-attribution).

## Stage status
- **Stage 1 — DONE:** Mumma's Corner + Kitchen + Aayu character (happy/laugh/hungry/sleep moods) + sliding + sound scaffold + love toasts + reminders/notifications + icons.
- **Stage 2 — NEXT:** Bichroom, Bathroom, Garden, Wardrobe (incl. Kanhaji) + all outfits/hats/glasses + bath/sleep/play interactions + per-room wallpapers.
- **Stage 3:** Game Room + coins + leveling/growth + opening message + love streak + hidden letters + milestones, then APK packaging.

## House rule
Before building a new stage, confirm the plan with me first, then go.
