import { BarChart3, CalendarDays, Info, LayoutDashboard, LogOut, PlusCircle, UserRoundCheck, Users, Vote, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import Logo from './Logo'

const adminMenu = [
  ['/app/dashboard', 'Dashboard', LayoutDashboard],
  ['/app/users', 'Users', Users],
  ['/app/elections', 'Elections', CalendarDays],
  ['/app/candidates', 'Candidates', UserRoundCheck],
  ['/app/votes', 'Votes', Vote],
  ['/app/reports', 'Reports', BarChart3],
  ['/app/about', 'About', Info],
]

const voterMenu = [
  ['/app/voter-dashboard', 'Dashboard', LayoutDashboard],
  ['/app/elections', 'Elections', CalendarDays],
  ['/app/candidates', 'Candidates', UserRoundCheck],
  ['/app/votes/add', 'Vote', PlusCircle],
]

export default function Sidebar({ open, onClose }) {
  const { logout, user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const menuItems = isAdmin ? adminMenu : voterMenu

  const signOut = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <>
      {open && <button className="fixed inset-0 z-30 bg-slate-950/35 lg:hidden" onClick={onClose} aria-label="Close menu" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-blue-800 bg-blue-700 px-4 py-5 text-white shadow-sm transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-2">
          <Logo light />
          <button onClick={onClose} className="rounded-xl p-2 text-white hover:bg-white hover:text-blue-700 lg:hidden"><X size={20} /></button>
        </div>

        <div className="mt-7 rounded-2xl border border-white/25 bg-blue-800 p-4 text-white shadow-lg shadow-blue-950/15">
          <p className="text-[10px] font-black uppercase tracking-[.18em] text-blue-100">Authenticated account</p>
          <p className="mt-2 truncate text-sm font-black">{user?.fullName}</p>
          <p className="mt-1 truncate text-xs text-blue-100">{user?.email}</p>
          <p className="mt-2 inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">{user?.role}</p>
        </div>

        <nav className="mt-6 flex-1 space-y-1.5">
          {menuItems.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? 'bg-white text-blue-700 shadow-lg shadow-blue-950/15' : 'text-white hover:bg-white hover:text-blue-700'}`}>
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>

        <button onClick={signOut} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-blue-700"><LogOut size={19} /> Logout</button>
      </aside>
    </>
  )
}
