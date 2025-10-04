import { create } from 'zustand'
import type { Expense } from '@/types'

interface ExpenseState {
  items: Expense[]
  setItems: (e: Expense[]) => void
  add: (e: Expense) => void
  update: (e: Expense) => void
}

export const useExpenses = create<ExpenseState>((set, get) => ({
  items: [],
  setItems: (items) => set({ items }),
  add: (e) => set({ items: [e, ...get().items] }),
  update: (e) => set({
    items: get().items.map((i) => (i.id === e.id ? e : i)),
  }),
}))
