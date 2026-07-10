# Cricket at Trent Bridge 🏏

A tiny static website that answers one question: **what cricket is on at Trent Bridge for the rest of 2026?**

It lists every match at the ground — Nottinghamshire men (County Championship, Metro Bank One-Day Cup, Vitality Blast), The Blaze (women), Trent Rockets (The Hundred), England internationals and any finals hosted there — with a link to buy tickets for each. Past matches are hidden by default; filter by competition or flick the “Past matches” switch.

The design leans into Nottinghamshire's green and gold: a deep-green hero with at-a-glance season stats, a featured **“Next up”** card with a live countdown to the first ball, month-by-month fixture cards, and light/dark themes (it follows your OS, with a manual toggle in the top bar).

No build step, no dependencies — just HTML, CSS and a bit of JavaScript, so it deploys straight to GitHub Pages.

## Files

| File | What it is |
|------|------------|
| `index.html` | Page shell — header, filter bar, footer |
| `styles.css` | Nottinghamshire green & gold theme (light + dark) |
| `fixtures.js` | **The fixture list** plus the code that renders it (cards, stats, countdown, theme toggle) |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Updating the fixtures

All the matches live in the `FIXTURES` array at the top of **`fixtures.js`**. To add, remove or fix a match, edit that one array — each entry is a small object with `start`/`end` dates, `comp`, teams and an optional `ticket` link. The format is documented in a comment right above the array.

After editing, bump `LAST_UPDATED` (also near the top of `fixtures.js`) so the footer shows the new date.

> The fixtures were compiled from public sources in July 2026. Dates, times and ticket links can change — the site footer tells visitors to confirm on the [official Trent Bridge fixtures page](https://www.trentbridge.co.uk/cricket/first-xi-fixtures.html) before buying.

## View it locally

From the repo folder:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000>. (Opening `index.html` directly also works.)

## Publish on GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
4. Choose your branch and the `/ (root)` folder, then **Save**.
5. After a minute the site is live at `https://<your-username>.github.io/TrentBridgeFixtures/`.

## Notes

An unofficial, fan-made guide. Not affiliated with Nottinghamshire CCC, The Hundred or the ECB.
