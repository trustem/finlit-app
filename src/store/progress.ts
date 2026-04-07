import type { UserProgress } from '../types'

const STORAGE_KEY = 'finlit_progress'

const defaultProgress: UserProgress = {
  totalXP: 0,
  completedLessons: [],
}

export function getProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProgress
    return JSON.parse(raw) as UserProgress
  } catch {
    return defaultProgress
  }
}

export function completeLesson(lessonId: string, xp: number): UserProgress {
  const progress = getProgress()
  if (progress.completedLessons.includes(lessonId)) return progress

  const updated: UserProgress = {
    totalXP: progress.totalXP + xp,
    completedLessons: [...progress.completedLessons, lessonId],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}
