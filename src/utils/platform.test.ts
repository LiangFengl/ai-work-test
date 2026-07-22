import { describe, expect, it } from 'vitest'
import { averageScore, normalizeHeatmapCell, strongestSkill } from './platform'

describe('platform utils', () => {
  it('calculates average score with rounding', () => {
    expect(averageScore([80, 81, 89])).toBe(83)
  })

  it('returns zero for empty arrays', () => {
    expect(averageScore([])).toBe(0)
  })

  it('finds the strongest skill', () => {
    expect(
      strongestSkill([
        { skill: '口语', score: 73 },
        { skill: '词汇', score: 90 },
      ]),
    ).toEqual({ skill: '词汇', score: 90 })
  })

  it('maps heatmap intensity labels', () => {
    expect(normalizeHeatmapCell(0)).toBe('idle')
    expect(normalizeHeatmapCell(4)).toBe('light')
    expect(normalizeHeatmapCell(8)).toBe('steady')
    expect(normalizeHeatmapCell(12)).toBe('intense')
  })
})
