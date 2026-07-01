import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'
import { electionsApi } from '../../api/electionsApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import ElectionForm from './ElectionForm'

export default function EditElectionPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [elections, setElections] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    Promise.all([electionsApi.getById(id), electionsApi.getAll()])
      .then(([record, allElections]) => {
        if (record.message) throw new Error(record.message)
        setData(record)
        setElections(asArray(allElections))
      })
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (form) => {
    try {
      setBusy(true)
      toast.success(ensureApiSuccess(await electionsApi.update({ ...form, electionID: Number(id) })))
      navigate('/app/elections')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading election and validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Update record" title="Edit election" description={`Modify election record #${id} with date and duplicate validation.`} />
      {data
        ? <ElectionForm initialData={data} existingElections={elections} currentElectionId={id} onSubmit={submit} busy={busy} submitLabel="Update election" />
        : <p className="text-red-600">Election not found.</p>}
    </div>
  )
}
