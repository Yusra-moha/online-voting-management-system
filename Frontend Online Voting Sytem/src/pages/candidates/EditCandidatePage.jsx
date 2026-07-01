import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import CandidateForm from './CandidateForm'

export default function EditCandidatePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [elections, setElections] = useState([])
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    Promise.all([candidatesApi.getById(id), electionsApi.getAll(), candidatesApi.getAll()])
      .then(([record, electionResult, candidateResult]) => {
        if (record.message) throw new Error(record.message)
        setData(record)
        setElections(asArray(electionResult))
        setCandidates(asArray(candidateResult))
      })
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (form) => {
    try {
      setBusy(true)
      toast.success(ensureApiSuccess(await candidatesApi.update({ ...form, candidateID: Number(id) })))
      navigate('/app/candidates')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading candidate and validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Update record" title="Edit candidate" description={`Modify candidate record #${id} with complete validation.`} />
      {data
        ? <CandidateForm initialData={data} elections={elections} existingCandidates={candidates} currentCandidateId={id} onSubmit={submit} busy={busy} submitLabel="Update candidate" />
        : <p className="text-red-600">Candidate not found.</p>}
    </div>
  )
}
