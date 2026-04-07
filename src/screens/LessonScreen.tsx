import { useState, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { courses } from '../data/courses'
import { completeLesson } from '../store/progress'
import type { Question, Answer } from '../types'

type FeedbackState = 'correct' | 'wrong' | null

export function LessonScreen() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<Answer | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState>(null)
  const [correctCount, setCorrectCount] = useState(0)

  let lesson = null
  let course = null
  for (const c of courses) {
    const l = c.lessons.find(l => l.id === lessonId)
    if (l) { lesson = l; course = c; break }
  }

  const handleCheck = useCallback(() => {
    if (!selectedAnswer || !lesson) return
    const isCorrect = selectedAnswer.isCorrect
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount(n => n + 1)
  }, [selectedAnswer, lesson])

  const handleContinue = useCallback(() => {
    if (!lesson) return
    const finalCorrect = correctCount + (feedback === 'correct' ? 1 : 0)
    if (currentIndex + 1 >= lesson.questions.length) {
      completeLesson(lesson.id, lesson.xpReward)
      navigate(`/result/${lesson.id}`, {
        state: { correctCount: finalCorrect, total: lesson.questions.length, xp: lesson.xpReward }
      })
    } else {
      setCurrentIndex(i => i + 1)
      setSelectedAnswer(null)
      setFeedback(null)
    }
  }, [lesson, currentIndex, correctCount, feedback, navigate])

  if (!lesson || !course) return <div className="p-8 text-center text-white">Урок не найден</div>

  const question: Question = lesson.questions[currentIndex]
  const progressPct = (currentIndex / lesson.questions.length) * 100

  const questionTypeLabel = {
    'single-choice': 'Выбери правильный ответ',
    'true-false': 'Верно или нет?',
    'fill-blank': 'Заполни пропуск',
    'scenario': 'Разбери ситуацию',
  }[question.type]

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#1c1c1c' }}>

      {/* Top bar */}
      <div className="px-4 pt-5 pb-4 max-w-md mx-auto w-full">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-gray-300 transition-colors p-1 text-xl font-light"
          >
            ✕
          </button>
          <div className="flex-1 h-3.5 rounded-full overflow-hidden" style={{ backgroundColor: '#2a2a2a' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%`, backgroundColor: '#58CC02' }}
            />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-base">❤️</span>
            <span className="text-red-400 font-extrabold text-sm">5</span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 max-w-md mx-auto w-full">
        <p className="text-xs font-extrabold uppercase tracking-widest mb-3" style={{ color: '#58CC02' }}>
          {questionTypeLabel}
        </p>
        <p className="text-white font-extrabold text-xl leading-snug mb-6">
          {question.text}
        </p>

        {/* Answer options */}
        <div className="flex flex-col gap-3">
          {question.answers.map(answer => {
            let borderColor = '#3a3a3a'
            let bgColor = '#2a2a2a'
            let textColor = '#e5e5e5'
            let borderBottomColor = '#3a3a3a'

            if (selectedAnswer?.id === answer.id && !feedback) {
              borderColor = '#1CB0F6'
              bgColor = '#0e2d3d'
              textColor = '#ffffff'
              borderBottomColor = '#1CB0F6'
            }

            if (feedback) {
              if (answer.isCorrect) {
                borderColor = '#58CC02'
                bgColor = '#162c00'
                textColor = '#a3e635'
                borderBottomColor = '#3A8A00'
              } else if (selectedAnswer?.id === answer.id) {
                borderColor = '#FF4B4B'
                bgColor = '#2c0808'
                textColor = '#fca5a5'
                borderBottomColor = '#cc2222'
              }
            }

            return (
              <button
                key={answer.id}
                onClick={() => !feedback && setSelectedAnswer(answer)}
                disabled={!!feedback}
                className="w-full text-left px-4 py-3.5 rounded-2xl border-2 font-bold text-sm transition-all active:scale-95"
                style={{
                  borderColor,
                  backgroundColor: bgColor,
                  color: textColor,
                  borderBottomWidth: '4px',
                  borderBottomColor,
                }}
              >
                {answer.text}
              </button>
            )
          })}
        </div>
      </div>

      {/* Feedback + button */}
      <div className="max-w-md mx-auto w-full px-4 pb-8 pt-4">
        {feedback && (
          <div
            className="rounded-2xl p-4 mb-4 border-2"
            style={{
              backgroundColor: feedback === 'correct' ? '#162c00' : '#2c0808',
              borderColor: feedback === 'correct' ? '#58CC02' : '#FF4B4B',
            }}
          >
            <p
              className="font-extrabold text-base mb-1"
              style={{ color: feedback === 'correct' ? '#58CC02' : '#FF4B4B' }}
            >
              {feedback === 'correct' ? '✓ Правильно!' : '✗ Неверно'}
            </p>
            <p className="text-sm leading-snug" style={{ color: feedback === 'correct' ? '#a3e635' : '#fca5a5' }}>
              {question.explanation}
            </p>
          </div>
        )}

        <button
          onClick={feedback ? handleContinue : handleCheck}
          disabled={!selectedAnswer && !feedback}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-95"
          style={{
            backgroundColor: !selectedAnswer && !feedback
              ? '#3a3a3a'
              : feedback === 'wrong'
                ? '#FF4B4B'
                : '#58CC02',
            borderBottom: (!selectedAnswer && !feedback) ? 'none' : `4px solid ${feedback === 'wrong' ? '#cc2222' : '#3A8A00'}`,
            color: !selectedAnswer && !feedback ? '#666' : 'white',
            cursor: !selectedAnswer && !feedback ? 'not-allowed' : 'pointer',
          }}
        >
          {feedback ? 'ПРОДОЛЖИТЬ' : 'ПРОВЕРИТЬ'}
        </button>
      </div>
    </div>
  )
}
