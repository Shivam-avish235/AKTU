import { examSteps, examTotal, answerShape7, answerShape2, examTips } from '../data/examHall.js'
import { PageTitle, Table } from '../components/ui.jsx'

export default function ExamHall() {
  return (
    <div>
      <div className="no-print flex items-start justify-between gap-2">
        <PageTitle sub="One printable card for the exam hall (3 hours, 70 marks).">Exam-Hall Card</PageTitle>
        <button className="btn" onClick={() => window.print()}>🖨️ Print card</button>
      </div>
      <div className="card print-area space-y-4 text-sm">
        <h2 className="text-xl font-bold">AKTU 7th Sem Exam-Hall Card · 70 marks · 3 hours</h2>
        <Table head={['Step', 'Time']} rows={[...examSteps, [<strong>Total</strong>, <strong>{examTotal}</strong>]]} />
        {[answerShape7, answerShape2].map((a) => (
          <div key={a.title}><h3 className="font-bold">{a.title}</h3><ul className="list-disc pl-5">{a.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        ))}
        <div><h3 className="font-bold">Tips</h3><ul className="list-disc pl-5">{examTips.map((p) => <li key={p}>{p}</li>)}</ul></div>
      </div>
    </div>
  )
}
