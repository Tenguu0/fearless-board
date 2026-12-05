# Fearless Board — LoL Fearless Draft Organizer

A coaching tool for professional League of Legends teams competing under
**Fearless Draft** rules. Built for the [Cloud9 x JetBrains: Sky's The Limit
Hackathon 2026](https://cloud9.devpost.com/) (Category 2: LoL Macro Scouting
& Draft Management System).

Live demo: https://tenguu0.github.io/fearless-board/

## The problem

Since 2025, Fearless Draft is the standard in pro League of Legends: a
champion picked in an earlier game of a series **cannot be picked again** for
the rest of the series. The champion pool shrinks every game — 10 champions
unavailable in Game 1, 20 in Game 2, 30 in Game 3, 40 in Game 4, 50 in
Game 5 — and coaches still track it on spreadsheets.

Fearless Board replaces the spreadsheet.

## Features

- **Interactive draft board** — full 20-step tournament draft (10 bans + 10
  picks) for best-of-3 and best-of-5 series, with the standard pick/ban order.
- **Fearless lockout, enforced** — picks from earlier games are locked for
  the rest of the series (Full pro mode) or only for the team that picked
  them (Soft mode toggle). Bans never carry over: a champion that was only
  banned can be picked in a later game.
- **Live pool counter** — see exactly how many champions are locked at the
  start of each game and which ones are still available.
- **Champion browser** — all 173 champions from Riot Data Dragon (latest
  patch, fetched live with offline snapshot fallback), with search and role
  filters.
- **Series tracking** — score, current game, per-game pick/ban history, and
  scouting notes per team.
- **Draft sheet export** — print/share the series draft for the stage.

## Fearless Draft rules (as implemented)

| | Game 1 | Game 2 | Game 3 | Game 4 | Game 5 |
|---|---|---|---|---|---|
| Locked by earlier picks | 0 | 10 | 20 | 30 | 40 |
| Unavailable after draft | 10 | 20 | 30 | 40 | 50 |

- Picks lock out for the rest of the series (both teams in Full mode).
- Bans do **not** carry over.
- Soft Fearless variant: a pick locks only for the team that picked it.

## Tech

- Vite + React + TypeScript (strict), no backend — static site.
- Champion data: [Riot Data Dragon](https://ddragon.leagueoflegends.com/)
  (free public CDN, no API key), latest patch, cached in localStorage with a
  bundled snapshot fallback.
- Draft engine: pure TypeScript in `src/lib/fearless.ts`, verified with 19
  automated rule tests (draft order, lockout, ban carry-over, pool math,
  series flow, undo).

## JetBrains tools used

- **WebStorm** (JetBrains IDE): the project is a WebStorm project — the
  `.idea` folder is committed as supporting evidence. Development, refactoring
  and code inspection run in the IDE.
- **JetBrains Air Context CLI** (`jbcontext`): semantic indexing of the
  codebase for the AI-assisted build (see `AI_SHOWCASE.md`).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build
```

## License

MIT — see [LICENSE](LICENSE).
