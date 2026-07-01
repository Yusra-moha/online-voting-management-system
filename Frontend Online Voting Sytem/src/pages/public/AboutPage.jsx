import { Braces, Database, Layers3, Route, Server, ShieldCheck } from 'lucide-react'

const stack = [
  [Braces, 'React', 'Reusable components, props, state, events and conditional rendering.'],
  [Route, 'React Router', 'Public and protected page navigation with React Router.'],
  [Layers3, 'Tailwind CSS', 'Responsive, polished and consistent visual system.'],
  [Server, 'ASP.NET Core API', 'REST endpoints connecting the user interface to business logic.'],
  [Database, 'ADO.NET + SQL Server', 'Parameterized CRUD operations across four related tables.'],
  [ShieldCheck, 'Validation', 'Required inputs, email checks, duplicate feedback and safe vote selection.'],
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-b from-blue-50 to-white px-5 py-24 text-center"><p className="text-xs font-black uppercase tracking-[.18em] text-blue-700">Project information</p><h1 className="mx-auto mt-4 max-w-4xl text-5xl font-black tracking-tight text-slate-950">A complete full-stack online voting system.</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">This project demonstrates database design, ADO.NET, REST API development, React interface design, CRUD operations, search, reporting and validation.</p></section>
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{stack.map(([Icon,title,text]) => <article key={title} className="soft-card rounded-3xl p-7"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-800"><Icon /></div><h2 className="mt-5 text-xl font-black text-slate-900">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></article>)}</div></section>
      <section className="mx-auto max-w-5xl px-5 pb-24"><div className="rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12"><p className="text-xs font-black uppercase tracking-[.18em] text-blue-300">System architecture</p><div className="mt-7 grid gap-4 text-center sm:grid-cols-4">{['React Front-End','ASP.NET Core API','ADO.NET','SQL Server'].map((item,i)=><div key={item} className="relative rounded-2xl border border-white/10 bg-white/5 p-5 font-black">{item}{i<3 && <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-blue-300 sm:block">→</span>}</div>)}</div></div></section>
    </div>
  )
}
