export const SITE = {
  name: 'Shivam Prasad Raut',
  email: 'shivamraut421@gmail.com',
  github: 'https://github.com/ShivamDual',
  linkedin: 'https://www.linkedin.com/in/spdr7/',
}

export type Skill = { t: string; n: string; c: string }
export const SKILLS_A: Skill[] = [
  { t: 'PY', n: 'Python', c: '#ffd343' }, { t: 'JS', n: 'JavaScript', c: '#f7df1e' }, { t: 'C', n: 'C', c: '#659ad2' },
  { t: 'C+', n: 'C++', c: '#6a9fd8' }, { t: 'C#', n: 'C#', c: '#a179dc' }, { t: 'JV', n: 'Java', c: '#f89820' },
  { t: 'GO', n: 'Go', c: '#00add8' }, { t: 'SQ', n: 'SQL', c: '#f29111' }, { t: 'H5', n: 'HTML and CSS', c: '#ff6a3d' },
  { t: 'ND', n: 'Node.js', c: '#6cc24a' },
]
export const SKILLS_B: Skill[] = [
  { t: 'RE', n: 'React', c: '#61dafb' }, { t: 'NX', n: 'Next.js', c: '#eef1f6' }, { t: 'DJ', n: 'Django', c: '#44b78b' },
  { t: '3D', n: 'Three.js', c: '#eef1f6' }, { t: 'YO', n: 'YOLOv8', c: '#00ffff' }, { t: 'CV', n: 'OpenCV', c: '#5c3ee8' },
  { t: 'UN', n: 'Unity', c: '#c9d6e8' }, { t: 'AS', n: 'Android Studio', c: '#3ddc84' }, { t: 'BL', n: 'Blender', c: '#ff8a3d' },
  { t: 'GH', n: 'Git and GitHub', c: '#ff5a78' }, { t: 'LX', n: 'Linux', c: '#ffb94d' },
]

export type Project = {
  id: string; title: string; body: string; tags: string[]; note?: string
  links: { label: string; href: string }[]
  art: 'sar' | 'shots' | 'food' | 'cyber' | 'photo'; span: 'c12' | 'c7' | 'c5'
}
export const PROJECTS: Project[] = [
  {
    id: 'sar', title: 'SAR Cosmos', art: 'sar', span: 'c12',
    body: 'A 3D Himalaya you can fly through, built to watch Nepal’s glacial lakes. It pairs Landsat history with NISAR radar, which sees through monsoon cloud. Lake areas shown are published measurements; the satellite pipelines are written and tested and wait for their first live run. It tracks growth. It does not forecast floods.',
    tags: ['NISAR radar', 'Landsat 5 to 9', '6 lakes', 'Three.js', 'Cosmo assistant'],
    note: 'Team lead with Aarambha Ghimire and Saurav Bhattrai. 3rd Runner Up, NASA Space Apps 2026, Bhaktapur.',
    links: [{ label: 'Live site', href: 'https://shivamdual.github.io/sar-cosmos/' }, { label: 'Code', href: 'https://github.com/ShivamDual/sar-cosmos' }],
  },
  {
    id: 'shiksha', title: 'Shiksha', art: 'shots', span: 'c7',
    body: 'An offline-first bilingual STEM glossary for students who study science in English but think in Nepali. Every term has a Nepali meaning, pronunciation and a Nepal-specific example, and teachers get a usage dashboard.',
    tags: ['107 maths terms', 'Offline-first', 'English and Nepali'],
    links: [{ label: 'Code', href: 'https://github.com/ShivamDual/shiksha' }],
  },
  {
    id: 'food', title: 'FoodCheck AI', art: 'food', span: 'c5',
    body: 'Computer vision that judges how fresh food is, plus a logistics layer that moves surplus food around Kathmandu Valley before it is wasted.',
    tags: ['Python', 'Django', 'YOLOv8', 'OpenCV'],
    links: [{ label: 'Code', href: 'https://github.com/ShivamDual/foodcheck-ai' }],
  },
  {
    id: 'cyber', title: 'CyberSuraksha', art: 'cyber', span: 'c5',
    body: 'A consent-based digital safety companion: prevent scams, report crimes and track your case. Made for the Nepal Cyber Bureau.',
    tags: ['Web app', 'Built with Saurav Bhattrai'],
    links: [{ label: 'Code', href: 'https://github.com/ShivamDual/CyberSuraksha' }],
  },
  {
    id: 'splasob', title: 'Splasob', art: 'photo', span: 'c7',
    body: 'A swipe-to-smash cube game that runs in the browser, written in HTML, CSS and JavaScript, then packaged for Android under my studio name, ApundVR. The signed build is ready for Google Play.',
    tags: ['HTML, CSS, JS', 'Android build', 'ApundVR'],
    links: [{ label: 'Code', href: 'https://github.com/ShivamDual/Splasob' }],
  },
]

export const CERTS = [
  { src: '/img/cert-runner-up.jpg', alt: '3rd Runner Up certificate, NASA Space Apps 2026, team SAR Cosmos', title: '3rd Runner Up', sub: 'NASA Space Apps 2026, Khwopa Engineering College, with team SAR Cosmos' },
  { src: '/img/cert-galactic.jpg', alt: 'Galactic Problem Solver certificate', title: 'Galactic Problem Solver', sub: 'NASA Space Apps Challenge 2026, 14 to 15 November' },
  { src: '/img/cert-glocal.jpg', alt: 'Glocal’s 20 Under 20 certificate', title: 'Glocal’s 20 Under 20', sub: 'Recognised as an early change maker, 2026' },
]
export const MORE = [
  { t: 'Astrophysics competition, Kathmandu', d: 'Captained a team of three to Runner-up, November 2025.' },
  { t: 'International Youth Math Challenge 2026', d: 'Qualified for the Pre-Final Round.' },
  { t: 'International Physics Competition 2026', d: 'Cleared the Qualification Round. My submission was featured.' },
  { t: 'IYNA Journal', d: 'Invited to publish my neuroethics essay on Chile’s neurorights law.' },
]
export const JOURNEY = [
  { when: 'Sep 2024 to present', t: 'Technical Mentor, international mentorship program', d: 'Mentored 51+ students through first programs, debugging and project completion, and gave career and study advice.' },
  { when: 'Feb to Apr 2025', t: 'Technical Instructor, coaching centre, Mirchaiya', d: 'Daily two-hour classes in programming and applied tools, including 3D modelling and simple AI automation.' },
  { when: 'Nov to Dec 2025', t: 'Volunteer Instructor, Government Higher Secondary Technical School, Karjanha', d: 'Twelve days, two hours a day, teaching coding and maths basics to high school students.' },
]
