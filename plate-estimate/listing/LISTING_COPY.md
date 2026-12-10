# Plate Estimate Pro: Gumroad listing packet (paste-ready, NOT applied)

Product: https://pcfixitkits.gumroad.com/l/jqsuh (store pcfixitkits, creator "Handy Tools & Templates"). Free tool: https://fecklesspleb.github.io/plate-estimate/
Nothing in this folder has been applied to Gumroad. A human or Ranger applies it after QA, Vex and Mike sign-off.
Public identity is fecklesspleb. No real name appears anywhere in the packet.

## What is live right now (read from the public Gumroad page and the Pages site on Dec 10, 2026, VERIFIED)

| Item | Live state |
|---|---|
| Title | "Plate Estimate Pro: unlimited on-device photo calorie estimates" |
| Price | $5.00 one-time, license key on, "30-day money back guarantee" |
| Summary | Set (matches the earlier Dec 2 packet) |
| Description | Set (Dec 2 packet). Its first paragraph is "Try the free version first (3 photo scans a day): <url>" |
| Cover | One cover, 1280x720 PNG, sha256 81eb52f8...10f3 = the Dec 2 corrected cover (archive/cover-v2-live-since-2026-12-02.png) |
| Thumbnail | NONE (thumbnail_url is null) |
| Tags | Not visible on the public page (UNVERIFIED whether any are set) |
| Meta / share description | Gumroad builds it from the start of the description, so search results and share cards currently show "Try the free version first (3 photo scans a day): https://... Get a rough calorie range from a meal photo. The image model..." |
| Free site SEO (OG, Twitter, JSON-LD, og.png, sitemap) | Already live and identical to repo main 56a195d (VERIFIED, byte-compare of index.html). No site change in this PR. |

## The cover-image problem (VERIFIED)

1. The original cover (archive/cover-v1-text-clipped.png) ran its bottom line "No upload . No account . 3 free scans a day . $5 Pro" off the right edge, so the price showed as "$5 P". It was fixed on Dec 2 by splitting it into two lines (v2, live now).
2. v2 is still weak. On the product page the cover is shown about 670 px wide (the page data says 670x376 for a 1280x720 file), so its 22 px bottom lines render at about 11 px, which is hard to read on a phone. The listing also has no thumbnail, so the product is a blank tile in the store grid, the buyer library and the profile.

## The fix in this packet

| File | Size | Use |
|---|---|---|
| cover-1-main.png | 1280x720 | New first cover. Same design as v2 with text about twice as large and a 60 px right margin. Replaces v2. |
| cover-2-how-it-works.png | 1280x720 | Second cover: 3 steps, "runs in your browser, photo never uploaded", estimates-only line |
| cover-3-free-vs-pro.png | 1280x720 | Third cover: Free vs Pro, $5 one-time, link to the free site, honor-system line |
| thumbnail.png | 1200x1200 (square) | Product thumbnail. |

Gumroad's current spec (Help Center article 60 "Adding cover and thumbnail images", read Dec 10, 2026, VERIFIED): covers are PNG, JPEG, GIF or MOV, under 50 MB, up to 8 per product, rule of thumb 1280x720 at 72 DPI or more; thumbnails are optional and at least 600x600. Images over 4096 px on the long side are auto-resized. All four files meet that (see QA_BRIEF.md for the check commands). Images are typographic with no food photos and no people, matching og.png on the site.
Regenerate with `python3 make_assets.py` (Pillow and Liberation Sans needed).

Upload order: cover-1-main, cover-2-how-it-works, cover-3-free-vs-pro. Put thumbnail.png in the Thumbnail field. Remove the old v2 cover only after the new first cover is in place.
Alt text: the public page has an empty og:image:alt; whether the editor has an alt-text field is UNVERIFIED. If it does, use "Plate Estimate Pro: on-device photo calorie estimates".

## Title (unchanged)

Plate Estimate Pro: unlimited on-device photo calorie estimates

## Summary (unchanged, 210 chars)

On-device meal-photo calorie estimates. Your photo never leaves the browser. Free: 3 scans a day. Pro ($5 one-time): unlimited scans, history and CSV. Try it free: https://fecklesspleb.github.io/plate-estimate/

## Description (CHANGED: the opening paragraph is new so the search/share snippet is a real sentence)

> **For whoever applies this (Ranger): Keep the existing inline 600×600 plate image at the end of the live description; don't delete it when pasting.** The text below is the text part of the description only. It ends with the eating-disorder caution; the live inline image (a 600×600 PNG of the plate graphic, last element of `description_html`) stays after it. Paste only the text blocks, or re-insert the image at the end. See #8 (PE-LST-001).

Get a rough calorie range from a meal photo. The image model runs inside your browser, so your photo never leaves your device. No account, no app, no subscription.

Try the free version first (3 photo scans a day): https://fecklesspleb.github.io/plate-estimate/

$5 one-time — not a monthly plan. The free version includes 3 photo scans a day, unlimited manual dish picking, and today's log. Pro unlocks on your browser:

- unlimited photo scans
- history of past days
- CSV export of your log

Pro is a supporter / honor-system unlock stored in your browser and can be bypassed. The free version works without it.

How to unlock:

1. Open https://fecklesspleb.github.io/plate-estimate/
2. Paste the license key from your Gumroad receipt into the Pro section
3. Click Unlock. The key is checked once with Gumroad.

The tool recognises 101 common dishes (pizza, sushi, ramen, burgers, salads, desserts…). Mixed or unknown plates are forced to the nearest of those 101 labels; if it isn't sure, you pick the dish yourself. You choose the portion size, and the range shown is for a typical recipe.

It needs a recent browser with WebAssembly support. It was tested in desktop Chrome and in an iPhone-sized WebKit window; other browsers and real phones were not tested.

30-day money back guarantee.

Estimate only, not medical or nutrition advice. Don't use it for medical decisions such as diabetes or medication dosing, or if you have or are recovering from an eating disorder.

Diff against live: paragraph 1 is new, "Try the free version first" moves to paragraph 2, the "$5 one-time" sentence is merged into paragraph 3, and the browser-support paragraph is new. Every other sentence, including all disclaimers and the em dash in "$5 one-time — not a monthly plan", is word-for-word the live text. The inline image at the end of the live description is not in this text; keep it (see the note at the top of this section and #8). New first 150 characters (the snippet Gumroad uses): "Get a rough calorie range from a meal photo. The image model runs inside your browser, so your photo never leaves your device. No account, no app, no..."

## Tags (Share tab, Gumroad Discover section; tag limit UNVERIFIED, so in priority order)

1. calorie tracker
2. calorie estimate
3. meal photo
4. food log
5. on-device AI
6. privacy
7. CSV export
8. browser tool

## Leave unchanged
Name, price ($5 one-time), store and creator name, license key block, the fixed 30-day refund option, no product file.

## Honest expectations
- Gumroad Discover only lists a product after the account has a $100 balance from genuine sales, risk review, and at least one genuine sale (Gumroad Help Center, "Gumroad Discover", read Dec 10, 2026, VERIFIED). Tags will not bring Discover traffic yet. This packet mainly helps people who already land on the page (from the free site, search or a share) convert.
- Sales so far: the only sale is a $0 test purchase (Forge handoff, VERIFIED from the handoff note). Nothing here claims sales, reviews, ratings or users. Conversion lift is ESTIMATED and unmeasured.
