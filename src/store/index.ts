// Redux store
export { store } from './store'
export type { RootState, AppDispatch } from './store'

// Typed hooks
export { useAppDispatch, useAppSelector } from './hooks'

// Theme slice
export { toggleTheme, setTheme } from './slices/themeSlice'
export type { ThemeMode, ThemeState } from './slices/themeSlice'

// Task slice
export {
  addTask,
  updateTask,
  deleteTask,
  toggleComplete,
  setFilter,
  setUserFilter,
  setSearchQuery,
  setCurrentPage,
  setItemsPerPage,
} from './slices/taskSlice'
export type { TaskState } from './slices/taskSlice'

// API
export { baseApi } from './api/baseApi'
export { useGetUsersQuery, useGetUserByIdQuery } from './api/usersApi'
