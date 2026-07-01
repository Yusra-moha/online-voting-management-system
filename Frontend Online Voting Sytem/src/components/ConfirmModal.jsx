import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmModal({ open, title = 'Delete record?', description, busy, onCancel, onConfirm }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-600"><AlertTriangle /></div>
          <button onClick={onCancel} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <h3 className="mt-5 text-xl font-black text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{description || 'This action cannot be undone.'}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-secondary" disabled={busy}>Cancel</button>
          <button onClick={onConfirm} className="rounded-xl bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-700 disabled:opacity-50" disabled={busy}>{busy ? 'Deleting...' : 'Delete'}</button>
        </div>
      </div>
    </div>
  )
}
