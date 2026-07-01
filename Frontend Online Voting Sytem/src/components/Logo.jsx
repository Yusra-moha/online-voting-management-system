import { Vote } from 'lucide-react'

export default function Logo({ light = false, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`grid h-10 w-10 place-items-center rounded-xl border ${light ? 'border-white/25 bg-white/10 text-white' : 'border-blue-200 bg-blue-50 text-blue-800'}`}>
        <Vote size={22} strokeWidth={2.1} />
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className={`text-lg font-black tracking-tight ${light ? 'text-white' : 'text-blue-950'}`}>VotingSystem</p>
          <p className={`text-[10px] font-bold uppercase tracking-[.18em] ${light ? 'text-blue-200' : 'text-slate-400'}`}>Secure Democracy</p>
        </div>
      )}
    </div>
  )
}
