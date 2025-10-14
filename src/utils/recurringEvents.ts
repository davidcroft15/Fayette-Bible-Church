// Utility functions for calculating recurring event dates

export interface RecurringEvent {
  date: string
  is_recurring?: boolean
  recurrence_pattern?: string
  recurrence_day_of_week?: number
  recurrence_day_of_month?: number
  recurrence_end_date?: string
}

/**
 * Calculate the next occurrence date for a recurring event
 */
export function getNextOccurrence(event: RecurringEvent): Date {
  if (!event.is_recurring) {
    return new Date(event.date)
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0) // Reset time to start of day
  
  const baseDate = new Date(event.date)
  let nextDate = new Date(baseDate)

  // Check if there's an end date and if we've passed it
  if (event.recurrence_end_date) {
    const endDate = new Date(event.recurrence_end_date)
    if (today > endDate) {
      return endDate // Return end date if recurrence has ended
    }
  }

  switch (event.recurrence_pattern) {
    case 'daily':
      // Find the next day from today
      nextDate = new Date(today)
      if (nextDate < baseDate) {
        nextDate = new Date(baseDate)
      }
      break

    case 'weekly':
      // Find the next occurrence of the specified day of week
      const targetDayOfWeek = event.recurrence_day_of_week ?? 0
      const currentDayOfWeek = today.getDay()
      
      let daysUntilNext = targetDayOfWeek - currentDayOfWeek
      if (daysUntilNext <= 0) {
        daysUntilNext += 7 // Move to next week
      }
      
      nextDate = new Date(today)
      nextDate.setDate(today.getDate() + daysUntilNext)
      break

    case 'monthly':
      // Find the next occurrence of the specified day of month
      const targetDayOfMonth = event.recurrence_day_of_month ?? 1
      
      nextDate = new Date(today.getFullYear(), today.getMonth(), targetDayOfMonth)
      
      // If this month's date has passed, move to next month
      if (nextDate <= today) {
        nextDate = new Date(today.getFullYear(), today.getMonth() + 1, targetDayOfMonth)
      }
      
      // Handle months with fewer days (e.g., Feb 31 -> Feb 28/29)
      if (nextDate.getDate() !== targetDayOfMonth) {
        nextDate = new Date(nextDate.getFullYear(), nextDate.getMonth() + 1, 0) // Last day of month
      }
      break

    case 'yearly':
      // Find the next occurrence on the same month and day
      const baseMonth = baseDate.getMonth()
      const baseDay = baseDate.getDate()
      
      nextDate = new Date(today.getFullYear(), baseMonth, baseDay)
      
      // If this year's date has passed, move to next year
      if (nextDate <= today) {
        nextDate = new Date(today.getFullYear() + 1, baseMonth, baseDay)
      }
      break

    default:
      nextDate = new Date(event.date)
  }

  return nextDate
}

/**
 * Format a date for display
 */
export function formatEventDate(event: RecurringEvent): string {
  const date = getNextOccurrence(event)
  return date.toISOString().split('T')[0] // Return YYYY-MM-DD format
}

/**
 * Get a human-readable description of the recurrence pattern
 */
export function getRecurrenceDescription(event: RecurringEvent): string {
  if (!event.is_recurring) return ''

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  switch (event.recurrence_pattern) {
    case 'daily':
      return 'Repeats daily'
    case 'weekly':
      const dayName = dayNames[event.recurrence_day_of_week ?? 0]
      return `Repeats every ${dayName}`
    case 'monthly':
      const dayNum = event.recurrence_day_of_month ?? 1
      const suffix = dayNum === 1 ? 'st' : dayNum === 2 ? 'nd' : dayNum === 3 ? 'rd' : 'th'
      return `Repeats on the ${dayNum}${suffix} of each month`
    case 'yearly':
      return 'Repeats yearly'
    default:
      return ''
  }
}

