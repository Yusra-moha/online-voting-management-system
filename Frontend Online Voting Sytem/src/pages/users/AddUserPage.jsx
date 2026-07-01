import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { usersApi } from '../../api/usersApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import UserForm from './UserForm'

export default function AddUserPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    usersApi.getAll()
      .then((result) => setUsers(asArray(result)))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [])

  const submit = async (form) => {
    try {
      setBusy(true)
      const result = await usersApi.create(form)
      toast.success(ensureApiSuccess(result))
      navigate('/app/users')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Insert record" title="Add a new user" description="Create an Admin or Voter account with complete client-side and API validation." />
      <UserForm existingUsers={users} onSubmit={submit} busy={busy} submitLabel="Create user" />
    </div>
  )
}
