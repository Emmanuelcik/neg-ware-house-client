import type { Role } from '@/lib/constants'

/** Usuario autenticado */
export interface User {
  id: number
  name: string
  email: string
  role: Role
  isActive: boolean
}

/** Respuesta de login del API */
export interface AuthResponse {
  accessToken: string
  user: User
}

/** Respuesta paginada genérica */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

/** Parámetros de paginación comunes */
export interface PaginationParams {
  page?: number
  pageSize?: number
  search?: string
}

/** Error de API */
export interface ApiError {
  message: string
  code?: string
  details?: Record<string, string[]>
}
