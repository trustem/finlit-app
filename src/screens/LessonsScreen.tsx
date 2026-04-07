import { useNavigate, useParams } from 'react-router-dom'
import { courses } from '../data/courses'
import { getProgress } from '../store/progress'

export function LessonsScreen() {
  const { courseId } = useParams<{ courseId: string }>()
  const navigate = useNavigate()
  const progress = getProgress()

  const course = courses.find(c => c.id === courseId)
  if (!course) return <div className="p-8 text-center">Курс не найден</div>

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            ←
          </button>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{course.emoji}</span>
            <div>
              <h1 className="font-extrabold text-gray-800 text-base leading-tight">{course.title}</h1>
              <p className="text-xs text-gray-500">{course.lessons.length} уроков</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-6">
        <div className="flex flex-col gap-3">
          {course.lessons.map((lesson, index) => {
            const isCompleted = progress.completedLessons.includes(lesson.id)
            const isUnlocked = index === 0 || progress.completedLessons.includes(course.lessons[index - 1].id)

            return (
              <button
                key={lesson.id}
                onClick={() => isUnlocked && navigate(`/lesson/${lesson.id}`)}
                className={`w-full text-left bg-white rounded-2xl p-4 shadow-sm border-2 transition-all ${
                  isUnlocked
                    ? isCompleted
                      ? 'border-green-200 hover:border-green-300'
                      : 'border-transparent hover:border-gray-200 hover:shadow-md active:scale-95'
                    : 'border-transparent opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-extrabold flex-shrink-0 ${
                    isCompleted
                      ? 'bg-green-100 text-green-600'
                      : isUnlocked
                        ? 'text-white'
                        : 'bg-gray-100 text-gray-400'
                  }`}
                  style={isUnlocked && !isCompleted ? { backgroundColor: course.color } : undefined}
                  >
                    {isCompleted ? '✓' : isUnlocked ? index + 1 : '🔒'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800 text-sm">{lesson.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{lesson.questions.length} вопросов</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full">
                    <span>⚡</span>
                    <span>{lesson.xpReward}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
