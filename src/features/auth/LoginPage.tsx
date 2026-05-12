import { Warehouse } from 'lucide-react'
import { LoginForm } from './components/LoginForm'

export default function LoginPage() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-background px-4 py-12">
      {/* Card */}
      <div className="w-full max-w-[40rem] bg-card rounded-xl border shadow-lg overflow-hidden">
        {/* Header de la card */}
        <div className="bg-sidebar px-8 py-6 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Warehouse className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white leading-tight">NEG Almacén</h1>
            <p className="text-sm text-slate-400 leading-tight">Sistema de Inventario</p>
          </div>
        </div>

        {/* Cuerpo del formulario */}
        <div className="px-8 py-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Iniciar sesión</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Ingresa tus credenciales para acceder al sistema
            </p>
          </div>

          <LoginForm />
        </div>
      </div>

      {/* Footer */}
      <p className="mt-6 text-xs text-muted-foreground text-center">
        NEG &mdash; Uso interno. Acceso restringido a personal autorizado.
      </p>
    </div>
  )
}
