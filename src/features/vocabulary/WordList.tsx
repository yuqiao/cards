import { Favorite, Speak } from './WordActions'
import type { Word } from './words'

interface Props {
  list: readonly Word[]
  favorites: readonly string[]
  onToggle: (term: string) => void
}

export function WordList({ list, favorites, onToggle }: Props) {
  if (!list.length) return <p className="panel">点击单词旁的星标，就能在这里找到它。</p>
  return (
    <ul>
      {list.map((item) => (
        <li key={item.term}>
          <div>
            <b lang="en">{item.term}</b>
            <p>{item.meaning}</p>
          </div>
          <Speak term={item.term} />
          <Favorite term={item.term} selected={favorites.includes(item.term)} onToggle={onToggle} />
        </li>
      ))}
    </ul>
  )
}
