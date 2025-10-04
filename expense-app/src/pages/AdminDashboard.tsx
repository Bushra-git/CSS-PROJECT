import { DndContext, closestCenter } from '@dnd-kit/core'
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'

function SortableItem({ id, name }: { id: string; name: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })
  const style = { transform: CSS.Transform.toString(transform), transition }
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="flex cursor-move items-center justify-between rounded-md border px-3 py-2">
      <span>{name}</span>
      <span className="text-xs text-gray-400">drag</span>
    </div>
  )
}

export default function AdminDashboard() {
  const [approvers, setApprovers] = useState([
    { id: 'u2', name: 'Mike Manager' },
    { id: 'u3', name: 'Anya Admin' },
  ])
  const [sequential, setSequential] = useState(true)

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-xl font-semibold">Approval Rules Configuration</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border p-4">
          <h3 className="mb-3 font-medium">Approval Rules Setup</h3>

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs text-gray-400">Category</label>
              <select className="w-full rounded-md border bg-transparent px-3 py-2">
                <option>Food</option>
                <option>Travel</option>
                <option>Accommodation</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-gray-400">Manager Assignment</label>
              <select className="w-full rounded-md border bg-transparent px-3 py-2">
                <option>Mike Manager</option>
                <option>Anya Admin</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-gray-400">Approver Sequence</label>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="size-4" checked={sequential} onChange={(e) => setSequential(e.target.checked)} />
                <span className="text-xs text-gray-400">If ticked, requests go in sequence (1→2→3). If one rejects, process stops. If unticked, all approvers get notified simultaneously.</span>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-gray-400">Minimum Approval Percentage</label>
              <div className="flex items-center gap-2">
                <input type="number" className="w-24 rounded-md border bg-transparent px-3 py-2" defaultValue={100} />
                <span>%</span>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-gray-400">Multi-approver sequence</label>
              <DndContext collisionDetection={closestCenter} onDragEnd={({ active, over }) => {
                if (!over || active.id === over.id) return
                const oldIndex = approvers.findIndex((a) => a.id === active.id)
                const newIndex = approvers.findIndex((a) => a.id === over.id)
                setApprovers(arrayMove(approvers, oldIndex, newIndex))
              }}>
                <SortableContext items={approvers.map((a) => a.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-2">
                    {approvers.map((a) => (
                      <SortableItem key={a.id} id={a.id} name={a.name} />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>
          </div>
        </section>

        <section className="rounded-xl border p-4">
          <h3 className="mb-3 font-medium">Dynamic Dropdown Selection</h3>
          <p className="text-sm text-gray-400">
            Manager assignment is initially set during user creation but admin can modify.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <select className="rounded-md border bg-transparent px-3 py-2">
              <option>Alice Employee</option>
            </select>
            <select className="rounded-md border bg-transparent px-3 py-2">
              <option>Mike Manager</option>
            </select>
            <button className="col-span-2 rounded-md border px-3 py-2 hover:bg-muted">Save</button>
          </div>
        </section>
      </div>
    </div>
  )
}
