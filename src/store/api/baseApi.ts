import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Base API configuration for RTK Query
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Tasks', 'User'],
  endpoints: () => ({}),
})