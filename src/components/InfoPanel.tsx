interface InfoPanelProps {
  mode: 'full' | 'soft'
  currentGame: number
}

const POOL_ROWS = [
  { game: 1, lockedAtStart: 0, outAfterDraft: 10 },
  { game: 2, lockedAtStart: 10, outAfterDraft: 20 },
  { game: 3, lockedAtStart: 20, outAfterDraft: 30 },
  { game: 4, lockedAtStart: 30, outAfterDraft: 40 },
  { game: 5, lockedAtStart: 40, outAfterDraft: 50 },
]

export default function InfoPanel({ mode, currentGame }: InfoPanelProps) {
  return (
    <div className="panel info-panel">
      <h2>How Fearless works</h2>
      <ul>
        <li>
          <strong>Picks lock.</strong> A champion picked in an earlier game cannot be picked again
          for the rest of the series.
        </li>
        <li>
          <strong>Bans don’t carry over.</strong> A champion that was only banned can be picked in
          a later game.
        </li>
        <li>
          <strong>{mode === 'full' ? 'Full (pro):' : 'Soft (amateur):'}</strong>{' '}
          {mode === 'full'
            ? 'a picked champion is locked for BOTH teams.'
            : 'a picked champion is locked only for the team that picked it.'}
        </li>
        <li>
          <strong>Draft order:</strong> 3 bans each, 3 picks each, 2 bans each, 2 picks each — 10
          bans + 10 picks per game.
        </li>
      </ul>
      <table className="pool-table" aria-label="Champion pool by game">
        <thead>
          <tr>
            <th>Game</th>
            <th>Locked at start</th>
            <th>Out after draft</th>
          </tr>
        </thead>
        <tbody>
          {POOL_ROWS.map((row) => (
            <tr key={row.game} className={row.game === currentGame ? 'current-game' : ''}>
              <td>G{row.game}</td>
              <td>{row.lockedAtStart}</td>
              <td>{row.outAfterDraft}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="pool-note">
        Locked at start = picks from earlier games (10 per game). Out after draft adds this
        game’s 10 bans. By Game 5, 50 champions are out of the pool.
      </p>
    </div>
  )
}
