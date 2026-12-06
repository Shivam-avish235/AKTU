import { cc } from './data/cc.js'
import { ai } from './data/ai.js'
import { rer } from './data/rer.js'
import { UNITS, YEARS } from './data/common.js'

export const SUBJECTS = [cc, ai, rer]
export const SUBJECT_BY_ID = { CC: cc, AI: ai, RER: rer }
export const ALL_TOPICS = SUBJECTS.flatMap((s) => s.topics.map((t) => ({ ...t, subject: s.id })))
export const ALL_QUESTIONS = SUBJECTS.flatMap((s) => s.questions.map((q) => ({ ...q, subject: s.id })))
export const DIAGRAM_TOPICS = ALL_TOPICS.filter((t) => t.diagram)
export const diagramId = (t) => `d-${t.id}`
export const diagramName = (t) => (t.diagram === 'Yes' ? t.topic : t.diagram)

export const pad = (n) => String(n).padStart(2, '0')
export const dateStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const parseDate = (s) => {
  const [yy, m, d] = s.split('-').map(Number)
  return new Date(yy, m - 1, d)
}
export const daysBetween = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000)
export const addDays = (s, n) => {
  const d = parseDate(s)
  d.setDate(d.getDate() + n)
  return dateStr(d)
}
export const fmtDate = (s) => parseDate(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
export const fmtShort = (s) => parseDate(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

export const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0)
export const freqNum = (t) => parseInt(t.freq, 10) || t.years.length

export function subjectProgress(s, ticks) {
  const done = s.topics.filter((t) => ticks[t.id]).length
  return { done, total: s.topics.length, pct: pct(done, s.topics.length) }
}
export function unitStats(s, ticks) {
  return UNITS.map((u) => {
    const ts = s.topics.filter((t) => t.unit === u)
    const done = ts.filter((t) => ticks[t.id]).length
    return { unit: `Unit ${u}`, u, done, left: ts.length - done, total: ts.length }
  })
}
export function overallProgress(ticks) {
  const done = ALL_TOPICS.filter((t) => ticks[t.id]).length
  return { done, total: ALL_TOPICS.length, left: ALL_TOPICS.length - done, pct: pct(done, ALL_TOPICS.length) }
}
export const freqLabel = (s, t) => {
  if (s.id === 'AI') return `asked in ${t.freq} paper${t.freq === '1' ? '' : 's'}`
  return t.freq.replace(/^(\d+ of \d+)/, '$1 papers')
}
export { YEARS, UNITS }
