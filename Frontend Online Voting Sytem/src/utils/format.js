export const formatDate = (value) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

export const formatDateTime = (value) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(new Date(value))
}

export const dateInputValue = (value) => {
  if (!value) return ''
  return new Date(value).toISOString().slice(0, 10)
}

export const electionStatus = (startDate, endDate) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const toLocalDateOnly = (value) => {
    const [year, month, day] = String(value).slice(0, 10).split('-').map(Number)
    return new Date(year, month - 1, day)
  }
  const start = toLocalDateOnly(startDate)
  const end = toLocalDateOnly(endDate)
  if (today < start) return 'Upcoming'
  if (today > end) return 'Closed'
  return 'Active'
}
