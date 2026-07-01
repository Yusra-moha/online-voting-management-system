import { Database, Globe2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function PublicFooter() {
  return (
    <footer className="border-t border-blue-100 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-9 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <Logo />
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">© 2026 Online Voting System. React, Tailwind CSS, Axios, ASP.NET Core Web API, ADO.NET and SQL Server.</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-500">
          <Link className="hover:text-blue-800" to="/about">Project Information</Link>
          <Link className="hover:text-blue-800" to="/contact">Contact Support</Link>
          <Link className="hover:text-blue-800" to="/login">Secure Login</Link>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-blue-800"><Globe2 size={17} /></span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-blue-800"><Database size={17} /></span>
        </div>
      </div>
    </footer>
  )
}
