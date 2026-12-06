export const MOCK_LABEL = 'MOCK PAPER: prepared from repeated and likely-next topics. Not an AKTU paper.'

export const mocks = {
  CC: {
    title: 'Cloud Computing (BCS071)',
    secA: [
      'Differentiate parallel and distributed computing.',
      'What is elasticity in cloud computing?',
      'List the implementation levels of virtualization.',
      'Define community cloud with an example.',
      'What is Identity and Access Management?',
      'List the four levels of federation.',
      'Name the core modules of Hadoop.',
    ],
    secB: [
      'Explain the NIST cloud computing reference architecture with a diagram.',
      'Describe hardware virtualization techniques with diagrams.',
      'Compare public, private and hybrid clouds and the principles for designing each.',
      'Explain demand-driven, event-driven and popularity-driven resource provisioning.',
      'Explain Google App Engine architecture and its programming environment.',
    ],
    secC: [
      ['Explain the evolution of cloud computing with a diagram.', 'Explain cloud characteristics and on-demand provisioning.'],
      ['Explain SOA and REST and their role in the cloud.', 'Explain virtualization of CPU, memory and I/O, and disaster recovery.'],
      ['Explain Amazon S3 and the advantages of Storage-as-a-Service.', 'Explain layered cloud architecture and its design challenges.'],
      ['Discuss cloud security challenges and security governance.', 'Explain VM security issues and preventive measures.'],
      ['Explain MapReduce with a word-count example and the HDFS architecture.', 'Explain OpenStack architecture and its role in private clouds.'],
    ],
  },
  AI: {
    title: 'Artificial Intelligence (BCS701)',
    secA: [
      'What is a rational agent?',
      'What is PEAS?',
      'Differentiate BFS and DFS.',
      'What is a heuristic function?',
      'Define unification.',
      "State Bayes' rule.",
      'What is machine translation?',
    ],
    secB: [
      'Explain the types of agents with diagrams.',
      'Explain A* search with an example and state when it is optimal.',
      'Convert given English sentences to FOL and prove a conclusion by resolution.',
      'Explain a Bayesian network with an example.',
      'Explain robotics: perception, planning and motion.',
    ],
    secC: [
      ['Explain agent architecture and types of environments.', 'Explain problem-solving agents with the water jug problem.'],
      ['Apply minimax with alpha-beta pruning to a game tree.', 'Compare hill climbing and simulated annealing.'],
      ['Compare forward and backward chaining with an example.', 'Explain knowledge-based agents and the Wumpus world.'],
      ['Explain the perceptron and the idea of backpropagation.', 'Explain fuzzy logic and membership functions.'],
      ['Explain the stages of NLP and information retrieval.', 'Explain Explainable AI: techniques, trust and interpretability.'],
    ],
    // Concrete data so the game-tree and resolution questions are solvable.
    // The spec asks for a small concrete tree / sentence set to be included in the mock.
    gameTree: {
      caption: 'Game tree for Q4(a): MAX at the root, MIN at nodes B, C, D. Leaf values are given left to right. Apply alpha-beta pruning and state which branches are pruned and the value at the root.',
      tree: { name: 'A (MAX)', children: [
        { name: 'B (MIN)', children: [{ name: '3' }, { name: '5' }, { name: '6' }] },
        { name: 'C (MIN)', children: [{ name: '2' }, { name: '9' }, { name: '1' }] },
        { name: 'D (MIN)', children: [{ name: '4' }, { name: '7' }, { name: '8' }] },
      ] },
    },
    resolution: {
      caption: 'Sentences for Section B (c):',
      sentences: [
        'Every student who studies hard passes the exam.',
        'Ravi is a student.',
        'Ravi studies hard.',
      ],
      goal: 'Convert the sentences to first-order logic and prove by resolution that Ravi passes the exam.',
    },
  },
  RER: {
    title: 'Renewable Energy Resources (BOE074)',
    secA: [
      'Differentiate renewable and non-renewable energy.',
      'What is the photovoltaic effect?',
      'Define the solar constant.',
      'Name the types of geothermal resources.',
      'State the Seebeck effect.',
      'What is tip speed ratio?',
      'What is anaerobic digestion?',
    ],
    secB: [
      'Explain a PV array and a solar PV power plant.',
      'Explain the construction and working of a flat plate collector.',
      'Explain a closed-cycle MHD generator with a schematic.',
      'Explain a horizontal-axis wind turbine and site selection criteria.',
      'Compare floating-drum and fixed-dome biogas plants.',
    ],
    secC: [
      ['Explain the classification of energy resources with merits and demerits.', 'Explain solar cell materials and limitations of PV.'],
      ['Explain focusing collectors: types and performance.', 'Explain thermal energy storage and the solar pond.'],
      ['Explain flash and dry-steam geothermal power plants.', 'Explain the hydrogen-oxygen fuel cell and its performance.'],
      ['Explain the thermionic converter: principle and limitations.', 'Derive the Betz limit.'],
      ['Explain OTEC open and closed cycles.', 'Explain tidal power plants (single and double basin) and wave energy.'],
    ],
  },
}
