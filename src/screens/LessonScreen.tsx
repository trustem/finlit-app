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

  // Find lesson across all courses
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
    if (currentIndex + 1 >= lesson.questions.length) {
      // Lesson complete
      completeLesson(lesson.id, lesson.xpReward)
      navigate(`/result/${lesson.id}`, {
        state: { correctCount: correctCount + (feedback === 'correct' ? 1 : 0), total: lesson.questions.length, xp: lesson.xpReward }
      })
    } else {
      setCurrentIndex(i => i + 1)
      setSelectedAnswer(null)
      setFeedback(null)
    }
  }, [lesson, currentIndex, correctCount, feedback, navigate])

  if (!lesson || !course) return <div className="p-8 text-center">Урок не найден</div>

  const question: Question = lesson.questions[currentIndex]
  const progress = ((currentIndex) / lesson.questions.length) * 100

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <div className="px-4 pt-4 pb-2 max-w-md mx-auto w-full">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            ✕
          </button>
          <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, backgroundColor: course.color }}
            />
          </div>
          <span className="text-xs font-bold text-gray-400 w-12 text-right">
            {currentIndex + 1}/{lesson.questions.length}
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 max-w-md mx-auto w-full">
        <div className="mb-6 mt-2">
          <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
            {question.type === 'true-false' ? 'Верно или нет?' :
             question.type === 'fill-blank' ? 'Заполни пропуск' :
             question.type === 'scenario' ? 'Разбери ситуацию' :
             'Выбери ответ'}
          </span>
          <p className="text-xl font-extrabold text-gray-800 mt-2 leading-snug">
            {question.text}
          </p>
        </div>

        {/* Answers */}
        <div className="flex flex-col gap-3">
          {question.answers.map(answer => {
            let borderColor = 'border-gray-200'
            let bgColor = 'bg-white'
            let textColor = 'text-gray-700'

            if (selectedAnswer?.id === answer.id && !feedback) {
              borderColor = 'border-blue-400'
              bgColor = 'bg-blue-50'
              textColor = 'text-blue-700'
            }

            if (feedback) {
              if (answer.isCorrect) {
                borderColor = 'border-green-400'
                bgColor = 'bg-green-50'
                textColor = 'text-green-700'
              } else if (selectedAnswer?.id === answer.id && !answer.isCorrect) {
                borderColor = 'border-red-400'
                bgColor = 'bg-red-50'
                textColor = 'text-red-700'
              }
            }

            return (
              <button
                key={answer.id}
                onClick={() => !feedback && setSelectedAnswer(answer)}
                disabled={!!feedback}
                className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all ${borderColor} ${bgColor} ${textColor} ${
                  !feedback ? 'hover:border-blue-300 active:scale-98' : ''
                }`}
              >
                {answer.text}
              </button>
            )
          })}
        </div>
      </div>

      {/* Bottom feedback / check button */}
      <div className="max-w-md mx-auto w-full px-4 pb-8 pt-4">
        {feedback ? (
          <div className={`rounded-2xl p-4 mb-4 ${
            feedback === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
          }`}>
            <p className={`font-extrabold text-base mb-1 ${
              feedback === 'correct' ? 'text-green-700' : 'text-red-700'
            }`}>
              {feedback === 'correct' ? '✓ Правильно!' : '✗ Неверно'}
            </p>
            <p className={`text-sm leading-snug ${
              feedback === 'correct' ? 'text-green-600' : 'text-red-600'
            }`}>
              {question.explanation}
            </p>
          </div>
        ) : null}

        <button
          onClick={feedback ? handleContinue : handleCheck}
          disabled={!selectedAnswer && !feedback}
          className={`w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all ${
            selectedAnswer || feedback
              ? 'active:scale-95 shadow-lg'
              : 'opacity-40 cursor-not-allowed'
          }`}
          style={{
            backgroundColor: feedback === 'wrong'
              ? '#FF4B4B'
              : feedback === 'correct'
                ? '#58CC02'
                : course.color
          }}
        >
          {feedback ? 'Продолжить →' : 'Проверить'}
        </button>
      </div>
    </div>
  )
}
