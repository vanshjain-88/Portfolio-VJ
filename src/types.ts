export type Link = {
  label: string
  href: string
}

export type StudySection = {
  heading: string
  body?: string
  points?: string[]
}

export type Study = {
  overview: string
  metrics?: { value: string; label: string }[]
  sections: StudySection[]
  figures?: { src: string; alt: string; caption: string }[]
}

export type WorkItem = {
  id: string
  title: string
  year: string
  summary: string
  detail: string
  tags: string[]
  links: Link[]
  study: Study
}

export type Experience = {
  id: string
  org: string
  role: string
  period: string
  points: string[]
  link?: Link
}

export type Education = {
  id: string
  school: string
  program: string
  period?: string
  note?: string
  /** Opens a detail sheet when present. */
  detail?: {
    courses: { name: string; grade: string; tag?: string }[]
    achievements: { title: string; detail?: string }[]
    roles: { title: string; org?: string; period: string }[]
  }
}

export type SiteContent = {
  name: string
  role: string
  location: string
  email: string
  github: string
  linkedin: string
  resume: string
  about: string
  manifesto: string[]
  stats: { value: string; label: string }[]
  work: WorkItem[]
  research: WorkItem[]
  experience: Experience[]
  education: Education[]
  skills: { group: string; items: string[] }[]
  beyond: { id: string; title: string; kicker: string; detail: string }[]
  practice: { title: string; detail: string }[]
}
