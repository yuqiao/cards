import { useRef, useState } from 'react'
import { BookOpen, Flame, Layers, Settings, Star, Trophy, X } from 'lucide-react'
import { StudyCard } from '../features/study/StudyCard'
import { emptySession, grade, nextTerm, toggle } from '../features/study/session'
import { loadProgress, saveProgress, type Progress } from '../features/study/storage'
import { WordList } from '../features/vocabulary/WordList'
import { words } from '../features/vocabulary/words'

const tabs = [
  { label: '学习', icon: Layers },
  { label: '词库', icon: BookOpen },
  { label: '收藏', icon: Star },
] as const

type Tab = (typeof tabs)[number]['label']
const terms = words.map((word) => word.term)

export function App() {
  const [tab, setTab] = useState<Tab>('学习')
  const [progress, setProgress] = useState(() => loadProgress(terms))
  const [saved, setSaved] = useState(true)
  const settings = useRef<HTMLDialogElement>(null)
  const { session, days, favorites, showExample } = progress
  const current = nextTerm(session, terms)
  const word = words.find((item) => item.term === current)
  const reviewing = current !== undefined && session.again.includes(current)
  const position = Math.min(session.known.length + session.again.length + 1, words.length)
  const list = tab === '收藏' ? words.filter((item) => favorites.includes(item.term)) : words

  function update(changes: Partial<Progress>) {
    const next = { ...progress, ...changes }
    setProgress(next)
    setSaved(saveProgress(next))
  }

  function toggleFavorite(term: string) {
    update({ favorites: toggle(favorites, term) })
  }

  function rate(remembered: boolean) {
    if (!word) return
    const today = new Intl.DateTimeFormat('sv-SE').format(new Date())
    update({
      session: grade(session, word.term, remembered),
      days: days.includes(today) ? days : [...days, today],
    })
  }

  return (
    <>
      <header>
        <div className="header-inner">
          <div className="brand">
            <img width="42" height="42" src="/cards.svg" alt="" />
            Cards
          </div>
          <nav aria-label="主导航">
            {tabs.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setTab(label)}
                aria-current={label === tab ? 'page' : undefined}
              >
                <Icon size={19} />
                {label}
              </button>
            ))}
          </nav>
          <div className="options">
            <span className="days" title="累计学习天数">
              <Flame size={20} />
              {days.length} 天
            </span>
            <button
              className="icon-button"
              aria-label="学习设置"
              onClick={() => settings.current?.showModal()}
            >
              <Settings size={22} />
            </button>
          </div>
        </div>
      </header>
      <main>
        {!saved && <p role="alert">浏览器无法保存进度，刷新后本次更改会丢失。</p>}
        {tab === '学习' ? (
          <>
            <div className="toolbar">
              <h2>
                <BookOpen size={20} />
                旅行英语
              </h2>
              {reviewing ? (
                <span>待复习 {session.again.length} 词</span>
              ) : (
                <div className="progress">
                  <progress aria-label="当前卡片序号" value={position} max={words.length} />
                  <span>
                    <b>{position}</b> / {words.length}
                  </span>
                </div>
              )}
            </div>
            {word ? (
              <StudyCard
                key={word.term}
                word={word}
                review={reviewing}
                favorite={favorites.includes(word.term)}
                showExample={showExample}
                onToggle={toggleFavorite}
                onGrade={rate}
              />
            ) : (
              <section className="panel complete">
                <Trophy size={46} />
                <h1>本组学习完成</h1>
                <p>你已记住全部 {words.length} 个单词。</p>
                <button className="primary" onClick={() => update({ session: emptySession })}>
                  再学一轮
                </button>
              </section>
            )}
          </>
        ) : (
          <>
            <div className="toolbar">
              <h2>{tab === '收藏' ? '我的收藏' : '旅行英语'}</h2>
              {list.length} 个单词
            </div>
            <WordList list={list} favorites={favorites} onToggle={toggleFavorite} />
          </>
        )}
      </main>
      <dialog aria-labelledby="settings-title" ref={settings}>
        <form method="dialog">
          <h2 id="settings-title">学习设置</h2>
          <button className="icon-button" aria-label="关闭">
            <X />
          </button>
        </form>
        <label>
          查看释义前显示例句
          <input
            type="checkbox"
            checked={showExample}
            onChange={(event) => update({ showExample: event.target.checked })}
          />
        </label>
        <p>已累计学习 {days.length} 天。进度和收藏保存在此浏览器中。</p>
      </dialog>
    </>
  )
}
