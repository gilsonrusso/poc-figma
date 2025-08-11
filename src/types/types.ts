import type { NodeConfig } from 'konva/lib/Node'

// Tipos para as formas do nosso editor
// Usamos um tipo genérico para as propriedades
export type ShapeProps = NodeConfig & {
  id: string
  type: 'Rect' | 'Circle' | 'Text'
}

// Tipo para um Protótipo (Artboard)
export type Prototype = {
  id: string
  name: string
  shapes: ShapeProps[]
}

// Tipo para o estado global do projeto
export type ProjectState = {
  prototypes: Prototype[]
  activePrototypeId: string
}

export interface BaseShapeProps {
  id: string
  x: number
  y: number
  rotation: number
  fill: string
  draggable: boolean
  // Adicione outras propriedades comuns aqui, se necessário
}

export interface RectProps extends BaseShapeProps {
  type: 'Rect'
  width: number
  height: number
  cornerRadius: number | number[]
}

export interface TextProps extends BaseShapeProps {
  type: 'Text'
  text: string
  fontSize: number
  fontFamily: string
  width: number // Necessário para o Konva.Text
  height: number // Necessário para o Konva.Text
}

// ShapeProps: Este tipo define as propriedades básicas de qualquer forma no nosso editor. O KonvaNodeConfig já nos dá acesso a todas as propriedades padrão do Konva (como x, y, fill, etc.), e adicionamos o id e o type para nosso controle interno.

// Prototype: Representa um único protótipo ou tela. Ele tem um id, um name e um array de shapes que pertencem a ele.

// ProjectState: Este é o tipo para o estado principal da nossa aplicação, que será gerenciado no componente App.tsx. Ele contém todos os protótipos e o ID do protótipo que está sendo editado no momento.
