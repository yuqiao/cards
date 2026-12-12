import { useEffect, useState } from 'react'
import { Check, RotateCcw, RotateCw } from 'lucide-react'
import landscape from '../../assets/trail.svg'
import { Favorite, Speak } from '../vocabulary/WordActions'
import type { Word } from '../vocabulary/words'

interface Props {
  word: Word
  review: boolean
  favorite: boolean
  showExample: boolean
  onToggle: (term: string) => void
  onGrade: (remembered: boolean) => void
}

export function StudyCard({ word, review, favorite, showExample, onToggle, onGrade }: Props) {
  const [revealed, setRevealed] = useState(false)
  const [before, after] = word.sentence.split(word.term)

  function answer(remembered: boolean) {
    setRevealed(false)
    onGrade(remembered)
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        document.querySelector('dialog[open]') ||
        (event.code === 'Space' && event.target !== document.body)
      )
        return
      if (!revealed && event.code === 'Space') {
        event.preventDefault()
        setRevealed(true)
      } else if (revealed && ['ArrowLeft', 'ArrowRight'].includes(event.code)) {
        event.preventDefault()
        setRevealed(false)
        onGrade(event.code === 'ArrowRight')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [revealed, onGrade])

  return (
    <>
      <article className="card" data-revealed={revealed}>
        <div className="card-tools">
          <span className="badge">{review ? '复习' : '新词'}</span>
          <Favorite term={word.term} selected={favorite} onToggle={onToggle} />
        </div>
        <div className="content" aria-live="polite">
          <h1 lang="en">{word.term}</h1>
          <div className="pronunciation">
            <span lang="en">{word.pronunciation}</span>
            <Speak term={word.term} />
          </div>
          {revealed && <p className="meaning">{word.meaning}</p>}
          {(showExample || revealed) && (
            <p lang="en" className="example">
              {before}
              <strong>{word.term}</strong>
              {after}
            </p>
          )}
          {revealed && <p className="translation">{word.translation}</p>}
        </div>
        <img className="landscape" src={landscape} alt="" />
      </article>
      <div className="actions">
        {revealed ? (
          <>
            <button className="secondary" onClick={() => answer(false)}>
              <RotateCcw size={19} />
              再学一次
            </button>
            <button className="primary" onClick={() => answer(true)}>
              <Check size={21} />
              记住了
            </button>
          </>
        ) : (
          <button key="reveal" className="primary" onClick={() => setRevealed(true)}>
            <RotateCw size={20} />
            查看释义
          </button>
        )}
      </div>
      <div className="hint">
        {revealed ? (
          <>
            <kbd>←</kbd>再学一次 <kbd>→</kbd>记住了
          </>
        ) : (
          <>
            按 <kbd>空格</kbd> 查看释义
          </>
        )}
      </div>
    </>
  )
}
