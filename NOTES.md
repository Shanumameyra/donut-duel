# Build notes — Donut Duel: The 1 kg High-Protein Recipe (batch 18, BUILD ONLY)

- Bounty: u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
- Title: "Donut Duel: The 1 kg High-Protein Recipe"
- Prize: $2 (1st place only, winner takes the pool)
- Fee: FREE (entryFeeUsd null, entryFeesUsd "0.00", verified via API 30 Nov 21:05 WIB)
- opensAt: 2026-11-30T14:00:00Z = 30 Nov 21:00 WIB (build started after opensAt ✓)
- Deadline: 2026-12-01T14:00:00Z = 1 Des 2026 21:00 WIB
- Account: @rapid-pika-70 only. Wallet: 8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr
- Session start: 2026-11-30 ~21:07 WIB (subagent spawn; repo created 21:27 WIB)
- Repo: Shanumameyra/donut-duel (public)
- Harness: program/v1, sandbox no network; program writes one text to /output/entry.txt
- Gate: UTF-8 text, 1-1000 characters, not only whitespace
- Judge: pastry-chef brief (z-ai/glm-5.3-flash), pairwise, 3 Swiss rounds + playoff top 3;
  criteria in order: (1) complete recipe on 1 kg high-protein flour with exact
  amounts, timed steps, two toppings; (2) sounds genuinely delicious;
  (3) clear for a beginner; (4) measurements right; (5) high-protein flour
  handled well + three specific tips.
- Blind rounds: 3 rounds (30 Nov 22:00 UTC, 1 Des 06:00 UTC, 1 Des 14:00 UTC final);
  no live rank/score visible; 33 submissions already in at kit fetch.
- Baseline: none published (baseline null in kit). No leaderboard visible (blind).
  Top-1 calibration: cannot compare to a visible top 1 — bounty is blind; entry
  calibrated to the judge brief instead (see recipe design below).

## Entry: "Golden Cloud Donuts"

- One complete recipe, 991 characters / 995 bytes (gate 1-1000 on both counts).
- Baker's percentages on 1000 g flour: milk 420 ml + eggs 200 g = 62% hydration;
  sugar 120 g (12%); butter 120 g (12%); salt 18 g (1.8%); instant yeast 12 g
  (1.2% — enough to lift an enriched dough in 60-90 min). Total dough ~1900 g,
  about 30 donuts at ~60 g each.
- High-protein flour handling: butter beaten in only after the dough is smooth
  (fat late so it cannot block gluten), 20 min rest to relax the gluten, knead
  to windowpane, two rises with a poke test — tender crumb, not tough/chewy.
- Two toppings: vanilla glaze + cinnamon sugar. Three tips: oil temp 170-175°C
  (greasy if cooler), never over-proof (poke dent test), cool on a rack not
  paper towels (crisp crust).
- main.ts written in 2 messages (write + append) per entrypoint rule; recipe
  text authored fresh from the brief, not copied from any old entry.

## Local tests (organizer-equivalent, run as the grader would)

- `node main.ts` exit 0; /output/entry.txt = 991 chars / 995 bytes, inside the
  1-1000 gate, non-whitespace, no trailing newline — GATE PASS.
- Content checklist (22 checks, scripted): all required elements present —
  flour/yeast/sugar/eggs/milk/butter/salt exact amounts, knead times, 20 min
  rest, both proof times + temps, fry temp + time, both toppings, all three
  tips, yield — ALL PASS.
- Determinism: two separate runs byte-identical, sha256
  7ad446d8ab8a65bc7ab377a41f27d32f3bfe26721a68bb1f2e2f18fcf45d7d82.
- `grade-local`: NOT runnable for this bounty — CLI reports the scorer and
  reference data are not published in the kit ("the house grades it from its
  competition directory"), so the manual gate + checklist run above is the
  organizer-equivalent test available locally.
- No network, no file reads outside the repo, no secrets in main.ts.

## Repo history note

- First push (commit 6e9a4794...) accidentally included the kit files
  (kit.json, kit.tar.gz 17 MB, extracted kit dir with house CLI). That commit
  was rewritten: repo force-pushed from a clean folder containing only the
  entry files (main.ts, package.json, README.md, LICENSE, .makefun/owner.json,
  NOTES.md, muse-usage.jsonl). Final HEAD below; nothing submitted yet, so the
  rewrite is safe. Kit files stay in the workspace folder only, not in git.

## Repo commit

- Final HEAD: 021cb8c9a4b0a6b81c813d00082a999e8d730b66 (verified via git ls-remote)
- URL: https://github.com/Shanumameyra/donut-duel
