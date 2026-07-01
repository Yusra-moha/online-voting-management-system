import { Edit3, Plus, Search, ShieldCheck, Trash2, UserRound, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { usersApi } from '../../api/usersApi'
import ConfirmModal from '../../components/ConfirmModal'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import StatCard from '../../components/StatCard'
import { asArray, ensureApiSuccess, toFriendlyMessage } from '../../utils/apiResponse'

export default function UsersListPage() {
  const [users, setUsers] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = async () => { try { setLoading(true); const records=asArray(await usersApi.getAll()); setUsers(records); setAllUsers(records) } catch(e){ toast.error(e.message) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const search = async (e) => { e.preventDefault(); if (!query.trim()) return load(); try { setLoading(true); const result=await usersApi.search(query.trim()); if (!Array.isArray(result)) { setUsers([]); toast.error(result.message || 'No records found') } else setUsers(result) } catch(e){ toast.error(e.message) } finally { setLoading(false) } }
  const remove = async () => { try { setBusy(true); const result=await usersApi.remove(deleting.userID); toast.success(ensureApiSuccess(result)); setDeleting(null); load() } catch(e){ toast.error(toFriendlyMessage(e.message)) } finally { setBusy(false) } }

  return <div><PageHeader eyebrow="CRUD management" title="System users" description="Display, search, add, edit and delete Admin and Voter account records." action={<Link to="/app/users/add" className="btn-primary"><Plus size={18}/> Add user</Link>} />
    <section className="mb-6 grid gap-5 sm:grid-cols-3"><StatCard label="Total users" value={allUsers.length} icon={Users}/><StatCard label="Total admins" value={allUsers.filter(user=>user.role==='Admin').length} icon={ShieldCheck}/><StatCard label="Total voters" value={allUsers.filter(user=>user.role==='Voter').length} icon={UserRound}/></section>
    <div className="soft-card overflow-hidden rounded-3xl"><div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><form onSubmit={search} className="flex w-full max-w-xl gap-2"><div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} className="input-base pl-11" placeholder="Search user by full name..." /></div><button className="btn-secondary">Search</button></form><p className="text-xs font-bold text-slate-400">{users.length} records</p></div>
      {loading ? <Loading /> : users.length===0 ? <EmptyState /> : <div className="table-wrap"><table className="data-table"><thead><tr><th>User ID</th><th>Full Name</th><th>Email</th><th>Role</th><th className="text-right">Actions</th></tr></thead><tbody>{users.map(u=><tr key={u.userID}><td><span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold">#{u.userID}</span></td><td><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-100 font-black text-blue-800">{u.fullName?.charAt(0)}</div><p className="font-black text-slate-800">{u.fullName}</p></div></td><td>{u.email}</td><td><StatusBadge status={u.role}/></td><td><div className="flex justify-end gap-2"><Link to={`/app/users/edit/${u.userID}`} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800" title="Edit user"><Edit3 size={17}/></Link><button onClick={()=>setDeleting(u)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600" title="Delete user"><Trash2 size={17}/></button></div></td></tr>)}</tbody></table></div>}
    </div><ConfirmModal open={Boolean(deleting)} title="Delete user?" description={`${deleting?.fullName || 'This user'} will be permanently removed. Users connected to votes cannot be deleted.`} busy={busy} onCancel={()=>setDeleting(null)} onConfirm={remove}/></div>
}
