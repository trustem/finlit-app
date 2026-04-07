import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomeScreen } from './screens/HomeScreen'
import { LessonsScreen } from './screens/LessonsScreen'
import { LessonScreen } from './screens/LessonScreen'
import { ResultScreen } from './screens/ResultScreen'

function App() {
  return (
    <BrowserRouter>
      <div className="w-full max-w-md min-h-screen" style={{ backgroundColor: '#1c1c1c' }}>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/course/:courseId" element={<LessonsScreen />} />
          <Route path="/lesson/:lessonId" element={<LessonScreen />} />
          <Route path="/result/:lessonId" element={<ResultScreen />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
