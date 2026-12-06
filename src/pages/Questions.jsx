import { useState } from 'react'
import { useStore } from '../store.jsx'
import { SUBJECTS, ALL_QUESTIONS } from '../lib.js'
import { SUBJECT_COLORS, UNITS } from '../data/common.js'
import QuestionRow from '../components/QuestionRow.jsx'
import { PractisedChart } from '../components/charts.jsx'
import { PageTitle } from '../components/ui.jsx'

export default function Questions() {
  const { questions } = useStore()
  const [subs, setSubs] = useState(['CC', 'AI', 'RER'])
  const [unit, setUnit] = useState('All')
  const [type, setType] = useState('All')
  const [three, setThree] = useState(false)
  const [notDone, setNotDone] = useState(false)
  const [sort, setSort] = useState('years')
  const done = ALL_QUESTIONS.filter((q) => questions[q.id]).length
  let rows = ALL_QUESTIONS.filter((q) =>
    subs.includes(q.subject) &&
    (unit === 'All' || q.unit === unit) &&
    (type === 'All' || (type === '2-mark' ? q.type.includes('2-mark') : q.type.includes('Long'))) &&
    (!three || q.years.length >= 3) &&
    (!notDone || !questions[q.id]))
  rows = [...rows].sort((a, b) => sort === 'years' ? b.years.length - a.years.length : UNITS.indexOf(a.unit) - UNITS.indexOf(b.unit))
  const toggleSub = (id) => setSubs((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  return (
    <div>
      <PageTitle sub="All questions from the three subjects, paraphrased from the papers.">Important Questions</PageTitle>
      <div className="card mb-4 text-lg font-bold">{done} of {ALL_QUESTIONS.length} practised</div>
      <div className="card mb-4"><h2 className="mb-2 font-bold">Practised vs total</h2><PractisedChart /></div>
      <div className="card mb-4 flex flex-wrap items-center gap-3 text-sm">
        {SUBJECTS.map((s) => (
          <label key={s.id} className="flex items-center gap-1"><input type="checkbox" checked={subs.includes(s.id)} onChange={() => toggleSub(s.id)} style={{ accentColor: SUBJECT_COLORS[s.id].hex }} />{s.id}</label>
        ))}
        <label>Unit <select className="input" value={unit} onChange={(e) => setUnit(e.target.value)}><option>All</option>{UNITS.map((u) => <option key={u}>{u}</option>)}</select></label>
        <label>Type <select className="input" value={type} onChange={(e) => setType(e.target.value)}><option>All</option><option>2-mark</option><option>Long</option></select></label>
        <label className="flex items-center gap-1"><input type="checkbox" checked={three} onChange={(e) => setThree(e.target.checked)} />Asked 3+ times</label>
        <label className="flex items-center gap-1"><input type="checkbox" checked={notDone} onChange={(e) => setNotDone(e.target.checked)} />Not practised yet</label>
        <label>Sort <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}><option value="years">Most years first</option><option value="unit">Unit</option></select></label>
      </div>
      <p className="muted mb-1 text-sm">Showing {rows.length} questions</p>
      <ul className="card py-0">{rows.map((q) => <QuestionRow key={q.id} q={q} subject={q.subject} showBadge />)}</ul>
    </div>
  )
}
