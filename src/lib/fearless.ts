/**
 * Fearless Draft engine — pure logic, no UI.
 *
 * Rules implemented (verified against multiple sources, Dec 2026):
 * - Standard tournament draft: 10 bans + 10 picks per game.
 *   Ban phase 1: B R B R B R (3 each)
 *   Pick phase 1: B R R B B R (3 each)
 *   Ban phase 2: R B R B (2 each)
 *   Pick phase 2: R B B R (2 each)
 * - Fearless lockout: a champion PICKED in an earlier game of the series
 *   cannot be picked again later in the series.
 *   - Full (pro standard): locked for BOTH teams.
 *   - Soft (amateur variant): locked only for the team that picked it.
 * - Bans NEVER carry over: a champion that was only banned can be picked
 *   in a later game.
 * - Pool math (Full): Game N starts with 10*(N-1) champions locked by
 *   previous picks; after the draft, 10*N champions are unavailable
 *   (10 bans + 10*(N-1) locked picks).
 */

export type Side = 'blue' | 'red'
export type FearlessMode = 'full' | 'soft'
export type ActionKind = 'ban' | 'pick'

export interface DraftStep {
  kind: ActionKind
  team: Side
}

/** Fixed 20-step tournament draft order. */
export const DRAFT_STEPS: DraftStep[] = [
  // Ban phase 1 — 3 bans each, alternating, blue first
  { kind: 'ban', team: 'blue' },
  { kind: 'ban', team: 'red' },
  { kind: 'ban', team: 'blue' },
  { kind: 'ban', team: 'red' },
  { kind: 'ban', team: 'blue' },
  { kind: 'ban', team: 'red' },
  // Pick phase 1 — B, R, R, B, B, R
  { kind: 'pick', team: 'blue' },
  { kind: 'pick', team: 'red' },
  { kind: 'pick', team: 'red' },
  { kind: 'pick', team: 'blue' },
  { kind: 'pick', team: 'blue' },
  { kind: 'pick', team: 'red' },
  // Ban phase 2 — 2 bans each, red first
  { kind: 'ban', team: 'red' },
  { kind: 'ban', team: 'blue' },
  { kind: 'ban', team: 'red' },
  { kind: 'ban', team: 'blue' },
  // Pick phase 2 — R, B, B, R
  { kind: 'pick', team: 'red' },
  { kind: 'pick', team: 'blue' },
  { kind: 'pick', team: 'blue' },
  { kind: 'pick', team: 'red' },
]

export interface GameDraft {
  gameNumber: number
  /** Filled draft slots in DRAFT_STEPS order; null = not taken yet. */
  slots: (string | null)[]
  winner: Side | null
}

export interface SeriesState {
  bestOf: 3 | 5
  mode: FearlessMode
  blueName: string
  redName: string
  /** Games in order; the last one is the game in progress (until the series ends). */
  games: GameDraft[]
}

export function winsNeeded(bestOf: 3 | 5): number {
  return Math.floor(bestOf / 2) + 1
}

export function createSeries(
  blueName: string,
  redName: string,
  bestOf: 3 | 5 = 5,
  mode: FearlessMode = 'full',
): SeriesState {
  return {
    bestOf,
    mode,
    blueName,
    redName,
    games: [{ gameNumber: 1, slots: Array<string | null>(20).fill(null), winner: null }],
  }
}

export function currentGame(series: SeriesState): GameDraft {
  return series.games[series.games.length - 1]
}

export function score(series: SeriesState): { blue: number; red: number } {
  let blue = 0
  let red = 0
  for (const g of series.games) {
    if (g.winner === 'blue') blue += 1
    if (g.winner === 'red') red += 1
  }
  return { blue, red }
}

export function seriesWinner(series: SeriesState): Side | null {
  const { blue, red } = score(series)
  const need = winsNeeded(series.bestOf)
  if (blue >= need) return 'blue'
  if (red >= need) return 'red'
  return null
}

export function isSeriesOver(series: SeriesState): boolean {
  return seriesWinner(series) !== null
}

/** Picks made in games before `gameNumber`. Full mode: both teams; soft: only `team`. */
export function lockedChampions(
  series: SeriesState,
  gameNumber: number,
  team: Side,
): Set<string> {
  const locked = new Set<string>()
  for (const g of series.games) {
    if (g.gameNumber >= gameNumber) continue
    g.slots.forEach((champ, i) => {
      if (champ === null) return
      if (DRAFT_STEPS[i].kind !== 'pick') return
      if (series.mode === 'soft' && DRAFT_STEPS[i].team !== team) return
      locked.add(champ)
    })
  }
  return locked
}

