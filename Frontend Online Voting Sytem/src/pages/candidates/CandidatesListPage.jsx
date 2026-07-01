import { Edit3, Plus, Search, Trash2, UserRoundCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import ConfirmModal from '../../components/ConfirmModal'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { useAuth } from '../../context/auth-context'
import { asArray, ensureApiSuccess, toFriendlyMessage } from '../../utils/apiResponse'

export default function CandidatesListPage() {
  const { isAdmin } = useAuth()
  const [items, setItems] = useState([])
  const [allItems, setAllItems] = useState([])
  const [elections, setElections] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      const [candidates, electionItems] = await Promise.all([candidatesApi.getAll(), electionsApi.getAll()])
      const records = asArray(candidates)
      setItems(records)
      setAllItems(records)
      setElections(asArray(electionItems))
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
      const result = await candidatesApi.search(query.trim())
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
      toast.success(ensureApiSuccess(await candidatesApi.remove(deleting.candidateID)))
      setDeleting(null)
      load()
    } catch (error) {
      toast.error(toFriendlyMessage(error.message))
    } finally {
      setBusy(false)
    }
  }

  const electionName = (id) => elections.find((election) => String(election.electionID) === String(id))?.electionName || `Election #${id}`

  return (
    <div>
      <PageHeader
        eyebrow={isAdmin ? 'CRUD management' : 'Candidate directory'}
        title="Candidates"
        description={isAdmin ? 'Register candidates, assign parties and connect each candidate to an election.' : 'Review candidates and the elections they are assigned to.'}
        action={isAdmin ? <Link to="/app/candidates/add" className="btn-primary"><Plus size={18} /> Add candidate</Link> : null}
      />
      <section className="mb-6 max-w-sm"><StatCard label="Total candidates" value={allItems.length} icon={UserRoundCheck} /></section>
      <div className="soft-card overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={search} className="flex w-full max-w-xl gap-2"><div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input className="input-base pl-11" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search candidate by name..." /></div><button className="btn-secondary">Search</button></form>
          <p className="text-xs font-bold text-slate-400">{items.length} records</p>
        </div>
        {loading ? <Loading /> : items.length === 0 ? <EmptyState /> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Candidate ID</th><th>Candidate Name</th><th>Party Name</th><th>Election Name</th>{isAdmin && <th className="text-right">Actions</th>}</tr></thead>
              <tbody>
                {items.map((candidate) => (
                  <tr key={candidate.candidateID}>
                    <td>#{candidate.candidateID}</td>
                    <td><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-50 text-blue-700"><UserRoundCheck size={19} /></div><p className="font-black text-slate-800">{candidate.fullName}</p></div></td>
                    <td><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{candidate.partyName}</span></td>
                    <td className="max-w-xs"><p className="truncate text-sm font-semibold">{electionName(candidate.electionID)}</p></td>
                    {isAdmin && <td><div className="flex justify-end gap-2"><Link to={`/app/candidates/edit/${candidate.candidateID}`} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-blue-50 hover:text-blue-800"><Edit3 size={17} /></Link><button onClick={() => setDeleting(candidate)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 size={17} /></button></div></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {isAdmin && <ConfirmModal open={Boolean(deleting)} title="Delete candidate?" description={`${deleting?.fullName || 'This candidate'} cannot be deleted when vote records are connected to the candidate.`} busy={busy} onCancel={() => setDeleting(null)} onConfirm={remove} />}
    </div>
  )
}
