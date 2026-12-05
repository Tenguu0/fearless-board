import type { Champion } from '../lib/champions'
import type { ActionKind, GameDraft, SeriesState, Side } from '../lib/fearless'
import { DRAFT_STEPS, nextStepIndex } from '../lib/fearless'

interface DraftBoardProps {
  series: SeriesState
  game: GameDraft
  champById: Map<string, Champion>
}

function slotIndices(kind: ActionKind, team: Side): number[] {
  const out: number[] = []
  DRAFT_STEPS.forEach((s, i) => {
    if (s.kind === kind && s.team === team) out.push(i)
  })
  return out
}

function Slot({
  stepIndex,
  kind,
  ordinal,
  championId,
  active,
  team,
  champById,
}: {
  stepIndex: number
  kind: ActionKind
  ordinal: number
  championId: string | null
  active: boolean
  team: Side
  champById: Map<string, Champion>
}) {
  const champ = championId ? champById.get(championId) : undefined
  const label = kind === 'ban' ? `Ban ${ordinal}` : `Pick ${ordinal}`
  const className = [
    'slot',
    team,
    championId ? 'filled' : '',
    active ? 'active' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <div className={className} data-step={stepIndex} aria-label={`${label}: ${champ?.name ?? 'empty'}`}>
      {champ ? (
        <>
          <img src={champ.image} alt={champ.name} loading="lazy" />
          <span className="slot-name">{champ.name}</span>
        </>
      ) : (
        <span className="slot-empty-label">{active ? `${label} — now` : label}</span>
      )}
    </div>
  )
}

function TeamColumn({
  team,
  teamName,
  game,
  activeIndex,
  champById,
}: {
  team: Side
  teamName: string
  game: GameDraft
  activeIndex: number
  champById: Map<string, Champion>
}) {
  const bans = slotIndices('ban', team)
  const picks = slotIndices('pick', team)
  return (
    <div className={`team-col ${team}`}>
      <h3>{teamName}</h3>
      <div className="slot-group-label">Bans</div>
      {bans.map((stepIndex, i) => (
        <Slot
          key={stepIndex}
          stepIndex={stepIndex}
          kind="ban"
          ordinal={i + 1}
          championId={game.slots[stepIndex]}
          active={stepIndex === activeIndex}
          team={team}
          champById={champById}
        />
      ))}
      <div className="slot-group-label">Picks</div>
      {picks.map((stepIndex, i) => (
        <Slot
          key={stepIndex}
          stepIndex={stepIndex}
          kind="pick"
          ordinal={i + 1}
          championId={game.slots[stepIndex]}
          active={stepIndex === activeIndex}
          team={team}
          champById={champById}
        />
      ))}
    </div>
  )
}

export default function DraftBoard({ series, game, champById }: DraftBoardProps) {
  const activeIndex = nextStepIndex(game)
  return (
    <div className="draft-board">
      <TeamColumn
        team="blue"
        teamName={series.blueName}
        game={game}
        activeIndex={activeIndex}
        champById={champById}
      />
      <TeamColumn
        team="red"
        teamName={series.redName}
        game={game}
        activeIndex={activeIndex}
        champById={champById}
      />
    </div>
  )
}
