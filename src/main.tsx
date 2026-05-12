import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Providers } from './app/providers'
import { router } from './app/router'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">Cargando...</div>}>
        <RouterProvider router={router} />
      </Suspense>
    </Providers>
  </StrictMode>,
)
