import { useEffect, useState } from 'react'
import { useStore } from '../store.jsx'
import { papers, FOLDER, FOLDER_NOTE } from '../data/papers.js'
import { mocks, MOCK_LABEL } from '../data/mocks.js'
import { SUBJECTS_ORDER } from './order.js'
import { CODE_HISTORY, CODE_WARNING, DATA_GAPS, SUBJECT_COLORS, PAPER_PATTERN } from '../data/common.js'
import { Badge, CodeWarning, PageTitle, Table, Tick } from '../components/ui.jsx'

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500) } catch (e) { window.prompt('Copy this path:', text) }
  }
  return <button className="btn ml-2 !px-2 !py-0.5 text-xs" onClick={copy}>{ok ? 'Copied' : 'Copy path'}</button>
}

function PaperTable() {
  return (
    <div className="space-y-4">
      {SUBJECTS_ORDER.map((id) => {
        const c = SUBJECT_COLORS[id]
        const rows = papers.filter((p) => p.subject === id)
        return (
          <section key={id} className="card" style={{ borderTop: `4px solid ${c.hex}` }}>
            <h3 className="mb-2 font-bold" style={{ color: c.hex }}>{c.name}</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead><tr className="border-b border-slate-300 dark:border-slate-600">{['Year', 'Code', 'Marks', 'Source', 'Status'].map((h) => <th key={h} className="px-2 py-1.5">{h}</th>)}</tr></thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.year} className="border-b border-slate-200 dark:border-slate-700">
                      <td className="px-2 py-1.5 font-medium">{p.year}</td>
                      <td className="px-2 py-1.5">{p.code}</td>
                      <td className="px-2 py-1.5">{p.marks}</td>
                      <td className="break-all px-2 py-1.5">
                        {p.file && <><span className="font-mono text-xs">{FOLDER + p.file.replaceAll('/', '\\')}</span><CopyBtn text={FOLDER + p.file.replaceAll('/', '\\')} /></>}
                        {p.links && p.links.map((l, i) => <div key={l}><a className="text-sky-600 underline" href={l} target="_blank" rel="noreferrer noopener">{p.links.length > 1 ? `Part ${i + 1}` : 'Open paper'}: {l}</a></div>)}
                        {p.note && p.note}
                      </td>
                      <td className="px-2 py-1.5"><span className={`chip ${p.status === 'Missing' ? '!bg-red-100 !text-red-800' : ''}`}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
      <p className="muted text-sm">Local files are shown as paths because a browser app cannot open them. Folder: <span className="font-mono">{FOLDER}</span>. Note: {FOLDER_NOTE}</p>
    </div>
  )
}

function Timer() {
  const total = 3 * 3600
  const [left, setLeft] = useState(total)
  const [run, setRun] = useState(false)
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setLeft((l) => (l <= 1 ? (setRun(false), 0) : l - 1)), 1000)
    return () => clearInterval(id)
  }, [run])
  const f = (n) => String(n).padStart(2, '0')
  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <span className="font-mono text-2xl font-bold" aria-live="off">{f(Math.floor(left / 3600))}:{f(Math.floor((left % 3600) / 60))}:{f(left % 60)}</span>
      <button className="btn" onClick={() => setRun(!run)}>{run ? 'Pause' : left === total ? 'Start 3-hour timer' : 'Resume'}</button>
      <button className="btn" onClick={() => { setRun(false); setLeft(total) }}>Reset timer</button>
    </div>
  )
}

