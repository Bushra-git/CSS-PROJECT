import { create } from 'zustand'
import type { User, UserRole } from '@/types'

interface AuthState {
  user: User | null
  login: (user: User) => void
  logout: () => void
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}))

export function useRequireRole(roles: UserRole[]) {
  const user = useAuth((s) => s.user)
  const allowed = !!user && roles.includes(user.role)
  return { user, allowed }
}
