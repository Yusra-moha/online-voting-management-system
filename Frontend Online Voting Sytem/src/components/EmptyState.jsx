import { Inbox } from 'lucide-react'
export default function EmptyState({ title = 'No records found', description = 'Try changing your search or add a new record.' }) {
  return <div className="grid min-h-52 place-items-center p-8 text-center"><div><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400"><Inbox /></div><h3 className="mt-4 font-black text-slate-800">{title}</h3><p className="mt-1 text-sm text-slate-400">{description}</p></div></div>
}
