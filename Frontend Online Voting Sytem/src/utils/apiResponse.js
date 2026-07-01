const failureWords = [
  'required', 'invalid', "doesn't exist", 'does not exist', 'already', 'no records',
  'error', 'failed', 'conflict', 'constraint', 'reference', 'duplicate',
]

export function ensureApiSuccess(data, fallback = 'Operation completed successfully') {
  if (!data) return fallback
  if (Array.isArray(data)) return data

  const message = data.message || fallback
  const lowered = String(message).toLowerCase()
  if (failureWords.some((word) => lowered.includes(word))) {
    throw new Error(toFriendlyMessage(message))
  }
  return message
}

export function toFriendlyMessage(message = '') {
  const lowered = String(message).toLowerCase()
  if (lowered.includes('reference constraint') || lowered.includes('foreign key')) {
    return 'This record cannot be deleted because related records are linked to it.'
  }
  if (lowered.includes('duplicate') || lowered.includes('unique')) {
    return 'This record already exists. Enter different information.'
  }
  return message || 'Operation failed'
}

export function asArray(data) {
  return Array.isArray(data) ? data : []
}
