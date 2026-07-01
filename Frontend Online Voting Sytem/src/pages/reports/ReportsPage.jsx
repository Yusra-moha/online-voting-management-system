import { BarChart3, CalendarDays, Download, Filter, Printer, UserRoundCheck, Users, Vote } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import { usersApi } from '../../api/usersApi'
import { votesApi } from '../../api/votesApi'
import Loading from '../../components/Loading'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { asArray } from '../../utils/apiResponse'
import { formatDateTime } from '../../utils/format'

export default function ReportsPage() {
  const [data, setData] = useState({ votes: [], users: [], candidates: [], elections: [] })
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ electionID: '', candidateID: '', userID: '', search: '' })

  useEffect(() => {
    Promise.all([votesApi.getAll(), usersApi.getAll(), candidatesApi.getAll(), electionsApi.getAll()])
      .then(([votes, users, candidates, elections]) => setData({
        votes: asArray(votes),
        users: asArray(users),
        candidates: asArray(candidates),
        elections: asArray(elections),
      }))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false))
  }, [])

  const userRecord = (id) => data.users.find((item) => String(item.userID) === String(id))
  const candidateRecord = (id) => data.candidates.find((item) => String(item.candidateID) === String(id))
  const electionRecord = (id) => data.elections.find((item) => String(item.electionID) === String(id))
  const userName = (id) => userRecord(id)?.fullName || `User #${id}`
  const candidateName = (id) => candidateRecord(id)?.fullName || `Candidate #${id}`
  const electionName = (id) => electionRecord(id)?.electionName || `Election #${id}`

  const rows = data.votes.filter((vote) => (
    (!filters.electionID || String(vote.electionID) === filters.electionID)
    && (!filters.candidateID || String(vote.candidateID) === filters.candidateID)
    && (!filters.userID || String(vote.userID) === filters.userID)
    && (!filters.search || [userName(vote.userID), candidateName(vote.candidateID), electionName(vote.electionID)]
      .some((value) => value.toLowerCase().includes(filters.search.toLowerCase())))
  ))

  const candidateResults = data.candidates
    .filter((candidate) => !filters.electionID || String(candidate.electionID) === filters.electionID)
    .map((candidate) => ({ candidate, count: rows.filter((vote) => String(vote.candidateID) === String(candidate.candidateID)).length }))
    .sort((a, b) => b.count - a.count)

  const electionResults = data.elections
    .map((election) => ({ election, count: rows.filter((vote) => String(vote.electionID) === String(election.electionID)).length }))
    .filter(({ election }) => !filters.electionID || String(election.electionID) === filters.electionID)
    .sort((a, b) => b.count - a.count)

  const candidateMax = Math.max(1, ...candidateResults.map((item) => item.count))
  const electionMax = Math.max(1, ...electionResults.map((item) => item.count))

  const exportCsv = () => {
    const header = ['Vote ID', 'Voter Name', 'Voter Email', 'Candidate', 'Party', 'Election', 'Vote Date']
    const body = rows.map((vote) => [
      vote.voteID,
      userName(vote.userID),
      userRecord(vote.userID)?.email || '',
      candidateName(vote.candidateID),
      candidateRecord(vote.candidateID)?.partyName || '',
      electionName(vote.electionID),
      vote.voteDate,
    ])
    const csv = [header, ...body].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'online-voting-report.csv'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  if (loading) return <Loading text="Generating reports..." />

  return (
    <div className="mx-auto max-w-[1440px] pb-4">
      <PageHeader
        eyebrow="Reports"
        title="Election Reports & Analytics"
        description="Review real voting totals, compare election results and filter detailed vote records."
        action={<div className="no-print flex gap-2"><button onClick={() => window.print()} className="btn-secondary"><Printer size={17} /> Print</button><button onClick={exportCsv} className="btn-primary"><Download size={17} /> Export CSV</button></div>}
      />

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={data.users.length} icon={Users} />
        <StatCard label="Total elections" value={data.elections.length} icon={CalendarDays} />
        <StatCard label="Total candidates" value={data.candidates.length} icon={UserRoundCheck} />
        <StatCard label="Total votes" value={data.votes.length} icon={Vote} accent="from-emerald-500 to-green-700" />
      </section>

      <section className="soft-card no-print mt-8 rounded-3xl p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700"><Filter size={19} /></div><div><h3 className="text-lg font-black text-slate-900">Report Filters</h3><p className="mt-1 text-sm text-slate-500">Narrow every chart and table using the controls below.</p></div></div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <label><span className="mb-2 block text-sm font-bold text-slate-700">Election</span><select className="input-base" value={filters.electionID} onChange={(event) => setFilters({ ...filters, electionID: event.target.value, candidateID: '' })}><option value="">All elections</option>{data.elections.map((item) => <option key={item.electionID} value={item.electionID}>{item.electionName}</option>)}</select></label>
          <label><span className="mb-2 block text-sm font-bold text-slate-700">Candidate</span><select className="input-base" value={filters.candidateID} onChange={(event) => setFilters({ ...filters, candidateID: event.target.value })}><option value="">All candidates</option>{data.candidates.filter((item) => !filters.electionID || String(item.electionID) === filters.electionID).map((item) => <option key={item.candidateID} value={item.candidateID}>{item.fullName}</option>)}</select></label>
          <label><span className="mb-2 block text-sm font-bold text-slate-700">User</span><select className="input-base" value={filters.userID} onChange={(event) => setFilters({ ...filters, userID: event.target.value })}><option value="">All users</option>{data.users.map((item) => <option key={item.userID} value={item.userID}>{item.fullName}</option>)}</select></label>
          <label><span className="mb-2 block text-sm font-bold text-slate-700">Search</span><input className="input-base" placeholder="Search report..." value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} /></label>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_.85fr]">
        <VotesByCandidateChart items={candidateResults.map(({ candidate, count }) => ({ label: candidate.fullName, detail: candidate.partyName, count }))} max={candidateMax} />
        <VotesByElectionChart items={electionResults.map(({ election, count }) => ({ label: election.electionName, count }))} max={electionMax} />
      </section>

      <article className="soft-card print-card mt-8 overflow-hidden rounded-3xl">
        <div className="border-b border-slate-100 px-6 py-6 sm:px-8"><h3 className="text-xl font-black text-slate-900">Detailed Vote Report</h3><p className="mt-2 text-sm text-slate-500">{rows.length} matching vote records</p></div>
        <div className="table-wrap"><table className="data-table"><thead><tr><th>Vote ID</th><th>Voter</th><th>Email</th><th>Candidate</th><th>Party</th><th>Election</th><th>Date</th></tr></thead><tbody>{rows.map((vote) => <tr key={vote.voteID}><td>#{vote.voteID}</td><td className="font-semibold">{userName(vote.userID)}</td><td>{userRecord(vote.userID)?.email || 'Not available'}</td><td>{candidateName(vote.candidateID)}</td><td>{candidateRecord(vote.candidateID)?.partyName || 'Not available'}</td><td>{electionName(vote.electionID)}</td><td className="whitespace-nowrap">{formatDateTime(vote.voteDate)}</td></tr>)}</tbody></table></div>
      </article>
      <footer className="mt-8 border-t border-slate-200 py-6 text-center text-xs font-semibold text-slate-400">Online Voting System · Reports generated from current API records</footer>
    </div>
  )
}

