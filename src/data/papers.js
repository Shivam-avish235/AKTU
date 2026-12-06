// Papers from your folder are bundled with the app in public/papers/ and open directly.
const BASE = import.meta.env.BASE_URL
const local = (f) => [`${BASE}papers/${f}`]

const F = 'Included in app'
export const papers = [
  { subject: 'CC', year: '2025-26', code: 'BCS071', marks: 70, links: local('2025-26BCS071-CLOUD-COMPUTING.pdf'), status: F },
  { subject: 'CC', year: '2024-25', code: 'KCS713', marks: 100, links: local('2024025_KCS713-CLOUD-COMPUTING.pdf'), status: F },
  { subject: 'CC', year: '2023-24', code: 'KCS713', marks: 100, links: local('2023-24_KCS713-CLOUD-COMPUTING.pdf'), status: F },
  { subject: 'CC', year: '2022-23', code: 'KCS713', marks: 100, links: local('2022-23_CLOUD-COMPUTING-KCS713.pdf'), status: F },
  { subject: 'CC', year: '2021-22', code: 'KCS713', marks: 100, links: local('2021-22_CLOUD-COMPUTING-KCS-713.pdf'), status: F },
  { subject: 'AI', year: '2025-26', code: 'BCS701', marks: 70, links: local('AI_2025-26_BCS701.pdf'), status: F },
  { subject: 'AI', year: '2024-25', code: 'KCS071', marks: 100, note: 'Not found (exam was held on 08-01-2025). Try the AKTU paper database:', links: ['https://aktuquestionpaper.com/all-papers'], status: 'Missing' },
  { subject: 'AI', year: '2023-24', code: 'KCS071', marks: 100, links: [
    'https://jssaten.ac.in/assets/images/general/Question%20Paper/B.Tech.%207th%20Sem/2023-24/KCS071%20(1).pdf',
    'https://jssaten.ac.in/assets/images/general/Question%20Paper/B.Tech.%207th%20Sem/2023-24/KCS071%20(2).pdf',
  ], status: 'Online link' },
  { subject: 'AI', year: '2022-23', code: 'KCS071', marks: 100, links: ['https://www.mitmoradabad.edu.in/wp-content/uploads/2023/08/KCS071-1.pdf'], status: 'Online link' },
  { subject: 'AI', year: '2021-22', code: 'RCS702', marks: 70, links: ['https://aktuquestionpaper.com/papers/aktu/btech-cs-7-sem-artificial-intelligence-rcs702-2022.pdf'], status: 'Online link (old syllabus)' },
  { subject: 'RER', year: '2025-26', code: 'BOE074', marks: 70, links: ['https://ryzenstudy.com/uploads/1774897593429-BOE074_RENEWABLE_ENERGY_RESOURCES.pdf'], status: 'Online link' },
  { subject: 'RER', year: '2024-25', code: 'KOE074', marks: 100, links: ['https://aktuquestionpaper.com/papers/aktu/btech-oe-7-sem-renewable-energy-resources-koe074-jan-2025.pdf'], status: 'Online link' },
  { subject: 'RER', year: '2023-24', code: 'KOE074', marks: 100, links: ['https://jssaten.ac.in/assets/images/general/Question%20Paper/B.Tech.%207th%20Sem/2023-24/KOE074%20(1).pdf'], status: 'Online link' },
  { subject: 'RER', year: '2022-23', code: 'KOE074', marks: 100, links: ['https://www.mitmoradabad.edu.in/wp-content/uploads/2023/08/KOE074-2.pdf'], status: 'Online link' },
  { subject: 'RER', year: '2021-22', code: 'KOE074', marks: 100, links: ['https://www.mitmoradabad.edu.in/wp-content/uploads/2023/08/KOE074.pdf'], status: 'Online link' },
]
