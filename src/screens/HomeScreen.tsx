import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'
import { getProgress } from '../store/progress'
import type { Lesson } from '../types'

interface PopupLesson {
  lesson: Lesson
  courseColor: string
}

const LESSON_ICONS = ['📖', '🎯', '🏦', '💡', '📊', '⭐', '🔑']

// Path positions as fractions of container width [0..1]
const PATH_X = [0.50, 0.68, 0.32]
const PATH_Y_START = 56
const PATH_Y_STEP = 120
const BUBBLE_R = 36
const SVG_W = 390
const SVG_H = PATH_Y_START + PATH_Y_STEP * 2 + BUBBLE_R + 60

function buildSvgPath(positions: { x: number; y: number }[]) {
  if (positions.length < 2) return ''
  let d = `M ${positions[0].x},${positions[0].y}`
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1]
    const curr = positions[i]
    const cy = (prev.y + curr.y) / 2
    d += ` C ${prev.x},${cy} ${curr.x},${cy} ${curr.x},${curr.y}`
  }
  return d
}

function LessonPopup({ popup, onClose, onStart }: {
  popup: PopupLesson
  onClose: () => void
  onStart: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pb-24" onClick={onClose}>
      <div
        className="w-full max-w-md mx-4 rounded-3xl p-5 shadow-2xl"
        style={{ backgroundColor: '#2EC486' }}
        onClick={e => e.stopPropagation()}
      >
        <p className="text-white font-extrabold text-lg leading-tight mb-1">
          {popup.lesson.title}
        </p>
        <p className="text-green-100 text-sm mb-4">
          {popup.lesson.questions.length} вопросов · {popup.lesson.xpReward} XP
        </p>
        <button
          onClick={onStart}
          className="w-full py-3.5 rounded-2xl font-extrabold text-base text-green-800 bg-white active:scale-95 transition-transform shadow"
        >
          НАЧАТЬ
        </button>
      </div>
      {/* Arrow pointing up */}
      <div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '10px solid transparent',
          borderRight: '10px solid transparent',
          borderBottom: '0',
          borderTop: '10px solid #2EC486',
          marginTop: '0',
          bottom: 'calc(5.5rem + 4px)',
        }}
      />
    </div>
  )
}

export function HomeScreen() {
  const navigate = useNavigate()
  const progress = getProgress()
  const [popup, setPopup] = useState<PopupLesson | null>(null)

  const course = courses[0]
  const lessons = course.lessons

  // Build bubble positions
  const bubblePositions = lessons.map((_, i) => ({
    x: SVG_W * PATH_X[i % PATH_X.length],
    y: PATH_Y_START + i * PATH_Y_STEP,
  }))

  const svgPath = buildSvgPath(bubblePositions)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#1c1c1c' }}>

      {/* Top bar */}
      <div className="px-4 pt-5 pb-3 flex items-center justify-between max-w-md mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💰</span>
          <span className="text-white font-extrabold text-xl tracking-tight">ФинГрам</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-lg">⚡</span>
            <span className="text-yellow-400 font-extrabold text-base">{progress.totalXP}</span>
          </div>
        </div>
      </div>

      {/* Course banner */}
      <div className="px-4 max-w-md mx-auto w-full mb-2">
        <div
          className="rounded-2xl px-4 py-3 flex items-center justify-between"
          style={{ backgroundColor: '#2EC486' }}
        >
          <div className="flex-1 min-w-0 mr-3">
            <p className="text-green-100 text-xs font-bold uppercase tracking-widest truncate">Курс 1 · Основы</p>
            <p className="text-white font-extrabold text-base mt-0.5 truncate">{course.title}</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">
            {course.emoji}
          </div>
        </div>
      </div>

      {/* Path area */}
      <div className="flex-1 relative max-w-md mx-auto w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full"
          style={{ height: SVG_H }}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Connecting path */}
          {svgPath && (
            <path
              d={svgPath}
              fill="none"
              stroke="#3a3a3a"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="1 16"
            />
          )}

          {/* Lesson bubbles */}
          {lessons.map((lesson, i) => {
            const { x, y } = bubblePositions[i]
            const isCompleted = progress.completedLessons.includes(lesson.id)
            const prevCompleted = i === 0 || progress.completedLessons.includes(lessons[i - 1].id)
            const isUnlocked = prevCompleted
            const isCurrent = !isCompleted && isUnlocked

            const bubbleColor = isCompleted ? '#49A800' : isUnlocked ? '#58CC02' : '#3a3a3a'
            const shadowColor = isCompleted ? '#2E6B00' : isUnlocked ? '#3A8A00' : '#2a2a2a'

            return (
              <g key={lesson.id} onClick={() => isUnlocked && setPopup({ lesson, courseColor: course.color })}>
                {/* Shadow */}
                <circle cx={x} cy={y + 5} r={BUBBLE_R} fill={shadowColor} />
                {/* Bubble */}
                <circle cx={x} cy={y} r={BUBBLE_R} fill={bubbleColor} className={isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed'} />

                {/* Pulse ring for current lesson */}
                {isCurrent && (
                  <circle cx={x} cy={y} r={BUBBLE_R + 8} fill="none" stroke="#58CC02" strokeWidth="3" opacity="0.4" />
                )}

                {/* Icon or lock */}
                <text
                  x={x}
                  y={y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="26"
                >
                  {isCompleted ? '✓' : isUnlocked ? LESSON_ICONS[i] : '🔒'}
                </text>

                {/* Stars below bubble */}
                {[0, 1, 2].map(s => (
                  <text
                    key={s}
                    x={x - 18 + s * 18}
                    y={y + BUBBLE_R + 20}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="14"
                    fill={isCompleted ? '#FFD900' : '#3a3a3a'}
                  >
                    ★
                  </text>
                ))}

                {/* Lesson number label */}
                <text
                  x={x}
                  y={y + BUBBLE_R + 38}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="11"
                  fill={isUnlocked ? '#afafaf' : '#555'}
                  fontWeight="700"
                >
                  {lesson.title.length > 18 ? lesson.title.slice(0, 16) + '…' : lesson.title}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Locked future courses */}
        <div className="px-4 pb-4 mt-2">
          {courses.slice(1).map(c => (
            <div
              key={c.id}
              className="rounded-2xl px-4 py-3 mb-3 flex items-center gap-3 opacity-40"
              style={{ backgroundColor: '#2a2a2a' }}
            >
              <span className="text-2xl">🔒</span>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Заблокировано</p>
                <p className="text-gray-300 font-bold text-sm">{c.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <div
        className="max-w-md mx-auto w-full px-2 py-2 border-t flex items-center justify-around"
        style={{ backgroundColor: '#1c1c1c', borderColor: '#2a2a2a' }}
      >
        {[
          { icon: '🏠', label: 'Учёба', active: true },
          { icon: '🏆', label: 'Задания', active: false },
          { icon: '🎖️', label: 'Лига', active: false },
          { icon: '❤️', label: 'Жизни', active: false },
          { icon: '👤', label: 'Профиль', active: false },
        ].map(tab => (
          <button
            key={tab.label}
            className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors"
            style={{ opacity: tab.active ? 1 : 0.35 }}
          >
            <span className="text-2xl">{tab.icon}</span>
            <span
              className="text-xs font-bold"
              style={{ color: tab.active ? '#58CC02' : '#afafaf' }}
            >
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Lesson popup */}
      {popup && (
        <LessonPopup
          popup={popup}
          onClose={() => setPopup(null)}
          onStart={() => {
            setPopup(null)
            navigate(`/lesson/${popup.lesson.id}`)
          }}
        />
      )}
    </div>
  )
}
