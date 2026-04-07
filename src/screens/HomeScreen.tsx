import { useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'
import { getProgress } from '../store/progress'
import { XPBadge } from '../components/XPBadge'

export function HomeScreen() {
  const navigate = useNavigate()
  const progress = getProgress()

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-gray-800">ФинГрам</h1>
            <p className="text-xs text-gray-500">Финансовая грамотность</p>
          </div>
          <XPBadge xp={progress.totalXP} />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-6">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">
          Уровень 1 — Основы
        </p>

        <div className="flex flex-col gap-4">
          {courses.map((course, index) => {
            const completed = course.lessons.filter(l =>
              progress.completedLessons.includes(l.id)
            ).length
            const total = course.lessons.length
            const progressPct = total > 0 ? Math.round((completed / total) * 100) : 0
            const isAvailable = index === 0 || (index > 0 && courses[index - 1].lessons.every(l =>
              progress.completedLessons.includes(l.id)
            ))

            return (
              <button
                key={course.id}
                onClick={() => isAvailable && navigate(`/course/${course.id}`)}
                className={`w-full text-left bg-white rounded-2xl p-5 shadow-sm border-2 transition-all ${
                  isAvailable
                    ? 'border-transparent hover:border-gray-200 hover:shadow-md active:scale-95'
                    : 'border-transparent opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: `${course.color}20` }}
                  >
                    {isAvailable ? course.emoji : '🔒'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-extrabold text-gray-800 text-base leading-tight">
                      {course.title}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1 leading-snug">
                      {course.description}
                    </p>

                    {isAvailable && total > 0 && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-400">{completed}/{total} уроков</span>
                          <span className="text-xs font-bold" style={{ color: course.color }}>
                            {progressPct}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${progressPct}%`, backgroundColor: course.color }}
                          />
                        </div>
                      </div>
                    )}

                    {isAvailable && total === 0 && (
                      <span className="inline-block mt-2 text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                        Скоро
                      </span>
                    )}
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
