import { useEffect, useMemo, useState } from 'react'
import type { Champion, ChampionLoadResult } from './lib/champions'
import { loadChampions } from './lib/champions'
import type { FearlessMode, SeriesState } from './lib/fearless'
import {
  DRAFT_STEPS,
  applySelection,
  createSeries,
  currentGame,
  currentStep,
  finishGame,
  isDraftComplete,
  isSeriesOver,
  lockedCountAtGameStart,
  score,
  seriesWinner,
  undoLastAction,
  winsNeeded,
} from './lib/fearless'
import ChampionGrid, { ROLES, type RoleFilter } from './components/ChampionGrid'
import DraftBoard from './components/DraftBoard'
import GameHistory from './components/GameHistory'
import InfoPanel from './components/InfoPanel'

const SOURCE_LABEL: Record<ChampionLoadResult['source'], string> = {
  cdn: 'Live CDN',
  cache: 'Local cache',
  snapshot: 'Bundled snapshot',
}

function stepDescription(series: SeriesState): {
  team: 'blue' | 'red' | null
  main: string
  sub: string
} {
  const game = currentGame(series)
  const step = currentStep(game)
  if (!step) {
    return { team: null, main: 'Draft complete', sub: 'Pick a winner to finish this game.' }
  }
  const teamName = step.team === 'blue' ? series.blueName : series.redName
  const ordinal =
    game.slots.filter(
      (c, i) =>
        c !== null && DRAFT_STEPS[i].kind === step.kind && DRAFT_STEPS[i].team === step.team,
    ).length + 1
  if (step.kind === 'ban') {
    return {
      team: step.team,
      main: `${teamName} bans`,
      sub: `Ban ${ordinal} of 5 · ${step.team === 'blue' ? 'Blue' : 'Red'} side`,
    }
  }
  return {
    team: step.team,
    main: `${teamName} picks`,
    sub: `Champion ${ordinal} of 5 · ${step.team === 'blue' ? 'Blue' : 'Red'} side`,
  }
}

