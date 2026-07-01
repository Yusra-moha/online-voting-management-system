export default function FormField({ label, error, required, children, hint }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700">{label}{required && <span className="ml-1 text-red-500">*</span>}</span>
      {children}
      {error ? <span className="mt-1.5 block text-xs font-semibold text-red-500">{error}</span> : hint ? <span className="mt-1.5 block text-xs text-slate-400">{hint}</span> : null}
    </label>
  )
}
