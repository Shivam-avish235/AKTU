import { useStore } from '../store.jsx'
import { SUBJECTS, DIAGRAM_TOPICS, diagramId, diagramName, subjectProgress, pct } from '../lib.js'
import { SUBJECT_COLORS } from '../data/common.js'
import { PageTitle, ProgressBar, Tick } from '../components/ui.jsx'

export default function Diagrams() {
  const { diagrams, toggleDiagram } = useStore()
  return (
    <div>
      <PageTitle sub="Tick each diagram once you have drawn it by hand.">Diagram Checklist</PageTitle>
      <div className="space-y-4">
        {SUBJECTS.map((s) => {
          const c = SUBJECT_COLORS[s.id]
          const ds = DIAGRAM_TOPICS.filter((t) => t.subject === s.id)
          const done = ds.filter((t) => diagrams[diagramId(t)]).length
          return (
            <section key={s.id} className="card" style={{ borderTop: `4px solid ${c.hex}` }}>
              <h2 className="font-bold" style={{ color: c.hex }}>{s.name} ({s.code})</h2>
              <div className="my-2"><ProgressBar value={pct(done, ds.length)} color={c.hex} /><div className="muted mt-1 text-xs">{done} of {ds.length} drawn</div></div>
              <ul>
                {ds.map((t) => (
                  <li key={t.id} className="flex items-start gap-3 border-t border-slate-200 py-2 dark:border-slate-700">
                    <Tick checked={diagrams[diagramId(t)]} onChange={() => toggleDiagram(diagramId(t))} label={`Drawn: ${diagramName(t)}`} color={c.hex} />
                    <div className="text-sm">
                      <div className={diagrams[diagramId(t)] ? 'muted line-through' : 'font-medium'}>{diagramName(t)}</div>
                      <div className="muted text-xs">Unit {t.unit}{t.diagram !== 'Yes' ? ` · ${t.topic}` : ''}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
