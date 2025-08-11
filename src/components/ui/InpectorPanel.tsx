import { Box, Chip, Paper, Typography } from '@mui/material'
import type { ShapeProps } from '../../types/types'

// Definindo as props para o InspectorPanel
interface InspectorPanelProps {
  selectedShapeId: string | null
  shapes: ShapeProps[]
}

const InspectorPanel: React.FC<InspectorPanelProps> = ({ selectedShapeId, shapes }) => {
  const selectedShape = shapes.find((s) => s.id === selectedShapeId)

  // Função para gerar o código CSS, como discutimos anteriormente
  const generateCSS = (shape: ShapeProps) => {
    if (!shape) return ''

    const cssCode = `
      .elemento-selecionado {
        position: absolute;
        top: ${shape.y}px;
        left: ${shape.x}px;
        width: ${shape.width}px;
        height: ${shape.height}px;
        background-color: ${shape.fill};
        border-radius: ${shape.cornerRadius}px;
      }
    `
    return cssCode
  }

  const cssCode = selectedShape ? generateCSS(selectedShape) : ''

  console.log('::::::::cssCode', { cssCode })

  return (
    <Box
      sx={{
        width: 250,
        height: '100vh',
        bgcolor: '#f5f5f5',
        borderLeft: '1px solid #e0e0e0',
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'paper',
        color: 'white',
      }}
    >
      <Typography variant="h6" gutterBottom>
        Propriedades
      </Typography>

      {selectedShape ? (
        <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff' }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Detalhes do Elemento
          </Typography>
          <Chip label={`Tipo: ${selectedShape.type}`} sx={{ mb: 1 }} />
          <pre
            style={{
              overflowX: 'auto',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              padding: '10px',
              backgroundColor: '#f0f0f0',
              borderRadius: '4px',
            }}
          >
            <code>{cssCode}</code>
          </pre>
        </Paper>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Selecione uma forma para ver as propriedades.
        </Typography>
      )}
    </Box>
  )
}

export default InspectorPanel
