import { Box, Button, Paper, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import type { Prototype } from '../types/types'
import { getProjectsFromLocalStorage, saveProjectsToLocalStorage } from '../utils/localStorage'

function Dashboard() {
  const [projects, setProjects] = useState<Prototype[]>([])
  const navigate = useNavigate()

  const handleCreateProject = () => {
    const newProjectId = uuidv4()
    const newProject: Prototype = {
      id: newProjectId,
      name: `Projeto Sem Título ${projects.length + 1}`,
      shapes: [],
    }
    const updatedProjects = [...projects, newProject]
    setProjects(updatedProjects)
    saveProjectsToLocalStorage(updatedProjects)
    navigate(`/edit/${newProjectId}`)
  }

  useEffect(() => {
    setProjects(getProjectsFromLocalStorage())
  }, [])

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom color="white">
        Projetos
      </Typography>
      <Button variant="contained" onClick={handleCreateProject}>
        Novo Projeto
      </Button>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {projects.length > 0 ? (
          projects.map((prototype) => (
            <Paper
              key={prototype.id}
              elevation={3}
              sx={{ p: 2, width: 250, cursor: 'pointer' }}
              onClick={() => navigate(`/edit/${prototype.id}`)}
            >
              <Typography variant="h6">{prototype.name}</Typography>
            </Paper>
          ))
        ) : (
          <Typography color="white">
            Nenhum projeto encontrado. Crie um novo para começar.
          </Typography>
        )}
      </Box>
    </Box>
  )
}

export default Dashboard
