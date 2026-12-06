import { SUBJECT_COLORS } from '../data/common.js'

export const Badge = ({ subject, children }) => {
  const c = SUBJECT_COLORS[subject]
  return (
    <span className="inline-block rounded px-2 py-0.5 text-xs font-semibold text-white" style={{ background: c.hex }}>
      {children ?? subject}
    </span>
  )
}

export const YearChips = ({ years }) => (
  <span className="inline-flex flex-wrap gap-1">
    {years.map((y) => <span key={y} className="chip">{y}</span>)}
  </span>
)

export const Tick = ({ checked, onChange, label, color }) => (
  <input
    type="checkbox"
    aria-label={label}
    checked={!!checked}
    onChange={onChange}
    className="h-5 w-5 shrink-0 cursor-pointer"
    style={{ accentColor: color }}
  />
)

export const Tag = ({ children, className = '' }) => (
  <span className={`inline-block rounded border px-1.5 py-0.5 text-xs font-medium ${className}`}>{children}</span>
)
export const DiagramTag = ({ text }) => <Tag className="border-sky-400 bg-sky-50 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200">diagram{text && text !== 'Yes' ? `: ${text}` : ''}</Tag>
export const LikelyTag = ({ text }) => <Tag className="border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">likely next{text && text !== 'Yes' ? `: ${text}` : ''}</Tag>

export const ProgressBar = ({ value, color }) => (
  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
  </div>
)

export const CodeWarning = () => (
  <div className="rounded-lg border-2 border-red-500 bg-red-50 p-3 text-red-900 dark:bg-red-950 dark:text-red-100">
    <strong>Warning: KCS071 is the old AI code; BCS071 is the new Cloud Computing code.</strong> Only the first letter differs.
  </div>
)

export const Table = ({ head, rows, className = '' }) => (
  <div className="overflow-x-auto">
    <table className={`w-full text-left text-sm ${className}`}>
      {head && (
        <thead>
          <tr className="border-b border-slate-300 dark:border-slate-600">
            {head.map((h, i) => <th key={i} className="px-2 py-1.5 font-semibold">{h}</th>)}
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-slate-200 dark:border-slate-700">
            {r.map((c, j) => <td key={j} className="px-2 py-1.5">{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export const PageTitle = ({ children, sub }) => (
  <div className="mb-4">
    <h1 className="text-2xl font-bold">{children}</h1>
    {sub && <p className="muted text-sm">{sub}</p>}
  </div>
)
