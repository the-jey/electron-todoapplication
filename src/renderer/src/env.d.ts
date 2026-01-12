/// <reference types="vite/client" />

export interface ITodo {
  id: number
  text: string
  completed: boolean
}

export interface IApi {
  loadTodos: () => Promise<ITodo[]>
  saveTodos: (todos: ITodo[]) => Promise<void>
}

declare global {
  interface Window {
    api: IApi // C'est ici qu'on lie ton preload à React
  }
}
