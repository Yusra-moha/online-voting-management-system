export default function StatCard({ label, value, icon: Icon, hint, accent = 'from-blue-600 to-blue-800' }) {
  return (
    <article className="soft-card rounded-3xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">{value}</p>
          {hint && <p className="mt-2 text-xs text-slate-400">{hint}</p>}
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`}><Icon size={22} /></div>
      </div>
    </article>
  )
}
