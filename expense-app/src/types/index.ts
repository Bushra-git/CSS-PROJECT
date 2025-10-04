export type UserRole = 'EMPLOYEE' | 'MANAGER' | 'ADMIN'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  managerId?: string | null
  currency: string
}

export type ExpenseCategory = 'Food' | 'Travel' | 'Accommodation' | 'Office' | 'Other'

export type ExpenseStatus = 'Draft' | 'Submitted' | 'Waiting Approval' | 'Approved' | 'Rejected'

export interface Expense {
  id: string
  employeeId: string
  employeeName: string
  description: string
  date: string
  category: ExpenseCategory
  amount: number
  currency: string
  paidBy: string
  remarks?: string
  receiptUrl?: string
  status: ExpenseStatus
  history: Array<{
    at: string
    byUserId: string
    byName: string
    status: 'Approved' | 'Rejected' | 'Commented' | 'Submitted'
    comment?: string
  }>
}

export interface ApprovalRule {
  id: string
  category: ExpenseCategory | 'Any'
  approverUserIds: string[]
  sequential: boolean
  minApprovalPercentage?: number
}
