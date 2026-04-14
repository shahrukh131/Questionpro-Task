import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TodoFilterParams } from '../types/todo.types'

interface TodoFilterStore extends TodoFilterParams {
  setUserId: (userId: TodoFilterParams['userId']) => void
  setStatus: (status: TodoFilterParams['status']) => void
  setSearch: (search: string) => void
  setPage: (page: number) => void
  resetFilters: () => void
}

const initialFilters: TodoFilterParams = {
  userId: 'all',
  status: 'all',
  search: '',
  page: 1,
}

export const useTodoFilterStore = create<TodoFilterStore>()(
  persist(
    (set) => ({
      ...initialFilters,

      setUserId: (userId) => set({ userId, page: 1 }),
      setStatus: (status) => set({ status, page: 1 }),
      setSearch: (search) => set({ search, page: 1 }),
      setPage: (page) => set({ page }),
      resetFilters: () => set(initialFilters),
    }),
    {
      name: 'todo-filters', // localStorage key
    }
  )
)
