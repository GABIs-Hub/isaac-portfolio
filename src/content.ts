/**
 * Every fact shown on the site lives here, so it can be corrected in one place.
 * Only add what Isaac has confirmed. Leave out anything that is still a guess.
 */

export const person = {
  name: 'Isaac Ogabi',
  email: 'ogabi.isaac@gmail.com',
  linkedin: 'https://www.linkedin.com/in/isaac-ogabi',
  location: 'Lagos, Nigeria',
  university: 'Covenant University',
} as const

/** Seats in the opening drawing. */
export const seatCount = 100_000

export interface Project {
  name: string
  role: string
  summary: string
}

export const leadProject = {
  name: 'The Ark Legacy Project',
  summary:
    'Quality assurance and control on a church auditorium in Ogun State with a capacity of 100,000+. The role covers testing protocols, compliance standards and coordination with the contractors on site.',
  facts: [
    { label: 'Role', value: 'Quality Control Manager, QA/QC lead' },
    { label: 'Employer', value: 'Advanced Engineering Consultants' },
    { label: 'Location', value: 'Ogun State, Nigeria' },
    { label: 'Capacity', value: '100,000+' },
  ],
} as const

export const otherProjects: Project[] = [
  {
    name: 'Six-storey residential and commercial building',
    role: 'Site engineer, construction manager',
    summary: 'I supervised the site and controlled the quality of the work.',
  },
  {
    name: 'University hostel and health centre',
    role: 'Site supervisor, quality inspector',
    summary:
      'I oversaw construction of a postgraduate hostel and a health centre for Nigerian universities.',
  },
]

export const checks = [
  {
    subject: 'The model',
    detail:
      'I use building information modelling (BIM) to coordinate the design and cut errors before they reach site.',
  },
  {
    subject: 'The materials',
    detail: 'I plan orders, stock and delivery dates so that supplies are there when the work needs them.',
  },
  {
    subject: 'The concrete',
    detail: 'I manage procurement, oversee field tests and monitor curing against the design and the building code.',
  },
  {
    subject: 'The work on site',
    detail: 'I supervise the teams and inspect what they build against the specification.',
  },
  {
    subject: 'The programme',
    detail: 'I keep the schedule, the resources and the client up to date from planning to handover.',
  },
] as const

export interface Job {
  dates: string
  title: string
  employer: string
  detail: string
}

/** Newest first. This list is the only place that says where Isaac works now. */
export const jobs: Job[] = [
  {
    dates: 'Oct 2023 – now',
    title: 'Quality Control Manager',
    employer: 'Advanced Engineering Consultants',
    detail: 'Leading QA/QC across all project phases, and working with clients and contractors.',
  },
  {
    dates: 'May 2021 – Sep 2023',
    title: 'Assistant Manager, Quality Control',
    employer: 'Advanced Engineering Consultants',
    detail: 'Coordinated inspections, testing and compliance records on several projects at once.',
  },
  {
    dates: 'Jul – Dec 2020',
    title: 'Building Engineer, Site Engineer',
    employer: 'SDS Construction Company',
    detail: 'Ran daily site operations and coordinated the trades.',
  },
  {
    dates: '2015 – 2020',
    title: 'Graduate trainee and industrial placements',
    employer: 'Several construction firms',
    detail: 'Learned site management, quality control and construction methods on live projects.',
  },
]

export interface Credential {
  title: string
  issuer: string
  year: number
  /** Public page where anyone can check the credential. */
  verifyUrl?: string
}

/** From Isaac's public LinkedIn profile. The linked ones were checked on the issuer's own page. */
export const credentials: Credential[] = [
  {
    title: 'B.Sc.',
    issuer: 'Covenant University',
    year: 2019,
  },
  {
    title: 'Project Initiation: Starting a Successful Project',
    issuer: 'Google, on Coursera',
    year: 2026,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/W846TDCZFRYG',
  },
  {
    title: 'BIM Manager Masterclass: Roles, BEP, 4D, 5D and CDE Workflow',
    issuer: 'Udemy',
    year: 2026,
    verifyUrl: 'https://www.udemy.com/certificate/UC-71a1e47c-db3d-47ec-a2f0-82b98b8c1e1c/',
  },
  {
    title: 'Foundations of Project Management',
    issuer: 'Google',
    year: 2025,
  },
  {
    title: 'Professional Development in Health, Safety and Environment',
    issuer: 'FlexyLearn',
    year: 2020,
  },
]
