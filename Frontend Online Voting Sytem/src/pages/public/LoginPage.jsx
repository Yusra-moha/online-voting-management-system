import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../../components/Logo'
import { useAuth } from '../../context/auth-context'
import { firstValidationMessage, validateEmail, validatePassword } from '../../utils/validation'

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  if (isAuthenticated) return <Navigate to="/app" replace />

  const validate = () => {
    const next = {}
    const emailError = validateEmail(form.email)
    const passwordError = validatePassword(form.password)

    if (emailError) next.email = emailError
    if (passwordError) next.password = passwordError

    setErrors(next)
    if (Object.keys(next).length > 0) toast.error(firstValidationMessage(next))
    return Object.keys(next).length === 0
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    try {
      setBusy(true)
      const signedInUser = await login(form.email, form.password, remember)
      toast.success(signedInUser.role === 'Admin' ? 'Welcome, Admin!' : `Welcome, ${signedInUser.fullName}!`)
      const defaultPath = signedInUser.role === 'Voter' ? '/app/voter-dashboard' : '/app/dashboard'
      navigate(location.state?.from?.pathname || defaultPath, { replace: true })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-blue-700 lg:grid-cols-[1.05fr_.95fr]">
      <section className="flex min-h-[340px] flex-col px-6 py-8 text-white sm:px-10 sm:py-10 lg:min-h-screen lg:px-14 lg:py-12 xl:px-20">
        <Link to="/" aria-label="Return to home"><Logo light /></Link>
        <div className="my-auto max-w-2xl py-12 lg:py-0">
          <div className="mb-7 grid h-14 w-14 place-items-center rounded-lg border border-white/25 bg-white/10"><ShieldCheck size={28} /></div>
          <p className="text-sm font-black uppercase text-blue-100">Online Voting System</p>
          <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Secure and Transparent Elections</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
            A reliable platform for managing users, elections, candidates, active-election voting, vote records and reports.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10 lg:px-12 xl:px-20">
        <div className="w-full max-w-[520px] rounded-lg border border-blue-100 bg-white p-6 shadow-xl shadow-blue-950/10 sm:p-10">
          <p className="text-sm font-black uppercase text-blue-700">Welcome Online Vote</p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">Welcome back</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">Enter your registered credentials to continue.</p>

          <form onSubmit={submit} noValidate className="mt-8">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">Email</span>
              <input
                type="email"
                className={`input-base h-14 border-blue-400 text-base ${errors.email ? 'input-error' : ''}`}
                value={form.email}
                onChange={(event) => {
                  setForm({ ...form, email: event.target.value })
                  setErrors((previous) => ({ ...previous, email: '' }))
                }}
                placeholder="Enter your email"
                maxLength={100}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>}
            </label>

            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-bold text-slate-800">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`input-base h-14 border-blue-400 pr-14 text-base ${errors.password ? 'input-error' : ''}`}
                  value={form.password}
                  onChange={(event) => {
                    setForm({ ...form, password: event.target.value })
                    setErrors((previous) => ({ ...previous, password: '' }))
                  }}
                  placeholder="Enter your password"
                  minLength={4}
                  maxLength={100}
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.password}</p>}
            </label>

            <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
              Remember me
            </label>

            <button disabled={busy} className="btn-primary mt-7 h-14 w-full text-base">
              {busy ? 'Checking credentials...' : 'Sign In'}
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
