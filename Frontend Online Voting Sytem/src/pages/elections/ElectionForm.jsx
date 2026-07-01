import { Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import FormField from '../../components/FormField'
import { dateInputValue } from '../../utils/format'
import {
  firstValidationMessage,
  normalizeForCompare,
  normalizeSpaces,
  validateDateRange,
  validateTextName,
} from '../../utils/validation'

const empty = { electionName: '', startDate: '', endDate: '' }

export default function ElectionForm({
  initialData,
  existingElections = [],
  currentElectionId = null,
  onSubmit,
  busy,
  submitLabel,
}) {
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const isCreating = currentElectionId === null

  useEffect(() => {
    if (initialData) {
      setForm({
        electionName: initialData.electionName || '',
        startDate: dateInputValue(initialData.startDate),
        endDate: dateInputValue(initialData.endDate),
      })
    }
  }, [initialData])

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (key !== 'startDate' && key !== 'endDate') return { ...prev, [key]: '' }
      if (!prev.startDate && !prev.endDate) return prev

      const dateErrors = validateDateRange(
        key === 'startDate' ? value : form.startDate,
        key === 'endDate' ? value : form.endDate,
        { preventPast: isCreating },
      )
      return {
        ...prev,
        startDate: prev.startDate ? dateErrors.startDate || '' : prev.startDate,
        endDate: prev.endDate ? dateErrors.endDate || '' : prev.endDate,
      }
    })
  }

  const validateDateOnBlur = (key) => {
    const dateErrors = validateDateRange(form.startDate, form.endDate, { preventPast: isCreating })
    setErrors((prev) => ({ ...prev, [key]: dateErrors[key] || '' }))
  }

  const validate = () => {
    const next = validateDateRange(form.startDate, form.endDate, { preventPast: isCreating })
    const nameError = validateTextName(form.electionName, 'Election name', { min: 3, max: 100 })
    if (nameError) next.electionName = nameError

    const duplicate = existingElections.some((item) => {
      const itemId = Number(item.electionID ?? item.ElectionID)
      const itemName = item.electionName ?? item.ElectionName
      return itemId !== Number(currentElectionId) && normalizeForCompare(itemName) === normalizeForCompare(form.electionName)
    })
    if (!next.electionName && duplicate) next.electionName = 'An election with this name already exists.'

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, electionName: normalizeSpaces(form.electionName) })
  }

  return (
    <form onSubmit={submit} noValidate className="soft-card max-w-3xl rounded-3xl p-6 sm:p-8">
      <div className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
        <strong>Validation:</strong> all fields are required, duplicate election names are blocked and the end date cannot be before the start date.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField label="Election name" required error={errors.electionName}>
            <input
              className={`input-base ${errors.electionName ? 'input-error' : ''}`}
              value={form.electionName}
              onChange={(event) => set('electionName', event.target.value)}
              onBlur={() => set('electionName', normalizeSpaces(form.electionName))}
              placeholder="e.g. University President Election 2026"
              maxLength={100}
              aria-invalid={Boolean(errors.electionName)}
            />
          </FormField>
        </div>
        <FormField label="Start date" required error={errors.startDate}>
          <input className={`input-base ${errors.startDate ? 'input-error' : ''}`} type="date" value={form.startDate} onChange={(event) => set('startDate', event.target.value)} onBlur={() => validateDateOnBlur('startDate')} aria-invalid={Boolean(errors.startDate)} />
        </FormField>
        <FormField label="End date" required error={errors.endDate}>
          <input className={`input-base ${errors.endDate ? 'input-error' : ''}`} type="date" value={form.endDate} onChange={(event) => set('endDate', event.target.value)} onBlur={() => validateDateOnBlur('endDate')} aria-invalid={Boolean(errors.endDate)} />
        </FormField>
      </div>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" className="btn-secondary" onClick={() => navigate('/app/elections')}><X size={17} /> Cancel</button>
        <button disabled={busy} className="btn-primary"><Save size={17} />{busy ? 'Saving...' : submitLabel}</button>
      </div>
    </form>
  )
}
