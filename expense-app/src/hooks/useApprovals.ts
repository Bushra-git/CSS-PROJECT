import { create } from 'zustand'
import { toast } from 'sonner'

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected'

export interface ApprovalItem {
  id: string
  subject: string
  owner: string
  category: string
  status: ApprovalStatus
  amount: number
  currency: string
  history: Array<{ at: string; by: string; status: ApprovalStatus | 'Commented' | 'Submitted'; comment?: string }>
}

interface ApprovalState {
  items: ApprovalItem[]
  loading: boolean
  filter: 'all' | 'pending' | 'approved' | 'rejected'
  selected: Record<string, boolean>
  load: () => Promise<void>
  setFilter: (f: ApprovalState['filter']) => void
  toggleSelect: (id: string) => void
  clearSelection: () => void
  approve: (ids: string[], comment?: string) => void
  reject: (ids: string[], comment?: string) => void
}

const seed: ApprovalItem[] = [
  { id: '1', subject: 'Hotel Reimbursement', owner: 'Alice', category: 'Accommodation', status: 'Pending', amount: 336.7, currency: 'EUR', history: [{ at: new Date().toISOString(), by: 'Alice', status: 'Submitted' }] },
  { id: '2', subject: 'Team Lunch', owner: 'Bob', category: 'Food', status: 'Pending', amount: 120, currency: 'USD', history: [{ at: new Date().toISOString(), by: 'Bob', status: 'Submitted' }] },
  { id: '3', subject: 'Taxi to Client', owner: 'Cara', category: 'Travel', status: 'Approved', amount: 62.5, currency: 'USD', history: [{ at: new Date().toISOString(), by: 'Cara', status: 'Submitted' }, { at: new Date().toISOString(), by: 'Mike', status: 'Approved' }] },
]

export const useApprovals = create<ApprovalState>((set, get) => ({
  items: [],
  loading: false,
  filter: 'pending',
  selected: {},
  load: async () => {
    set({ loading: true })
    await new Promise((r) => setTimeout(r, 500))
    set({ items: seed, loading: false })
  },
  setFilter: (f) => set({ filter: f }),
  toggleSelect: (id) => set({ selected: { ...get().selected, [id]: !get().selected[id] } }),
  clearSelection: () => set({ selected: {} }),
  approve: (ids, comment) => {
    const now = new Date().toISOString()
    set({
      items: get().items.map((i) =>
        ids.includes(i.id)
          ? { ...i, status: 'Approved', history: [...i.history, { at: now, by: 'Manager', status: 'Approved', comment }] }
          : i
      ),
      selected: {},
    })
    toast.success(`Approved ${ids.length} item(s)`) 
  },
  reject: (ids, comment) => {
    const now = new Date().toISOString()
    set({
      items: get().items.map((i) =>
        ids.includes(i.id)
          ? { ...i, status: 'Rejected', history: [...i.history, { at: now, by: 'Manager', status: 'Rejected', comment }] }
          : i
      ),
      selected: {},
    })
    toast.error(`Rejected ${ids.length} item(s)`) 
  },
}))
