export type QuestionType = 'single-choice' | 'true-false' | 'fill-blank' | 'scenario'

export interface Answer {
  id: string
  text: string
  isCorrect: boolean
}

export interface Question {
  id: string
  type: QuestionType
  text: string
  explanation: string
  answers: Answer[]
}

export interface Lesson {
  id: string
  title: string
  xpReward: number
  questions: Question[]
}

export interface Course {
  id: string
  title: string
  description: string
  emoji: string
  color: string
  lessons: Lesson[]
}

export interface UserProgress {
  totalXP: number
  completedLessons: string[]  // lesson ids
}
