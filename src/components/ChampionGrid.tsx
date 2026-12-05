import { useMemo } from 'react'
import type { Champion } from '../lib/champions'
import type { GameDraft, SeriesState, Side } from '../lib/fearless'
import {
  bannedThisGame,
  currentStep,
  lockedChampions,
  pickedThisGame,
} from '../lib/fearless'

export const ROLES = ['All', 'Assassin', 'Fighter', 'Mage', 'Marksman', 'Support', 'Tank'] as const
export type RoleFilter = (typeof ROLES)[number]

type ChampStatus = 'available' | 'locked' | 'locked-other' | 'banned' | 'picked'

interface ChampionGridProps {
  champions: Champion[]
  series: SeriesState
  game: GameDraft
  search: string
  role: RoleFilter
  onSelect: (championId: string) => void
}

// Pick steps and their teams (DRAFT_STEPS indices 6-11 and 16-19).
const PICK_TEAM: Record<number, Side> = {
  6: 'blue', 7: 'red', 8: 'red', 9: 'blue', 10: 'blue',
  11: 'red', 16: 'red', 17: 'blue', 18: 'blue', 19: 'red',
}

export default function ChampionGrid({
  champions,
  series,
  game,
  search,
  role,
  onSelect,
}: ChampionGridProps) {
  const step = currentStep(game)

  // Where each Fearless-locked champion was picked (earliest game wins).
  // Only picks lock champions; bans never carry over.
  const lockOrigin = useMemo(() => {
    const origin = new Map<string, { gameNumber: number; team: Side }>()
    for (const g of series.games) {
      if (g.gameNumber >= game.gameNumber) continue
      g.slots.forEach((champId, i) => {
        if (champId === null) return
        const team = PICK_TEAM[i]
        if (team && !origin.has(champId)) {
          origin.set(champId, { gameNumber: g.gameNumber, team })
        }
      })
    }
    return origin
  }, [series.games, game.gameNumber])

  const lockedForStepTeam = useMemo(
    () => (step ? lockedChampions(series, game.gameNumber, step.team) : new Set<string>()),
    [series, game.gameNumber, step],
  )
  const lockedBlue = useMemo(
    () => lockedChampions(series, game.gameNumber, 'blue'),
    [series, game.gameNumber],
  )
  const lockedRed = useMemo(
    () => lockedChampions(series, game.gameNumber, 'red'),
    [series, game.gameNumber],
  )
  const banned = useMemo(() => bannedThisGame(game), [game])
  const picked = useMemo(() => pickedThisGame(game), [game])

  const query = search.trim().toLowerCase()
  const visible = champions.filter((c) => {
    if (role !== 'All' && !c.tags.includes(role)) return false
    if (query && !c.name.toLowerCase().includes(query)) return false
    return true
  })

  let availableCount = 0
  let lockedCount = 0
  let usedCount = 0
  for (const c of champions) {
    if (lockedForStepTeam.has(c.id)) lockedCount += 1
    else if (banned.has(c.id) || picked.has(c.id)) usedCount += 1
    else availableCount += 1
  }

  function statusOf(c: Champion): { status: ChampStatus; label: string | null } {
    if (!step) {
      if (banned.has(c.id)) return { status: 'banned', label: 'Banned' }
      if (picked.has(c.id)) return { status: 'picked', label: 'Picked' }
      return { status: 'available', label: null }
    }
    if (lockedForStepTeam.has(c.id)) {
      const origin = lockOrigin.get(c.id)
      return {
        status: 'locked',
        label: origin ? `Locked G${origin.gameNumber}` : 'Locked',
      }
    }
    if (banned.has(c.id)) return { status: 'banned', label: 'Banned' }
    if (picked.has(c.id)) return { status: 'picked', label: 'Picked' }
    // Soft mode: locked for the other team only — still selectable now,
    // but worth flagging for the coach.
    const otherTeam: Side = step.team === 'blue' ? 'red' : 'blue'
    const lockedOther = otherTeam === 'blue' ? lockedBlue : lockedRed
    if (lockedOther.has(c.id)) {
      const origin = lockOrigin.get(c.id)
      return {
        status: 'locked-other',
        label: origin
          ? `Locked ${otherTeam === 'blue' ? 'Blue' : 'Red'} G${origin.gameNumber}`
          : 'Locked (other team)',
      }
    }
    return { status: 'available', label: null }
  }

  return (
    <div>
      <div className="grid-counts" style={{ marginBottom: 10 }}>
        <strong>{availableCount}</strong> available · <strong>{lockedCount}</strong> Fearless-locked ·{' '}
        <strong>{usedCount}</strong> banned / picked this game
      </div>
      {visible.length === 0 ? (
        <p className="grid-empty">
          No champions match “{search}”{role !== 'All' ? ` in ${role}` : ''}.
        </p>
      ) : (
        <div className="champ-grid">
          {visible.map((c) => {
            const { status, label } = statusOf(c)
            const clickable = status === 'available' || status === 'locked-other'
            return (
              <button
                key={c.id}
                type="button"
                className={`champ-tile ${status}`}
                disabled={!clickable}
                onClick={() => onSelect(c.id)}
                title={
                  status === 'available'
                    ? `Select ${c.name} for the current draft step`
                    : `${c.name} — ${label ?? status}`
                }
              >
                <img src={c.image} alt={c.name} loading="lazy" />
                {label && <span className={`status-tag ${status}`}>{label}</span>}
                <span className="champ-name">{c.name}</span>
                <span className="champ-tags">{c.tags.join(' · ')}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
