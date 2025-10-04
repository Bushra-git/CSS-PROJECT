import { useEffect, useMemo, useState } from 'react'
import { useApprovals } from '@/hooks/useApprovals'
import { useCurrency } from '@/hooks/useCurrency'
import { CurrencyConverter } from '@/components/shared/CurrencyConverter'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ExpenseDetailModal } from './ExpenseDetailModal'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'

export default function ApprovalTable() {
  const { items, loading, filter, setFilter, load, approve, reject, selected, toggleSelect, clearSelection } = useApprovals()
  const { base } = useCurrency()
  const [commentOpen, setCommentOpen] = useState<null | 'approve' | 'reject'>(null)
  const [comment, setComment] = useState('')

  useEffect(() => { load() }, [load])

  const filtered = useMemo(() => {
    switch (filter) {
      case 'approved':
        return items.filter((i) => i.status === 'Approved')
      case 'rejected':
        return items.filter((i) => i.status === 'Rejected')
      case 'pending':
        return items.filter((i) => i.status === 'Pending')
      default:
        return items
    }
  }, [items, filter])

  const selectedIds = Object.entries(selected).filter(([, v]) => v).map(([k]) => k)

  function doAction(kind: 'approve' | 'reject', id?: string) {
    const ids = id ? [id] : selectedIds
    if (ids.length === 0) return
    if (commentOpen === null) {
      setComment('')
      setCommentOpen(kind)
      return
    }
    if (kind === 'approve') approve(ids, comment)
    else reject(ids, comment)
    setComment('')
    setCommentOpen(null)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <select className="rounded-md border bg-transparent px-2 py-1 text-sm" value={filter} onChange={(e) => setFilter(e.target.value as any)}>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="all">All</option>
          </select>
          {selectedIds.length > 0 && (
            <>
              <Button size="sm" variant="outline" onClick={() => doAction('approve')}>Approve Selected</Button>
              <Button size="sm" variant="outline" onClick={() => doAction('reject')}>Reject Selected</Button>
              <Button size="sm" variant="ghost" onClick={clearSelection}>Clear</Button>
            </>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead>Approval Subject</TableHead>
              <TableHead>Request Owner</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Request Status</TableHead>
              <TableHead>Total Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && Array.from({ length: 4 }).map((_, i) => (
              <TableRow key={i} className="animate-pulse">
                <TableCell colSpan={7}>
                  <div className="h-6 rounded bg-muted" />
                </TableCell>
              </TableRow>
            ))}
            {!loading && filtered.map((r) => (
              <TableRow key={r.id}>
                <TableCell>
                  <input type="checkbox" checked={!!selected[r.id]} onChange={() => toggleSelect(r.id)} />
                </TableCell>
                <TableCell>
                  <ExpenseDetailModal item={r} trigger={<button className="underline decoration-dotted underline-offset-4">{r.subject}</button>} />
                </TableCell>
                <TableCell>{r.owner}</TableCell>
                <TableCell>{r.category}</TableCell>
                <TableCell><StatusBadge status={r.status} /></TableCell>
                <TableCell>
                  <CurrencyConverter amount={r.amount} from={r.currency} to={base} />
                </TableCell>
                <TableCell className="space-x-2 text-right">
                  <Button size="sm" variant="outline" onClick={() => doAction('approve', r.id)}>Approve</Button>
                  <Button size="sm" variant="outline" onClick={() => doAction('reject', r.id)}>Reject</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={commentOpen !== null} onOpenChange={(o) => !o && setCommentOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{commentOpen === 'approve' ? 'Approve' : 'Reject'}: Add comment</DialogTitle>
          </DialogHeader>
          <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Optional comment" />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setCommentOpen(null)}>Cancel</Button>
            <Button onClick={() => doAction(commentOpen ?? 'approve')}>Confirm</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
