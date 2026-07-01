import { Mail, MapPin, MessageSquare, Send } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import FormField from '../../components/FormField'
import {
  firstValidationMessage,
  normalizeSpaces,
  sanitizePersonName,
  validateEmail,
  validatePersonName,
} from '../../utils/validation'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    const nameError = validatePersonName(form.name)
    const emailError = validateEmail(form.email)
    const message = normalizeSpaces(form.message)

    if (nameError) next.name = nameError
    if (emailError) next.email = emailError
    if (!message) next.message = 'Message is required.'
    else if (message.length < 10) next.message = 'Message must contain at least 10 characters.'
    else if (message.length > 500) next.message = 'Message cannot exceed 500 characters.'

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return
    toast.success('Message form validated successfully.')
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 px-5 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.18em] text-blue-300">Contact</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight">Let’s talk about the project.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">This page demonstrates a controlled React form, event handling, state management and complete client-side validation.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Project contact</h2>
          <p className="mt-3 text-slate-500">Use the form for project questions and presentation feedback.</p>
          <div className="mt-8 space-y-4">
            {[[Mail, 'Email', 'onlinevoting@example.com'], [MapPin, 'Location', 'Mogadishu, Somalia'], [MessageSquare, 'Project', 'React + ASP.NET Core']].map(([Icon, label, value]) => (
              <div key={label} className="soft-card flex items-center gap-4 rounded-2xl p-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-800"><Icon size={20} /></div>
                <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p><p className="font-bold text-slate-800">{value}</p></div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} noValidate className="soft-card rounded-[2rem] p-7 sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Full name" required error={errors.name}>
              <input
                className={`input-base ${errors.name ? 'input-error' : ''}`}
                value={form.name}
                onChange={(event) => set('name', sanitizePersonName(event.target.value))}
                onBlur={() => set('name', normalizeSpaces(form.name))}
                placeholder="Your name"
                maxLength={100}
                aria-invalid={Boolean(errors.name)}
              />
            </FormField>
            <FormField label="Email" required error={errors.email}>
              <input
                type="email"
                className={`input-base ${errors.email ? 'input-error' : ''}`}
                value={form.email}
                onChange={(event) => set('email', event.target.value)}
                onBlur={() => set('email', String(form.email).trim().toLowerCase())}
                placeholder="name@example.com"
                maxLength={100}
                aria-invalid={Boolean(errors.email)}
              />
            </FormField>
          </div>
          <div className="mt-5">
            <FormField label="Message" required error={errors.message} hint="10–500 characters.">
              <textarea
                rows="6"
                className={`input-base resize-none ${errors.message ? 'input-error' : ''}`}
                value={form.message}
                onChange={(event) => set('message', event.target.value)}
                placeholder="Write your message..."
                maxLength={500}
                aria-invalid={Boolean(errors.message)}
              />
            </FormField>
          </div>
          <button className="btn-primary mt-6"><Send size={18} /> Send message</button>
        </form>
      </section>
    </div>
  )
}
