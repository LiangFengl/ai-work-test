export function averageScore(values: number[]) {
  if (!values.length) {
    return 0
  }

  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
}

export function strongestSkill<T extends { skill: string; score: number }>(skills: T[]) {
  return skills.reduce<T | null>((best, skill) => {
    if (!best || skill.score > best.score) {
      return skill
    }

    return best
  }, null)
}

export function normalizeHeatmapCell(value: number) {
  if (value >= 10) {
    return 'intense'
  }

  if (value >= 6) {
    return 'steady'
  }

  if (value >= 1) {
    return 'light'
  }

  return 'idle'
}
