export const YEARS = ['2021-22', '2022-23', '2023-24', '2024-25', '2025-26']
// helper: y('1 2 5') -> ['2021-22','2022-23','2025-26']
export const y = (s) => s.split(' ').map((n) => YEARS[Number(n) - 1])

export const SUBJECT_COLORS = {
  CC: { name: 'Cloud Computing', color: 'blue', hex: '#2563eb', soft: '#dbeafe', text: '#1d4ed8' },
  AI: { name: 'Artificial Intelligence', color: 'purple', hex: '#9333ea', soft: '#f3e8ff', text: '#7e22ce' },
  RER: { name: 'Renewable Energy Resources', color: 'green', hex: '#16a34a', soft: '#dcfce7', text: '#15803d' },
}

export const UNITS = ['I', 'II', 'III', 'IV', 'V']

export const CODE_HISTORY = [
  { subject: 'AI', name: 'Artificial Intelligence', old: 'RCS702 (2021-22), KCS071 (2022-23 to 2024-25)', current: 'BCS701' },
  { subject: 'CC', name: 'Cloud Computing', old: 'KCS713 (2021-22 to 2024-25)', current: 'BCS071' },
  { subject: 'RER', name: 'Renewable Energy Resources', old: 'KOE074 (2021-22 to 2024-25)', current: 'BOE074' },
]
export const CODE_WARNING = 'KCS071 is the old AI code; BCS071 is the new Cloud Computing code.'
export const CODE_WARNING_SUB = 'Only the first letter differs.'

export const PAPER_PATTERN = {
  head: ['', 'Up to 2024-25', '2025-26 onwards'],
  rows: [
    ['Total', '100 marks', '70 marks'],
    ['Section A', '10 × 2 marks, all compulsory', '7 × 2 marks, all compulsory'],
    ['Section B', 'any 3 of 5, 10 marks each', 'any 3 of 5, 7 marks each'],
    ['Section C', 'Q3 to Q7, one part (a or b) each, 10 marks', 'Q3 to Q7, one part each, 7 marks'],
  ],
}

export const SCORE_TARGET = {
  rows: [
    ['A', 14, 11],
    ['B', 21, 17],
    ['C', 35, 27],
    ['Total', 70, 55],
  ],
  note: '55 means about 5.5 out of 7 on every answer: a complete, structured answer with a labelled diagram.',
}

export const DATA_GAPS = [
  'AI 2024-25 (KCS071) paper not found.',
  'AI 2023-24 and 2021-22 only partly read; 2021-22 is the old RCS702 syllabus.',
  'RER 2023-24 only partly read.',
  'You can add papers later: a new year\'s topics and questions can be added by editing src/data/ only.',
]
