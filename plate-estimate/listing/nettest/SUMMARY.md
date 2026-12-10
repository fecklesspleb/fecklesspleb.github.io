# Network test: does a photo scan on the live Plate Estimate site upload the photo?

**Verdict: PASS.** On the live free site, a photo scan made no request that carried image bytes. The only third-party request was one GoatCounter ping with an event name and nothing else.

Run: Dec 10, 2026, about 12:02 PM ET. Site: https://fecklesspleb.github.io/plate-estimate/ (cache-busted with `?nettest=<ms>`).
Tool: Playwright 1.65.2 with headless Chromium, in /workspace/bolt/plate-seo/nettest/. Script: nettest.mjs. Requests were recorded with the Chrome DevTools Protocol `Network` domain (it sees fetch/XHR, beacons and WebSockets, and main-page requests) and cross-checked against the saved HAR (same 15 entries).
Test photo: `test-meal.jpg`, 184,565 bytes (about 180 KB), a 660x660 JPEG made by upscaling the test photo sushi.jpg from the old test set. Uploaded through the app's file input `#photo`.

## What happened
Status after the scan: "Done. Check the guess, then set the portion." Top guess: Sushi · 94%. Estimate rendered: "About 170–290 kcal" (screenshot-after-scan.png). The scan finished, so the flow under test did run.

## Every request (15, in order)

| # | Phase | Method | Type | Status | Request body bytes | URL |
|---|---|---|---|---|---|---|
| 1 | load | GET | Document | 200 | 0 | https://fecklesspleb.github.io/plate-estimate/?nettest=... |
| 2 | load | GET | Stylesheet | 200 | 0 | .../assets/style.css |
| 3 | load | GET | Script | 200 | 0 | .../assets/config.js |
| 4 | load | GET | Script | 200 | 0 | .../assets/app.js |
| 5 | load | GET | Script | 200 | 0 | .../assets/core.js |
| 6 | load | GET | Script | 200 | 0 | .../assets/model.js |
| 7 | load | GET | Script | 200 | 0 | .../vendor/ort/ort.wasm.min.mjs |
| 8 | load | GET | Fetch | 200 | 0 | .../data/dishes.json |
| 9 | photo scan | GET | Fetch | 200 | 0 | .../model/manifest.json |
| 10 | photo scan | GET | Image | 200 | 0 | blob:https://fecklesspleb.github.io/... (local preview; a `blob:` URL is resolved inside the browser and is not a network transfer) |
| 11 | photo scan | GET | Fetch | 200 | 0 | .../model/model_q8.onnx.part0 |
| 12 | photo scan | GET | Fetch | 200 | 0 | .../model/model_q8.onnx.part1 |
| 13 | photo scan | GET | Script | 200 | 0 | .../vendor/ort/ort-wasm-simd-threaded.mjs |
| 14 | photo scan | GET | Fetch | 200 | 0 | .../vendor/ort/ort-wasm-simd-threaded.wasm |
| 15 | photo scan | GET | Fetch | 200 | 0 | https://plate-estimate.goatcounter.com/count?p=scan&e=true |

Requests 1-14 are same-origin (fecklesspleb.github.io). No model CDN exists; the model is served from the site.
Request 15 is the only cross-origin request: GoatCounter, query string `p=scan` and `e=true` only, GET, no body, no Referer header, no cookie.

## Image-byte checks
Each request URL and body was checked for: JPEG magic (FF D8 FF), PNG magic, the strings `data:image` and `/9j/`, and the first 64 bytes / base64 of the test photo. **Result: 0 hits on all 15 requests.** All request bodies are empty.
- WebSockets opened: 0. Beacons (`sendBeacon`/`Ping`): 0.
- Cookies in the HAR: 0 (request and response). The HAR was also scrubbed of Cookie/Authorization/Set-Cookie headers and has response bodies omitted.
- Page CSP (from index.html): `connect-src 'self' https://api.gumroad.com https://plate-estimate.goatcounter.com`; no Gumroad request happened in this run (only a license check on Unlock would do that).

## Limits
- One run, one browser (headless Chromium), one photo. Not Firefox, Safari or a real phone.
- This is a recorded-network test of one flow (choose photo -> scan -> result). It does not cover the license-unlock flow (which sends only the typed key to api.gumroad.com, per the code) or CSV export.
- Evidence is only as good as what the browser reports to CDP; DNS/TLS-level traffic is not separately captured.

## Files
- har/plate-estimate-live.har (cookies/headers scrubbed)
- requests.json (all recorded requests with body size and image-byte flags)
- screenshot-after-scan.png, test-meal.jpg, nettest.mjs
