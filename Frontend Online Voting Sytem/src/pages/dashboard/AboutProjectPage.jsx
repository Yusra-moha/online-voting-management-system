import { AtSign, Braces, CalendarCheck2, Code2, Database, Fingerprint, Layers3, Link2, Rocket, Server, ShieldCheck, Vote } from 'lucide-react'

const stack = [
  [Braces, 'React JS', 'Reusable Front-End'],
  [Layers3, 'Tailwind CSS', 'Responsive Styling'],
  [Server, 'ASP.NET Core', 'Web API Layer'],
  [Code2, 'ADO.NET', 'Data Access Layer'],
  [Database, 'SQL Server', 'Relational Database'],
]

const strengths = [
  [ShieldCheck, 'Validated Input', 'Required fields, email checks, name rules, numeric checks and duplicate feedback.'],
  [CalendarCheck2, 'Live Records', 'Users, elections, candidates and votes are loaded through real API requests.'],
  [Fingerprint, 'Vote Integrity', 'The database prevents one user from submitting two votes in the same election.'],
]

export default function AboutProjectPage() {
  return (
    <div className="mx-auto max-w-[1280px] pb-6">
      <section className="py-5 text-center sm:py-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-black text-blue-800"><ShieldCheck size={15} /> Project Specification v2.0</span>
        <h2 className="mt-5 text-2xl font-black tracking-tight text-slate-950">Building Trust in Every Vote</h2>
        <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-500">A secure web-based academic system for managing users, elections, candidates, votes and filtered reports through a connected full-stack architecture.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.55fr_.75fr]">
        <article className="soft-card relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-50" />
          <div className="relative">
            <div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-700 text-white"><Vote /></div><h3 className="text-xl font-black text-slate-950">Online Voting System</h3></div>
            <p className="mt-7 max-w-3xl text-sm leading-7 text-slate-600">The Online Voting System solves the main tasks of digital election management: maintaining voter records, scheduling elections, registering candidates, receiving votes and presenting reports. Every front-end operation communicates with the ASP.NET Core Web API and SQL Server database.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {strengths.map(([Icon, title, text]) => <div key={title} className="rounded-2xl border border-blue-100 bg-blue-50 p-5"><Icon className="text-blue-700" size={22} /><h4 className="mt-4 font-black text-slate-900">{title}</h4><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}
            </div>
          </div>
        </article>

        <aside className="soft-card flex flex-col items-center justify-center rounded-[2rem] p-7 text-center">
          <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-gradient-to-br from-blue-700 to-blue-950 text-3xl font-black text-white shadow-xl">OV</div>
          <h3 className="mt-5 text-lg font-black text-slate-950">Online Voting Project</h3>
          <p className="mt-1 font-bold text-blue-800">Full-Stack Academic System</p>
          <p className="mt-4 text-sm leading-6 text-slate-500">Designed for a professional classroom demonstration and project defense.</p>
          <div className="mt-5 flex gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-800"><Link2 size={19} /></span><span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-800"><AtSign size={19} /></span></div>
        </aside>
      </section>

      <section className="soft-card mt-6 rounded-[2rem] p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h3 className="text-lg font-black text-slate-950">Technological Excellence</h3><p className="mt-1 text-sm text-slate-500">Built on a clear, reliable and easy-to-explain architecture.</p></div><span className="text-xs font-black uppercase tracking-[.16em] text-slate-400">Enterprise Stack</span></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stack.map(([Icon, title, text]) => <div key={title} className="rounded-2xl border border-blue-100 bg-white p-5 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={22} /></div><h4 className="mt-4 font-black text-slate-900">{title}</h4><p className="mt-1 text-sm text-slate-500">{text}</p></div>)}
        </div>
      </section>

      <section className="soft-card mt-6 rounded-[2rem] p-7 sm:p-9">
        <div className="flex items-center gap-3"><Rocket className="text-blue-600" /><h3 className="text-lg font-black text-slate-950">Project Workflow</h3></div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[['Phase 1', 'Database Design', 'Four related tables with primary and foreign keys.'], ['Phase 2', 'API Development', 'ADO.NET CRUD endpoints tested through Swagger.'], ['Phase 3', 'React Interface', 'Pages, forms, search, validation and API integration.']].map(([phase, title, text], index) => <div key={phase} className="rounded-2xl border-l-4 border-blue-700 bg-blue-50 p-5"><p className="text-xs font-black uppercase tracking-[.14em] text-blue-700">{phase}</p><h4 className="mt-2 font-black text-slate-900">{title}</h4><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p><span className="mt-4 inline-grid h-7 w-7 place-items-center rounded-full bg-blue-700 text-xs font-black text-white">{index + 1}</span></div>)}
        </div>
      </section>
    </div>
  )
}