export default function App() {
  const [series, setSeries] = useState<SeriesState>(() =>
    createSeries('Cloud9 Kia', 'Opponent', 5, 'full'),
  )
  const [setup, setSetup] = useState({
    blueName: 'Cloud9 Kia',
    redName: 'Opponent',
    bestOf: 5 as 3 | 5,
    mode: 'full' as FearlessMode,
  })
  const [load, setLoad] = useState<ChampionLoadResult | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<RoleFilter>('All')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadChampions()
      .then((result) => {
        if (!cancelled) setLoad(result)
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const champions: Champion[] = load?.champions ?? []
  const champById = useMemo(
    () => new Map(champions.map((c) => [c.id, c] as const)),
    [champions],
  )

  const game = currentGame(series)
  const { blue, red } = score(series)
  const winner = seriesWinner(series)
  const over = isSeriesOver(series)
  const draftDone = isDraftComplete(game)
  const stepInfo = stepDescription(series)
  const lockedAtStart = lockedCountAtGameStart(series, game.gameNumber)
  const need = winsNeeded(series.bestOf)
  const hasActions = game.slots.some((s) => s !== null)

  function startNewSeries() {
    const blueName = setup.blueName.trim() || 'Blue'
    const redName = setup.redName.trim() || 'Red'
    setSeries(createSeries(blueName, redName, setup.bestOf, setup.mode))
    setError(null)
  }

  function resetSeries() {
    setSeries(createSeries(series.blueName, series.redName, series.bestOf, series.mode))
    setError(null)
  }

  function handleSelect(championId: string) {
    const result = applySelection(series, championId)
    if (result.error) {
      setError(result.error)
      return
    }
    setError(null)
    setSeries(result.series)
  }

  function handleUndo() {
    setSeries(undoLastAction(series))
    setError(null)
  }

  function handleFinish(winnerSide: 'blue' | 'red') {
    setSeries(finishGame(series, winnerSide))
    setError(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>
            Fearless <span className="c9">Board</span>
          </h1>
          <p className="subtitle">
            Fearless Draft Organizer for LoL coaches — Cloud9 x JetBrains
          </p>
        </div>
        <div className="badges">
          {load ? (
            <>
              <span className="badge">
                Patch <strong>{load.version}</strong>
              </span>
              <span className="badge">
                <span className={`dot ${load.source === 'snapshot' ? 'snapshot' : ''}`} />
                Data: <strong>{SOURCE_LABEL[load.source]}</strong>
              </span>
              <span className="badge">
                <strong>{load.champions.length}</strong> champions
              </span>
            </>
          ) : (
            <span className="badge">Loading champion data…</span>
          )}
        </div>
      </header>

      <section className="setup-bar" aria-label="Series setup">
        <div className="setup-field">
          <label htmlFor="blue-name">Blue team</label>
          <input
            id="blue-name"
            type="text"
            className="blue-name"
            value={setup.blueName}
            onChange={(e) => setSetup({ ...setup, blueName: e.target.value })}
            placeholder="Blue team"
          />
        </div>
        <div className="setup-field">
          <label htmlFor="red-name">Red team</label>
          <input
            id="red-name"
            type="text"
            className="red-name"
            value={setup.redName}
            onChange={(e) => setSetup({ ...setup, redName: e.target.value })}
            placeholder="Red team"
          />
        </div>
        <div className="setup-group">
          <span>Best of</span>
          <div className="segmented" role="group" aria-label="Best of">
            <button
              type="button"
              className={setup.bestOf === 3 ? 'active' : ''}
              onClick={() => setSetup({ ...setup, bestOf: 3 })}
            >
              Bo3
            </button>
            <button
              type="button"
              className={setup.bestOf === 5 ? 'active' : ''}
              onClick={() => setSetup({ ...setup, bestOf: 5 })}
            >
              Bo5
            </button>
          </div>
        </div>
        <div className="setup-group">
          <span>Fearless mode</span>
          <div className="segmented" role="group" aria-label="Fearless mode">
            <button
              type="button"
              className={setup.mode === 'full' ? 'active' : ''}
              onClick={() => setSetup({ ...setup, mode: 'full' })}
              title="Pro standard: a picked champion is locked for both teams"
            >
              Full (pro)
            </button>
            <button
              type="button"
              className={setup.mode === 'soft' ? 'active red-seg' : ''}
              onClick={() => setSetup({ ...setup, mode: 'soft' })}
              title="Amateur variant: a picked champion is locked only for the team that picked it"
            >
              Soft
            </button>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={startNewSeries}>
          New Series
        </button>
        <p className="setup-hint">
          Team names, best-of and mode apply when you start a new series — they never change a
          series in progress.
        </p>
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">
            ✕
          </button>
        </div>
      )}

      <div className="layout">
        <div className="column">
          <section className="panel scoreboard" aria-label="Series scoreboard">
            <h2>Series scoreboard</h2>
            <div className="score-row">
              <span className="score-team blue">{series.blueName}</span>
              <span className="score-nums">
                {blue} <span className="dash">–</span> {red}
              </span>
              <span className="score-team red">{series.redName}</span>
            </div>
            <p className="score-meta">
              {over ? (
                <>Series decided</>
              ) : (
                <>
                  Game <strong>{game.gameNumber}</strong> of {series.bestOf} · First to{' '}
                  <strong>{need}</strong> ·{' '}
                  {series.mode === 'full' ? 'Full Fearless' : 'Soft Fearless'}
                </>
              )}
            </p>
            {!over && (
              <span className="locked-pill">
                {lockedAtStart} champion{lockedAtStart === 1 ? '' : 's'} locked by Fearless
                {lockedAtStart === 0 ? ' — full pool open' : ''}
              </span>
            )}
            {over && winner && (
              <div className="series-winner">
                🏆 {winner === 'blue' ? series.blueName : series.redName} wins the series {blue}–
                {red}
              </div>
            )}
            {!over && (
              <div className={`step-banner ${stepInfo.team ?? 'done'}`}>
                {stepInfo.main}
                <span className="step-sub">{stepInfo.sub}</span>
              </div>
            )}
          </section>

          <section className="panel" aria-label="Draft board">
            <h2>
              Draft board — Game {game.gameNumber}
            </h2>
            <DraftBoard series={series} game={game} champById={champById} />
            <div className="controls" style={{ marginTop: 14 }}>
              <button type="button" className="btn" onClick={handleUndo} disabled={!hasActions}>
                ↩ Undo last step
              </button>
              <button type="button" className="btn btn-danger" onClick={resetSeries}>
                Reset series
              </button>
            </div>
            {draftDone && !over && (
              <div className="finish-box">
                <p>Draft complete — who won Game {game.gameNumber}?</p>
                <div className="finish-buttons">
                  <button
                    type="button"
                    className="btn btn-blue-win"
                    onClick={() => handleFinish('blue')}
                  >
                    {series.blueName} wins
                  </button>
                  <button
                    type="button"
                    className="btn btn-red-win"
                    onClick={() => handleFinish('red')}
                  >
                    {series.redName} wins
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="panel" aria-label="Game history">
            <h2>Game history</h2>
            <GameHistory series={series} champById={champById} />
          </section>
        </div>

        <div className="column">
          <section className="panel" aria-label="Champion pool">
            <h2>Champion pool — click to {stepInfo.team ? 'draft' : 'view'}</h2>
            {loadFailed && champions.length === 0 ? (
              <p className="loading-state">
                Champion data could not be loaded. Check your connection and reload the page.
              </p>
            ) : !load ? (
              <p className="loading-state">Loading champions from Data Dragon…</p>
            ) : (
              <>
                <div className="grid-toolbar">
                  <input
                    type="search"
                    placeholder="Search champion…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search champions"
                  />
                  <div className="role-filters" role="group" aria-label="Filter by role">
                    {ROLES.map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={role === r ? 'active' : ''}
                        onClick={() => setRole(r)}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
                <ChampionGrid
                  champions={champions}
                  series={series}
                  game={game}
                  search={search}
                  role={role}
                  onSelect={handleSelect}
                />
              </>
            )}
          </section>
        </div>

        <div className="column info-column">
          <InfoPanel mode={series.mode} currentGame={game.gameNumber} />
        </div>
      </div>

      <footer className="app-footer">
        Fearless Board — Cloud9 x JetBrains hackathon entry. Champion data &amp; portraits from
        Riot Games Data Dragon. League of Legends is a trademark of Riot Games, Inc. This is an
        unofficial fan tool.
      </footer>
    </div>
  )
}
