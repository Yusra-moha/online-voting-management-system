import { Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import FormField from '../../components/FormField'
import {
  firstValidationMessage,
  normalizeForCompare,
  normalizeSpaces,
  validateEmail,
  validatePassword,
} from '../../utils/validation'

const empty = { fullName: '', email: '', passwordHash: '', role: 'Voter' }
const fullNamePattern = /^[A-Za-z\s]+$/

function validateFullName(value) {
  if (!String(value).trim()) return 'Full name is required.'
  if (!fullNamePattern.test(value)) return 'Full name can only contain letters and spaces.'
  return ''
}

export default function UserForm({
  initialData,
  existingUsers = [],
  currentUserId = null,
  onSubmit,
  busy,
  submitLabel,
}) {
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) setForm({ ...empty, ...initialData })
  }, [initialData])

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key !== 'fullName') setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    const fullNameError = validateFullName(form.fullName)
    const emailError = validateEmail(form.email)
    const passwordError = validatePassword(form.passwordHash)

    if (fullNameError) next.fullName = fullNameError
    if (emailError) next.email = emailError
    if (passwordError) next.passwordHash = passwordError
    if (!['Admin', 'Voter'].includes(form.role)) next.role = 'Select either Admin or Voter.'

    const duplicateEmail = existingUsers.some((item) => {
      const itemId = Number(item.userID ?? item.UserID)
      const itemEmail = item.email ?? item.Email
      return itemId !== Number(currentUserId) && normalizeForCompare(itemEmail) === normalizeForCompare(form.email)
    })
    if (!next.email && duplicateEmail) next.email = 'This email already exists. Enter a different email address.'

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit({
      ...form,
      fullName: normalizeSpaces(form.fullName),
      email: String(form.email).trim().toLowerCase(),
    })
  }

  return (
    <form onSubmit={submit} noValidate className="soft-card max-w-3xl rounded-3xl p-6 sm:p-8">
      <div className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
        <strong>Validation:</strong> every field is required, full names accept letters only, email must be valid and duplicate emails are blocked.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Full name" required error={errors.fullName}>
          <input
            className={`input-base ${errors.fullName ? 'input-error' : ''}`}
            value={form.fullName}
            onChange={(event) => set('fullName', event.target.value)}
            placeholder="e.g. Ahmed Ali"
            maxLength={100}
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
          />
        </FormField>
        <FormField label="Email address" required error={errors.email}>
          <input
            className={`input-base ${errors.email ? 'input-error' : ''}`}
            type="email"
            value={form.email}
            onChange={(event) => set('email', event.target.value)}
            onBlur={() => set('email', String(form.email).trim().toLowerCase())}
            placeholder="name@example.com"
            maxLength={100}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
        </FormField>
        <FormField label="Password" required error={errors.passwordHash} hint="Minimum 4 characters. The current API stores this value in PasswordHash.">
          <input
            className={`input-base ${errors.passwordHash ? 'input-error' : ''}`}
            type="password"
            value={form.passwordHash}
            onChange={(event) => set('passwordHash', event.target.value)}
            placeholder="Minimum 4 characters"
            minLength={4}
            maxLength={100}
            autoComplete="new-password"
            aria-invalid={Boolean(errors.passwordHash)}
          />
        </FormField>
        <FormField label="User role" required error={errors.role}>
          <select
            className={`input-base ${errors.role ? 'input-error' : ''}`}
            value={form.role}
            onChange={(event) => set('role', event.target.value)}
            aria-invalid={Boolean(errors.role)}
          >
            <option value="Voter">Voter</option>
            <option value="Admin">Admin</option>
          </select>
        </FormField>
      </div>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" className="btn-secondary" onClick={() => navigate('/app/users')}><X size={17} /> Cancel</button>
        <button disabled={busy} className="btn-primary"><Save size={17} />{busy ? 'Saving...' : submitLabel}</button>
      </div>
    </form>
  )
}
