import { useStore } from '../store.jsx'
import { SUBJECT_COLORS } from '../data/common.js'
import { Badge, Tick, YearChips } from './ui.jsx'

export default function QuestionRow({ q, subject, showBadge }) {
  const { questions, toggleQuestion } = useStore()
  const c = SUBJECT_COLORS[subject]
  return (
    <li className="flex items-start gap-3 border-b border-slate-200 py-2 dark:border-slate-700">
      <Tick checked={questions[q.id]} onChange={() => toggleQuestion(q.id)} label={`Practised: ${q.text}`} color={c.hex} />
      <div className="min-w-0 flex-1">
        <div className={questions[q.id] ? 'muted line-through' : ''}>
          {showBadge && <><Badge subject={subject} /> <span className="muted text-xs">Unit {q.unit}</span> </>}
          {q.text}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
          <span className="chip font-semibold">{q.type}</span>
          <YearChips years={q.years} />
        </div>
      </div>
    </li>
  )
}
