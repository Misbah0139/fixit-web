export const timeSlots = Array.from({ length: 18 }, (_, i) => {
  const minutes = 9 * 60 + i * 30
  const hour = Math.floor(minutes / 60)
  const min = minutes % 60
  const hour12 = hour % 12 || 12
  return `${String(hour12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
})

export const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export const addDays = (date, n) => {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export const getWeek = (start) => Array.from({ length: 7 }, (_, i) => addDays(start, i))
