import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ALL_TOPICS, ALL_QUESTIONS, dateStr } from './lib.js'

const P = 'aktuPrep.v1.'
const KEYS = ['topics', 'questions', 'diagrams', 'plan', 'examDates', 'history', 'firstOpened', 'mocks', 'theme']
const memory = {} // in-memory fallback if localStorage throws

function load(key, fallback) {
  try {
    const raw = window.localStorage.getItem(P + key)
    if (raw != null) return JSON.parse(raw)
  } catch (e) { /* fall through to memory */ }
  return key in memory ? memory[key] : fallback
}
function save(key, value) {
  memory[key] = value
  try { window.localStorage.setItem(P + key, JSON.stringify(value)) } catch (e) { /* in-memory only */ }
}

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [topics, setTopics] = useState(() => load('topics', {}))
  const [questions, setQuestions] = useState(() => load('questions', {}))
  const [diagrams, setDiagrams] = useState(() => load('diagrams', {}))
  const [plan, setPlan] = useState(() => load('plan', {}))
  const [examDates, setExamDates] = useState(() => load('examDates', {}))
  const [history, setHistory] = useState(() => load('history', []))
  const [mocks, setMocks] = useState(() => load('mocks', {}))
  const [theme, setTheme] = useState(() => load('theme', 'light'))
  const [firstOpened] = useState(() => load('firstOpened', null) || dateStr())

  useEffect(() => { save('firstOpened', firstOpened) }, [firstOpened])
  useEffect(() => { save('topics', topics) }, [topics])
  useEffect(() => { save('questions', questions) }, [questions])
  useEffect(() => { save('diagrams', diagrams) }, [diagrams])
  useEffect(() => { save('plan', plan) }, [plan])
  useEffect(() => { save('examDates', examDates) }, [examDates])
  useEffect(() => { save('history', history) }, [history])
  useEffect(() => { save('mocks', mocks) }, [mocks])
  useEffect(() => {
    save('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // history: one entry per day, updated whenever a topic/question tick changes
  const firstRun = useRef(true)
  useEffect(() => {
    const topicsDone = ALL_TOPICS.filter((t) => topics[t.id]).length
    const questionsDone = ALL_QUESTIONS.filter((q) => questions[q.id]).length
    const today = dateStr()
    if (firstRun.current) {
      firstRun.current = false
      // make sure the first-opened day has a baseline entry
      setHistory((h) => (h.some((e) => e.date === today) ? h : [...h, { date: today, topicsDone, questionsDone }]))
      return
    }
    setHistory((h) => {
      const rest = h.filter((e) => e.date !== today)
      return [...rest, { date: today, topicsDone, questionsDone }].sort((a, b) => a.date.localeCompare(b.date))
    })
  }, [topics, questions])

  const toggler = (setter) => useCallback((id) => setter((s) => {
    const n = { ...s }
    if (n[id]) delete n[id]; else n[id] = true
    return n
  }), [])
  const toggleTopic = toggler(setTopics)
  const toggleQuestion = toggler(setQuestions)
  const toggleDiagram = toggler(setDiagrams)
  const togglePlan = toggler(setPlan)
  const toggleMock = toggler(setMocks)

  const setExamDate = useCallback((id, v) => setExamDates((d) => {
    const n = { ...d }
    if (v) n[id] = v; else delete n[id]
    return n
  }), [])

  const resetProgress = useCallback(() => {
    setTopics({}); setQuestions({}); setDiagrams({}); setPlan({}); setMocks({})
    setHistory([{ date: dateStr(), topicsDone: 0, questionsDone: 0 }])
  }, [])

  const value = useMemo(() => ({
    topics, questions, diagrams, plan, examDates, history, mocks, theme, firstOpened,
    toggleTopic, toggleQuestion, toggleDiagram, togglePlan, toggleMock, setExamDate, resetProgress,
    setTheme,
  }), [topics, questions, diagrams, plan, examDates, history, mocks, theme, firstOpened])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
