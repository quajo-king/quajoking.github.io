import type { Experience } from '../types/experience'

export const experiences: Experience[] = [
  {
    organization: 'Softview Ghana',
    title: 'Founder & CEO | Software Engineer',
    startDate: '2026',
    current: true,
    description: 'As Founder and CEO, I guide Softview Ghana while also contributing hands-on to the development of practical digital solutions.',
    responsibilities: [
      'Guide the direction and delivery of the company’s digital solutions.',
      'Contribute hands-on to software design and full-stack development.',
      'Support projects from planning and development through deployment and ongoing support.'
    ],
    technologies: ['Laravel', 'Vue.js', 'Nuxt', 'Cloud & DevOps'],
    location: 'Ghana',
    visibility: 'published'
  },
  {
    organization: 'SuperWeb Technologies Limited',
    title: 'Backend Developer',
    startDate: 'October 2025',
    current: true,
    description: 'Focused primarily on backend development with native PHP and MySQL, while also supporting frontend work with HTML and CSS when needed.',
    responsibilities: [
      'Develop backend functionality using native PHP.',
      'Work with MySQL to store and retrieve application data.',
      'Support frontend implementation with HTML and CSS when needed.'
    ],
    technologies: ['Native PHP', 'MySQL', 'HTML', 'CSS'],
    location: 'Ghana',
    visibility: 'published'
  },
  {
    organization: 'Beesofthive Limited',
    title: 'Lead Software Engineer',
    startDate: 'November 2024',
    endDate: 'January 2026',
    description: 'Worked across engineering leadership and software implementation, contributing to technical direction and delivery.',
    responsibilities: [
      'Technical leadership',
      'Software implementation',
      'Engineering delivery'
    ],
    technologies: ['Laravel', 'Vue.js', 'React', 'Database Design'],
    location: 'Ghana',
    visibility: 'published'
  }
]
