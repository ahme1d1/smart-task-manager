import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Task, TaskFilter } from '../../types'

interface TaskState {
  tasks: Task[]
  filter: TaskFilter
  userFilter: number | null
  searchQuery: string
  currentPage: number
  itemsPerPage: number
}

// Load tasks from localStorage
const loadTasksFromStorage = (): Task[] => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('tasks')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    }
  }
  return []
}

const initialState: TaskState = {
  tasks: loadTasksFromStorage(),
  filter: 'all',
  userFilter: null,
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 5,
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload)
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.tasks[index] = action.payload
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload)
    },
    toggleComplete: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find((t) => t.id === action.payload)
      if (task) {
        task.completed = !task.completed
      }
    },
    setFilter: (state, action: PayloadAction<TaskFilter>) => {
      state.filter = action.payload
      state.currentPage = 1
    },
    setUserFilter: (state, action: PayloadAction<number | null>) => {
      state.userFilter = action.payload
      state.currentPage = 1
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
      state.currentPage = 1
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload
      state.currentPage = 1
    },
  },
})

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleComplete,
  setFilter,
  setUserFilter,
  setSearchQuery,
  setCurrentPage,
  setItemsPerPage,
} = taskSlice.actions

export default taskSlice.reducer
export type { TaskState }
