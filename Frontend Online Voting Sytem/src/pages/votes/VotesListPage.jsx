import { Search, Vote } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import { usersApi } from '../../api/usersApi'
import { votesApi } from '../../api/votesApi'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import { asArray } from '../../utils/apiResponse'
import { formatDateTime } from '../../utils/format'

export default function VotesListPage() {
  const [data, setData] = useState({ votes: [], users: [], candidates: [], elections: [] })
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      setLoading(true)
      const [votes, users, candidates, elections] = await Promise.all([
        votesApi.getAll(), usersApi.getAll(), candidatesApi.getAll(), electionsApi.getAll(),
      ])
      setData({ votes: asArray(votes), users: asArray(users), candidates: asArray(candidates), elections: asArray(elections) })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const userRecord = (id) => data.users.find((item) => String(item.userID) === String(id))
  const candidateRecord = (id) => data.candidates.find((item) => String(item.candidateID) === String(id))
  const electionRecord = (id) => data.elections.find((item) => String(item.electionID) === String(id))
  const userName = (id) => userRecord(id)?.fullName || `User #${id}`
  const candidateName = (id) => candidateRecord(id)?.fullName || `Candidate #${id}`
  const electionName = (id) => electionRecord(id)?.electionName || `Election #${id}`
  const normalizedQuery = query.trim().toLowerCase()
  const rows = normalizedQuery
    ? data.votes.filter((vote) => [String(vote.voteID), userName(vote.userID), userRecord(vote.userID)?.email || '', candidateName(vote.candidateID), candidateRecord(vote.candidateID)?.partyName || '', electionName(vote.electionID)].some((value) => value.toLowerCase().includes(normalizedQuery)))
    : data.votes

  return (
    <div>
      <PageHeader eyebrow="Vote records" title="Submitted votes" description="View and filter submitted vote records. Voting records are read-only and cannot be edited or deleted." />
      <div className="soft-card overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-xl"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input className="input-base pl-11" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter user, candidate, election or vote ID..." /></div>
          <p className="text-xs font-bold text-slate-400">{rows.length} records</p>
        </div>
        {loading ? <Loading /> : rows.length === 0 ? <EmptyState title="No votes found" description="No submitted voting records match the current filter." /> : (
          <div className="table-wrap"><table className="data-table"><thead><tr><th>Vote ID</th><th>Voter Name</th><th>Voter Email</th><th>Election Name</th><th>Candidate Name</th><th>Party Name</th><th>Vote Date</th></tr></thead><tbody>{rows.map((vote) => <tr key={vote.voteID}><td><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Vote size={18} /></div><span className="font-black text-slate-800">#{vote.voteID}</span></div></td><td className="font-semibold">{userName(vote.userID)}</td><td>{userRecord(vote.userID)?.email || 'Not available'}</td><td className="max-w-xs"><p className="truncate text-sm">{electionName(vote.electionID)}</p></td><td><p className="font-black text-slate-800">{candidateName(vote.candidateID)}</p></td><td>{candidateRecord(vote.candidateID)?.partyName || 'Not available'}</td><td className="whitespace-nowrap text-sm">{formatDateTime(vote.voteDate)}</td></tr>)}</tbody></table></div>
        )}
      </div>
    </div>
  )
}
