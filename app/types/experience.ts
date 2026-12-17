export interface Experience {
  organization: string
  title: string
  startDate?: string
  endDate?: string
  current?: boolean
  description: string
  responsibilities: string[]
  technologies: string[]
  location?: string
  visibility: 'published' | 'draft'
}
