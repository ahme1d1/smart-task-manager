// Task types
export interface Task {
  id: string
  title: string
  description: string
  assignedUserId: number
  assignedUserName: string
  completed: boolean
  createdAt: string
}

export type TaskFilter = 'all' | 'active' | 'completed'

export interface TaskFormData {
  title: string
  description: string
  assignedUserId: number
}

// User types (from JSONPlaceholder API)
export interface User {
  id: number
  name: string
  username: string
  email: string
  address: Address
  phone: string
  website: string
  company: Company
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export interface Geo {
  lat: string
  lng: string
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

// Pagination
export interface PaginationState {
  page: number
  itemsPerPage: number
  totalItems: number
}
