import { Link } from 'react-router-dom'
import { useStore } from '../store.jsx'
import { SUBJECT_COLORS, SCORE_TARGET, UNITS } from '../data/common.js'
import { SUBJECTS, SUBJECT_BY_ID, subjectProgress, overallProgress, unitStats, dateStr, daysBetween, fmtDate } from '../lib.js'
import { phase1, phase2, gapTable } from '../data/plan.js'
import { OverallDonut, SubjectBars, UnitsSwitcher, ProgressOverTime } from '../components/charts.jsx'
import { Badge, PageTitle, ProgressBar, Table, Tick } from '../components/ui.jsx'

const Card = ({ title, children, className = '' }) => (
  <section className={`card ${className}`}><h2 className="mb-2 font-bold">{title}</h2>{children}</section>
)

function Countdown() {
  const { examDates, setExamDate } = useStore()
  const today = dateStr()
  const items = SUBJECTS.map((s) => ({ s, date: examDates[s.id] }))
  items.sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return a.date.localeCompare(b.date)
  })
  return (
    <Card title="Exam countdown">
      <div className="grid gap-3 sm:grid-cols-3">
        {items.map(({ s, date }) => {
          const c = SUBJECT_COLORS[s.id]
          const d = date ? daysBetween(today, date) : null
          return (
            <div key={s.id} className="rounded-lg border-2 p-3" style={{ borderColor: c.hex }}>
              <div className="font-semibold" style={{ color: c.hex }}>{s.name} ({s.code})</div>
              <div className="my-1 text-xl font-bold">
                {date == null ? <span className="text-sm font-medium">Date sheet not out yet: add date</span>
                  : d > 0 ? `${d} day${d === 1 ? '' : 's'} left` : d === 0 ? 'Exam is today' : 'Exam over'}
              </div>
              <input type="date" className="input w-full" aria-label={`${s.name} exam date`} value={date || ''} onChange={(e) => setExamDate(s.id, e.target.value)} />
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export function weakestUnits(topics, subs = SUBJECTS) {
  const all = subs.flatMap((s) => unitStats(s, topics).map((u) => ({ ...u, s, pct: u.total ? u.done / u.total : 0 })))
  return all.sort((a, b) => a.pct - b.pct).slice(0, 3)
}

function TodayTask() {
  const { plan, togglePlan, examDates, topics } = useStore()
  const today = dateStr()
  const day = phase1.find((d) => d.date === today)
  let body
  if (day) {
    body = (
      <>
        <p className="muted mb-2 text-sm">Phase 1: {day.label}</p>
        {day.blocks.map((b, i) => {
          const id = `${day.date}-${i + 1}`
          return (
            <label key={id} className="mb-2 flex items-start gap-3 text-sm">
              <Tick checked={plan[id]} onChange={() => togglePlan(id)} label={`Block ${i + 1} done`} color="#0ea5e9" />
              <span className={plan[id] ? 'muted line-through' : ''}><strong>Block {i + 1}:</strong> {b}</span>
            </label>
          )
        })}
      </>
    )
  } else if (today < phase1[0].date) {
    body = <p className="text-sm">Phase 1 starts on {fmtDate(phase1[0].date)}. First day: {phase1[0].blocks[0]}</p>
  } else {
    const upcoming = SUBJECTS.filter((s) => examDates[s.id] && examDates[s.id] >= today)
      .sort((a, b) => examDates[a.id].localeCompare(examDates[b.id]))
    if (!upcoming.length) {
      body = <p className="text-sm">Phase 1 is over. Add your exam dates in the countdown above to see the Day −2, Day −1 and exam-morning routine.</p>
    } else {
      const s = upcoming[0]
      const d = daysBetween(today, examDates[s.id])
      const block = d === 0 ? phase2[2] : d === 1 ? phase2[1] : d === 2 ? phase2[0] : null
      body = (
        <>
          <p className="mb-1 text-sm">Nearest exam: <Badge subject={s.id}>{s.name}</Badge> in {d} day{d === 1 ? '' : 's'} ({fmtDate(examDates[s.id])})</p>
          {block ? (
            <div><strong className="text-sm">{block.title}</strong><ul className="list-disc pl-5 text-sm">{block.steps.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ) : (
            <p className="text-sm">Spare day: study the weakest unit in full. Weakest unit of {s.name}: {unitStats(s, topics).sort((a, b) => (a.total ? a.done / a.total : 0) - (b.total ? b.done / b.total : 0))[0].unit}.</p>
          )}
        </>
      )
    }
  }
  return <Card title="Today's task">{body}<Link to="/plan" className="mt-2 inline-block text-sm text-sky-600 underline">Open full study plan</Link></Card>
}

export default function Dashboard() {
  const { topics } = useStore()
  const o = overallProgress(topics)
  const weak = weakestUnits(topics)
  return (
    <div>
      <PageTitle sub="Shivam Verma · B.Tech CSE · 7th semester · exams December 2026 · goal 55 / 70 in each subject">Dashboard</PageTitle>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Overall progress"><OverallDonut /></Card>
        <Card title="Per-subject progress" className="lg:col-span-2">
          <div className="space-y-3">
            {SUBJECTS.map((s) => {
              const p = subjectProgress(s, topics)
              return (
                <div key={s.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <Link to={s.path} className="font-semibold" style={{ color: SUBJECT_COLORS[s.id].hex }}>{s.name}</Link>
                    <span>{p.pct}% · {p.done} of {p.total} topics</span>
                  </div>
                  <ProgressBar value={p.pct} color={SUBJECT_COLORS[s.id].hex} />
                </div>
              )
            })}
          </div>
          <div className="mt-3"><SubjectBars /></div>
        </Card>
        <div className="lg:col-span-3"><Countdown /></div>
        <TodayTask />
        <Card title="Weakest units">
          <ol className="space-y-2 text-sm">
            {weak.map((w) => (
              <li key={w.s.id + w.u}>
                <Link to={w.s.path} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-700">
                  <span><Badge subject={w.s.id} /> {w.unit}</span>
                  <span>{w.done} of {w.total} ticked ({Math.round(w.pct * 100)}%)</span>
                </Link>
              </li>
            ))}
          </ol>
        </Card>
        <Card title="Score target (55 / 70)">
          <Table head={['Section', 'Marks', 'Target']} rows={SCORE_TARGET.rows} />
          <p className="muted mt-2 text-xs">{SCORE_TARGET.note}</p>
        </Card>
        <Card title="Units done vs left" className="lg:col-span-2"><UnitsSwitcher /></Card>
        <Card title="Progress over time" className="lg:col-span-3"><ProgressOverTime /></Card>
      </div>
    </div>
  )
}
