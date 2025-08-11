import { Box } from '@mui/material'
import type Konva from 'konva'
import type { KonvaEventObject } from 'konva/lib/Node'
import { useEffect, useRef, useState } from 'react'
import { Layer, Rect, Stage, Text, Transformer } from 'react-konva'
import type { RectProps, ShapeProps } from '../../types/types'

// Definindo as props para o CanvasEditor
interface CanvasEditorProps {
  shapes: ShapeProps[]
  selectedShapeId: string | null
  setSelectedShapeId: (id: string | null) => void
  onShapeChange: (shape: ShapeProps) => void
  isEditingMode: boolean
  onAddShape: (shape: ShapeProps) => void
  isCreatingRect: boolean
  setIsCreatingRect: (isCreating: boolean) => void
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({
  shapes,
  isEditingMode,
  isCreatingRect,
  selectedShapeId,
  onAddShape,
  onShapeChange,
  setSelectedShapeId,
  setIsCreatingRect,
}) => {
  // Estados locais para o controle de zoom
  const [stageScale, setStageScale] = useState(1)
  const [stagePosition, setStagePosition] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)

  // Novos estados para o modo de criação de retângulo
  const [newRect, setNewRect] = useState<RectProps | null>(null)
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null)

  const transformerRef = useRef<Konva.Transformer>(null)
  const layerRef = useRef<Konva.Layer>(null)
  const stageRef = useRef<Konva.Stage>(null)
  const handleSelectShape = (e: KonvaEventObject<MouseEvent>, id: string) => {
    // Paramos a propagação do evento para evitar o clique no Stage
    e.cancelBubble = true
    setSelectedShapeId(id)
  }

  const handleDragEnd = (e: KonvaEventObject<DragEvent>, shape: ShapeProps) => {
    // Pegamos a nova posição
    const newX = e.target.x()
    const newY = e.target.y()

    // Criamos um novo objeto com a posição atualizada
    const updatedShape = { ...shape, x: newX, y: newY }

    // Chamamos a função do componente pai para atualizar o estado
    onShapeChange(updatedShape)
  }

  // Funções para lidar com a seleção e deseleção de formas
  const handleStageClick = (e: KonvaEventObject<MouseEvent>) => {
    // Se o clique for no Stage (área vazia), deseleciona tudo
    if (e.target === e.target.getStage()) {
      setSelectedShapeId(null)
    }
  }

  const handleTransformEnd = (e: KonvaEventObject<Event>, shape: ShapeProps) => {
    const node = e.target

    // Obter os valores transformados
    const newWidth = Math.max(5, node.width() * node.scaleX())
    const newHeight = Math.max(5, node.height() * node.scaleY())
    const newRotation = node.rotation()

    // Resetar a escala para 1, para não acumular
    node.scaleX(1)
    node.scaleY(1)

    // Criar o objeto com os novos dados
    const updatedShape = {
      ...shape,
      x: node.x(),
      y: node.y(),
      width: newWidth,
      height: newHeight,
      rotation: newRotation,
    }

    onShapeChange(updatedShape)
  }

  // Nova função para lidar com o evento de rolagem (wheel)
  const handleWheel = (e: KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault() // Impede o scroll padrão do navegador

    if (!e.evt.ctrlKey) {
      return
    }

    const stage = e.target.getStage()

    if (!stage) return

    const oldScale = stage.scaleX()

    const pointer = stage.getPointerPosition()

    if (!pointer) return

    // Calcular o fator de zoom
    const newScale = e.evt.deltaY > 0 ? oldScale * 0.9 : oldScale * 1.1

    // Limita o zoom para evitar que fique muito pequeno ou grande demais
    const clampedScale = Math.max(0.1, Math.min(newScale, 10))

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    }

    const newPos = {
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    }

    setStageScale(clampedScale)
    setStagePosition(newPos)
  }

  // Funções para o "Pan"
  const handleMouseDown = (e: KonvaEventObject<MouseEvent>) => {
    // Se estiver no modo de criação, inicia o desenho
    if (isCreatingRect) {
      e.evt.preventDefault()
      const stage = stageRef.current
      if (!stage) return
      const pointer = stage.getPointerPosition()
      if (!pointer) return

      const newRect: RectProps = {
        id: `rect-${Date.now()}`,
        type: 'Rect',
        x: pointer.x,
        y: pointer.y,
        width: 0,
        height: 0,
        fill: '#D9D9D9',
        rotation: 0,
        cornerRadius: 0,
        draggable: true,
      }

      setNewRect(newRect)
      setStartPoint({ x: pointer.x, y: pointer.y })
    } else if (e.evt.button === 1) {
      // Se não, lida com o pan
      e.evt.preventDefault()
      setIsPanning(true)
      if (stageRef.current) {
        stageRef.current.container().style.cursor = 'grab'
      }
    }
  }

  const handleMouseMove = (e: KonvaEventObject<MouseEvent>) => {
    // Se estiver no modo de criação, atualiza o retângulo
    if (isCreatingRect && newRect && startPoint) {
      const stage = stageRef.current
      if (!stage) return
      const pointer = stage.getPointerPosition()
      if (!pointer) return

      const width = pointer.x - startPoint.x
      const height = pointer.y - startPoint.y

      const updatedRect = {
        ...newRect,
        x: width > 0 ? startPoint.x : pointer.x,
        y: height > 0 ? startPoint.y : pointer.y,
        width: Math.abs(width),
        height: Math.abs(height),
      }
      setNewRect(updatedRect)
    } else if (isPanning) {
      // Senão, lida com o pan
      const stage = e.target.getStage()
      if (!stage) return
      const newPos = {
        x: stage.x() + e.evt.movementX,
        y: stage.y() + e.evt.movementY,
      }
      setStagePosition(newPos)
      if (stageRef.current) {
        stageRef.current.container().style.cursor = 'grabbing'
      }
    }
  }

  const handleMouseUp = () => {
    // Se o modo de criação estiver ativo, adiciona a forma finalizada e reseta
    if (isCreatingRect && newRect) {
      onAddShape(newRect)
      setNewRect(null)
      setStartPoint(null)
      setIsCreatingRect(false)
    }

    // Reseta o pan
    setIsPanning(false)
    if (stageRef.current) {
      stageRef.current.container().style.cursor = isCreatingRect ? 'crosshair' : 'default'
    }
  }

  // Lógica para ordenar as formas, garantindo que o texto fique por cima
  const sortedShapes = [...shapes].sort((a, b) => {
    if (a.type === 'Text' && b.type !== 'Text') {
      return 1 // 'a' (Text) vai para o final
    }
    if (a.type !== 'Text' && b.type === 'Text') {
      return -1 // 'b' (Text) vai para o final
    }
    return 0 // Mantém a ordem relativa dos demais
  })

  // Efeito para conectar o Transformer à forma selecionada
  useEffect(() => {
    if (isEditingMode && selectedShapeId) {
      const node = layerRef.current?.findOne(`#${selectedShapeId}`)
      if (node) {
        transformerRef.current?.nodes([node])
      } else {
        transformerRef.current?.nodes([])
      }
    } else {
      transformerRef.current?.nodes([])
    }
  }, [isEditingMode, selectedShapeId])

  // Efeito para mudar o cursor quando no modo de criação
  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.container().style.cursor = isCreatingRect ? 'crosshair' : 'default'
    }
  }, [isCreatingRect])

  return (
    <Box
      style={{
        // position: 'relative',
        // width: '100%',
        // height: '100vh',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <Stage
        width={window.innerWidth - 300}
        height={window.innerHeight}
        ref={stageRef}
        onClick={handleStageClick} // Agora só é chamado se o clique for no espaço vazio
        onWheel={handleWheel} // Adicionamos o evento de rolagem aqui
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        scaleX={stageScale}
        scaleY={stageScale}
        x={stagePosition.x}
        y={stagePosition.y}
      >
        <Layer ref={layerRef}>
          {sortedShapes.map((shape) => {
            switch (shape.type) {
              case 'Rect':
                return (
                  <Rect
                    key={shape.id}
                    {...shape}
                    onClick={(e) => handleSelectShape(e, shape.id)}
                    onDragEnd={(e) => isEditingMode && handleDragEnd(e, shape)}
                    onTransformEnd={(e) => isEditingMode && handleTransformEnd(e, shape)}
                    draggable={isEditingMode}
                    stroke={selectedShapeId === shape.id ? 'blue' : 'black'}
                    strokeWidth={selectedShapeId === shape.id ? 1 : 0}
                  />
                )
              case 'Text':
                return (
                  <Text
                    key={shape.id}
                    {...shape}
                    onClick={(e) => handleSelectShape(e, shape.id)}
                    onDragEnd={(e) => isEditingMode && handleDragEnd(e, shape)}
                    onTransformEnd={(e) => isEditingMode && handleTransformEnd(e, shape)}
                    draggable={isEditingMode}
                    fill={shape.fill} // A cor do texto é definida pela propriedade fill
                    stroke={selectedShapeId === shape.id ? 'blue' : 'transparent'}
                    strokeWidth={selectedShapeId === shape.id ? 2 : 0}
                  />
                )
              // Adicione outros casos aqui
              default:
                return null
            }
          })}
          {/* Renderiza o retângulo sendo criado dinamicamente */}
          {isCreatingRect && newRect && (
            <Rect {...newRect} fill="rgba(170, 170, 170, 0.5)" stroke="#555" strokeWidth={2} />
          )}
          {isEditingMode && <Transformer ref={transformerRef} />}
        </Layer>
      </Stage>
    </Box>
  )
}

export default CanvasEditor
