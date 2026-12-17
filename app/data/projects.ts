import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    slug: 'softview-ghana',
    title: 'Softview Ghana',
    summary: 'A thoughtfully designed public website for Softview Ghana.',
    description: 'A public-facing website for Softview Ghana, designed and built by Kingsley.',
    category: 'Websites',
    status: 'completed',
    visibility: 'published',
    featured: true,
    technologies: [],
    role: 'Website design and development',
    externalUrl: 'https://softviewghana.com',
    previewUrl: 'https://softviewghana.com',
    sections: [
      {
        heading: 'Overview',
        paragraphs: ['A public-facing website for Softview Ghana, designed and built by Kingsley.']
      }
    ]
  },
  {
    slug: 'q-pos',
    title: 'Q-POS',
    summary: 'A web-based point-of-sale application for practical business operations.',
    description: 'Q-POS is a full-stack Laravel and Vue.js application exploring product, sales, inventory and customer workflows for point-of-sale operations.',
    category: 'Business Applications',
    status: 'completed',
    visibility: 'published',
    featured: true,
    technologies: ['Laravel', 'Vue.js', 'JavaScript', 'MySQL', 'Bootstrap'],
    role: 'Full-stack development',
    repositoryUrl: 'https://github.com/quajo-king/q-pos',
    publishedAt: '2026-11-16',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Q-POS brings Laravel backend capabilities together with an interactive Vue.js interface to support point-of-sale workflows.',
          'The public repository shows a business-oriented application rather than a polished software-as-a-service claim.'
        ]
      },
      {
        heading: 'Problem',
        paragraphs: [
          'Small businesses need a coherent system for recording products, transactions and inventory instead of relying on disconnected records.',
          'The project explores how those workflows can be represented through a connected web application.'
        ]
      },
      {
        heading: 'My contribution',
        paragraphs: [
          'Kingsley designed and implemented the application as a full-stack software project, with the public repository documenting his Laravel and Vue.js implementation.'
        ]
      },
      {
        heading: 'Engineering challenges',
        bullets: [
          'Keeping product, inventory and sales records consistent.',
          'Integrating server-rendered application behavior with a Vue.js interface.',
          'Structuring user-facing business workflows without unnecessary complexity.',
          'Separating authentication, business records and reporting concerns.'
        ]
      },
      {
        heading: 'Architecture and decisions',
        paragraphs: [
          'Laravel provides the application and data-access layer, while Vue.js and Bootstrap support the interactive interface. MySQL stores the relational business records.',
          'The implementation follows a conventional server-client boundary for a web application rather than introducing unneeded distributed-system components.'
        ]
      },
      {
        heading: 'Implementation',
        paragraphs: [
          'The public repository includes product, sales, inventory, customer, reporting, authentication and dashboard areas. These areas are presented only as implemented project capabilities based on the repository documentation.'
        ]
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'The result is a public, full-stack software project that demonstrates practical Laravel, Vue.js, MySQL and business-workflow development. The repository does not publish quantitative usage or performance outcomes.'
        ]
      }
    ]
  }
]
