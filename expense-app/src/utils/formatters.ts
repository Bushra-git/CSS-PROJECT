export function formatDate(value: string | Date) {
  const d = typeof value === 'string' ? new Date(value) : value
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(d)
}

export function formatPercent(value: number) {
  return `${value}%`
}
