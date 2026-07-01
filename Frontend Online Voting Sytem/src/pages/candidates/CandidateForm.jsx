import { Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import FormField from '../../components/FormField'
import {
  firstValidationMessage,
  normalizeForCompare,
  normalizeSpaces,
  sanitizePersonName,
  validatePersonName,
  validatePositiveInteger,
  validateTextName,
} from '../../utils/validation'

const empty = { fullName: '', partyName: '', electionID: '' }

export default function CandidateForm({
  initialData,
  elections,
  existingCandidates = [],
  currentCandidateId = null,
  onSubmit,
  busy,
  submitLabel,
}) {
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) setForm({ ...empty, ...initialData, electionID: String(initialData.electionID || '') })
  }, [initialData])

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    const fullNameError = validatePersonName(form.fullName, 'Candidate full name')
    const partyError = validateTextName(form.partyName, 'Party name', { min: 2, max: 100 })
    const electionError = validatePositiveInteger(form.electionID, 'Election')

    if (fullNameError) next.fullName = fullNameError
    if (partyError) next.partyName = partyError
    if (electionError) next.electionID = electionError

    if (!next.electionID && !elections.some((item) => Number(item.electionID) === Number(form.electionID))) {
      next.electionID = 'The selected election does not exist.'
    }

    const duplicate = existingCandidates.some((item) => {
      const itemId = Number(item.candidateID ?? item.CandidateID)
      const itemName = item.fullName ?? item.FullName
      return itemId !== Number(currentCandidateId) && normalizeForCompare(itemName) === normalizeForCompare(form.fullName)
    })
    if (!next.fullName && duplicate) next.fullName = 'A candidate with this full name already exists.'

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit({
      fullName: normalizeSpaces(form.fullName),
      partyName: normalizeSpaces(form.partyName),
      electionID: Number(form.electionID),
    })
  }

  return (
    <form onSubmit={submit} noValidate className="soft-card max-w-3xl rounded-3xl p-6 sm:p-8">
      <div className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
        <strong>Validation:</strong> names cannot be empty, candidate names reject numbers, duplicate candidates are blocked and the election must be valid.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Candidate name" required error={errors.fullName}>
          <input
            className={`input-base ${errors.fullName ? 'input-error' : ''}`}
            value={form.fullName}
            onChange={(event) => set('fullName', sanitizePersonName(event.target.value))}
            onBlur={() => set('fullName', normalizeSpaces(form.fullName))}
            placeholder="Candidate full name"
            maxLength={100}
            aria-invalid={Boolean(errors.fullName)}
          />
        </FormField>
        <FormField label="Party name" required error={errors.partyName}>
          <input
            className={`input-base ${errors.partyName ? 'input-error' : ''}`}
            value={form.partyName}
            onChange={(event) => set('partyName', event.target.value)}
            onBlur={() => set('partyName', normalizeSpaces(form.partyName))}
            placeholder="e.g. Innovation Party"
            maxLength={100}
            aria-invalid={Boolean(errors.partyName)}
          />
        </FormField>
        <div className="sm:col-span-2">
          <FormField label="Assigned election" required error={errors.electionID}>
            <select className={`input-base ${errors.electionID ? 'input-error' : ''}`} value={form.electionID} onChange={(event) => set('electionID', event.target.value)} aria-invalid={Boolean(errors.electionID)}>
              <option value="">Choose an election</option>
              {elections.map((election) => <option key={election.electionID} value={election.electionID}>{election.electionName}</option>)}
            </select>
          </FormField>
        </div>
      </div>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" className="btn-secondary" onClick={() => navigate('/app/candidates')}><X size={17} /> Cancel</button>
        <button disabled={busy} className="btn-primary"><Save size={17} />{busy ? 'Saving...' : submitLabel}</button>
      </div>
    </form>
  )
}
