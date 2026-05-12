/** Roles del sistema (deben coincidir con el backend) */
export const ROLES = {
  ADMIN: 'admin',
  SUPERVISOR: 'supervisor',
  ALMACEN: 'almacen',
  COMPRAS: 'compras',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

/** Tipos de salida */
export const EXIT_TYPES = {
  FABRICACION: 'fabricacion',
  MAQUILA: 'maquila',
  AJUSTE: 'ajuste',
  STOCK: 'stock',
} as const

export type ExitType = (typeof EXIT_TYPES)[keyof typeof EXIT_TYPES]

/** Etiquetas legibles para tipos de salida */
export const EXIT_TYPE_LABELS: Record<ExitType, string> = {
  fabricacion: 'Fabricación',
  maquila: 'Maquila',
  ajuste: 'Ajuste',
  stock: 'Piezas en Stock',
}

/** Tipos de movimiento en el kardex */
export const MOVEMENT_TYPES = {
  ENTRADA: 'entrada',
  SALIDA: 'salida',
  AJUSTE: 'ajuste',
} as const

export type MovementType = (typeof MOVEMENT_TYPES)[keyof typeof MOVEMENT_TYPES]
