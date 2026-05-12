import {
  Package,
  ArrowDownToLine,
  ArrowUpFromLine,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/auth.store'

interface StatCard {
  label: string
  value: string | number
  sub: string
  icon: React.ComponentType<{ className?: string }>
  trend?: { value: string; up: boolean }
  variant: 'default' | 'success' | 'warning' | 'danger'
}

const VARIANT_STYLES = {
  default: 'bg-primary/10 text-primary',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
}

// Datos mock — serán reemplazados por queries reales en iteraciones posteriores
const stats: StatCard[] = [
  {
    label: 'Materiales activos',
    value: 148,
    sub: 'En catálogo',
    icon: Package,
    variant: 'default',
  },
  {
    label: 'Entradas del mes',
    value: 32,
    sub: 'Abril 2026',
    icon: ArrowDownToLine,
    trend: { value: '+8 vs mes anterior', up: true },
    variant: 'success',
  },
  {
    label: 'Salidas del mes',
    value: 27,
    sub: 'Abril 2026',
    icon: ArrowUpFromLine,
    trend: { value: '+3 vs mes anterior', up: true },
    variant: 'default',
  },
  {
    label: 'Alertas de stock bajo',
    value: 5,
    sub: 'Requieren atención',
    icon: AlertTriangle,
    variant: 'warning',
  },
]

function StatCardItem({ card }: { card: StatCard }) {
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', VARIANT_STYLES[card.variant])}>
        <card.icon className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-muted-foreground">{card.label}</p>
        <p className="text-2xl font-bold text-foreground mt-0.5">{card.value}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground">{card.sub}</span>
          {card.trend && (
            <span className={cn('inline-flex items-center gap-0.5 text-xs font-medium', card.trend.up ? 'text-green-600' : 'text-red-600')}>
              {card.trend.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {card.trend.value}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          {greeting}{user?.name ? `, ${user.name.split(' ')[0]}` : ''}
        </h1>
        <p className="text-muted-foreground mt-1">
          Aquí tienes el resumen de actividad del almacén
        </p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((card) => (
          <StatCardItem key={card.label} card={card} />
        ))}
      </div>

      {/* Sección de actividad reciente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Últimas entradas */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">Últimas entradas</h2>
            <span className="badge-neutral">Ver todas</span>
          </div>
          <div className="space-y-3">
            {[
              { folio: 'E-2604-001', material: 'Lámina CR 1.5mm', qty: 50, date: '15/04/2026' },
              { folio: 'E-2604-002', material: 'Tubo galvanizado 2"', qty: 20, date: '14/04/2026' },
              { folio: 'E-2604-003', material: 'Tornillo hex M8', qty: 500, date: '13/04/2026' },
            ].map((item) => (
              <div key={item.folio} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.material}</p>
                  <p className="text-xs text-muted-foreground">{item.folio} · {item.date}</p>
                </div>
                <span className="badge-success ml-3 shrink-0">+{item.qty}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Últimas salidas */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">Últimas salidas</h2>
            <span className="badge-neutral">Ver todas</span>
          </div>
          <div className="space-y-3">
            {[
              { folio: 'S-2604-001', material: 'Lámina CR 1.5mm', qty: 10, type: 'Fabricación', date: '15/04/2026' },
              { folio: 'S-2604-002', material: 'Tornillo hex M8', qty: 100, type: 'Maquila', date: '14/04/2026' },
              { folio: 'S-2604-003', material: 'Tubo galvanizado 2"', qty: 5, type: 'Ajuste', date: '13/04/2026' },
            ].map((item) => (
              <div key={item.folio} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.material}</p>
                  <p className="text-xs text-muted-foreground">{item.folio} · {item.date}</p>
                </div>
                <div className="flex items-center gap-2 ml-3 shrink-0">
                  <span className="badge-neutral">{item.type}</span>
                  <span className="badge-danger">-{item.qty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
