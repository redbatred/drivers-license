import { lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'

// Routes are code-split so the initial load stays small; the 2,699-question
// data only downloads when a test/practice page is first opened.
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })))
const Learn = lazy(() => import('./pages/Learn').then((m) => ({ default: m.Learn })))
const Lesson = lazy(() => import('./pages/Lesson').then((m) => ({ default: m.Lesson })))
const Signs = lazy(() => import('./pages/Signs').then((m) => ({ default: m.Signs })))
const Tricks = lazy(() => import('./pages/Tricks').then((m) => ({ default: m.Tricks })))
const Tests = lazy(() => import('./pages/Tests').then((m) => ({ default: m.Tests })))
const Quiz = lazy(() => import('./pages/Quiz').then((m) => ({ default: m.Quiz })))
const Practice = lazy(() => import('./pages/Practice').then((m) => ({ default: m.Practice })))
const Exam = lazy(() => import('./pages/Exam').then((m) => ({ default: m.Exam })))
const Progress = lazy(() => import('./pages/Progress').then((m) => ({ default: m.Progress })))
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })))
const Search = lazy(() => import('./pages/Search').then((m) => ({ default: m.Search })))
const Settings = lazy(() => import('./pages/Settings').then((m) => ({ default: m.Settings })))
const Glossary = lazy(() => import('./pages/Glossary').then((m) => ({ default: m.Glossary })))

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
        <Route path="/kerko" element={<Search />} />
        <Route path="/cilesimet" element={<Settings />} />
        <Route path="/fjalori" element={<Glossary />} />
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
