import { CheckCircle2, ShieldCheck, Vote } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import { usersApi } from '../../api/usersApi'
import { votesApi } from '../../api/votesApi'
import FormField from '../../components/FormField'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import { useAuth } from '../../context/auth-context'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import { electionStatus, formatDate } from '../../utils/format'
import { firstValidationMessage, validatePositiveInteger } from '../../utils/validation'

export default function AddVotePage() {
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()
  const [data, setData] = useState({ users: [], elections: [], candidates: [], votes: [] })
  const [form, setForm] = useState({ userID: user?.userID ? String(user.userID) : '', electionID: '', candidateID: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const request = isAdmin
      ? Promise.all([usersApi.getAll(), electionsApi.getAll(), candidatesApi.getAll(), votesApi.getAll()])
          .then(([users, elections, candidates, votes]) => ({ users: asArray(users), elections: asArray(elections), candidates: asArray(candidates), votes: asArray(votes) }))
      : Promise.all([electionsApi.getAll(), candidatesApi.getAll(), votesApi.getAll()])
          .then(([elections, candidates, votes]) => ({
            users: [user],
            elections: asArray(elections),
            candidates: asArray(candidates),
            votes: asArray(votes),
          }))

    request
      .then(setData)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [isAdmin, user])

  const candidates = useMemo(
    () => data.candidates.filter((candidate) => String(candidate.electionID) === String(form.electionID)),
    [data.candidates, form.electionID],
  )

  const selectedUser = isAdmin ? data.users.find((item) => String(item.userID) === String(form.userID)) : user
  const selectedElection = data.elections.find((item) => String(item.electionID) === String(form.electionID))
  const selectedCandidate = data.candidates.find((item) => String(item.candidateID) === String(form.candidateID))

  const electionAvailabilityError = (election) => {
    if (!election) return ''
    const status = electionStatus(election.startDate, election.endDate)
    if (status === 'Upcoming') return 'This election has not started yet.'
    if (status === 'Closed') return 'This election is closed. Voting is no longer available.'
    return ''
  }

  const set = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value, ...(key === 'electionID' ? { candidateID: '' } : {}) }))
    const election = key === 'electionID'
      ? data.elections.find((item) => String(item.electionID) === String(value))
      : null
    setErrors((previous) => ({
      ...previous,
      [key]: key === 'electionID' ? electionAvailabilityError(election) : '',
      ...(key === 'electionID' ? { candidateID: '' } : {}),
    }))
  }

  const validate = () => {
    const next = {}
    const effectiveUserID = isAdmin ? form.userID : user?.userID
    const userError = validatePositiveInteger(effectiveUserID, 'User')
    const electionError = validatePositiveInteger(form.electionID, 'Election')
    const candidateError = validatePositiveInteger(form.candidateID, 'Candidate')

    if (user?.role !== 'Voter') next.userID = 'Only Voters can cast votes.'
    else if (userError) next.userID = userError
    if (electionError) next.electionID = electionError
    if (candidateError) next.candidateID = candidateError

    if (isAdmin && !next.userID && !data.users.some((item) => Number(item.userID) === Number(effectiveUserID))) {
      next.userID = 'The selected user does not exist.'
    }

    if (!next.electionID) {
      const election = data.elections.find((item) => Number(item.electionID) === Number(form.electionID))
      if (!election) next.electionID = 'The selected election does not exist.'
      else {
        const availabilityError = electionAvailabilityError(election)
        if (availabilityError) next.electionID = availabilityError
      }
    }

    if (!next.candidateID) {
      const candidate = data.candidates.find((item) => Number(item.candidateID) === Number(form.candidateID))
      if (!candidate) next.candidateID = 'The selected candidate does not exist.'
      else if (Number(candidate.electionID) !== Number(form.electionID)) next.candidateID = 'The selected candidate does not belong to this election.'
    }

    const duplicateVote = data.votes.some(
      (voteItem) => Number(voteItem.userID) === Number(effectiveUserID) && Number(voteItem.electionID) === Number(form.electionID),
    )
    if (!next.userID && !next.electionID && duplicateVote) {
      next.electionID = isAdmin
        ? 'This user has already voted in the selected election.'
        : 'You have already voted in this election.'
    }

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    try {
      setBusy(true)
      const result = await votesApi.create({
        userID: Number(isAdmin ? form.userID : user.userID),
        candidateID: Number(form.candidateID),
        electionID: Number(form.electionID),
        voteDate: new Date().toISOString(),
      })
      toast.success(ensureApiSuccess(result))
      navigate(isAdmin ? '/app/votes' : '/app/voter-dashboard')
    } catch (error) {
      const message = String(error.message || '')
      toast.error(message.toLowerCase().includes('already') || message.toLowerCase().includes('duplicate')
        ? 'You have already voted in this election.'
        : message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Preparing and validating ballot..." />

  return (
    <div>
      <PageHeader eyebrow="Insert record" title="Cast a secure vote" description="Select an election and candidate. Every value is validated before it reaches the API." />
      <div className="grid gap-6 xl:grid-cols-[1fr_.55fr]">
        <form onSubmit={submit} noValidate className="soft-card rounded-3xl p-6 sm:p-8">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
            <strong>Voting validation:</strong> all selections are required, the candidate must belong to the selected election and duplicate votes are blocked.
          </div>

          <div className="mt-6 grid gap-6">
            {isAdmin ? (
              <FormField label="User account" required error={errors.userID}>
                <select className={`input-base ${errors.userID ? 'input-error' : ''}`} value={form.userID} onChange={(event) => set('userID', event.target.value)} aria-invalid={Boolean(errors.userID)}>
                  <option value="">Choose a user</option>
                  {data.users.map((item) => <option key={item.userID} value={item.userID}>{item.fullName} — {item.email}</option>)}
                </select>
              </FormField>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Authenticated voter</p>
                <p className="mt-1 font-black text-slate-800">{user?.fullName}</p>
                <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
              </div>
            )}

            <FormField label="Election" required error={errors.electionID}>
              <select className={`input-base ${errors.electionID ? 'input-error' : ''}`} value={form.electionID} onChange={(event) => set('electionID', event.target.value)} aria-invalid={Boolean(errors.electionID)}>
                <option value="">Choose an election</option>
                {data.elections.map((election) => <option key={election.electionID} value={election.electionID}>{election.electionName}</option>)}
              </select>
            </FormField>

            <FormField label="Candidate" required error={errors.candidateID} hint={form.electionID && candidates.length === 0 ? 'No candidates are assigned to this election.' : 'Candidates are filtered by the selected election.'}>
              <div className="grid gap-3 sm:grid-cols-2">
                {candidates.map((candidate) => (
                  <label key={candidate.candidateID} className={`cursor-pointer rounded-2xl border p-4 transition ${String(form.candidateID) === String(candidate.candidateID) ? 'border-blue-400 bg-blue-50 ring-4 ring-blue-100' : 'border-slate-200 hover:border-blue-200'}`}>
                    <input className="sr-only" type="radio" name="candidate" value={candidate.candidateID} checked={String(form.candidateID) === String(candidate.candidateID)} onChange={(event) => set('candidateID', event.target.value)} />
                    <div className="flex items-start justify-between gap-3"><div><p className="font-black text-slate-800">{candidate.fullName}</p><p className="mt-1 text-xs font-semibold text-blue-600">{candidate.partyName}</p></div>{String(form.candidateID) === String(candidate.candidateID) && <CheckCircle2 className="text-blue-700" size={20} />}</div>
                  </label>
                ))}
              </div>
            </FormField>
          </div>

          <button disabled={busy || candidates.length === 0} className="btn-primary mt-8 w-full py-4"><Vote size={19} />{busy ? 'Validating and submitting...' : 'Submit final vote'}</button>
        </form>

        <aside className="soft-card h-fit rounded-3xl p-6">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><ShieldCheck /></div>
          <h3 className="mt-5 text-xl font-black text-slate-900">Ballot summary</h3>
          <div className="mt-5 space-y-4">
            <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">User</p><p className="mt-1 font-black text-slate-800">{selectedUser?.fullName || 'Not selected'}</p></div>
            {selectedElection ? <><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Election</p><p className="mt-1 font-black text-slate-800">{selectedElection.electionName}</p></div><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Schedule</p><p className="mt-1 text-sm font-semibold">{formatDate(selectedElection.startDate)} — {formatDate(selectedElection.endDate)}</p></div><StatusBadge status={electionStatus(selectedElection.startDate, selectedElection.endDate)} /></div></> : null}
            <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Candidate</p><p className="mt-1 font-black text-slate-800">{selectedCandidate?.fullName || 'Not selected'}</p></div>
          </div>
        </aside>
      </div>
    </div>
  )
}
