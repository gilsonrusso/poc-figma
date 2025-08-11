import type { ProjectState } from '../types/types'

const LOCAL_STORAGE_KEY = 'prototypingProjects'

export const getProjectsFromLocalStorage = (): ProjectState['prototypes'] => {
  try {
    const serializedProjects = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (serializedProjects === null) {
      return []
    }
    return JSON.parse(serializedProjects)
  } catch (error) {
    console.error('Erro ao carregar projetos do localStorage:', error)
    return []
  }
}

export const saveProjectsToLocalStorage = (projects: ProjectState['prototypes']) => {
  try {
    const serializedProjects = JSON.stringify(projects)
    localStorage.setItem(LOCAL_STORAGE_KEY, serializedProjects)
  } catch (error) {
    console.error('Erro ao salvar projetos no localStorage:', error)
  }
}
