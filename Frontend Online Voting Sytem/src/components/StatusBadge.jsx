export default function StatusBadge({ status }) {
  const styles = {
    Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Upcoming: 'bg-amber-50 text-amber-800 ring-amber-200',
    Closed: 'bg-slate-100 text-slate-600 ring-slate-200',
    Admin: 'bg-blue-100 text-blue-800 ring-blue-200',
    Voter: 'bg-blue-50 text-blue-800 ring-blue-200',
  }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${styles[status] || 'bg-slate-100 text-slate-600 ring-slate-200'}`}>{status}</span>
}
