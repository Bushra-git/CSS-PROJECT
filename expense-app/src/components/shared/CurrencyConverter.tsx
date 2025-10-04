import { formatCurrency } from '@/lib/utils'
import { useConvert, useCurrency } from '@/hooks/useCurrency'

export function CurrencyConverter({ amount, from, to }: { amount: number; from: string; to: string }) {
  const converted = useConvert(amount, from, to)
  const { base } = useCurrency()
  return (
    <div className="text-sm text-gray-400">
      <span className="text-foreground mr-1">{formatCurrency(amount, from)}</span>
      → <span className="ml-1">{formatCurrency(converted, to || base)}</span>
    </div>
  )
}
