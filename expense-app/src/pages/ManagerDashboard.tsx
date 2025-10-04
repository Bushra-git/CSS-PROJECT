import ApprovalTable from '@/components/manager/ApprovalTable'

export default function ManagerDashboard() {
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Approvals to review</h2>
      </div>
      <ApprovalTable />
    </div>
  )
}
