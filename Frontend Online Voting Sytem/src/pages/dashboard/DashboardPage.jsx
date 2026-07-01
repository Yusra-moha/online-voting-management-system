import { ArrowUpRight, CalendarDays, Clock3, PlusCircle, UserRoundCheck, Users, Vote } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { candidatesApi } from '../../api/candidatesApi'
import { electionsApi } from '../../api/electionsApi'
import { usersApi } from '../../api/usersApi'
import { votesApi } from '../../api/votesApi'
import Loading from '../../components/Loading'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { useAuth } from '../../context/auth-context'
import { asArray } from '../../utils/apiResponse'
import { electionStatus, formatDate } from '../../utils/format'

export default function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const [data, setData] = useState({ users: [], elections: [], candidates: [], votes: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const request = isAdmin
      ? Promise.all([usersApi.getAll(), electionsApi.getAll(), candidatesApi.getAll(), votesApi.getAll()])
          .then(([users, elections, candidates, votes]) => ({ users: asArray(users), elections: asArray(elections), candidates: asArray(candidates), votes: asArray(votes) }))
      : Promise.all([electionsApi.getAll(), candidatesApi.getAll()])
          .then(([elections, candidates]) => ({ users: [], elections: asArray(elections), candidates: asArray(candidates), votes: [] }))

    request
      .then(setData)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [isAdmin])

  const active = data.elections.filter((election) => electionStatus(election.startDate, election.endDate) === 'Active').length
  const recentElections = useMemo(
    () => [...data.elections].sort((a, b) => new Date(b.startDate) - new Date(a.startDate)).slice(0, 6),
    [data.elections],
  )
  const votingActivity = useMemo(() => {
    const totals = new Map()
    data.votes.forEach((vote) => {
      const date = new Date(vote.voteDate)
      if (Number.isNaN(date.getTime())) return
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
      const current = totals.get(key) || { date, count: 0 }
      current.count += 1
      totals.set(key, current)
    })
    return [...totals.values()].sort((a, b) => a.date - b.date).slice(-8)
  }, [data.votes])
  const activityMax = Math.max(1, ...votingActivity.map((item) => item.count))
  const electionById = (id) => data.elections.find((item) => String(item.electionID) === String(id))?.electionName || `Election #${id}`

  if (loading) return <Loading text="Preparing dashboard..." />

  return (
    <div>
      <section className={isAdmin ? 'rounded-3xl border border-blue-100 bg-white p-7 shadow-sm sm:p-9' : 'relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 p-7 text-white sm:p-9'}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`text-xs font-black uppercase tracking-[.18em] ${isAdmin ? 'text-blue-700' : 'text-blue-300'}`}>Frontend Online Voting System</p>
            <h2 className={`mt-3 text-3xl font-black sm:text-5xl ${isAdmin ? 'text-slate-950' : 'text-white'}`}>{isAdmin ? 'Welcome, Admin!' : `Welcome, ${user?.fullName}!`}</h2>
            <p className={`mt-3 text-sm font-bold ${isAdmin ? 'text-blue-700' : 'text-blue-200'}`}>{user?.fullName} · {user?.role}</p>
            <p className={`mt-3 max-w-2xl text-sm leading-6 ${isAdmin ? 'text-slate-500' : 'text-slate-300'}`}>
              {isAdmin ? 'Manage election records and review real voting activity from one professional workspace.' : 'Review available elections and candidates, then submit your vote from your secure voter workspace.'}
            </p>
          </div>
          <Link to={isAdmin ? '/app/reports' : '/app/votes/add'} className={isAdmin ? 'btn-primary px-5 py-3' : 'inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-black text-slate-950 transition hover:bg-blue-50'}>
            {isAdmin ? 'View reports' : 'Cast your vote'} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {error && <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}

      {isAdmin ? (
        <>
          <section className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Users" value={data.users.length} hint="Registered accounts" icon={Users} />
            <StatCard label="Total Elections" value={data.elections.length} hint="Election records" icon={CalendarDays} />
            <StatCard label="Total Candidates" value={data.candidates.length} hint="Registered candidates" icon={UserRoundCheck} />
            <StatCard label="Total Votes" value={data.votes.length} hint="Submitted votes" icon={Vote} />
          </section>

          <section className="soft-card mt-6 rounded-3xl p-6">
            <div className="flex items-center gap-2"><PlusCircle className="text-blue-700" size={20} /><h3 className="text-lg font-black text-slate-900">Quick Actions</h3></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Link to="/app/users/add" className="btn-secondary py-3"><Users size={17} /> Add User</Link>
              <Link to="/app/elections/add" className="btn-secondary py-3"><CalendarDays size={17} /> Create Election</Link>
              <Link to="/app/candidates/add" className="btn-secondary py-3"><UserRoundCheck size={17} /> Add Candidate</Link>
              <Link to="/app/reports" className="btn-primary py-3"><ArrowUpRight size={17} /> View Reports</Link>
            </div>
          </section>

          <section className="soft-card mt-6 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4"><div><h3 className="text-lg font-black text-slate-900">Voting Activity</h3><p className="mt-1 text-sm text-slate-500">Votes grouped by submission date</p></div><Vote className="text-blue-700" size={22} /></div>
            {votingActivity.length > 0 ? (
              <div className="mt-8 flex h-72 items-end gap-3 border-b border-l border-slate-200 px-4 pt-5 sm:gap-6">
                {votingActivity.map((item) => (
                  <div key={item.date.toISOString()} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-xs font-black text-blue-800">{item.count}</span>
                    <div className="w-full max-w-16 rounded-t-lg bg-blue-600 transition hover:bg-blue-700" style={{ height: `${Math.max(8, (item.count / activityMax) * 88)}%` }} />
                    <span className="mb-2 whitespace-nowrap text-[10px] font-bold text-slate-500 sm:text-xs">{new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' }).format(item.date)}</span>
                  </div>
                ))}
              </div>
            ) : <div className="mt-8 grid h-56 place-items-center rounded-lg bg-slate-50 text-sm text-slate-400">No voting activity available.</div>}
          </section>

          <section className="soft-card mt-6 overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5"><div><h3 className="text-lg font-black text-slate-900">Recent Elections</h3><p className="mt-1 text-sm text-slate-500">Latest election schedules from the API</p></div><Clock3 className="text-blue-700" size={21} /></div>
            <div className="table-wrap"><table className="data-table"><thead><tr><th>Election Name</th><th>Start Date</th><th>End Date</th><th>Status</th></tr></thead><tbody>{recentElections.map((election) => <tr key={election.electionID}><td className="font-black text-slate-800">{election.electionName}</td><td>{formatDate(election.startDate)}</td><td>{formatDate(election.endDate)}</td><td><StatusBadge status={electionStatus(election.startDate, election.endDate)} /></td></tr>)}</tbody></table></div>
            {recentElections.length === 0 && <div className="p-10 text-center text-sm text-slate-400">No elections available.</div>}
          </section>

          <DashboardFooter />
        </>
      ) : (
        <>
          <section className="mt-6 grid gap-5 sm:grid-cols-2">
            <StatCard label="Available elections" value={data.elections.length} hint={`${active} currently active`} icon={CalendarDays} />
            <StatCard label="Registered candidates" value={data.candidates.length} hint="Browse before submitting your vote" icon={UserRoundCheck} />
          </section>
          <section className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
            <article className="soft-card overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5"><div><h3 className="font-black text-slate-900">Candidate directory</h3><p className="mt-1 text-xs text-slate-400">Candidates available in the system</p></div><UserRoundCheck className="text-blue-700" size={20} /></div>
              <div className="divide-y divide-slate-100">{data.candidates.slice(0, 6).map((candidate) => <div key={candidate.candidateID} className="flex items-center gap-4 px-6 py-4"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700"><UserRoundCheck size={18} /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-black text-slate-800">{candidate.fullName}</p><p className="truncate text-xs text-slate-400">{candidate.partyName} · {electionById(candidate.electionID)}</p></div></div>)}</div>
            </article>
            <article className="soft-card rounded-3xl p-6"><div className="flex items-center justify-between"><div><h3 className="font-black text-slate-900">Election timeline</h3><p className="mt-1 text-xs text-slate-400">Current schedule status</p></div><Clock3 className="text-blue-600" size={20} /></div><div className="mt-5 space-y-4">{data.elections.slice(0, 4).map((election) => <div key={election.electionID} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"><div className="flex items-start justify-between gap-3"><p className="text-sm font-black text-slate-800">{election.electionName}</p><StatusBadge status={electionStatus(election.startDate, election.endDate)} /></div><p className="mt-3 text-xs font-semibold text-slate-400">{formatDate(election.startDate)} · {formatDate(election.endDate)}</p></div>)}</div></article>
          </section>
        </>
      )}
    </div>
  )
}

function DashboardFooter() {
  return <footer className="mt-8 border-t border-slate-200 py-6 text-center text-xs font-semibold text-slate-400">Online Voting System · Administrative reporting workspace</footer>
}