function Mock({ id }) {
  const { mocks: attempted, toggleMock } = useStore()
  const m = mocks[id]
  const c = SUBJECT_COLORS[id]
  return (
    <div>
      <div className="no-print mb-3 flex flex-wrap items-center gap-3">
        <Timer />
        <label className="flex items-center gap-2 text-sm"><Tick checked={attempted[id]} onChange={() => toggleMock(id)} label="Mark this mock as attempted" color={c.hex} />Mark this mock as attempted</label>
        <button className="btn" onClick={() => window.print()}>🖨️ Print this mock</button>
      </div>
      <article className="card print-area space-y-3 text-sm" style={{ borderTop: `4px solid ${c.hex}` }}>
        <div className="rounded border-2 border-dashed border-red-500 p-2 text-center font-bold text-red-700 dark:text-red-300">{MOCK_LABEL}</div>
        <h2 className="text-xl font-bold">{m.title}</h2>
        <p>Time: 3 hours · Maximum marks: 70</p>
        <h3 className="font-bold">Section A (2 × 7 = 14): all compulsory</h3>
        <ol className="list-[lower-alpha] space-y-1 pl-6">{m.secA.map((q) => <li key={q}>{q}</li>)}</ol>
        <h3 className="font-bold">Section B (any 3 of 5, 7 marks each)</h3>
        <ol className="list-[lower-alpha] space-y-1 pl-6">
          {m.secB.map((q) => <li key={q}>{q}{id === 'AI' && q.startsWith('Convert') && m.resolution && (
            <div className="mt-1 rounded bg-slate-100 p-2 dark:bg-slate-700 print:bg-transparent">
              <div className="font-medium">{m.resolution.caption}</div>
              <ol className="list-decimal pl-5">{m.resolution.sentences.map((s) => <li key={s}>{s}</li>)}</ol>
              <div>{m.resolution.goal}</div>
            </div>)}</li>)}
        </ol>
        <h3 className="font-bold">Section C (one part each, 7 marks each)</h3>
        <ol start={3} className="space-y-1 pl-6">
          {m.secC.map(([a, b], i) => (
            <li key={i}><strong>Q{i + 3}.</strong> (a) {a}<br /><span className="ml-8 italic">or</span><br />(b) {b}
              {id === 'AI' && i === 1 && m.gameTree && (
                <div className="mt-1 rounded bg-slate-100 p-2 dark:bg-slate-700 print:bg-transparent">
                  <div>{m.gameTree.caption}</div>
                  <GameTree tree={m.gameTree.tree} />
                </div>)}
            </li>
          ))}
        </ol>
      </article>
    </div>
  )
}

function GameTree({ tree }) {
  return (
    <div className="mt-1 font-mono text-xs">
      <div>{tree.name}</div>
      {tree.children.map((ch) => (
        <div key={ch.name} className="ml-4">├─ {ch.name}: leaves {ch.children.map((l) => l.name).join(', ')}</div>
      ))}
    </div>
  )
}

export default function Papers() {
  const [tab, setTab] = useState('pyq')
  const [mock, setMock] = useState('CC')
  return (
    <div>
      <div className="no-print">
        <PageTitle sub="Previous-year papers, mock papers and what is missing.">Papers: PYQs and Mock Papers</PageTitle>
        <div className="mb-4"><CodeWarning /></div>
        <div className="mb-4 flex gap-2">
          {[['pyq', 'Previous-year papers'], ['mock', 'Mock papers']].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`btn ${tab === k ? '!bg-sky-600 !text-white' : ''}`}>{l}</button>
          ))}
        </div>
      </div>
      {tab === 'pyq' ? (
        <div className="space-y-4">
          <div className="card">
            <h2 className="mb-2 font-bold">Subject code history</h2>
            <Table head={['Subject', 'Old code(s)', 'Current code (2025-26)']} rows={CODE_HISTORY.map((h) => [<Badge subject={h.subject}>{h.name}</Badge>, h.old, <strong>{h.current}</strong>])} />
          </div>
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
            <h2 className="mb-1 font-bold">Known data gaps</h2>
            <ul className="list-disc pl-5">{DATA_GAPS.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <PaperTable />
          <div className="card"><h2 className="mb-2 font-bold">Paper pattern</h2><Table head={PAPER_PATTERN.head} rows={PAPER_PATTERN.rows} /></div>
        </div>
      ) : (
        <div>
          <div className="no-print mb-3 flex gap-2">
            {SUBJECTS_ORDER.map((id) => (
              <button key={id} onClick={() => setMock(id)} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-white" style={{ background: SUBJECT_COLORS[id].hex, opacity: mock === id ? 1 : 0.4 }}>{id}</button>
            ))}
          </div>
          <Mock id={mock} />
        </div>
      )}
    </div>
  )
}
