import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { courses } from '../data/courses'

interface ResultState {
  correctCount: number
  total: number
  xp: number
}

export function ResultScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lessonId } = useParams<{ lessonId: string }>()

  const state = location.state as ResultState | null
  const correctCount = state?.correctCount ?? 0
  const total = state?.total ?? 0
  const xp = state?.xp ?? 0

  // Find which course this lesson belongs to
  let courseId = ''
  for (const c of courses) {
    if (c.lessons.find(l => l.id === lessonId)) {
      courseId = c.id
      break
    }
  }

  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0

  const getMessage = () => {
    if (accuracy === 100) return { emoji: '🏆', title: 'Блестяще!', text: 'Ни одной ошибки. Ты настоящий эксперт!' }
    if (accuracy >= 75) return { emoji: '🎉', title: 'Отлично!', text: 'Ты хорошо справился с уроком!' }
    if (accuracy >= 50) return { emoji: '👍', title: 'Неплохо!', text: 'Продолжай практиковаться и станешь лучше!' }
    return { emoji: '💪', title: 'Продолжай!', text: 'Повтори урок ещё раз для закрепления.' }
  }

  const { emoji, title, text } = getMessage()

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between px-4 py-12">
      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-md">

        {/* Celebration */}
        <div className="text-center">
          <div className="text-7xl mb-4">{emoji}</div>
          <h1 className="text-3xl font-extrabold text-gray-800">{title}</h1>
          <p className="text-gray-500 mt-2 text-base">{text}</p>
        </div>

        {/* Stats */}
        <div className="w-full grid grid-cols-3 gap-3">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-yellow-600">+{xp}</div>
            <div className="text-xs font-bold text-yellow-500 mt-1">XP</div>
          </div>
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-green-600">{correctCount}/{total}</div>
            <div className="text-xs font-bold text-green-500 mt-1">Верно</div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-blue-600">{accuracy}%</div>
            <div className="text-xs font-bold text-blue-500 mt-1">Точность</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-md flex flex-col gap-3">
        <button
          onClick={() => navigate(courseId ? `/course/${courseId}` : '/')}
          className="w-full py-4 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-extrabold text-base rounded-2xl shadow-lg transition-all"
          style={{ backgroundColor: '#58CC02' }}
        >
          Продолжить
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 text-gray-500 font-bold text-sm rounded-2xl hover:bg-gray-50 transition-colors"
        >
          На главную
        </button>
      </div>
    </div>
  )
}
