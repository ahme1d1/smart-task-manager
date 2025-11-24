import { configureStore } from '@reduxjs/toolkit'
import type { Middleware } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import themeReducer from './slices/themeSlice'
import taskReducer from './slices/taskSlice'
import { baseApi } from './api/baseApi'

// Middleware to persist theme to localStorage
const themeMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)

  if (typeof action === 'object' && action !== null && 'type' in action) {
    const actionType = action.type as string
    if (actionType === 'theme/toggleTheme' || actionType === 'theme/setTheme') {
      const state = store.getState() as RootState
      localStorage.setItem('theme', state.theme.mode)
    }
  }

  return result
}

// Middleware to persist tasks to localStorage
const taskMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)

  if (typeof action === 'object' && action !== null && 'type' in action) {
    const actionType = action.type as string
    if (actionType.startsWith('tasks/')) {
      const state = store.getState() as RootState
      localStorage.setItem('tasks', JSON.stringify(state.tasks.tasks))
    }
  }

  return result
}

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    tasks: taskReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, themeMiddleware, taskMiddleware),
})

// Enable refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch)

// Infer types from store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
