import { projects } from '../data/projects'
import type { Project } from '../types/project'

export function getPublishedProjects(): Project[] {
  return projects.filter(project => project.visibility === 'published')
}
