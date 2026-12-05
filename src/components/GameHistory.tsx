import type { Champion } from '../lib/champions'
import type { SeriesState, Side } from '../lib/fearless'
import { DRAFT_STEPS } from '../lib/fearless'

interface GameHistoryProps {
  series: SeriesState
  champById: Map<string, Champion>
}

function teamPicksAndBans(
  game: { slots: (string | null)[] },
  team: Side,
): { picks: string[]; bans: string[] } {
  const picks: string[] = []
  const bans: string[] = []
  game.slots.forEach((champId, i) => {
    if (champId === null) return
    const step = DRAFT_STEPS[i]
    if (step.team !== team) return
    if (step.kind === 'pick') picks.push(champId)
    else bans.push(champId)
  })
  return { picks, bans }
}

function HistoryTeam({
  label,
  team,
  picks,
  bans,
  champById,
}: {
  label: string
  team: Side
  picks: string[]
  bans: string[]
  champById: Map<string, Champion>
}) {
  return (
    <div className={`history-team ${team}`}>
      <div className="history-team-label">
        {label} — Picks
      </div>
      <div className="history-champs">
        {picks.map((id) => {
          const c = champById.get(id)
          return c ? (
            <img key={id} src={c.image} alt={c.name} title={c.name} loading="lazy" />
          ) : null
        })}
        {picks.length === 0 && <span style={{ color: 'var(--muted)', fontSize: 12 }}>—</span>}
      </div>
      <div className="history-team-label" style={{ marginTop: 6 }}>
        Bans
      </div>
      <div className="history-champs">
        {bans.map((id) => {
          const c = champById.get(id)
          return c ? (
            <img key={id} src={c.image} alt={c.name} title={c.name} loading="lazy" className="ban" />
          ) : null
        })}
        {bans.length === 0 && <span style={{ color: 'var(--muted)', fontSize: 12 }}>—</span>}
      </div>
    </div>
  )
}

export default function GameHistory({ series, champById }: GameHistoryProps) {
  const finished = series.games.filter((g) => g.winner !== null)
  if (finished.length === 0) {
    return <p className="history-empty">No finished games yet — finish Game 1 to see the recap here.</p>
  }
  return (
    <div className="history-list">
      {finished.map((g) => {
        const blue = teamPicksAndBans(g, 'blue')
        const red = teamPicksAndBans(g, 'red')
        const winnerName = g.winner === 'blue' ? series.blueName : series.redName
        return (
          <div key={g.gameNumber} className="history-game">
            <div className="history-head">
              <span>Game {g.gameNumber}</span>
              <span className={g.winner === 'blue' ? 'winner-blue' : 'winner-red'}>
                {winnerName} won
              </span>
            </div>
            <HistoryTeam
              label={series.blueName}
              team="blue"
              picks={blue.picks}
              bans={blue.bans}
              champById={champById}
            />
            <HistoryTeam
              label={series.redName}
              team="red"
              picks={red.picks}
              bans={red.bans}
              champById={champById}
            />
          </div>
        )
      })}
    </div>
  )
}
