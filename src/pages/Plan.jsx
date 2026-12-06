import { useStore } from '../store.jsx'
import { phase1, phase1Rules, phase2, gapTable, gapNote, placement } from '../data/plan.js'
import { SUBJECTS, dateStr, daysBetween, addDays, fmtDate } from '../lib.js'
import { SUBJECT_COLORS } from '../data/common.js'
import { Badge, PageTitle, Table, Tick } from '../components/ui.jsx'

function Phase2Generated() {
  const { examDates } = useStore()
  const exams = SUBJECTS.filter((s) => examDates[s.id]).sort((a, b) => examDates[a.id].localeCompare(examDates[b.id]))
  if (!exams.length) return <p className="text-sm">Enter exam dates on the Dashboard to generate your Day −2, Day −1 and exam-morning plan for each subject.</p>
  return (
    <div className="space-y-3">
      {exams.map((s, i) => {
        const date = examDates[s.id]
        const prev = i > 0 ? examDates[exams[i - 1].id] : null
        const gap = prev ? daysBetween(prev, date) - 1 : null // free days between exams
        const spare = gap != null && gap >= 3 ? gap - 2 : 0
        const rows = []
        if (spare > 0) for (let k = 0; k < spare; k++) rows.push([addDays(date, -(2 + spare - k)), k === 0 ? 'Spare day: weakest unit in full' : s.id === 'AI' ? 'Extra spare day: AI (least predictable)' : 'Extra spare day (goes to AI first)'])
        if (gap == null || gap >= 2) rows.push([addDays(date, -2), phase2[0].title + ': ' + phase2[0].steps.join(' ')])
        rows.push([addDays(date, -1), phase2[1].title + ': ' + phase2[1].steps.join(' ') + (gap != null && gap <= 1 ? ' (evening before)' : '')])
        rows.push([date, phase2[2].title + ': ' + phase2[2].steps.join(' ')])
        return (
          <div key={s.id} className="rounded-lg border-2 p-3" style={{ borderColor: SUBJECT_COLORS[s.id].hex }}>
            <h3 className="mb-1 font-bold" style={{ color: SUBJECT_COLORS[s.id].hex }}>{s.name}: exam {fmtDate(date)}{gap != null && ` (${gap <= 0 ? 'back to back' : `${gap} free day${gap === 1 ? '' : 's'}`} after the previous exam)`}</h3>
            <Table head={['Date', 'What to do']} rows={rows.map(([d, t]) => [fmtDate(d), t])} />
          </div>
        )
      })}
    </div>
  )
}

export default function Plan() {
  const { plan, togglePlan } = useStore()
  const today = dateStr()
  return (
    <div className="space-y-4">
      <PageTitle sub="Study time: 2 to 4 hours a day. Each block is about 1.5 hours.">Study Plan</PageTitle>
      <section className="card">
        <h2 className="mb-2 font-bold">Phase 1: one pass over every unit (6 to 10 Dec 2026)</h2>
        <div className="space-y-3">
          {phase1.map((d) => (
            <div key={d.date} className={`rounded-lg border p-3 ${d.date === today ? 'border-sky-500 ring-2 ring-sky-300' : 'border-slate-200 dark:border-slate-700'}`}>
              <div className="mb-1 font-semibold">{d.label}{d.date === today && <span className="ml-2 rounded bg-sky-600 px-2 py-0.5 text-xs text-white">Today</span>}</div>
              {d.blocks.map((b, i) => {
                const id = `${d.date}-${i + 1}`
                return (
                  <label key={id} className="mb-1 flex items-start gap-3 text-sm">
                    <Tick checked={plan[id]} onChange={() => togglePlan(id)} label={`${d.label} block ${i + 1} done`} color="#0ea5e9" />
                    <span className={plan[id] ? 'muted line-through' : ''}><strong>Block {i + 1}:</strong> {b}</span>
                  </label>
                )
              })}
            </div>
          ))}
        </div>
        <h3 className="mt-3 font-semibold">Rules</h3>
        <ul className="list-disc pl-5 text-sm">{phase1Rules.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>
      <section className="card">
        <h2 className="mb-2 font-bold">Phase 2: before each exam</h2>
        <ol className="mb-3 space-y-2 text-sm">
          {phase2.map((p, i) => <li key={p.id}><strong>{i + 1}. {p.title}:</strong> <ul className="list-disc pl-5">{p.steps.map((s) => <li key={s}>{s}</li>)}</ul></li>)}
        </ol>
        <h3 className="font-semibold">Gap before the exam</h3>
        <Table head={['Gap before the exam', 'What to do']} rows={gapTable} />
        <p className="muted mt-1 text-sm">{gapNote}</p>
        <h3 className="mb-2 mt-4 font-semibold">Your generated Phase 2 plan (from the exam dates entered)</h3>
        <Phase2Generated />
      </section>
      <section className="card text-sm">
        <h2 className="mb-2 font-bold">Placement days and falling behind</h2>
        <p className="mb-2">{placement.routine}</p>
        <h3 className="font-semibold">Cut in this order if behind</h3>
        <ol className="list-decimal pl-5">{placement.cutOrder.map((c) => <li key={c}>{c}</li>)}</ol>
        <h3 className="mt-2 font-semibold">Never cut</h3>
        <ul className="list-disc pl-5">{placement.neverCut.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>
    </div>
  )
}
