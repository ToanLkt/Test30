import { create } from 'zustand'
import type { User } from '@/types'
type AuthState = { user: User | null; isAuthenticated: boolean; login: (email: string) => void; logout: () => void }
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (email) => set({ user: { id: 'demo-1', name: 'Alex Morgan', email, role: 'Administrator' }, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}))
