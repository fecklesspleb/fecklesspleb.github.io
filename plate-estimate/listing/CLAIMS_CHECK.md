# Claim check: every factual statement in the listing copy and covers, with its source

Sources are files in this repo at main 56a195d unless noted. "VERIFIED" means read from the named source on Dec 10, 2026.

| Claim | Where used | Source | Label |
|---|---|---|---|
| Photo never leaves the device / runs in the browser | description, summary, cover 1 and 2, thumbnail text | README.md ("computed in your browser. The photo is never uploaded"); privacy.html | VERIFIED by network test on the live site, Dec 10, 2026 (headless Chromium via Playwright, 184 KB JPEG through the app file input): 15 requests, all same-origin assets/model except one GoatCounter GET `?p=scan&e=true` (event name only); 0 image bytes, 0 request bodies, 0 WebSockets, 0 beacons, 0 cookies. See `listing/nettest/SUMMARY.md`. Limits: one run, one browser, the photo-scan flow only |
| No account, no app, no subscription | description | README.md ("No server, no API keys, no cookies"), index.html meta ("No sign-up"); Gumroad product is a one-time $5 | VERIFIED |
| Free: 3 photo scans a day, unlimited manual dish picking, today's log | description, cover 1 and 3 | README.md; index.html line 108 | VERIFIED |
| Pro: unlimited scans, history of past days, CSV export | description, cover 3 | README.md; index.html lines 99-108 | VERIFIED |
| $5 one-time | all | Live Gumroad page price_cents 500, one-time (not recurring) | VERIFIED Dec 10 |
| 101 common dishes; unknown plates forced to nearest label; user picks dish if unsure | description | NOTES.md "Recognition" | VERIFIED |
| User chooses portion; range is for a typical recipe | description | README.md ("You confirm the dish and portion") ; NOTES.md "Calories" | VERIFIED |
| Pro is an honor-system unlock stored in the browser and can be bypassed | description, cover 3 | NOTES.md "Paywall is honour-system" | VERIFIED |
| License key checked once with Gumroad | description | README.md, NOTES.md | VERIFIED |
| Tested in desktop Chrome and an iPhone-sized WebKit window; others not tested | description | NOTES.md "Browsers" | VERIFIED |
| Needs WebAssembly | description | NOTES.md "Browsers" | VERIFIED |
| Estimate only, not medical or nutrition advice; diabetes/eating-disorder caution | description, cover 2 | live description (Lex conditions, unchanged wording) ; NOTES.md "Health wording" | VERIFIED |
| 30-day money back guarantee | description | Live Gumroad refund_policy.title | VERIFIED Dec 10 |

Not claimed anywhere: accuracy percentages, sales, reviews, ratings, user counts, "AI-powered nutrition", dietitian review, real-time anything, or any iOS/Android app (the Android app is a separate parked product).
