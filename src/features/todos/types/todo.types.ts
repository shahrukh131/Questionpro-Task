export interface User {
    id: number
    name: string
    email: string
    username: string
}

export interface Todo {
    id: number
    userId: number
    title: string
    completed: boolean
}

export interface TodoWithUser extends Todo {
    userName: string
}

export type StatusFilter = 'all' | 'completed' | 'pending'

export interface TodoFilterParams {
    userId: number | 'all'
    status: StatusFilter
    search: string
    page: number
}