function VotesByCandidateChart({ items, max }) {
  return (
    <article className="soft-card print-card rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-blue-700"><BarChart3 size={22} /></div><div><h3 className="text-xl font-black text-slate-900">Votes by Candidate</h3><p className="mt-1 text-sm text-slate-500">Candidate vote totals from current records</p></div></div>
      {items.length > 0 ? (
        <div className="mt-8 overflow-x-auto pb-2">
          <div className="flex h-80 min-w-max items-end gap-5 border-b border-l border-slate-200 px-5 pt-6">
            {items.map((item) => <div key={item.label} className="flex h-full w-24 flex-col items-center justify-end gap-2"><span className="text-base font-black text-blue-800">{item.count}</span><div className="w-14 rounded-t-lg bg-blue-600 shadow-sm transition hover:bg-blue-700" style={{ height: `${Math.max(6, (item.count / max) * 76)}%` }} /><div className="mb-3 w-24 text-center"><p className="truncate text-sm font-bold text-slate-700" title={item.label}>{item.label}</p><p className="truncate text-xs text-slate-400" title={item.detail}>{item.detail}</p></div></div>)}
          </div>
        </div>
      ) : <div className="mt-8 grid h-64 place-items-center rounded-lg bg-slate-50 text-sm text-slate-500">No candidate votes match the current filters.</div>}
    </article>
  )
}

function VotesByElectionChart({ items, max }) {
  return (
    <article className="soft-card print-card rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-blue-700"><CalendarDays size={22} /></div><div><h3 className="text-xl font-black text-slate-900">Votes by Election</h3><p className="mt-1 text-sm text-slate-500">Election-level vote summary</p></div></div>
      <div className="mt-8 space-y-7">
        {items.map((item) => <div key={item.label}><div className="mb-3 flex items-center justify-between gap-4"><p className="text-sm font-black text-slate-800">{item.label}</p><span className="rounded-lg bg-blue-50 px-3 py-1 text-sm font-black text-blue-800">{item.count} votes</span></div><div className="h-8 overflow-hidden rounded-lg bg-slate-100"><div className="flex h-full items-center rounded-lg bg-blue-600 px-3 text-sm font-bold text-white" style={{ width: `${Math.max(4, (item.count / max) * 100)}%` }}>{item.count > 0 ? item.count : ''}</div></div></div>)}
        {items.length === 0 && <div className="grid h-64 place-items-center rounded-lg bg-slate-50 text-sm text-slate-500">No election votes match the current filters.</div>}
      </div>
    </article>
  )
}
