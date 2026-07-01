import { Bell, LogOut, Menu, Search, Settings } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth-context'

const titleMap = {
  dashboard: 'Dashboard',
  'voter-dashboard': 'Dashboard',
  users: 'Users Management',
  elections: 'Election Management',
  candidates: 'Candidate Management',
  votes: 'Vote Records',
  reports: 'Reports & Analytics',
  about: 'About Project',
  add: 'Add New Record',
  edit: 'Update Record',
}

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef(null)
  const segment = location.pathname.split('/').filter(Boolean).at(-1) || 'dashboard'
  const initials = user?.fullName?.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'U'

  const handleLogout = () => {
    setIsProfileOpen(false)
    logout()
    navigate('/login', { replace: true })
  }

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  return (
    <header className="sticky top-0 z-20 flex min-h-20 items-center justify-between border-b border-blue-100 bg-white/90 px-5 backdrop-blur-xl lg:px-8">
      <div className="flex items-center gap-4">
        <button onClick={onMenu} className="rounded-xl border border-blue-100 bg-white p-2.5 text-blue-800 lg:hidden"><Menu size={20} /></button>
        <div>
          <p className="text-[11px] font-black uppercase tracking-[.15em] text-blue-600">Online Voting System</p>
          <h1 className="text-xl font-black tracking-tight text-slate-950">{titleMap[segment] || 'Workspace'}</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden w-72 items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 text-slate-400 xl:flex"><Search size={17} /><span className="text-xs">Search project workspace...</span></div>
        <button className="rounded-full p-2.5 text-slate-600 hover:bg-blue-50"><Bell size={19} /></button>
        <button className="rounded-full p-2.5 text-slate-600 hover:bg-blue-50"><Settings size={19} /></button>
        <button
          type="button"
          onClick={handleLogout}
          className="hidden items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2.5 text-xs font-black text-red-600 transition hover:bg-red-100 md:inline-flex"
        >
          <LogOut size={16} /> Logout
        </button>
        <div ref={profileRef} className="relative ml-1">
          <button
            type="button"
            onClick={() => setIsProfileOpen((open) => !open)}
            className="flex items-center gap-3"
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
          >
            <span className="hidden text-right sm:block"><span className="block text-sm font-black text-slate-900">{user?.fullName}</span><span className="block text-xs text-slate-400">{user?.email}</span></span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-blue-200 bg-blue-100 text-xs font-black text-blue-900">{initials}</span>
          </button>

          {isProfileOpen && (
            <div role="menu" className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-blue-100 bg-white p-4 text-left shadow-xl shadow-blue-950/10">
              <div className="space-y-3">
                <div><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Full Name</p><p className="mt-0.5 text-sm font-bold text-slate-900">{user?.fullName}</p></div>
                <div><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Email</p><p className="mt-0.5 break-all text-sm text-slate-700">{user?.email}</p></div>
                <div><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Role</p><p className="mt-0.5 text-sm text-slate-700">{user?.role}</p></div>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-red-100 bg-red-50 px-4 py-2.5 text-xs font-black text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
