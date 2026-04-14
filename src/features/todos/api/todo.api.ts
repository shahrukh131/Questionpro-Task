import apiClient from '../../../shared/lib/axios'
import type { Todo, User } from '../types/todo.types'

export const fetchTodos = async (): Promise<Todo[]> => {
  const { data } = await apiClient.get<Todo[]>('/todos')
  return data
}

export const fetchUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get<User[]>('/users')
  return data
}
