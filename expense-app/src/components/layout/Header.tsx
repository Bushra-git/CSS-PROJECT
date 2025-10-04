import { useAuth } from '@/hooks/useAuth'

export function Header() {
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4">
        <div className="font-semibold">Expense Management</div>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-gray-400">{user ? `${user.name} · ${user.role}` : 'Guest'}</span>
          {user && (
            <button className="rounded-md border px-2 py-1 hover:bg-muted" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
