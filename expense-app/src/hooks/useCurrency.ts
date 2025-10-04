import { create } from 'zustand'
import { useEffect } from 'react'

interface RateState {
  base: string
  rates: Record<string, number>
  setBase: (c: string) => void
  fetchRates: (base?: string) => Promise<void>
}

export const useCurrency = create<RateState>((set, get) => ({
  base: 'USD',
  rates: {},
  setBase: (c) => set({ base: c }),
  fetchRates: async (base) => {
    const b = base ?? get().base
    try {
      const res = await fetch(`https://open.er-api.com/v6/latest/${b}`)
      const json = await res.json()
      set({ rates: json.rates || {}, base: json.base_code || b })
    } catch (e) {
      console.error('rate fetch failed', e)
    }
  },
}))

export function useConvert(amount: number, from: string, to: string) {
  const { rates, base } = useCurrency()
  useEffect(() => {
    if (!rates || Object.keys(rates).length === 0) {
      useCurrency.getState().fetchRates(base)
    }
  }, [rates, base])

  if (from === to) return amount
  if (from !== base) {
    // convert to base first
    const toBase = amount / (rates[from] ?? 1)
    return toBase * (rates[to] ?? 1)
  }
  return amount * (rates[to] ?? 1)
}
