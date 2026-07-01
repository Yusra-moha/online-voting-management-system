import { CalendarDays, Edit3, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { electionsApi } from '../../api/electionsApi'
import ConfirmModal from '../../components/ConfirmModal'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import StatCard from '../../components/StatCard'
import { useAuth } from '../../context/auth-context'
import { asArray, ensureApiSuccess, toFriendlyMessage } from '../../utils/apiResponse'
import { electionStatus, formatDate } from '../../utils/format'

export default function ElectionsListPage() {
  const { isAdmin } = useAuth()
  const [items, setItems] = useState([])
  const [allItems, setAllItems] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      const records = asArray(await electionsApi.getAll())
      setItems(records)
      setAllItems(records)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const search = async (event) => {
    event.preventDefault()
    if (!query.trim()) return load()
    try {
      setLoading(true)
      const result = await electionsApi.search(query.trim())
      if (!Array.isArray(result)) {
        setItems([])
        toast.error(result.message || 'No records found')
      } else setItems(result)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const remove = async () => {
    try {
      setBusy(true)
      const result = await electionsApi.remove(deleting.electionID)
      toast.success(ensureApiSuccess(result))
      setDeleting(null)
      load()
    } catch (error) {
      toast.error(toFriendlyMessage(error.message))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow={isAdmin ? 'CRUD management' : 'Election directory'}
        title="Elections"
        description={isAdmin ? 'Create election schedules, review status, search by name and maintain election records.' : 'Review election schedules and search available elections.'}
        action={isAdmin ? <Link className="btn-primary" to="/app/elections/add"><Plus size={18} /> Add election</Link> : null}
      />
      <section className="mb-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total elections" value={allItems.length} icon={CalendarDays} />
        <StatCard label="Active elections" value={allItems.filter(item => electionStatus(item.startDate, item.endDate) === 'Active').length} icon={CalendarDays} accent="from-emerald-500 to-green-700" />
        <StatCard label="Upcoming elections" value={allItems.filter(item => electionStatus(item.startDate, item.endDate) === 'Upcoming').length} icon={CalendarDays} accent="from-amber-400 to-amber-600" />
        <StatCard label="Closed elections" value={allItems.filter(item => electionStatus(item.startDate, item.endDate) === 'Closed').length} icon={CalendarDays} accent="from-slate-500 to-slate-700" />
      </section>
      <div className="soft-card overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={search} className="flex w-full max-w-xl gap-2">
            <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input className="input-base pl-11" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search election by name..." /></div>
            <button className="btn-secondary">Search</button>
          </form>
          <p className="text-xs font-bold text-slate-400">{items.length} records</p>
        </div>
        {loading ? <Loading /> : items.length === 0 ? <EmptyState /> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Election Name</th><th>Start Date</th><th>End Date</th><th>Status</th>{isAdmin && <th className="text-right">Actions</th>}</tr></thead>
              <tbody>
                {items.map((election) => {
                  const status = electionStatus(election.startDate, election.endDate)
                  return (
                    <tr key={election.electionID}>
                      <td><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-50 text-blue-700"><CalendarDays size={19} /></div><p className="font-black text-slate-800">{election.electionName}</p></div></td>
                      <td className="text-sm font-semibold">{formatDate(election.startDate)}</td>
                      <td className="text-sm font-semibold">{formatDate(election.endDate)}</td>
                      <td><StatusBadge status={status} /></td>
                      {isAdmin && <td><div className="flex justify-end gap-2"><Link to={`/app/elections/edit/${election.electionID}`} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-blue-50 hover:text-blue-800"><Edit3 size={17} /></Link><button onClick={() => setDeleting(election)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 size={17} /></button></div></td>}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {isAdmin && <ConfirmModal open={Boolean(deleting)} title="Delete election?" description={`${deleting?.electionName || 'This election'} can only be deleted when no candidates or votes are connected to it.`} busy={busy} onCancel={() => setDeleting(null)} onConfirm={remove} />}
    </div>
  )
}
