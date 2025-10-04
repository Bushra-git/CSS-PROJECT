import { useAuth } from '@/hooks/useAuth'
import type { User } from '@/types'

const demoUsers: User[] = [
  { id: '1', name: 'Alice Employee', email: 'alice@corp.com', role: 'EMPLOYEE', currency: 'USD' },
  { id: '2', name: 'Mike Manager', email: 'mike@corp.com', role: 'MANAGER', currency: 'USD' },
  { id: '3', name: 'Anya Admin', email: 'anya@corp.com', role: 'ADMIN', currency: 'USD' },
]

export default function Auth() {
  const { login } = useAuth()
  return (
    <div className="mx-auto max-w-md space-y-4 p-6">
      <h2 className="text-xl font-semibold">Select a demo user</h2>
      <div className="grid grid-cols-1 gap-3">
        {demoUsers.map((u) => (
          <button
            key={u.id}
            className="rounded-lg border p-3 text-left hover:bg-muted"
            onClick={() => login(u)}
          >
            <div className="font-medium">{u.name}</div>
            <div className="text-xs text-gray-400">{u.email} · {u.role}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
