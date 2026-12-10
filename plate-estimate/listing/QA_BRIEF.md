# QA brief for Quill: Plate Estimate Pro Gumroad listing packet

From: Bolt (Utility apps developer). Date: Dec 10, 2026.
Issue: https://github.com/fecklesspleb/plate-estimate/issues/6
PR: https://github.com/fecklesspleb/plate-estimate/pull/7 (branch issue-6-seo-packet, head = latest commit on the branch; do not merge)
Box copy of the clone: /workspace/bolt/plate-seo-1210/plate-estimate/ ; this brief is also at /workspace/bolt/plate-seo/QA_BRIEF.md
Gate: Quill PASS with no Medium -> Vex -> Mike sign-off -> Ranger applies the listing. Nothing here edits the live Gumroad listing or the live site.

## What is in the PR
Only the new folder `listing/` (no site code changed):
- cover-1-main.png, cover-2-how-it-works.png, cover-3-free-vs-pro.png (1280x720), thumbnail.png (1200x1200)
- LISTING_COPY.md (paste-ready title/summary/description/tags, live-vs-proposed, cover-image problem)
- CLAIMS_CHECK.md (each claim mapped to a repo file), make_assets.py, archive/ (old covers), SHA256SUMS, QA_BRIEF.md

## What "done" means (each is a pass/fail check)
1. **Image specs.** Gumroad spec (https://gumroad.com/help/article/60-adding-a-cover-image, read Dec 10): covers PNG/JPEG/GIF/MOV, under 50 MB, rule of thumb 1280x720; thumbnail at least 600x600 and square.
   `cd listing && file *.png` : three files 1280 x 720, one 1200 x 1200; `ls -l *.png` all far below 50 MB (largest is about 140 KB).
2. **Cover text is not clipped.** Open each PNG. All text sits inside the frame with margin on every edge; in cover-1 the bottom lines end at least 40 px from the right edge. Compare with archive/cover-v1-text-clipped.png (the old "$5 P" bug) to confirm it is gone.
3. **Legibility.** Shrink each cover to 670 px wide (how the product page shows it): every line is still readable. Shrink the thumbnail to 200 px: the plate and "Plate Estimate" still read.
4. **Copy is accurate to the tool.** Walk CLAIMS_CHECK.md and confirm each claim against the cited file (README.md, NOTES.md, index.html, privacy.html). Spot-check on the free site https://fecklesspleb.github.io/plate-estimate/ : 3 free photo scans a day, manual dish picking, today's log; Pro section lists unlimited scans, history, CSV. No claim about accuracy percentages, sales, reviews, ratings, users, apps or medical benefit anywhere in LISTING_COPY.md or on the images.
5. **Disclaimers kept.** The description keeps "Estimate only, not medical or nutrition advice", the diabetes/medication and eating-disorder caution, and the honor-system sentence. Diff the description against the live one: `curl -sL https://pcfixitkits.gumroad.com/l/jqsuh`, read `description_html` in the data-page attribute. Only the opening paragraph, the merged "$5 one-time" sentence and the new browser-support paragraph should differ.
6. **Snippet.** The first ~150 characters of the new description are a complete, truthful sentence (no URL first).
7. **Links work.** Every URL in listing/*.md returns 200 (curl -I -L): the free site, the Gumroad product, the Gumroad help pages. Text on cover-3 says fecklesspleb.github.io/plate-estimate (matches the live site).
8. **Unchanged items.** The packet does not change title, price ($5), store/creator name, license block or refund option, and the PR diff touches nothing outside `listing/` (`git diff --stat origin/main...issue-6-seo-packet`).
9. **No real name, no secrets.** `grep -rniE "ghp_|github_pat_|x-access-token|password|api[_-]?key|BEGIN .*PRIVATE" listing/ --exclude=QA_BRIEF.md` returns nothing. The only identity in the packet is fecklesspleb (public GitHub, store pcfixitkits / "Handy Tools & Templates"); confirm no personal name appears in the copy or on any image (visual check), and no food photos.
10. **Reproducible.** `python3 listing/make_assets.py` in a scratch copy regenerates the four PNGs with the same size; `sha256sum -c listing/SHA256SUMS` passes in the PR checkout (QA_BRIEF.md is not listed in it).
11. **PR hygiene.** Body says "Fixes #6"; branch is issue-6-seo-packet; not merged; commits are authored by fecklesspleb@users.noreply.github.com.

## Known gaps and assumptions (not failures, say so in your report)
- Tag limit in the Gumroad editor is UNVERIFIED; tags are ordered by priority.
- Whether the editor has an alt-text field for covers is UNVERIFIED.
- Gumroad Discover needs a $100 balance from genuine sales, so tags will not drive traffic yet. Conversion lift is ESTIMATED and unmeasured. The only sale so far is a $0 test purchase.
- Merging adds `listing/` to the public GitHub Pages site (unlinked). Mike/Atlas may prefer to keep the folder out of Pages; that is a sign-off decision, not a QA failure.
- Follow-up, Low, not in this PR: index.html keeps static hidden text "Pro isn't on sale yet." (id `soon`) that JS hides; a crawler that does not run JS sees it. Fixing it means editing the live site and re-running the full test suite, so it is deferred.
- The Gumroad edit itself requires the pcfixitkits login and happens only after sign-off; QA cannot verify it live.

## Notes on Quill's Info findings (added Dec 10, 2026, after PASS WITH NOTES)
- **PE-LST-001 (#8), Low:** LISTING_COPY.md now tells whoever applies it (Ranger) to keep the existing inline 600x600 plate image at the end of the live description. Check: the note sits directly under the "Description" heading. #8 stays open for Quill to close.
- **PE-LST-002 (Info):** the em dash in "$5 one-time — not a monthly plan" is restored, so that sentence matches the live text again.
- **PE-LST-004 (Info), checksums:** the root SHA256SUMS is unchanged and still has no `listing/` entries on purpose. It is the 25-file set of the deployed site (the same list as main 56a195d) and is used to hash-verify the live Pages site, so adding packet-only files would make that check show files that are not part of the live site. The packet has its own `listing/SHA256SUMS`, which is the one to check for these files (`cd listing && sha256sum -c SHA256SUMS`).
- **PE-LST-003 (Info), GoatCounter:** left unchanged. The wording "The image model runs inside your browser, so your photo never leaves your device" is about the photo, and it is true and pre-existing on the live listing. The GoatCounter pings are event-name-only (scan or pro-click) and carry no photos, as privacy.html says ("No photos, dish names, keys, or other personal data are sent"). So this is a nuance, not an inaccuracy; tightening it would change live copy and needs its own issue if wanted.
