import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const items = [
  { to: '/employee', label: 'Employee' },
  { to: '/manager', label: 'Manager' },
  { to: '/admin', label: 'Admin' },
]

export function Sidebar() {
  const { pathname } = useLocation()
  return (
    <aside className="w-52 shrink-0 border-r">
      <nav className="p-3 space-y-1">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className={cn(
              'block rounded-md px-3 py-2 text-sm hover:bg-muted',
              pathname.startsWith(it.to) && 'border border-primary/30'
            )}
          >
            {it.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
