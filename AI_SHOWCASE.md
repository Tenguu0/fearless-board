# AI-Powered Workflow Story — Fearless Board

*Submission for the Best AI-Powered Workflow Story bonus prize (Cloud9 x
JetBrains Hackathon 2026).*

## Tools used

- **WebStorm (JetBrains IDE)** — the project is a WebStorm project. The
  `.idea` folder is committed in this repository as evidence. All
  development, refactoring and code inspection happen in the IDE.
- **Muse (Meta AI coding agent)** — the coding agent that built the
  application, working inside the WebStorm project and guided by the
  hackathon's judging criteria.
- **JetBrains Air Context CLI (`jbcontext`)** — semantic indexing of the
  codebase, used by the agent to navigate the project (status: being set up
  after the hackathon trial codes arrive; this file will be updated with
  the results).

## How AI accelerated the build

1. **Criteria-first, not code-first.** Before writing anything, the agent
   read the official rules and judging criteria in full, then chose the
   concept (a Fearless Draft organizer) by scoring it against all five
   equally weighted criteria.
2. **Research as a subagent.** A dedicated research pass verified the
   Fearless Draft rules, the official GRID dataset, the Data Dragon API and
   the previous year's winners — and caught the key differentiation: a plain
   draft simulator had already won in 2025, so the entry needs real-data
   tendency analysis, not just a board.
3. **Engine before UI, test-driven.** The draft rules were implemented as a
   pure-TypeScript engine and verified with 19 automated tests (draft order,
   Full/Soft lockout, ban carry-over, pool math, series flow, undo) before
   any UI code existed. The UI was then built by a second agent against the
   engine's typed API, and verified with a build + a simulated full-series
   run.
4. **Verification at every step.** Every claim in this repo is checked, not
   asserted: the build is typechecked, the engine is test-covered, the data
   source is a live public CDN with a bundled fallback.

## What AI did not do

- AI did not invent the rules or the data: every rule was verified against
  official or multiple independent sources, and every number in the app
  comes from Riot Data Dragon.
- AI did not submit anything: the Devpost submission is made by the entrant
  after previewing the entry.

## Challenges AI helped solve

- **Fearless edge cases:** the difference between Full and Soft lockout,
  and the fact that bans never carry over while picks do, are easy to get
  wrong in a UI. Encoding them in a tested engine first made the UI a thin
  layer over correct logic.
- **Data without keys:** finding a zero-signup data source (Data Dragon)
  kept the project deployable as a static site with no backend and no
  secrets.
