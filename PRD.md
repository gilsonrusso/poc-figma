# PDR: Aplicativo de Prototipação Web (PoC)

---

### **1. Introdução**

Este documento detalha os requisitos para a **Prova de Conceito (PoC)** de um aplicativo de prototipação Web. O objetivo é criar uma ferramenta básica que permita aos usuários criar, editar e salvar protótipos de interfaces de aplicativos, com a capacidade de exportar as propriedades CSS dos elementos de design.

---

### **2. Objetivos do Produto**

- **Principal:** Desenvolver um editor visual simplificado, similar ao Figma, para prototipação de interfaces de usuário.
- **Aprendizado:** Validar o uso de tecnologias modernas como **React.js**, **Konva.js** e **MUI** para a construção de um editor visual interativo.
- **Funcionalidade-chave:** Permitir a criação de múltiplos protótipos em um único projeto, com a possibilidade de exportar o código CSS de elementos selecionados.

---

### **3. Requisitos de Funcionalidade**

A PoC deve incluir as seguintes funcionalidades para o usuário:

- **Criação de Formas:**
  - Adicionar formas básicas ao canvas (retângulo, círculo, texto).
  - Ajustar propriedades básicas das formas (tamanho, cor de preenchimento, raio da borda).
- **Manipulação de Formas:**
  - Selecionar uma forma com um clique.
  - Arrastar e mover formas pelo canvas.
  - Duplicar uma forma selecionada.
- **Gerenciamento de Protótipos:**
  - Criar um novo protótipo (também chamado de "artboard" ou "tela").
  - Navegar entre os protótipos criados.
  - Excluir um protótipo existente.
- **Salvar e Carregar Projeto:**
  - Salvar o estado completo do projeto (todos os protótipos e suas formas) no navegador do usuário usando **`localStorage`**.
  - Carregar um projeto salvo anteriormente.
- **Funcionalidade de Inspeção (Exportação de Código):**
  - Exibir um painel lateral que mostra as propriedades CSS da forma atualmente selecionada.
  - O painel deve conter informações como `width`, `height`, `top`, `left`, `background-color`, `border-radius`, etc.

---

### **4. Requisitos Técnicos**

- **Front-end:**
  - **Framework:** **React.js** para a arquitetura de componentes.
  - **Biblioteca de Gráficos:** **Konva.js** para renderização e manipulação do canvas e das formas.
  - **Interface (UI):** **Material-UI (MUI)** para componentes de interface como botões, painéis e menus.
  - **Estado:** Gerenciamento de estado do React (`useState`, `useReducer`, ou **Context API** para um projeto maior).
- **Dados:**
  - A estrutura de dados deve ser um objeto JSON que armazena um array de protótipos, e cada protótipo contém um array de objetos que representam as formas e suas propriedades.
  - Persistência de dados usando a API do navegador **`localStorage`**.
