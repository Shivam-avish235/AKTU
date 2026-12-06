import { useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useStore } from './store.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Subject from './pages/Subject.jsx'
import Questions from './pages/Questions.jsx'
import Papers from './pages/Papers.jsx'
import Plan from './pages/Plan.jsx'
import Diagrams from './pages/Diagrams.jsx'
import ExamHall from './pages/ExamHall.jsx'
import { cc } from './data/cc.js'
import { ai } from './data/ai.js'
import { rer } from './data/rer.js'

const NAV = [
  ['/', 'Dashboard', '🏠'],
  ['/cc', 'Cloud Computing', '☁️'],
  ['/ai', 'Artificial Intelligence', '🤖'],
  ['/rer', 'Renewable Energy', '🌱'],
  ['/questions', 'Important Questions', '❓'],
  ['/papers', 'Papers & Mocks', '📄'],
  ['/plan', 'Study Plan', '📅'],
  ['/diagrams', 'Diagram Checklist', '✏️'],
  ['/exam-hall', 'Exam-Hall Card', '🎯'],
]

function Settings({ onClose }) {
  const { theme, setTheme, resetProgress } = useStore()
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 no-print" onClick={onClose}>
      <div className="card w-full max-w-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Settings">
        <h2 className="mb-3 text-lg font-bold">Settings</h2>
        <button className="btn mb-4 w-full" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? '☀️ Switch to light mode' : '🌙 Switch to dark mode'}
        </button>
        {!confirm ? (
          <button className="btn w-full border-red-400 text-red-600" onClick={() => setConfirm(true)}>Reset progress</button>
        ) : (
          <div className="rounded-lg border border-red-400 p-3">
            <p className="mb-2 text-sm">This clears all ticks, plan blocks, mock attempts and the progress history. Exam dates are kept. Continue?</p>
            <div className="flex gap-2">
              <button className="btn flex-1 bg-red-600 text-white hover:bg-red-700" onClick={() => { resetProgress(); setConfirm(false); onClose() }}>Yes, reset</button>
              <button className="btn flex-1" onClick={() => setConfirm(false)}>Cancel</button>
            </div>
          </div>
        )}
        <button className="btn mt-4 w-full" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [settings, setSettings] = useState(false)
  useLocation()
  const links = (onClick) => NAV.map(([to, label, icon]) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={onClick}
      className={({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-sky-600 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
      <span aria-hidden>{icon}</span>{label}
    </NavLink>
  ))
  return (
    <div className="min-h-screen md:flex">
      {/* desktop sidebar */}
      <aside className="no-print sticky top-0 hidden h-screen w-60 shrink-0 flex-col gap-1 overflow-y-auto border-r border-slate-200 bg-white p-3 md:flex dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-2 px-2"><div className="text-lg font-bold">AKTU 7th Sem</div><div className="muted text-xs">Exam prep · Dec 2026 · target 55/70</div></div>
        {links()}
        <button className="btn mt-auto" onClick={() => setSettings(true)}>⚙️ Settings</button>
      </aside>
      {/* mobile top bar + drawer */}
      <header className="no-print sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white px-3 py-2 md:hidden dark:border-slate-700 dark:bg-slate-800">
        <button className="btn" onClick={() => setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}>☰ Menu</button>
        <span className="font-bold">AKTU Prep</span>
        <button className="btn" onClick={() => setSettings(true)} aria-label="Settings">⚙️</button>
      </header>
      {menu && (
        <nav className="no-print fixed inset-x-0 top-[49px] z-30 flex max-h-[calc(100vh-49px)] flex-col gap-1 overflow-y-auto border-b border-slate-200 bg-white p-3 shadow-lg md:hidden dark:border-slate-700 dark:bg-slate-800">
          {links(() => setMenu(false))}
        </nav>
      )}
      <main className="min-w-0 flex-1 p-3 md:p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cc" element={<Subject subject={cc} />} />
          <Route path="/ai" element={<Subject subject={ai} />} />
          <Route path="/rer" element={<Subject subject={rer} />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/diagrams" element={<Diagrams />} />
          <Route path="/exam-hall" element={<ExamHall />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
      {settings && <Settings onClose={() => setSettings(false)} />}
    </div>
  )
}
