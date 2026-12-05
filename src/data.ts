// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Nika Melashvili',
  role: 'Full-stack developer',
  location: 'Tbilisi, Georgia',
  email: 'melashvilinikusha63@gmail.com',
  github: 'https://github.com/NikaMelashvili',
  // TODO: add your LinkedIn URL, or leave empty to hide it
  linkedin: '',
}

export type Project = {
  title: string
  blurb: string
  tags: string[]
  repo: string
}

const gh = (repo: string) => `https://github.com/NikaMelashvili/${repo}`

export const projects: Project[] = [
  {
    title: 'Finance Manager AI',
    blurb:
      'A personal finance app with an AI layer that categorizes spending and surfaces insights. Spring Boot API, Angular client, Python service, all running in Docker.',
    tags: ['Java', 'Spring Boot', 'Angular', 'Python', 'Docker'],
    repo: gh('Finance-Manager'),
  },
  {
    title: 'Social Media Microservices',
    blurb:
      'A polyglot microservice system with services in Java, Python and Node, each containerized and orchestrated with Kubernetes.',
    tags: ['Microservices', 'Kubernetes', 'Docker', 'Java', 'Python', 'TypeScript'],
    repo: gh('Social-Media-App'),
  },
  {
    title: 'Face Recognition + Hand Tracking',
    blurb:
      'Live face recognition and hand tracking in the browser. Webcam frames stream over a websocket to a Flask backend running dlib and MediaPipe, and you manage the people it knows with uploads, bulk import or snapshots.',
    tags: ['React', 'Python', 'Flask', 'MediaPipe', 'MySQL', 'Docker'],
    repo: gh('Face-Recognition'),
  },
]

// Career start — used to compute "years of experience" live across the site.
export const careerStart = new Date(2024, 1, 1) // Feb 2024

export type Job = {
  role: string
  company: string // TODO: fill in your company name
  location: string
  start: Date
  end?: Date // omit for current role
  summary: string
  highlights: string[]
  tags: string[]
}

export const experience: Job[] = [
  {
    role: 'Full-stack developer',
    company: '',
    location: 'Tbilisi, Georgia',
    start: careerStart,
    summary:
      'Building production backends in Java and Spring Boot, and the Angular and React frontends that sit on top of them.',
    // TODO: replace with concrete things you shipped (numbers help)
    highlights: [
      'Design and maintain REST APIs and service integrations in Spring Boot.',
      'Build and ship UI features in Angular and React with TypeScript.',
      'Containerize services with Docker and deploy them to Kubernetes.',
    ],
    tags: ['Java', 'Spring Boot', 'Angular', 'React', 'Docker', 'Kubernetes'],
  },
]

export type Degree = {
  degree: string
  school: string
  when: string
  status?: string
  note?: string
}

export const education: Degree[] = [
  {
    degree: 'MSc, Computer Science',
    school: 'University of Georgia',
    when: '2026 —',
    status: 'in progress',
  },
  {
    degree: 'BSc, Computer Science',
    school: 'University of Georgia',
    when: '2021 — 2026',
    status: 'completed',
  },
]

export type Award = {
  event: string
  result: string
  when: string
  project: string
  note: string
  repo?: string
}

export const hackathons: Award[] = [
  {
    event: 'TBC Bank Hackathon',
    result: 'Weekend build',
    when: 'Oct 2024',
    project: 'Finance Manager AI',
    note: 'A full-stack finance app with an AI categorization service, built in one weekend.',
    repo: gh('Finance-Manager'),
  },
  {
    event: 'GDSC Hackathon',
    result: 'Top 3',
    when: '2023',
    project: 'Oceana',
    note: 'Team Convoy built an interactive Angular experience about life underwater.',
    repo: gh('GDSC-Hackathon-Solution-Project-2024'),
  },
]

export const stackGroups: { label: string; items: string[] }[] = [
  { label: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Python', 'Flask'] },
  { label: 'Frontend', items: ['TypeScript', 'Angular', 'React'] },
  { label: 'Infrastructure', items: ['Docker', 'Kubernetes', 'RabbitMQ', 'Microservices'] },
  { label: 'Data & security', items: ['MySQL', 'MongoDB', 'JWT', 'BCrypt'] },
]

export const stack = [
  'Java',
  'Spring Boot',
  'TypeScript',
  'Angular',
  'React',
  'Node.js',
  'Python',
  'Docker',
  'Kubernetes',
  'RabbitMQ',
  'MySQL',
  'MongoDB',
  'JWT / Security',
  'Microservices',
]
