import { emptySession, type Session } from './session'

export interface Progress {
  readonly session: Session
  readonly favorites: readonly string[]
  readonly showExample: boolean
  readonly days: readonly string[]
}

const key = 'cards.travel.v1'
const initial: Progress = { session: emptySession, favorites: [], showExample: true, days: [] }

function uniqueStrings(input: unknown): string[] {
  if (!Array.isArray(input)) return []
  return [...new Set(input.filter((item): item is string => typeof item === 'string'))]
}

export function restore(raw: unknown, terms: readonly string[]): Progress {
  if (!raw || typeof raw !== 'object') return initial
  const session = 'session' in raw ? raw.session : null
  const valid = (items: unknown) => uniqueStrings(items).filter((term) => terms.includes(term))
  const record = session && typeof session === 'object' ? session : {}
  const known = valid('known' in record ? record.known : [])
  const again = valid('again' in record ? record.again : []).filter((term) => !known.includes(term))
  return {
    session: { known, again },
    favorites: valid('favorites' in raw ? raw.favorites : []),
    showExample: !('showExample' in raw && raw.showExample === false),
    days: uniqueStrings('days' in raw ? raw.days : []).filter((day) =>
      /^\d{4}-\d{2}-\d{2}$/.test(day),
    ),
  }
}

export function loadProgress(terms: readonly string[]) {
  try {
    return restore(JSON.parse(localStorage.getItem(key) ?? 'null'), terms)
  } catch {
    return initial
  }
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}
