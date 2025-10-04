import { useState } from 'react'

export function DatePicker({ value, onChange }: { value?: string; onChange: (v: string) => void }) {
  const [val, setVal] = useState(value ?? new Date().toISOString().slice(0, 10))
  return (
    <input
      type="date"
      className="w-full rounded-md border bg-transparent px-3 py-2"
      value={val}
      onChange={(e) => {
        setVal(e.target.value)
        onChange(e.target.value)
      }}
    />
  )
}
