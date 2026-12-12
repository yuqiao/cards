export interface Session {
  readonly known: readonly string[]
  readonly again: readonly string[]
}

export const emptySession: Session = { known: [], again: [] }

export function nextTerm(session: Session, terms: readonly string[]) {
  return (
    terms.find((term) => !session.known.includes(term) && !session.again.includes(term)) ??
    session.again[0]
  )
}

export function grade(session: Session, term: string, remembered: boolean): Session {
  const remaining = session.again.filter((value) => value !== term)
  return remembered
    ? { known: [...session.known, term], again: remaining }
    : { known: session.known, again: [...remaining, term] }
}

export function toggle(items: readonly string[], term: string) {
  return items.includes(term) ? items.filter((item) => item !== term) : [...items, term]
}
