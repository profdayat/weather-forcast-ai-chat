// Date and Time Utility Functions

/**
 * Format a date to display day name
 * @param {string} dateString - ISO date string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted day name
 */
export function getDayName(dateString, locale = 'en-US') {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, { weekday: 'short' })
}

/**
 * Format a date to display full day name
 * @param {string} dateString - ISO date string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted full day name
 */
export function getFullDayName(dateString, locale = 'en-US') {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, { weekday: 'long' })
}

/**
 * Format a date to display date and month
 * @param {string} dateString - ISO date string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted date
 */
export function formatDate(dateString, locale = 'en-US') {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, { month: 'short', day: 'numeric' })
}

/**
 * Format a date to display full date
 * @param {string} dateString - ISO date string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted full date
 */
export function formatFullDate(dateString, locale = 'en-US') {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, { 
    weekday: 'long',
    year: 'numeric',
    month: 'long', 
    day: 'numeric' 
  })
}

/**
 * Format time from ISO string
 * @param {string} timeString - ISO datetime string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted time
 */
export function formatTime(timeString, locale = 'en-US') {
  const date = new Date(timeString)
  return date.toLocaleTimeString(locale, { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  })
}

/**
 * Format time in 24-hour format
 * @param {string} timeString - ISO datetime string
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted time
 */
export function formatTime24(timeString, locale = 'en-US') {
  const date = new Date(timeString)
  return date.toLocaleTimeString(locale, { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  })
}

/**
 * Get hour from ISO string
 * @param {string} timeString - ISO datetime string
 * @returns {string} Hour in format "HH:00"
 */
export function getHour(timeString) {
  const date = new Date(timeString)
  const hours = date.getHours()
  return `${hours.toString().padStart(2, '0')}:00`
}

/**
 * Check if date is today
 * @param {string} dateString - ISO date string
 * @returns {boolean}
 */
export function isToday(dateString) {
  const date = new Date(dateString)
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

/**
 * Check if date is tomorrow
 * @param {string} dateString - ISO date string
 * @returns {boolean}
 */
export function isTomorrow(dateString) {
  const date = new Date(dateString)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return date.toDateString() === tomorrow.toDateString()
}

/**
 * Get relative day label
 * @param {string} dateString - ISO date string
 * @returns {string} "Today", "Tomorrow", or day name
 */
export function getRelativeDay(dateString) {
  if (isToday(dateString)) return 'Today'
  if (isTomorrow(dateString)) return 'Tomorrow'
  return getDayName(dateString)
}

/**
 * Get current timestamp
 * @returns {string} Current ISO timestamp
 */
export function getCurrentTimestamp() {
  return new Date().toISOString()
}

/**
 * Format timestamp for chat messages
 * @param {string} timestamp - ISO timestamp
 * @returns {string} Formatted time
 */
export function formatChatTime(timestamp) {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  
  return formatDate(timestamp)
}

/**
 * Get greeting based on current time
 * @returns {string} Greeting message
 */
export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  if (hour < 21) return 'Good evening'
  return 'Good night'
}
