import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Learn } from './pages/Learn'
import { Lesson } from './pages/Lesson'
import { Signs } from './pages/Signs'
import { Tricks } from './pages/Tricks'
import { Tests } from './pages/Tests'
import { Dashboard } from './pages/Dashboard'
import { Quiz } from './pages/Quiz'
import { Practice } from './pages/Practice'
import { Exam } from './pages/Exam'
import { Progress } from './pages/Progress'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/meso" element={<Learn />} />
        <Route path="/meso/:id" element={<Lesson />} />
        <Route path="/kroskoti" element={<Dashboard />} />
        <Route path="/sinjalet" element={<Signs />} />
        <Route path="/truket" element={<Tricks />} />
        <Route path="/teste" element={<Tests />} />
        <Route path="/teste/kuiz" element={<Quiz />} />
        <Route path="/teste/kuiz/:topic" element={<Quiz />} />
        <Route path="/teste/gabimet" element={<Quiz />} />
        <Route path="/teste/rishikim" element={<Quiz />} />
        <Route path="/teste/ruajtura" element={<Quiz />} />
        <Route path="/teste/praktiko" element={<Practice />} />
        <Route path="/teste/praktiko/:topic" element={<Practice />} />
        <Route path="/provim" element={<Exam />} />
        <Route path="/progresi" element={<Progress />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
