export type ProjectStatus = 'completed' | 'active' | 'archived'
export type ProjectVisibility = 'draft' | 'published' | 'private'
export interface ProjectSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  code?: { language: string; caption?: string; value: string }
}
export interface Project {
  slug: string
  title: string
  summary: string
  description: string
  category: string
  status: ProjectStatus
  visibility: ProjectVisibility
  featured: boolean
  thumbnail?: string
  technologies: string[]
  role?: string
  externalUrl?: string
  previewUrl?: string
  repositoryUrl?: string
  publishedAt?: string
  sections: ProjectSection[]
}
