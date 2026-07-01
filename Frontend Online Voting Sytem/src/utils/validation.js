const PERSON_NAME_PATTERN = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function normalizeSpaces(value = '') {
  return String(value).replace(/\s+/g, ' ').trim()
}

export function normalizeForCompare(value = '') {
  return normalizeSpaces(value).toLocaleLowerCase()
}

export function sanitizePersonName(value = '') {
  return String(value)
    .replace(/[^\p{L}\p{M}' -]/gu, '')
    .replace(/\s{2,}/g, ' ')
}

export function validatePersonName(value, label = 'Full name') {
  const clean = normalizeSpaces(value)
  if (!clean) return `${label} is required.`
  if (clean.length < 3) return `${label} must contain at least 3 characters.`
  if (clean.length > 100) return `${label} cannot exceed 100 characters.`
  if (!PERSON_NAME_PATTERN.test(clean)) return `${label} can contain letters only; numbers are not allowed.`
  return ''
}

export function validateTextName(value, label, { min = 2, max = 100 } = {}) {
  const clean = normalizeSpaces(value)
  if (!clean) return `${label} is required.`
  if (clean.length < min) return `${label} must contain at least ${min} characters.`
  if (clean.length > max) return `${label} cannot exceed ${max} characters.`
  if (!/[\p{L}]/u.test(clean)) return `${label} must contain letters and cannot be numbers only.`
  return ''
}

export function validateEmail(value) {
  const clean = String(value || '').trim()
  if (!clean) return 'Email is required.'
  if (clean.length > 100) return 'Email cannot exceed 100 characters.'
  if (!EMAIL_PATTERN.test(clean)) return 'Enter a valid email address, for example name@example.com.'
  return ''
}

export function validatePassword(value) {
  const password = String(value || '')
  if (!password.trim()) return 'Password is required.'
  if (password.length < 4) return 'Password must contain at least 4 characters.'
  if (password.length > 100) return 'Password cannot exceed 100 characters.'
  if (/^\s|\s$/.test(password)) return 'Password cannot start or end with a space.'
  return ''
}

export function validatePositiveInteger(value, label) {
  if (value === '' || value === null || value === undefined) return `${label} is required.`
  const number = Number(value)
  if (!Number.isInteger(number) || number <= 0) return `${label} must be a valid positive number.`
  return ''
}

function localDateOnly(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function parseDateOnly(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null

  const [, year, month, day] = match.map(Number)
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null
}

export function validateDateRange(startDate, endDate, { preventPast = false } = {}) {
  const errors = {}
  if (!startDate) errors.startDate = 'Start date is required.'
  if (!endDate) errors.endDate = 'End date is required.'

  const start = startDate ? parseDateOnly(startDate) : null
  const end = endDate ? parseDateOnly(endDate) : null
  if (startDate && !start) errors.startDate = 'Start date is invalid.'
  if (endDate && !end) errors.endDate = 'End date is invalid.'

  if (preventPast) {
    const today = localDateOnly()
    if (start && start < today) errors.startDate = 'Start date cannot be in the past.'
    if (end && end < today) errors.endDate = 'End date cannot be in the past.'
  }

  if (start && end && !errors.endDate && end < start) {
    errors.endDate = 'End date cannot be earlier than the start date.'
  }

  return errors
}

export function firstValidationMessage(errors) {
  return Object.values(errors).find(Boolean) || 'Please correct the highlighted fields.'
}
