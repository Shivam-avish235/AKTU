import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useStore } from '../store.jsx'
import { SUBJECTS, SUBJECT_BY_ID, unitStats, overallProgress, subjectProgress, dateStr, parseDate, addDays, daysBetween, ALL_TOPICS, ALL_QUESTIONS, pct } from '../lib.js'
import { SUBJECT_COLORS } from '../data/common.js'
import { useState } from 'react'

const grid = '#94a3b8'
const Box = ({ h = 240, children }) => <div style={{ width: '100%', height: h }}><ResponsiveContainer>{children}</ResponsiveContainer></div>

export function OverallDonut() {
  const { topics } = useStore()
  const o = overallProgress(topics)
  const data = [{ name: 'Ticked', value: o.done }, { name: 'Remaining', value: o.left }]
  return (
    <div className="relative">
      <Box h={220}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={65} outerRadius={90} startAngle={90} endAngle={-270} stroke="none">
            <Cell fill="#0ea5e9" /><Cell fill="#cbd5e1" />
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </Box>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-6">
        <span className="text-3xl font-bold">{o.pct}%</span>
        <span className="muted text-xs">{o.done} of {o.total} topics</span>
      </div>
    </div>
  )
}

export function SubjectBars() {
  const { topics } = useStore()
  const data = SUBJECTS.map((s) => ({ name: s.id, pct: subjectProgress(s, topics).pct }))
  return (
    <Box h={220}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="name" /><YAxis domain={[0, 100]} unit="%" />
        <Tooltip formatter={(v) => `${v}%`} />
        <Bar dataKey="pct" name="% complete">
          {data.map((d) => <Cell key={d.name} fill={SUBJECT_COLORS[d.name].hex} />)}
        </Bar>
      </BarChart>
    </Box>
  )
}

export function UnitsStacked({ subjectId, h = 220 }) {
  const { topics } = useStore()
  const s = SUBJECT_BY_ID[subjectId]
  const data = unitStats(s, topics)
  const c = SUBJECT_COLORS[subjectId]
  return (
    <Box h={h}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="unit" tick={{ fontSize: 12 }} /><YAxis allowDecimals={false} />
        <Tooltip /><Legend />
        <Bar dataKey="done" name="Ticked" stackId="a" fill={c.hex} />
        <Bar dataKey="left" name="Not ticked" stackId="a" fill="#cbd5e1" />
      </BarChart>
    </Box>
  )
}

export function UnitsSwitcher() {
  const [sub, setSub] = useState('CC')
  return (
    <div>
      <div className="mb-2 flex gap-2">
        {SUBJECTS.map((s) => (
          <button key={s.id} onClick={() => setSub(s.id)} className="rounded-lg px-3 py-1 text-sm font-semibold text-white"
            style={{ background: SUBJECT_COLORS[s.id].hex, opacity: sub === s.id ? 1 : 0.4 }}>{s.id}</button>
        ))}
      </div>
      <UnitsStacked subjectId={sub} />
    </div>
  )
}

export function ProgressOverTime() {
  const { history, firstOpened } = useStore()
  const END = '2026-12-10'
  const today = dateStr()
  const start = firstOpened
  const last = [today, END].sort().pop()
  const total = ALL_TOPICS.length
  const span = Math.max(1, daysBetween(start, END))
  const data = []
  const n = Math.min(daysBetween(start, last), 60)
  for (let i = 0; i <= n; i++) {
    const d = addDays(start, i)
    const entries = history.filter((e) => e.date <= d)
    const e = entries.length ? entries[entries.length - 1] : null
    data.push({
      date: d.slice(5),
      ticked: d <= today && e ? e.topicsDone : d <= today ? 0 : null,
      target: Math.min(total, Math.round((total * Math.min(i, span)) / span)),
    })
  }
  return (
    <div>
      <Box h={240}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} /><YAxis domain={[0, total]} allowDecimals={false} />
          <Tooltip formatter={(v, k) => [`${v} topics (${pct(v, total)}%)`, k]} /><Legend />
          <Line type="monotone" dataKey="ticked" name="Topics ticked (cumulative)" stroke="#0ea5e9" strokeWidth={3} dot connectNulls={false} />
          <Line type="linear" dataKey="target" name="Target pace (100% on 10 Dec)" stroke="#f97316" strokeDasharray="6 4" dot={false} />
        </LineChart>
      </Box>
      <p className="muted mt-1 text-xs">Tracking starts from the day you first opened the app.</p>
    </div>
  )
}

export function PractisedChart() {
  const { questions } = useStore()
  const isTwo = (q) => q.type === '2-mark'
  const data = []
  SUBJECTS.forEach((s) => {
    ;[['2-mark', true], ['Long', false]].forEach(([label, two]) => {
      const qs = s.questions.filter((q) => isTwo(q) === two)
      const done = qs.filter((q) => questions[q.id]).length
      data.push({ name: `${s.id} ${label}`, subject: s.id, practised: done, remaining: qs.length - done })
    })
  })
  return (
    <div>
      <Box h={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} /><YAxis allowDecimals={false} />
          <Tooltip /><Legend />
          <Bar dataKey="practised" name="Practised" stackId="a">
            {data.map((d) => <Cell key={d.name} fill={SUBJECT_COLORS[d.subject].hex} />)}
          </Bar>
          <Bar dataKey="remaining" name="Not yet practised" stackId="a" fill="#cbd5e1" />
        </BarChart>
      </Box>
      <p className="muted text-xs">Questions marked "2-mark / Long" are counted under Long.</p>
    </div>
  )
}