/** Champions banned in this game (both teams). Bans never carry across games. */
export function bannedThisGame(game: GameDraft): Set<string> {
  const banned = new Set<string>()
  game.slots.forEach((champ, i) => {
    if (champ !== null && DRAFT_STEPS[i].kind === 'ban') banned.add(champ)
  })
  return banned
}

/** Champions picked in this game (both teams). */
export function pickedThisGame(game: GameDraft): Set<string> {
  const picked = new Set<string>()
  game.slots.forEach((champ, i) => {
    if (champ !== null && DRAFT_STEPS[i].kind === 'pick') picked.add(champ)
  })
  return picked
}

/** Index of the next unfilled draft slot, or -1 when the draft is complete. */
export function nextStepIndex(game: GameDraft): number {
  return game.slots.findIndex((s) => s === null)
}

export function currentStep(game: GameDraft): DraftStep | null {
  const i = nextStepIndex(game)
  return i === -1 ? null : DRAFT_STEPS[i]
}

export function isDraftComplete(game: GameDraft): boolean {
  return nextStepIndex(game) === -1
}

/**
 * Is `championId` selectable right now for the current draft step?
 * Returns an error message when not selectable, otherwise null.
 */
export function selectionError(
  series: SeriesState,
  championId: string,
): string | null {
  const game = currentGame(series)
  const step = currentStep(game)
  if (!step) return 'Draft is complete for this game.'
  const locked = lockedChampions(series, game.gameNumber, step.team)
  if (locked.has(championId)) {
    return step.team === 'blue' || series.mode === 'full'
      ? `${championId} is locked by Fearless rules (picked in an earlier game).`
      : `${championId} is locked for this team by Fearless rules.`
  }
  if (bannedThisGame(game).has(championId)) {
    return `${championId} is already banned this game.`
  }
  if (pickedThisGame(game).has(championId)) {
    return `${championId} is already picked this game.`
  }
  return null
}

/** Apply the current draft step. Returns a new series; `error` when rejected. */
export function applySelection(
  series: SeriesState,
  championId: string,
): { series: SeriesState; error: string | null } {
  const error = selectionError(series, championId)
  if (error) return { series, error }
  const game = currentGame(series)
  const idx = nextStepIndex(game)
  const newSlots = game.slots.slice()
  newSlots[idx] = championId
  const newGames = series.games.slice()
  newGames[newGames.length - 1] = { ...game, slots: newSlots }
  return { series: { ...series, games: newGames }, error: null }
}

/** Undo the most recent draft action in the current game. */
export function undoLastAction(series: SeriesState): SeriesState {
  const game = currentGame(series)
  let lastFilled = -1
  for (let i = game.slots.length - 1; i >= 0; i--) {
    if (game.slots[i] !== null) {
      lastFilled = i
      break
    }
  }
  if (lastFilled === -1) return series
  const newSlots = game.slots.slice()
  newSlots[lastFilled] = null
  const newGames = series.games.slice()
  newGames[newGames.length - 1] = { ...game, slots: newSlots }
  return { ...series, games: newGames }
}

/**
 * Finish the current game with `winner` and open the next game
 * (unless the series is decided). Returns a new series.
 */
export function finishGame(series: SeriesState, winner: Side): SeriesState {
  const game = currentGame(series)
  if (!isDraftComplete(game)) return series
  const newGames = series.games.slice()
  newGames[newGames.length - 1] = { ...game, winner }
  const next: SeriesState = { ...series, games: newGames }
  if (seriesWinner(next) !== null) return next
  if (newGames.length >= series.bestOf) return next
  newGames.push({
    gameNumber: game.gameNumber + 1,
    slots: Array<string | null>(20).fill(null),
    winner: null,
  })
  return { ...series, games: newGames }
}

/** Champions still selectable in the current game, from a full id list. */
export function availableChampions(series: SeriesState, allIds: string[]): string[] {
  const game = currentGame(series)
  const step = currentStep(game)
  if (!step) return []
  const locked = lockedChampions(series, game.gameNumber, step.team)
  const banned = bannedThisGame(game)
  const picked = pickedThisGame(game)
  return allIds.filter((id) => !locked.has(id) && !banned.has(id) && !picked.has(id))
}

/** How many champions are locked by Fearless at the start of game N. */
export function lockedCountAtGameStart(series: SeriesState, gameNumber: number): number {
  return lockedChampions(series, gameNumber, 'blue').size
}
