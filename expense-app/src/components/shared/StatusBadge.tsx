import { cn } from '@/lib/utils'

export function StatusBadge({ status }: { status: string }) {
  const color =
    status === 'Approved'
      ? 'bg-success/15 text-success border-success/30'
      : status === 'Rejected'
      ? 'bg-danger/15 text-danger border-danger/30'
      : 'bg-pending/15 text-pending border-pending/30'
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2 py-0.5 text-xs', color)}>
      {status}
    </span>
  )
}
