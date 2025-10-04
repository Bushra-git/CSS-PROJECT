import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { formatDate } from '@/utils/formatters'
import type { ApprovalItem } from '@/hooks/useApprovals'

export function ExpenseDetailModal({ item, trigger }: { item: ApprovalItem; trigger: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{item.subject}</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-sm">
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-gray-400">Owner:</span> {item.owner}</div>
            <div><span className="text-gray-400">Category:</span> {item.category}</div>
            <div><span className="text-gray-400">Amount:</span> {item.amount} {item.currency}</div>
            <div><span className="text-gray-400">Status:</span> {item.status}</div>
          </div>
          <div className="mt-4">
            <div className="mb-2 font-medium">Approval History</div>
            <ul className="space-y-1">
              {item.history.map((h, idx) => (
                <li key={idx} className="flex items-center justify-between rounded-md border px-2 py-1">
                  <span className="text-gray-300">{h.status}</span>
                  <span className="text-gray-400">{h.by}</span>
                  <span className="text-gray-500">{formatDate(h.at)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
