// Phase 1: planBlockId = date + block number, e.g. "2026-12-06-1"
export const PHASE1_END = '2026-12-10'
export const phase1 = [
  { date: '2026-12-06', label: 'Sun 6 Dec', blocks: [
    'CC Units I and II: NIST reference architecture, characteristics, elasticity; virtualization types, levels, hardware techniques',
    'RER Unit I: renewable vs non-renewable, PV effect, solar cell materials, PV array and power plant',
  ] },
  { date: '2026-12-07', label: 'Mon 7 Dec', blocks: [
    'CC Units III and IV: IaaS/PaaS/SaaS, deployment models, S3; security challenges, IAM, VM security, provisioning',
    'AI Unit I: agent types and architecture, PEAS, problem-solving agents, history',
  ] },
  { date: '2026-12-08', label: 'Tue 8 Dec', blocks: [
    'CC Unit V and SOA: Hadoop, MapReduce, GAE, federation, OpenStack; SOA, REST, web services',
    'RER Units II and III: flat plate and focusing collectors, storage; geothermal, MHD, fuel cells',
  ] },
  { date: '2026-12-09', label: 'Wed 9 Dec', blocks: [
    'AI Units II and III: BFS/DFS, A*, hill climbing, CSP, minimax and alpha-beta; FOL, chaining, resolution, Wumpus world',
    'RER Units IV and V: thermoelectric, wind (types, Betz limit, site selection); biogas, OTEC, tidal and wave',
  ] },
  { date: '2026-12-10', label: 'Thu 10 Dec', blocks: [
    'AI Units IV and V: Bayes\' rule, Bayesian networks, fuzzy logic, perceptron; NLP, XAI, robotics, software agents',
    'Self-test: Section A of the 2025-26 paper for all three subjects from memory; mark what you missed',
  ] },
]
export const phase1Rules = [
  'On a 4-hour day add a third block to redraw that day\'s diagrams.',
  'On a 2-hour day do Block 1 only and move Block 2 to the subject\'s pre-exam days.',
  'If an exam falls on 11 or 12 Dec, move that subject\'s remaining Phase 1 blocks earlier.',
]

export const phase2 = [
  { id: 'd2', title: 'Day −2', steps: [
    'Read the subject\'s must-do list.',
    'Learn the second option of each Section C pair.',
    'Write Section C of the 2025-26 paper as outlines in 60 minutes.',
  ] },
  { id: 'd1', title: 'Day −1', steps: [
    'Answer one older paper (2024-25, then 2023-24) as 7-mark outlines in about 2 hours.',
    'Redraw every must-do diagram.',
    'Sleep by 11 pm.',
  ] },
  { id: 'em', title: 'Exam morning', steps: [
    '30 minutes on diagrams and 2-mark definitions only.',
    'No new topics.',
  ] },
]

export const gapTable = [
  ['No gap (back to back)', 'Day −1 only, the evening before'],
  ['1 day', 'Day −1 only'],
  ['2 days', 'Day −2, then Day −1'],
  ['3 or more days', 'First spare day: weakest unit in full; then Day −2 and Day −1'],
]
export const gapNote = 'Extra spare days go to AI, the least predictable subject.'

export const placement = {
  routine: '1-hour placement-day routine: redraw 5 diagrams from the next exam\'s subject, then answer its 2025-26 Section A aloud.',
  cutOrder: [
    'The second option of each Section C pair (except CC Units IV and V).',
    'Topics asked only once unless asked in 2025-26.',
    'CC numericals.',
  ],
  neverCut: ['A whole unit', 'A topic asked in every paper', 'The must-do diagrams'],
}
