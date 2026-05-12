import { Menu, Bell, LogOut } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface TopbarProps {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { user, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuth()
    navigate('/login', { replace: true })
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  return (
    <header
      className={cn(
        'h-16 flex items-center justify-between px-4 sm:px-6',
        'bg-card border-b border-border shrink-0',
        'sticky top-0 z-[var(--z-sticky)]',
      )}
    >
      {/* Left — menu button (mobile) */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-md text-muted-foreground hover:bg-muted transition-colors"
        aria-label="Abrir menú"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Spacer en desktop */}
      <div className="hidden lg:block" />

      {/* Right — actions */}
      <div className="flex items-center gap-2">
        {/* Notificaciones */}
        <button className="relative p-2 rounded-md text-muted-foreground hover:bg-muted transition-colors">
          <Bell className="w-5 h-5" />
          {/* Badge de notificación */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </button>

        {/* Avatar + logout */}
        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold">
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-foreground leading-none">{user?.name ?? '—'}</p>
            <p className="text-xs text-muted-foreground capitalize mt-0.5">{user?.role ?? '—'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-md text-muted-foreground hover:bg-muted hover:text-destructive transition-colors"
            aria-label="Cerrar sesión"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
