import { describe, expect, it } from 'vitest'
import { emptySession, grade, nextTerm, toggle } from './session'
import { restore } from './storage'
import { words } from '../vocabulary/words'

const terms = ['wander', 'trail']

describe('学习队列', () => {
  it('先学新词，再按顺序复习未记住的词', () => {
    const first = grade(emptySession, 'wander', false)
    expect(nextTerm(first, terms)).toBe('trail')
    const second = grade(first, 'trail', false)
    expect(nextTerm(second, terms)).toBe('wander')
    const third = grade(second, 'wander', false)
    expect(third.again).toEqual(['trail', 'wander'])
  })

  it('最后一个词仍可反复练习，全部记住后结束', () => {
    const session = grade(grade(emptySession, 'wander', true), 'trail', false)
    expect(nextTerm(session, terms)).toBe('trail')
    expect(nextTerm(grade(session, 'trail', true), terms)).toBeUndefined()
  })

  it('再次收藏会移除原收藏', () => {
    expect(toggle(toggle([], 'wander'), 'wander')).toEqual([])
  })

  it('恢复时过滤重复、失效和冲突的记录', () => {
    const progress = restore(
      {
        session: { known: ['wander', 'wander'], again: ['wander', 'old', 'trail'] },
        favorites: [false, 'trail'],
        days: null,
      },
      terms,
    )
    expect(progress.session).toEqual({ known: ['wander'], again: ['trail'] })
    expect(progress.favorites).toEqual(['trail'])
    expect(progress.days).toEqual([])
    expect(restore(null, terms).session).toEqual(emptySession)
  })

  it('词条唯一，例句包含目标词', () => {
    expect(new Set(words.map((word) => word.term)).size).toBe(words.length)
    for (const word of words) expect(word.sentence).toContain(word.term)
  })
})
