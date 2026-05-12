import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ArrowDownToLine,
  ArrowUpFromLine,
  Warehouse,
  BarChart3,
  Users,
  X,
  ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { useAuthStore } from '@/store/auth.store'

interface NavItem {
  label: string
  icon: React.ComponentType<{ className?: string }>
  href?: string
  children?: { label: string; href: string }[]
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/',
  },
  {
    label: 'Catálogos',
    icon: Package,
    children: [
      { label: 'Materiales', href: '/catalogs/materials' },
      { label: 'Clientes', href: '/catalogs/clients' },
      { label: 'Proveedores', href: '/catalogs/suppliers' },
      { label: 'Almacenes', href: '/catalogs/warehouses' },
    ],
  },
  {
    label: 'Entradas',
    icon: ArrowDownToLine,
    href: '/entries',
  },
  {
    label: 'Salidas',
    icon: ArrowUpFromLine,
    href: '/exits',
  },
  {
    label: 'Inventario',
    icon: Warehouse,
    children: [
      { label: 'Stock actual', href: '/inventory' },
      { label: 'Kardex', href: '/inventory/kardex' },
    ],
  },
  {
    label: 'Reportes',
    icon: BarChart3,
    href: '/reports',
  },
  {
    label: 'Usuarios',
    icon: Users,
    href: '/users',
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrador',
  supervisor: 'Supervisor',
  almacen: 'Almacén',
  compras: 'Compras',
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(['Catálogos', 'Inventario'])
  const user = useAuthStore((s) => s.user)

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    )
  }

  return (
    <aside
      className={cn(
        // Base
        'fixed top-0 left-0 h-full w-[24rem] flex flex-col',
        'bg-sidebar text-sidebar-foreground border-r border-sidebar-border',
        'transition-transform duration-300 ease-in-out',
        'z-[var(--z-modal)]',
        // Mobile: oculto por defecto, visible cuando isOpen
        '-translate-x-full',
        isOpen && 'translate-x-0',
        // Desktop: siempre visible
        'lg:translate-x-0',
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-sidebar-border shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Warehouse className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-none">NEG Almacén</p>
            <p className="text-xs text-sidebar-foreground mt-0.5 leading-none">Inventario v1.0</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1 rounded-md text-sidebar-foreground hover:text-white transition-colors"
          aria-label="Cerrar menú"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-white',
                    )
                  }
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {item.label}
                </NavLink>
              ) : (
                <>
                  <button
                    onClick={() => toggleExpand(item.label)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform duration-200',
                        expandedItems.includes(item.label) && 'rotate-180',
                      )}
                    />
                  </button>
                  {expandedItems.includes(item.label) && (
                    <ul className="mt-1 ml-8 space-y-1">
                      {item.children?.map((child) => (
                        <li key={child.href}>
                          <NavLink
                            to={child.href}
                            onClick={onClose}
                            className={({ isActive }) =>
                              cn(
                                'block px-3 py-2 rounded-md text-sm transition-colors',
                                isActive
                                  ? 'bg-primary text-white font-medium'
                                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-white',
                              )
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer — usuario actual */}
      <div className="shrink-0 border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.name ?? '—'}
            </p>
            <p className="text-xs text-sidebar-foreground truncate">
              {user?.role ? (ROLE_LABELS[user.role] ?? user.role) : '—'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
