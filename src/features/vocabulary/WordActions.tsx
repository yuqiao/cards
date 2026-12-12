import { useState } from 'react'
import { Star, Volume2 } from 'lucide-react'

interface FavoriteProps {
  term: string
  selected: boolean
  onToggle: (term: string) => void
}

export function Favorite({ term, selected, onToggle }: FavoriteProps) {
  return (
    <button
      className="icon-button favorite"
      aria-pressed={selected}
      aria-label={`${selected ? '取消收藏' : '收藏'} ${term}`}
      onClick={() => onToggle(term)}
    >
      <Star size={23} />
    </button>
  )
}

export function Speak({ term }: { term: string }) {
  const [failed, setFailed] = useState(false)
  function play() {
    if (!window.speechSynthesis) return setFailed(true)
    setFailed(false)
    window.speechSynthesis.cancel()
    const speech = new SpeechSynthesisUtterance(term)
    speech.lang = 'en-US'
    speech.rate = 0.85
    speech.onerror = ({ error }) => {
      if (error !== 'canceled' && error !== 'interrupted') setFailed(true)
    }
    window.speechSynthesis.speak(speech)
  }

  return (
    <span className="speech">
      <button className="icon-button" onClick={play} aria-label={`朗读 ${term}`}>
        <Volume2 size={20} />
      </button>
      {failed && <span role="status">当前无法发音</span>}
    </span>
  )
}
