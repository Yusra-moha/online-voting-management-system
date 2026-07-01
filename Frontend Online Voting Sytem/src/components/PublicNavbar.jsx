import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/#security', 'Security'],
  ['/contact', 'Contact'],
]

export default function PublicNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-blue-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 lg:px-8">
        <Link to="/"><Logo /></Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([to, label]) => to.includes('#') ? (
            <a key={to} href={to} className="text-sm font-semibold text-slate-600 transition hover:text-blue-800">{label}</a>
          ) : (
            <NavLink key={to} to={to} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-blue-900 underline decoration-2 underline-offset-8' : 'text-slate-600 hover:text-blue-800'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link to="/login" className="ml-1 inline-flex items-center rounded-full bg-blue-800 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-900">Login</Link>
        </div>
        <button className="rounded-xl p-2 text-slate-700 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-blue-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map(([to, label]) => to.includes('#') ? <a key={to} href={to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 font-semibold text-slate-700 hover:bg-blue-50">{label}</a> : <Link key={to} to={to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 font-semibold text-slate-700 hover:bg-blue-50">{label}</Link>)}
            <Link to="/login" onClick={() => setOpen(false)} className="btn-primary mt-2">Login</Link>
          </div>
        </div>
      )}
    </header>
  )
}
