import { Box, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CanvasEditor from '../components/konva/CanvasEditor'
import DesignPanel from '../components/ui/DesignPanel'
import InspectorPanel from '../components/ui/InpectorPanel'
import Sidebar from '../components/ui/Sidebar'
import type { ProjectState, Prototype, ShapeProps } from '../types/types'
import { getProjectsFromLocalStorage, saveProjectsToLocalStorage } from '../utils/localStorage'

type AppMode = 'design' | 'inspect'

const Home = () => {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const [projectState, setProjectState] = useState<ProjectState>({
    prototypes: [],
    activePrototypeId: '',
  })
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null)
  const [appMode, setAppMode] = useState<AppMode>('design')
  const [isCreatingRect, setIsCreatingRect] = useState<boolean>(false)

  const activePrototype: Prototype | undefined = projectState.prototypes.find(
    (p) => p.id === projectState.activePrototypeId
  )

  const toggleAppMode = () => {
    setAppMode((prevMode) => (prevMode === 'design' ? 'inspect' : 'design'))
    setSelectedShapeId(null)
  }

  // --- Funções de Manipulação de Estado ---

  // Função para adicionar uma nova forma ao protótipo ativo
  const handleAddShape = (newShape: ShapeProps) => {
    setProjectState((prevState) => {
      const updatedPrototypes = prevState.prototypes.map((p) =>
        p.id === prevState.activePrototypeId ? { ...p, shapes: [...p.shapes, newShape] } : p
      )
      return { ...prevState, prototypes: updatedPrototypes }
    })
  }

  // Função para atualizar uma forma existente (e.g., após ser arrastada)
  const handleShapeChange = (updatedShape: ShapeProps) => {
    setProjectState((prevState) => {
      const updatedPrototypes = prevState.prototypes.map((p) =>
        p.id === prevState.activePrototypeId
          ? {
              ...p,
              shapes: p.shapes.map((s) => (s.id === updatedShape.id ? updatedShape : s)),
            }
          : p
      )
      return { ...prevState, prototypes: updatedPrototypes }
    })
  }

  const handleDeleteShape = (shapeId: string) => {
    if (!activePrototype) return
    setProjectState((prevState) => {
      const updatedPrototypes = prevState.prototypes.map((p) =>
        p.id === prevState.activePrototypeId
          ? {
              ...p,
              shapes: p.shapes.filter((s) => s.id !== shapeId),
            }
          : p
      )
      return { ...prevState, prototypes: updatedPrototypes }
    })
  }

  // Nova função para renomear a forma
  const handleShapeRename = (shapeId: string, newName: string) => {
    if (!activePrototype) return
    setProjectState((prevState) => {
      const updatedPrototypes = prevState.prototypes.map((p) =>
        p.id === prevState.activePrototypeId
          ? {
              ...p,
              shapes: p.shapes.map((s) => (s.id === shapeId ? { ...s, name: newName } : s)),
            }
          : p
      )
      return { ...prevState, prototypes: updatedPrototypes }
    })
  }

  // Funções de Salvar e Carregar
  const handleSaveProject = () => {
    try {
      localStorage.setItem('prototypingProject', JSON.stringify(projectState))
      alert('Projeto salvo com sucesso!')
    } catch (error) {
      alert('Erro ao salvar o projeto.')
      console.error(error)
    }
  }

  const handleLoadProject = () => {
    try {
      const savedProject = localStorage.getItem('prototypingProject')
      if (savedProject) {
        setProjectState(JSON.parse(savedProject))
        alert('Projeto carregado com sucesso!')
      } else {
        alert('Nenhum projeto encontrado para carregar.')
      }
    } catch (error) {
      alert('Erro ao carregar o projeto.')
      console.error(error)
    }
  }

  // Carrega os projetos do localStorage e encontra o projeto ativo
  useEffect(() => {
    const savedProjects = getProjectsFromLocalStorage()
    if (projectId && savedProjects.length > 0) {
      const activeProject = savedProjects.find((p) => p.id === projectId)
      if (activeProject) {
        setProjectState({
          prototypes: savedProjects,
          activePrototypeId: projectId,
        })
      } else {
        // Se o projeto não existe, retorna para o dashboard
        navigate('/')
      }
    } else {
      // Se não há ID na URL ou não há projetos, retorna para o dashboard
      navigate('/')
    }
  }, [projectId, navigate])

  // Salva no localStorage sempre que o estado dos projetos mudar
  useEffect(() => {
    if (projectState.prototypes.length > 0) {
      saveProjectsToLocalStorage(projectState.prototypes)
    }
  }, [projectState.prototypes])

  // --- Renderização dos Componentes ---

  return (
    <Box sx={{ display: 'flex', flexDirection: 'row' }}>
      <Sidebar
        appMode={appMode}
        onToggleMode={toggleAppMode}
        onAddRectStart={() => setIsCreatingRect(true)}
        onAddText={(shape) => handleAddShape(shape)}
        onSave={handleSaveProject}
        onLoad={handleLoadProject}
        shapes={activePrototype?.shapes || []}
        onDeleteShape={handleDeleteShape}
        onShapeRename={handleShapeRename}
      />
      <Box style={{ flexGrow: 1, position: 'relative' }}>
        {activePrototype ? (
          <CanvasEditor
            shapes={activePrototype.shapes}
            selectedShapeId={selectedShapeId}
            setSelectedShapeId={setSelectedShapeId}
            onShapeChange={handleShapeChange}
            isEditingMode={appMode === 'design'}
            onAddShape={handleAddShape}
            isCreatingRect={isCreatingRect}
            setIsCreatingRect={setIsCreatingRect}
          />
        ) : (
          <Typography color="white">Carregando projeto...</Typography>
        )}
      </Box>
      {appMode === 'design' ? (
        <DesignPanel
          selectedShapeId={selectedShapeId}
          shapes={activePrototype?.shapes || []}
          onShapeChange={handleShapeChange}
        />
      ) : (
        <InspectorPanel selectedShapeId={selectedShapeId} shapes={activePrototype?.shapes || []} />
      )}
    </Box>
  )
}

export default Home
