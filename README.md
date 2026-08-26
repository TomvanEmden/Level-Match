# Level-Match

A wordless way for two people to indicate what they want, right now — and to see where their wants overlap, even when they're not in the same room.

## What's new in this version
- **Pairing is permanent.** You scan a code once, in person. After that, both phones remember the pairing (just the pairing code, stored only on that phone) and reconnect automatically every time you open the app — no re-scanning.
- **Works apart.** Since pairing now persists, either of you can set your toggle/slider from anywhere with an internet connection, and the other sees it whenever they open the app.
- **Match-only visibility.** Neither of you ever sees the other's individual toggle or level — not a color, not a position on the slider, not even a hint that they've set something. The only thing that ever becomes visible is the outcome once you're *both* set to "I want this": the lower of your two levels, e.g. Intimate + Kiss → shows **Kiss**, highlighted in gold, for both of you at once. This is deliberate: showing individual levels beforehand tends to create pressure ("they want more than me, do I need to match that?") or feel like rejection when one of you is set lower or hasn't opted in yet. Keeping it match-only — the same principle dating apps use for mutual likes — means nobody is ever exposed for wanting more, less, or nothing at all.

## How it stays private
- **No names, accounts, phone numbers, or profiles** — ever.
- **No history.** Only the *current* value for each of you is stored, and each update overwrites the last. There is no log of past states, times, or changes.
- **No partial exposure.** Your individual toggle/level is never sent to your partner's screen in any visible or implied form (no color, no vibration, no marker) — only the shared outcome, and only once both of you are opted in.
- **Nothing personally identifying is stored anywhere** — only two tiny objects (`{want, level}`) sitting under a random, unguessable pairing code.
- **Unpair any time** to permanently erase that pairing's data from the relay.

### The honest tradeoff
To work across distance and stay paired after you close the app, the two phones can no longer talk directly to each other (that only works while both apps are open at once, in the same moment). This version uses a small free relay (Firebase Realtime Database) that holds only the current signal, keyed by a random pairing code — nothing else. Anyone who somehow obtained that exact code could read or write to that pairing, the same way anyone with a private video-call link could join it. The code is never guessable (it's a random 32-character string) and is only ever shared by one phone scanning the other's screen in person.

## One-time setup (you, the person hosting the app — about 3 minutes)
1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a free project (any name).
2. In the left sidebar, open **Build → Realtime Database**, click **Create Database**, choose any region, and start in **locked mode**.
3. Go to the **Rules** tab and replace the rules with:
   ```json
   {
     "rules": {
       "pairs": {
         "$code": {
           ".read": true,
           ".write": true
         }
       },
       ".read": false,
       ".write": false
     }
   }
   ```
   This means: nobody can browse the list of pairings, but anyone who already has a specific pairing code can read/write only that pairing — nothing else.
4. Back on the Realtime Database page, copy the **database URL** shown at the top (looks like `https://your-project-default-rtdb.firebaseio.com`).
5. Open `config.js` in this folder and paste it in:
   ```js
   window.SIGNAL_CONFIG = {
     firebaseDbUrl: "https://your-project-default-rtdb.firebaseio.com"
   };
   ```

That's the only setup step. No SDK, no backend code to write or maintain.

## Getting it onto your phones
Needs HTTPS hosting for the camera and "Add to Home Screen" to work:
1. **GitHub Pages** — new repo, upload all files (`index.html`, `config.js`, `manifest.json`, `sw.js`, `icon.svg`), enable Pages in settings.
2. **Netlify Drop** — drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant URL.

Then on both phones: open the URL → browser share menu → **Add to Home Screen**.

## Pairing (once, in person)
1. One person taps **Pair with partner → Create a pairing**, shows the QR (or the short code beneath it).
2. The other scans it with **any camera app** — their regular phone camera works fine now, not just the in-app scanner — which opens the page and offers to join automatically. Or they tap **Pair with partner → Join a pairing** inside the app and scan/type it there.
3. Done — permanently paired. Neither of you needs to do this again unless you tap **Unpair**.

## Using it apart
Just open the app and set your toggle and slider — no need to be near each other or open it at the same time. The other person sees your current signal next time they open the app, or live if they already have it open.

## Nudges & shift accents
- **One control, not two.** The toggle is gone. The slider itself now starts at "Not right now" on the far left — drag it at all and you're signaling Hug through Intimate.
- **"Surprise me" and "Anything" are two separate choices**, both past Intimate on the slider. "Surprise me" (🎲) lets you bound it with a small range slider — e.g. "somewhere between Cuddle and Kiss." "Anything" (∞), at the very end, means genuinely no boundaries — no range to set, it just means the full spectrum is open.
- **Gold is reserved for the match, and only the match.** The original amber/gold only ever meant "this is what you both agreed on." "Surprise me" and "Anything" now use colors already in the original palette (a deep wine extending the existing red family, and the same off-white used for the main text) — no new hues introduced.
- **Tick labels now line up with the slider.** They're placed at the exact percentage where each zone actually starts, instead of being evenly spaced regardless of how much room each zone takes up (Hug–Intimate span more of the track than Surprise or Anything do).
- **Overlapping ranges, not just numbers.** The shared outcome is now computed as the overlap between whatever each of you set (a single level, or a "Surprise me" range). If you land on Intimate and they set "Surprise me: Dance–Kiss," the outcome is capped at Kiss — the overlap of what you both said yes to. If your ranges don't overlap at all, you'll see a gentle "you both want something, but not the same thing yet" instead of a false match.
- **Ask them to narrow it down.** If the resulting overlap is still a wide range rather than one clear point, a small "Ask them to narrow it down" button appears. Tapping it sends a plain nudge (vibration + prompt) — no specifics, just a request to tighten things up.
- **A silent nudge, not a leak.** As soon as one of you makes a choice, the other gets a distinct gentle vibration and a text prompt — *"Your partner made their choice — your turn"* — with zero information about what was chosen. This is the one deliberate exception to "match-only visibility": it speeds things up without exposing anyone's actual want.
- **The common level already updates live.** Once matched, if either of you moves your slider afterward, the shown level recalculates immediately for both of you — it was always live, not a one-time snapshot.
- **Shift accents.** When the shared level moves after a match (because someone adjusted), the number does a quick warm gold pulse with a rising ↑ if it went up, or a settling dip with a cool ↓ if it went down — plus a matching short vibration. Purely a "felt" cue, no numbers or history attached to it.

## A note on discretion
Plain dark screen, no branding, no push notifications, no visible history. A change from your partner triggers a quiet vibration, not a banner or sound.
