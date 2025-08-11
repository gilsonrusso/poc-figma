import {
  DeleteOutline,
  DesignServices,
  FolderOpen,
  Rectangle,
  Save,
  TextFields,
} from '@mui/icons-material'
import CodeIcon from '@mui/icons-material/Code'
import {
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { ShapeProps, TextProps } from '../../types/types'

interface SidebarProps {
  appMode: 'design' | 'inspect'
  onAddRectStart: () => void
  onAddText: (shape: TextProps) => void
  onSave: () => void
  onLoad: () => void
  onToggleMode: () => void
  shapes: ShapeProps[]
  onDeleteShape: (shapeId: string) => void
  onShapeRename: (shapeId: string, newName: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({
  appMode,
  shapes,
  onAddRectStart,
  onAddText,
  onSave,
  onLoad,
  onToggleMode,
  onDeleteShape,
  onShapeRename,
}) => {
  const [editingShapeId, setEditingShapeId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState<string>('')

  const handleAddText = () => {
    const newText: TextProps = {
      id: Date.now().toString(),
      type: 'Text',
      x: 50,
      y: 50,
      text: 'Novo Texto',
      fontSize: 16,
      fontFamily: 'Arial',
      fill: 'black',
      width: 150,
      height: 30,
      rotation: 0,
      draggable: true,
    }
    onAddText(newText)
  }

  const handleRenameDoubleClick = (shape: ShapeProps) => {
    setEditingShapeId(shape.id)
    setEditingName(shape.name || shape.type)
  }

  const handleRenameBlur = (shapeId: string) => {
    onShapeRename(shapeId, editingName)
    setEditingShapeId(null)
  }

  const handleRenameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, shapeId: string) => {
    if (e.key === 'Enter') {
      handleRenameBlur(shapeId)
    }
  }

  return (
    <Box
      sx={{
        width: 250,
        height: '100vh',
        bgcolor: '#2d2d2d',
        p: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRight: '1px solid #444',
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <Tooltip title="Adicionar Retângulo">
          <IconButton onClick={onAddRectStart} sx={{ color: '#fff', mb: 1 }}>
            <Rectangle />
          </IconButton>
        </Tooltip>

        <Tooltip title="Adicionar Texto">
          <IconButton onClick={handleAddText} sx={{ color: '#fff', mb: 1 }}>
            <TextFields />
          </IconButton>
        </Tooltip>

        <Divider sx={{ my: 1, width: '100%', bgcolor: '#444' }} />

        <Tooltip title="Alternar Modo (Design / Inspeção)">
          <IconButton onClick={onToggleMode} sx={{ color: '#fff', mb: 1 }}>
            {appMode === 'design' ? <DesignServices /> : <CodeIcon />}
          </IconButton>
        </Tooltip>

        <Divider sx={{ my: 1, width: '100%', bgcolor: '#444' }} />

        <Tooltip title="Salvar Projeto">
          <IconButton onClick={onSave} sx={{ color: '#fff', mb: 1 }}>
            <Save />
          </IconButton>
        </Tooltip>

        <Tooltip title="Carregar Projeto">
          <IconButton onClick={onLoad} sx={{ color: '#fff', mb: 1 }}>
            <FolderOpen />
          </IconButton>
        </Tooltip>
      </Box>

      <Divider sx={{ my: 2, width: '100%', bgcolor: '#444' }} />

      <Typography variant="body1" color="white" sx={{ mb: 1 }}>
        Objetos
      </Typography>
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          width: '100%',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#555',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#2d2d2d',
          },
        }}
      >
        <List dense sx={{ width: '100%' }}>
          {shapes.map((shape) => (
            <ListItem
              key={shape.id}
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => onDeleteShape(shape.id)}
                  sx={{ color: '#fff' }}
                >
                  <DeleteOutline />
                </IconButton>
              }
              onDoubleClick={() => handleRenameDoubleClick(shape)}
            >
              {editingShapeId === shape.id ? (
                <TextField
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => handleRenameBlur(shape.id)}
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleRenameKeyDown(e, shape.id)}
                  autoFocus
                  variant="standard"
                  fullWidth
                  inputProps={{ style: { color: 'white', padding: '4px 0' } }}
                  sx={{
                    '& .MuiInput-underline:before': { borderBottomColor: '#666' },
                    '& .MuiInput-underline:after': { borderBottomColor: 'blue' },
                  }}
                />
              ) : (
                <ListItemText
                  primary={shape.name || shape.type}
                  primaryTypographyProps={{
                    color: 'white',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                />
              )}
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  )
}

export default Sidebar
