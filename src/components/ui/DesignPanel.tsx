import { Box, Grid, InputAdornment, Paper, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import type { RectProps, ShapeProps, TextProps } from '../../types/types'

interface DesignPanelProps {
  selectedShapeId: string | null
  shapes: ShapeProps[]
  onShapeChange: (shape: ShapeProps) => void
}

const DesignPanel: React.FC<DesignPanelProps> = ({ selectedShapeId, shapes, onShapeChange }) => {
  const selectedShape = shapes.find((s) => s.id === selectedShapeId)
  const isRect = selectedShape?.type === 'Rect'
  const isText = selectedShape?.type === 'Text'

  const [borderRadiusValues, setBorderRadiusValues] = useState<number[]>(
    Array.isArray(selectedShape?.cornerRadius)
      ? selectedShape?.cornerRadius
      : [(selectedShape?.cornerRadius as number) || 0, 0, 0, 0] // Preenche com 0 se não for um array
  )

  const handleShapePropertyChange = (property: keyof ShapeProps, value: any) => {
    if (selectedShape) {
      const updatedShape: ShapeProps = {
        ...selectedShape,
        [property]: value,
      }
      onShapeChange(updatedShape)
    }
  }

  const handleFillColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedShape) {
      const newColor = event.target.value
      const updatedShape: ShapeProps = {
        ...selectedShape,
        fill: newColor,
      }
      onShapeChange(updatedShape)
    }
  }

  const handleSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedShape) {
      const { name, value } = event.target
      const newValue = parseFloat(value)

      if (!isNaN(newValue)) {
        const updatedShape: ShapeProps = {
          ...selectedShape,
          [name]: newValue,
        }
        onShapeChange(updatedShape)
      }
    }
  }

  // Funções para lidar com as propriedades de texto
  const handleTextPropertyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    if (selectedShape) {
      const updatedShape = { ...selectedShape, [name]: value } as TextProps
      onShapeChange(updatedShape)
    }
  }

  // Funções para lidar com as propriedades de texto
  const handleFontSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(event.target.value)
    if (!isNaN(newValue) && selectedShape) {
      const updatedShape = { ...selectedShape, fontSize: newValue } as TextProps
      onShapeChange(updatedShape)
    }
  }

  const handleBorderRadiusChange =
    (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
      if (selectedShape) {
        const newValue = parseFloat(event.target.value)
        const newValues = [...borderRadiusValues]
        newValues[index] = !isNaN(newValue) ? newValue : 0

        setBorderRadiusValues(newValues)

        const updatedShape: ShapeProps = {
          ...selectedShape,
          cornerRadius: newValues,
        }
        onShapeChange(updatedShape)
      }
    }

  const renderRectControls = (shape: RectProps) => (
    <>
      <Typography variant="h6" gutterBottom>
        Layout
      </Typography>
      <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff', mb: 2 }}>
        <Grid container spacing={1}>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="L"
              name="width"
              variant="outlined"
              size="small"
              fullWidth
              type="number"
              value={shape.width || ''}
              onChange={handleSizeChange}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="A"
              name="height"
              variant="outlined"
              size="small"
              fullWidth
              type="number"
              value={shape.height || ''}
              onChange={handleSizeChange}
            />
          </Grid>
        </Grid>
      </Paper>
      <Typography variant="h6" gutterBottom>
        Aparência
      </Typography>
      <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff', mb: 2 }}>
        <TextField
          label="Canto"
          variant="outlined"
          size="small"
          fullWidth
          type="number"
          value={
            Array.isArray(shape.cornerRadius) ? shape.cornerRadius[0] : shape.cornerRadius || 0
          }
          onChange={(e) => handleShapePropertyChange('cornerRadius', parseFloat(e.target.value))}
        />
      </Paper>
    </>
  )

  const renderTextControls = (shape: TextProps) => (
    <>
      <Typography variant="h6" gutterBottom>
        Conteúdo
      </Typography>
      <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff', mb: 2 }}>
        <TextField
          label="Texto"
          name="text"
          variant="outlined"
          size="small"
          fullWidth
          multiline
          rows={4}
          value={shape.text || ''}
          onChange={handleTextPropertyChange}
        />
      </Paper>
      <Typography variant="h6" gutterBottom>
        Tipografia
      </Typography>
      <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff', mb: 2 }}>
        <Grid container spacing={1}>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="Tamanho"
              name="fontSize"
              variant="outlined"
              size="small"
              fullWidth
              type="number"
              value={shape.fontSize || ''}
              onChange={handleFontSizeChange}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="Fonte"
              name="fontFamily"
              variant="outlined"
              size="small"
              fullWidth
              value={shape.fontFamily || ''}
              onChange={handleTextPropertyChange}
            />
          </Grid>
        </Grid>
      </Paper>
    </>
  )

  useEffect(() => {
    if (selectedShape) {
      if (Array.isArray(selectedShape.cornerRadius)) {
        setBorderRadiusValues(selectedShape.cornerRadius)
      } else {
        const value = (selectedShape.cornerRadius as number) || 0
        setBorderRadiusValues([value, value, value, value])
      }
    }
  }, [selectedShape])

  return (
    <Box
      sx={{
        width: 300,
        height: '100vh',
        bgcolor: '#f5f5f5',
        borderLeft: '1px solid #e0e0e0',
        p: 2,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {selectedShape ? (
        <>
          {isRect && renderRectControls(selectedShape as RectProps)}
          {isText && renderTextControls(selectedShape as TextProps)}

          <Typography variant="h6" gutterBottom>
            Cor
          </Typography>
          <Paper elevation={1} sx={{ p: 2, bgcolor: '#fff' }}>
            <TextField
              label="Cor de Preenchimento"
              variant="outlined"
              size="small"
              fullWidth
              type="color"
              value={selectedShape.fill || '#ffffff'}
              onChange={handleFillColorChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        bgcolor: selectedShape.fill,
                        border: '1px solid #ccc',
                        mr: 1,
                        borderRadius: 1,
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Paper>
        </>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Selecione uma forma para editar.
        </Typography>
      )}
    </Box>
  )
}

export default DesignPanel
