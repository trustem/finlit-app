import { useNavigate, useLocation } from 'react-router-dom'

interface ResultState {
  correctCount: number
  total: number
  xp: number
}

export function ResultScreen() {
  const navigate = useNavigate()
  const location = useLocation()

  const state = location.state as ResultState | null
  const correctCount = state?.correctCount ?? 0
  const total = state?.total ?? 0
  const xp = state?.xp ?? 0

  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0

  const getMessage = () => {
    if (accuracy === 100) return { emoji: '🏆', title: 'Блестяще!', sub: 'Ни одной ошибки!' }
    if (accuracy >= 75) return { emoji: '🎉', title: 'Отлично!', sub: 'Ты хорошо справился!' }
    if (accuracy >= 50) return { emoji: '👍', title: 'Неплохо!', sub: 'Продолжай практиковаться!' }
    return { emoji: '💪', title: 'Продолжай!', sub: 'Повтори урок ещё раз.' }
  }

  const { emoji, title, sub } = getMessage()

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 py-12" style={{ backgroundColor: '#1c1c1c' }}>

      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-md">

        {/* Result emoji + text */}
        <div className="text-center">
          <div className="text-8xl mb-5">{emoji}</div>
          <h1 className="text-3xl font-extrabold text-white">{title}</h1>
          <p className="mt-2 text-base" style={{ color: '#afafaf' }}>{sub}</p>
        </div>

        {/* XP gained banner */}
        <div
          className="w-full rounded-2xl px-5 py-4 flex items-center justify-between"
          style={{ backgroundColor: '#2a2a2a', borderBottom: '4px solid #3a3a3a' }}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚡</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#afafaf' }}>Получено XP</p>
              <p className="text-white font-extrabold text-2xl">+{xp}</p>
            </div>
          </div>
          <div
            className="px-4 py-2 rounded-full font-extrabold text-sm"
            style={{ backgroundColor: '#FFD900', color: '#7a5700' }}
          >
            ПОЛУЧЕНО!
          </div>
        </div>

        {/* Stats */}
        <div className="w-full grid grid-cols-2 gap-3">
          <div
            className="rounded-2xl p-4 text-center"
            style={{ backgroundColor: '#2a2a2a', borderBottom: '4px solid #3a3a3a' }}
          >
            <p className="text-2xl font-extrabold" style={{ color: '#58CC02' }}>{correctCount}/{total}</p>
            <p className="text-xs font-bold mt-1 uppercase tracking-wider" style={{ color: '#afafaf' }}>Правильно</p>
          </div>
          <div
            className="rounded-2xl p-4 text-center"
            style={{ backgroundColor: '#2a2a2a', borderBottom: '4px solid #3a3a3a' }}
          >
            <p className="text-2xl font-extrabold" style={{ color: '#1CB0F6' }}>{accuracy}%</p>
            <p className="text-xs font-bold mt-1 uppercase tracking-wider" style={{ color: '#afafaf' }}>Точность</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-md flex flex-col gap-3">
        <button
          onClick={() => navigate('/')}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white active:scale-95 transition-transform"
          style={{ backgroundColor: '#58CC02', borderBottom: '4px solid #3A8A00' }}
        >
          ПРОДОЛЖИТЬ
        </button>
      </div>
    </div>
  )
}
