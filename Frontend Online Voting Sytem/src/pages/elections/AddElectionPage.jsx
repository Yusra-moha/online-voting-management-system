import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { electionsApi } from '../../api/electionsApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import ElectionForm from './ElectionForm'

export default function AddElectionPage() {
  const [elections, setElections] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    electionsApi.getAll()
      .then((result) => setElections(asArray(result)))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [])

  const submit = async (form) => {
    try {
      setBusy(true)
      toast.success(ensureApiSuccess(await electionsApi.create(form)))
      navigate('/app/elections')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Insert record" title="Create an election" description="Provide a unique election name and a valid date range." />
      <ElectionForm existingElections={elections} onSubmit={submit} busy={busy} submitLabel="Create election" />
    </div>
  )
}
