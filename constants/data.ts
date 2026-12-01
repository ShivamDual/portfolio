/** Put a photo in public/img (e.g. '/img/shivam.jpg') and set this to show it in the About section. */
export const PHOTO: string | null = null
export const RESUME = '/Shivam_Prasad_Raut_Resume.pdf'

export const SITE = {
  name: 'Shivam Prasad Raut',
  email: 'shivamraut421@gmail.com',
  github: 'https://github.com/ShivamDual',
  linkedin: 'https://www.linkedin.com/in/spdr7/',
}

export type Skill = { n: string; icon?: string; mono?: string }
export const LANGS: Skill[] = [
  { n: 'Python', icon: 'python' }, { n: 'JavaScript', icon: 'javascript' }, { n: 'C', icon: 'c' },
  { n: 'C#', mono: 'C#' }, { n: 'HTML', icon: 'html5' }, { n: 'CSS', icon: 'css' },
]
export const TOOLS: Skill[] = [
  { n: 'Node.js', icon: 'nodedotjs' }, { n: 'Unity', icon: 'unity' }, { n: 'Android Studio', icon: 'androidstudio' }, { n: 'Blender', icon: 'blender' },
  { n: 'Git', icon: 'git' }, { n: 'GitHub', icon: 'github' }, { n: 'Fedora Linux', icon: 'fedora' }, { n: 'Unreal Engine 4', icon: 'unrealengine' },
]
export const LAKES = ['Imja Tsho', 'Tsho Rolpa', 'Thulagi', 'Lower Barun', 'Lumding', 'Hongu']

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
    note: 'Team lead with Aarambha Ghimire and Saurav Bhattrai. NASA Space Apps 2026 Global Nominee.',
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
  { src: '/img/cert-runner-up.jpg', alt: 'NASA Space Apps 2026 local event certificate, team SAR Cosmos', title: 'NASA Space Apps Global Nominee', sub: 'Placed 4th of 53 teams at the Bhaktapur local event with team SAR Cosmos, and selected as a Global Nominee' },
  { src: '/img/cert-galactic.jpg', alt: 'Galactic Problem Solver certificate', title: 'Galactic Problem Solver', sub: 'NASA Space Apps Challenge 2026, 14 to 15 November' },
  { src: '/img/cert-glocal.jpg', alt: 'Glocal’s 20 Under 20 certificate', title: 'Glocal’s Top 20 Under 20', sub: 'Selected among the 2026 early change makers' },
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

export const AWARDS = [
  { t: 'NASA Space Apps Challenge 2026', d: 'Global Nominee. Placed 4th of 53 teams at the Bhaktapur local event with SAR Cosmos.', when: 'Nov 2026' },
  { t: 'Glocal’s Top 20 Under 20', d: 'STEM and Tech Innovation category, selected from 791 applicants.', when: 'Sep 2026' },
  { t: 'Astrophysics competition, Kathmandu', d: 'Captained a team of three to Runner-up.', when: 'Nov 2025' },
  { t: 'International Youth Math Challenge 2026', d: 'Qualified for the Pre-Final Round.', when: 'Oct 2026' },
  { t: 'International Physics Competition 2026', d: 'Cleared the Qualification Round. Submission featured among 15.', when: '2026' },
  { t: 'IYNA Journal', d: 'Invited to publish my neuroethics essay on neurorights and AI-inferred mental states. Under review.', when: 'Oct 2026' },
]
export const META: Record<string, string> = {
  sar: 'Team lead, NASA Space Apps', shiksha: 'Offline STEM glossary', food: 'Computer vision', cyber: 'Digital safety', splasob: 'Android game',
}
