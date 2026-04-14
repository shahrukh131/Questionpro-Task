import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { fetchTodos, fetchUsers } from '../api/todo.api'
import { todoKeys } from '../api/todo.keys'
import type { TodoWithUser, TodoFilterParams } from '../types/todo.types'

const PAGE_SIZE = 10

export const useTodos = (filters: TodoFilterParams) => {
  const { data: todos = [], isLoading: todosLoading } = useQuery({
    queryKey: todoKeys.all,
    queryFn: fetchTodos,
  })

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: todoKeys.users,
    queryFn: fetchUsers,
  })

  // Map userId → userName once
  const userMap = useMemo(() => {
    return Object.fromEntries(users.map((u) => [u.id, u.name]))
  }, [users])

  // Merge todos with user names
  const todosWithUser = useMemo<TodoWithUser[]>(() => {
    return todos.map((todo) => ({
      ...todo,
      userName: userMap[todo.userId] ?? 'Unknown',
    }))
  }, [todos, userMap])

  // Apply status and user filters (Context for Dashboard)
  const baseFiltered = useMemo(() => {
    return todosWithUser.filter((todo) => {
      const matchUser =
        filters.userId === 'all' || todo.userId === filters.userId

      const matchStatus =
        filters.status === 'all'
          ? true
          : filters.status === 'completed'
          ? todo.completed
          : !todo.completed

      return matchUser && matchStatus
    })
  }, [todosWithUser, filters.userId, filters.status])

  // Apply search filter (For the actual list)
  const searchFiltered = useMemo(() => {
    if (!filters.search) return baseFiltered
    return baseFiltered.filter((todo) =>
      todo.title.toLowerCase().includes(filters.search.toLowerCase())
    )
  }, [baseFiltered, filters.search])

  // Paginate
  const totalPages = Math.ceil(searchFiltered.length / PAGE_SIZE)
  const paginated = searchFiltered.slice(
    (filters.page - 1) * PAGE_SIZE,
    filters.page * PAGE_SIZE
  )

  // Stats (Based on baseFiltered so search doesn't affect dashboard counts)
  const completedCount = baseFiltered.filter((t) => t.completed).length
  const pendingCount = baseFiltered.length - completedCount
  const completionPercentage =
    baseFiltered.length > 0 ? Math.round((completedCount / baseFiltered.length) * 100) : 0

  return {
    todos: paginated,
    totalPages,
    totalCount: searchFiltered.length,
    dashboardTotalCount: baseFiltered.length,
    completedCount,
    pendingCount,
    completionPercentage,
    users,
    isLoading: todosLoading || usersLoading,
  }
}
