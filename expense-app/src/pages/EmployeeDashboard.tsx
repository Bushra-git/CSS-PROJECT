import { useState } from 'react'
import { useExpenses } from '@/hooks/useExpenses'
import { DatePicker } from '@/components/shared/DatePicker'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { formatDate } from '@/utils/formatters'
import Tesseract from 'tesseract.js'

export default function EmployeeDashboard() {
  const { items, add } = useExpenses()
  const [uploading, setUploading] = useState(false)
  const [ocrText, setOcrText] = useState('')
  const [form, setForm] = useState({
    employeeName: 'Alice Employee',
    description: '',
    date: new Date().toISOString().slice(0, 10),
    category: 'Food',
    amount: 0,
    currency: 'USD',
    paidBy: 'Company',
    remarks: '',
  })

  async function handleUpload(file: File) {
    setUploading(true)
    try {
      const { data } = await Tesseract.recognize(file, 'eng')
      setOcrText(data.text.slice(0, 120))
    } finally {
      setUploading(false)
    }
  }

  function submit() {
    add({
      id: crypto.randomUUID(),
      employeeId: '1',
      employeeName: form.employeeName,
      description: form.description,
      date: form.date,
      category: form.category as any,
      amount: Number(form.amount),
      currency: form.currency,
      paidBy: form.paidBy,
      remarks: form.remarks,
      status: 'Waiting Approval',
      history: [
        { at: new Date().toISOString(), byUserId: '1', byName: form.employeeName, status: 'Submitted' },
      ],
    })
  }

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-xl font-semibold">Submit Expense</h2>

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-xl border p-4 md:col-span-1">
          <h3 className="mb-3 font-medium">Stage 1: Upload receipt</h3>
          <label className="block rounded-xl border p-6 text-center hover:bg-muted">
            <input type="file" className="hidden" onChange={(e) => e.target.files && handleUpload(e.target.files[0])} />
            {uploading ? (
              <div className="text-sm text-gray-400">Processing OCR…</div>
            ) : (
              <div>Upload receipt</div>
            )}
          </label>
          {ocrText && <div className="mt-3 text-xs text-gray-400">OCR: {ocrText}</div>}
        </section>

        <section className="rounded-xl border p-4 md:col-span-2">
          <h3 className="mb-3 font-medium">Stage 2: Manual details</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="mb-1 block text-xs text-gray-400">Employee</label>
              <input className="w-full rounded-md border bg-transparent px-3 py-2" value={form.employeeName} readOnly />
            </div>
            <div className="col-span-2">
              <label className="mb-1 block text-xs text-gray-400">Description</label>
              <input className="w-full rounded-md border bg-transparent px-3 py-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Date</label>
              <DatePicker value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Category</label>
              <select className="w-full rounded-md border bg-transparent px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option>Food</option>
                <option>Travel</option>
                <option>Accommodation</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Amount</label>
              <input type="number" className="w-full rounded-md border bg-transparent px-3 py-2" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Currency</label>
              <select className="w-full rounded-md border bg-transparent px-3 py-2" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                <option>USD</option>
                <option>EUR</option>
                <option>INR</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Paid By</label>
              <input className="w-full rounded-md border bg-transparent px-3 py-2" value={form.paidBy} onChange={(e) => setForm({ ...form, paidBy: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="mb-1 block text-xs text-gray-400">Remarks</label>
              <textarea className="w-full rounded-md border bg-transparent px-3 py-2" value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} />
            </div>
            <div className="col-span-2">
              <button className="rounded-md border px-3 py-2 hover:bg-muted" onClick={submit}>Submit</button>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-xl border p-4">
        <h3 className="mb-3 font-medium">Expense History</h3>
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="px-3 py-2">Employee</th>
                <th className="px-3 py-2">Description</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Paid By</th>
                <th className="px-3 py-2">Remarks</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e.id} className="border-t">
                  <td className="px-3 py-2">{e.employeeName}</td>
                  <td className="px-3 py-2">{e.description}</td>
                  <td className="px-3 py-2">{formatDate(e.date)}</td>
                  <td className="px-3 py-2">{e.category}</td>
                  <td className="px-3 py-2">{e.paidBy}</td>
                  <td className="px-3 py-2">{e.remarks}</td>
                  <td className="px-3 py-2">{e.amount} {e.currency}</td>
                  <td className="px-3 py-2"><StatusBadge status={e.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
