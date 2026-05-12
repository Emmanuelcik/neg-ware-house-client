import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { ProtectedRoute } from './ProtectedRoute'

// Páginas — lazy loaded para code splitting
import { lazy } from 'react'

const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const DashboardPage = lazy(() => import('@/features/inventory/DashboardPage'))
const NotFoundPage = lazy(() => import('./NotFoundPage'))

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <DashboardPage /> },
          // Catálogos
          { path: '/catalogs/materials', lazy: () => import('@/features/catalogs/materials/MaterialsPage') },
          { path: '/catalogs/clients', lazy: () => import('@/features/catalogs/clients/ClientsPage') },
          { path: '/catalogs/suppliers', lazy: () => import('@/features/catalogs/suppliers/SuppliersPage') },
          { path: '/catalogs/warehouses', lazy: () => import('@/features/catalogs/warehouses/WarehousesPage') },
          // Entradas
          { path: '/entries', lazy: () => import('@/features/entries/EntriesPage') },
          { path: '/entries/new', lazy: () => import('@/features/entries/NewEntryPage') },
          // Salidas
          { path: '/exits', lazy: () => import('@/features/exits/ExitsPage') },
          { path: '/exits/new', lazy: () => import('@/features/exits/NewExitPage') },
          // Inventario
          { path: '/inventory', lazy: () => import('@/features/inventory/InventoryPage') },
          { path: '/inventory/kardex', lazy: () => import('@/features/inventory/KardexPage') },
          // Reportes
          { path: '/reports', lazy: () => import('@/features/reports/ReportsPage') },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
