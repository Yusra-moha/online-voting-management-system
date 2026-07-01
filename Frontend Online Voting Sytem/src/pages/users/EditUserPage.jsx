import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'
import { usersApi } from '../../api/usersApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray, ensureApiSuccess } from '../../utils/apiResponse'
import UserForm from './UserForm'

export default function EditUserPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    Promise.all([usersApi.getById(id), usersApi.getAll()])
      .then(([record, allUsers]) => {
        if (record.message) throw new Error(record.message)
        setData(record)
        setUsers(asArray(allUsers))
      })
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (form) => {
    try {
      setBusy(true)
      const result = await usersApi.update({ ...form, userID: Number(id) })
      toast.success(ensureApiSuccess(result))
      navigate('/app/users')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading text="Loading user and validation records..." />

  return (
    <div>
      <PageHeader eyebrow="Update record" title="Edit user" description={`Modify user record #${id} with duplicate and field validation.`} />
      {data
        ? <UserForm initialData={data} existingUsers={users} currentUserId={id} onSubmit={submit} busy={busy} submitLabel="Update user" />
        : <p className="text-red-600">User not found.</p>}
    </div>
  )
}
