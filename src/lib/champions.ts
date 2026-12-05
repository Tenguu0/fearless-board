/**
 * Champion data from Riot Data Dragon (free public CDN, no API key).
 * Runtime loader fetches the latest patch; the bundled snapshot in
 * ../data/champions.json is the offline fallback.
 */
import snapshot from '../data/champions.json'

export interface Champion {
  /** Data Dragon id, e.g. "MonkeyKing" (Wukong). Use as the stable key. */
  id: string
  key: string
  /** Display name, e.g. "Wukong". */
  name: string
  title: string
  /** Roles, e.g. ["Fighter", "Tank"]. */
  tags: string[]
  /** Square portrait URL. */
  image: string
  version: string
}

const VERSIONS_URL = 'https://ddragon.leagueoflegends.com/api/versions.json'
const CDN = 'https://ddragon.leagueoflegends.com/cdn'

export function championImageUrl(version: string, id: string): string {
  return `${CDN}/${version}/img/champion/${id}.png`
}

interface RawChampion {
  id: string
  key: string
  name: string
  title: string
  tags: string[]
  image: { full: string }
}

function parseChampions(data: { version: string; data: Record<string, RawChampion> }): Champion[] {
  return Object.values(data.data)
    .map((c) => ({
      id: c.id,
      key: c.key,
      name: c.name,
      title: c.title,
      tags: c.tags,
      image: championImageUrl(data.version, c.id),
      version: data.version,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Bundled snapshot (patch 16.23.1, 173 champions) — used when the CDN is unreachable. */
export function snapshotChampions(): Champion[] {
  return parseChampions(snapshot as { version: string; data: Record<string, RawChampion> })
}

const CACHE_KEY = 'fearless-board-champions-v1'

export interface ChampionLoadResult {
  champions: Champion[]
  version: string
  source: 'cdn' | 'cache' | 'snapshot'
}

/** Fetch the latest champion list, with localStorage cache + snapshot fallback. */
export async function loadChampions(): Promise<ChampionLoadResult> {
  try {
    const versionsRes = await fetch(VERSIONS_URL)
    if (!versionsRes.ok) throw new Error(`versions ${versionsRes.status}`)
    const versions: string[] = await versionsRes.json()
    const version = versions[0]
    const res = await fetch(`${CDN}/${version}/data/en_US/champion.json`)
    if (!res.ok) throw new Error(`champion.json ${res.status}`)
    const data = await res.json()
    const champions = parseChampions(data)
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ version, champions }))
    } catch {
      // storage unavailable — ignore
    }
    return { champions, version, source: 'cdn' }
  } catch {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached) as { version: string; champions: Champion[] }
        if (parsed.champions.length > 0) {
          return { champions: parsed.champions, version: parsed.version, source: 'cache' }
        }
      }
    } catch {
      // ignore
    }
    const champions = snapshotChampions()
    return { champions, version: champions[0]?.version ?? 'unknown', source: 'snapshot' }
  }
}
