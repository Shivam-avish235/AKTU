import { useState } from 'react'
import { useStore } from '../store.jsx'
import { SUBJECT_COLORS, UNITS, YEARS, CODE_HISTORY, PAPER_PATTERN } from '../data/common.js'
import { papers } from '../data/papers.js'
import { subjectProgress, freqNum, freqLabel, diagramName } from '../lib.js'
import { UnitsStacked } from '../components/charts.jsx'
import QuestionRow from '../components/QuestionRow.jsx'
import { CodeWarning, DiagramTag, LikelyTag, PageTitle, ProgressBar, Table, Tick, YearChips } from '../components/ui.jsx'

const TABS = ['Overview', 'Syllabus', 'Topic checklist', 'Important questions', 'Repeat heatmap']

function Overview({ s, c }) {
  const hist = CODE_HISTORY.find((h) => h.subject === s.id)
  const list = papers.filter((p) => p.subject === s.id)
  return (
    <div className="space-y-4">
      <CodeWarning />
      <div className="card">
        <h3 className="mb-2 font-bold">Subject code history</h3>
        <Table head={['Subject', 'Old code(s)', 'Current code (2025-26)']} rows={[[hist.name, hist.old, <strong>{hist.current}</strong>]]} />
      </div>
      <div className="card">
        <h3 className="mb-2 font-bold">Special notes</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm">{s.specialNotes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      </div>
      {s.formulaCard && (
        <div className="rounded-xl border-2 p-4" style={{ borderColor: c.hex, background: c.soft, color: '#14532d' }}>
          <h3 className="mb-2 font-bold">Formula card</h3>
          {s.formulaCard.map((f) => (
            <p key={f.name} className="text-sm"><strong>{f.name}:</strong> <span className="font-mono">{f.formula}</span>{f.note && <span> ({f.note})</span>}</p>
          ))}
        </div>
      )}
      {s.practiseSolving && (
        <div className="card">
          <h3 className="mb-2 font-bold">Practise solving (on paper)</h3>
          <ul className="list-disc pl-5 text-sm">{s.practiseSolving.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      {s.paperGaps.length > 0 && (
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
          <h3 className="mb-1 font-bold">Data gaps</h3>
          <ul className="list-disc pl-5">{s.paperGaps.map((g) => <li key={g.year}><strong>{g.year}:</strong> {g.label}. {g.detail}.</li>)}</ul>
        </div>
      )}
      <div className="card">
        <h3 className="mb-2 font-bold">Paper pattern</h3>
        <Table head={PAPER_PATTERN.head} rows={PAPER_PATTERN.rows} />
        <p className="mt-2 text-sm"><strong>How Section C maps to units:</strong> {s.sectionCMap}</p>
      </div>
      <div className="card">
        <h3 className="mb-2 font-bold">Papers available</h3>
        <Table head={['Year', 'Code', 'Marks', 'Status']} rows={list.map((p) => [p.year, p.code, p.marks, p.status])} />
      </div>
    </div>
  )
}

function Syllabus({ s, c }) {
  return (
    <div className="space-y-3">
      {s.syllabus.map((u) => (
        <div key={u.unit} className="card" style={{ borderLeft: `6px solid ${c.hex}` }}>
          <h3 className="font-bold">Unit {u.unit}: {u.title}</h3>
          <p className="text-sm">{u.text}</p>
        </div>
      ))}
    </div>
  )
}

function Checklist({ s, c }) {
  const { topics, toggleTopic } = useStore()
  const [sort, setSort] = useState('freq')
  const [unit, setUnit] = useState('All')
  let rows = s.topics.filter((t) => unit === 'All' || t.unit === unit)
  rows = [...rows].sort((a, b) => sort === 'freq' ? freqNum(b) - freqNum(a) : UNITS.indexOf(a.unit) - UNITS.indexOf(b.unit))
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
        <label>Sort <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}><option value="freq">Frequency (high to low)</option><option value="unit">Unit</option></select></label>
        <label>Unit <select className="input" value={unit} onChange={(e) => setUnit(e.target.value)}><option>All</option>{UNITS.map((u) => <option key={u}>{u}</option>)}</select></label>
      </div>
      <ul className="card divide-y divide-slate-200 p-0 dark:divide-slate-700">
        {rows.map((t) => (
          <li key={t.id} className="flex items-start gap-3 p-3">
            <Tick checked={topics[t.id]} onChange={() => toggleTopic(t.id)} label={`Done: ${t.topic}`} color={c.hex} />
            <div className="min-w-0 flex-1">
              <div className={topics[t.id] ? 'muted line-through' : 'font-medium'}>
                <span className="muted mr-1 text-xs">Unit {t.unit}</span>{t.topic}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded px-2 py-0.5 font-semibold text-white" style={{ background: c.hex }}>{freqLabel(s, t)}</span>
                <YearChips years={t.years} />
                {t.diagram && <DiagramTag text={t.diagram} />}
                {t.likelyNext && <LikelyTag text={t.likelyNext} />}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Questions({ s }) {
  return (
    <div className="space-y-4">
      {UNITS.map((u) => {
        const qs = s.questions.filter((q) => q.unit === u)
        return (
          <div key={u} className="card">
            <h3 className="mb-1 font-bold">Unit {u}</h3>
            <ul>{qs.map((q) => <QuestionRow key={q.id} q={q} subject={s.id} />)}</ul>
          </div>
        )
      })}
    </div>
  )
}

function Heatmap({ s, c }) {
  const gaps = Object.fromEntries(s.paperGaps.map((g) => [g.year, g]))
  return (
    <div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="p-1 text-left">Topic</th>
              {YEARS.map((y) => (
                <th key={y} className={`p-1 text-center text-xs ${gaps[y] ? 'stripe' : ''}`}>
                  {y}{gaps[y] && <div className="font-normal text-amber-700 dark:text-amber-300">{gaps[y].label}</div>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.topics.map((t) => (
              <tr key={t.id} className="border-t border-slate-200 dark:border-slate-700">
                <td className="p-1 pr-2"><span className="muted text-xs">U{t.unit}</span> {t.topic}</td>
                {YEARS.map((y) => (
                  <td key={y} className={`p-1 text-center ${gaps[y] ? 'stripe' : ''}`}>
                    {t.years.includes(y)
                      ? <span className="mx-auto block h-5 w-full min-w-6 rounded" style={{ background: c.hex }} title={`Asked in ${y}`} aria-label={`Asked in ${y}`} />
                      : <span className="sr-only">not asked</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted mt-2 text-xs">Filled cell = asked that year. Striped column = paper not available or only partly read.</p>
    </div>
  )
}

export default function Subject({ subject: s }) {
  const { topics } = useStore()
  const [tab, setTab] = useState(TABS[0])
  const c = SUBJECT_COLORS[s.id]
  const p = subjectProgress(s, topics)
  return (
    <div>
      <div className="mb-4 rounded-xl p-4 text-white" style={{ background: c.hex }}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div><h1 className="text-2xl font-bold">{s.name}</h1><div className="text-sm opacity-90">Current code: {s.code}</div></div>
          <div className="text-right text-2xl font-bold">{p.pct}%<div className="text-xs font-normal">{p.done} of {p.total} topics</div></div>
        </div>
        <div className="mt-3 rounded-lg bg-white p-2 text-slate-800">
          <div className="text-xs font-semibold">Units done vs left</div>
          <UnitsStacked subjectId={s.id} h={140} />
        </div>
      </div>
      <div className="mb-4 flex gap-1 overflow-x-auto" role="tablist">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium"
            style={tab === t ? { background: c.hex, color: '#fff' } : { background: c.soft, color: c.text }}>{t}</button>
        ))}
      </div>
      {tab === 'Overview' && <Overview s={s} c={c} />}
      {tab === 'Syllabus' && <Syllabus s={s} c={c} />}
      {tab === 'Topic checklist' && <Checklist s={s} c={c} />}
      {tab === 'Important questions' && <Questions s={s} />}
      {tab === 'Repeat heatmap' && <Heatmap s={s} c={c} />}
    </div>
  )
}
