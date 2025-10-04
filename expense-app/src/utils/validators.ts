import { z } from 'zod'

export const expenseSchema = z.object({
  description: z.string().min(2),
  date: z.string(),
  category: z.string(),
  amount: z.number().positive(),
  currency: z.string().length(3),
  paidBy: z.string().min(1),
  remarks: z.string().optional(),
})

export type ExpenseFormValues = z.infer<typeof expenseSchema>
