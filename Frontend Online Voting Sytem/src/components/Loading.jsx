export default function Loading({ text = 'Loading data...' }) {
  return <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-slate-400"><div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" /><p className="text-sm font-semibold">{text}</p></div>
}
