import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import CandidateForm from './CandidateForm'

export default function AddCandidatePage() {
  const [elections, setElections] = useState([])
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([electionsApi.getAll(), candidatesApi.getAll()])
      .then(([electionResult, candidateResult]) => {
        setElections(asArray(electionResult))
        setCandidates(asArray(candidateResult))
      })
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [])

  const submit = async (form) => {
    try {
      setBusy(true)
      toast.success(ensureApiSuccess(await candidatesApi.create(form)))
      navigate('/app/candidates')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading elections and validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Insert record" title="Add a candidate" description="Every candidate must have a valid name, party and election." />
      <CandidateForm elections={elections} existingCandidates={candidates} onSubmit={submit} busy={busy} submitLabel="Create candidate" />
    </div>
  )
}
