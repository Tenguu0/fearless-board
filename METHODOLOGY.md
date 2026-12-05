# Methodology — Fearless Board

## The problem (Category 2)

Pro League of Legends coaches prepare drafts on spreadsheets. Since Fearless
Draft became the standard in 2025, that spreadsheet has a moving target: every
pick in Game 1 removes a champion from Games 2–5, every pick in Game 2
removes another from Games 3–5, and by Game 5 half the roster can be gone.
A coach who loses track bans the wrong champion or plans around a pick that
is no longer legal.

## Approach

1. **Read the rules first.** The draft order, the Fearless lockout and the
   ban-carry-over exception were taken from the official format and verified
   against multiple sources before any code was written.
2. **Engine before UI.** The draft rules live in a pure-TypeScript engine
   (`src/lib/fearless.ts`) with no UI dependencies. It was verified with 19
   automated tests covering the 20-step draft order, Full vs Soft lockout,
   bans not carrying over, pool math (10/20/30/40/50), series flow and undo.
   Only after the engine was green did the UI get built on top of it.
3. **Real data, no keys.** Champion data comes from Riot Data Dragon, a free
   public CDN that needs no API key. The app fetches the latest patch at
   runtime, caches it locally, and falls back to a bundled snapshot offline.
4. **Built as a JetBrains project.** The repository is a WebStorm project
   (`.idea` committed). The AI-assisted build is documented in
   `AI_SHOWCASE.md`.

## How it solves the category's problem

- **Eliminates spreadsheet chaos:** the draft board is the single source of
  truth for the series — picks, bans, score and history in one place.
- **Makes Fearless legible:** locked champions are greyed out with the game
  they were picked in; the pool counter shows exactly how the roster shrinks.
- **Answers the coaches' questions:** "Which champions can we still pick in
  Game 4?" and "What did the opponent already burn?" are visible at a
  glance, without cross-referencing sheets.
- **Stage-ready:** the draft sheet export gives coaches a printable record
  to take to the stage.

## What it is not

- It does not predict match outcomes or claim win-rate accuracy — there is
  no predictive model in this version.
- It does not use live match data. GRID esports data is available for the
  hackathon and an aggregate tendency engine is planned, pending approval
  to process the official GRID starter dataset.
