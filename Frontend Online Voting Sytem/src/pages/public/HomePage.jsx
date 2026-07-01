import { ArrowRight, BarChart3, CheckCircle2, Database, Gauge, LockKeyhole, ShieldCheck, SlidersHorizontal, Sparkles, Vote } from 'lucide-react'
import { Link } from 'react-router-dom'
import BallotIllustration from '../../components/BallotIllustration'

const trustItems = [
  { icon: LockKeyhole, title: 'Secure Voter Login', text: 'Registered voters and administrators sign in securely before accessing their authorized pages.' },
  { icon: ShieldCheck, title: 'Complete Election Management', text: 'Administrators manage users, elections and candidates through connected, validated records.' },
  { icon: Gauge, title: 'Protected Voting and Reports', text: 'Voters can vote only during active elections, duplicate votes are prevented, and vote records remain available for reports.' },
]

const projectFeatures = [
  ['4', 'Related SQL Tables'],
  ['7+', 'React Pages'],
  ['3', 'Complete CRUD Modules'],
  ['1', 'Vote per Election'],
]

export default function HomePage() {
  return (
    <div className="overflow-hidden pt-[74px]">
      <section className="grid min-h-[700px] bg-white lg:grid-cols-2">
        <div className="relative flex min-h-[610px] flex-col items-center justify-center overflow-hidden bg-blue-700 px-6 py-16 text-center text-white lg:min-h-[700px]">
          <div className="absolute inset-0 opacity-20 hero-dot-grid" />
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full border-[70px] border-white/5" />
          <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />
          <div className="relative w-full max-w-xl">
            <div className="mx-auto max-w-[430px] rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl shadow-blue-950/30 backdrop-blur-sm">
              <div className="rounded-[1.6rem] bg-[#0d1421] p-4"><BallotIllustration /></div>
            </div>
            <h1 className="mx-auto mt-8 max-w-lg text-4xl font-black leading-[1.08] tracking-[-.03em] sm:text-5xl">Welcome to the<br />Online Voting System</h1>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-blue-200">A modern academic system for managing users, elections, candidates, votes and filtered reports.</p>
          </div>
        </div>

        <div className="flex items-center px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-[11px] font-black uppercase tracking-[.15em] text-blue-800"><Sparkles size={14} /> React + ASP.NET Core Project</span>
            <h2 className="mt-7 text-4xl font-black tracking-[-.035em] text-slate-950 sm:text-5xl">Secure. Transparent. Professional.</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-500">A presentation-ready interface built around the exact project requirements: CRUD, API integration, search, validation, routing and reports.</p>
            <div className="mt-8 space-y-5">
              {trustItems.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-800"><Icon size={20} /></div>
                  <div><h3 className="font-black text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/login" className="btn-primary px-6 py-3.5">Login to Vote <ArrowRight size={18} /></Link>
              <Link to="/about" className="btn-secondary px-6 py-3.5">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="bg-blue-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Engineered for a Strong Project Defense</h2>
            <p className="mt-3 leading-7 text-slate-500">Every major requirement is visible in the interface and connected to the real ASP.NET Core API.</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="soft-card rounded-[1.6rem] p-7 lg:col-span-2">
              <div className="flex items-center justify-between"><div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-100 text-blue-800"><ShieldCheck /></div><span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">Validated Forms</span></div>
              <h3 className="mt-9 text-2xl font-black text-slate-950">Reliable Data Entry</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">Required-field checking, email validation, name validation, numeric validation, duplicate detection and clear feedback are included before records are saved.</p>
              <div className="mt-7 flex flex-wrap gap-2">{['Required Fields', 'Email Check', 'Duplicate Check', 'Friendly Errors'].map((item) => <span key={item} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-black text-blue-800">{item}</span>)}</div>
            </article>

            <article className="rounded-[1.6rem] bg-blue-700 p-7 text-white shadow-xl shadow-blue-900/15">
              <BarChart3 size={34} className="text-blue-200" />
              <h3 className="mt-5 text-2xl font-black">Reports & Filtering</h3>
              <p className="mt-3 text-sm leading-6 text-blue-200">Filter vote information by election, candidate and user, then display or export meaningful results.</p>
              <div className="mt-12 h-2 rounded-full bg-white/20"><div className="h-full w-4/5 rounded-full bg-white" /></div>
              <p className="mt-3 text-xs font-bold">Functional reporting workflow</p>
            </article>

            <article className="soft-card rounded-[1.6rem] p-7"><SlidersHorizontal className="text-blue-600" /><h3 className="mt-8 text-xl font-black">Easy Management</h3><p className="mt-3 text-sm leading-6 text-slate-500">Create, display, search, update and delete records from clean management pages.</p></article>
            <article className="soft-card flex flex-col justify-between rounded-[1.6rem] p-7 lg:col-span-2 sm:flex-row sm:items-center">
              <div><Database className="text-blue-700" /><h3 className="mt-5 text-xl font-black">Connected Architecture</h3><p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">React Front-End → ASP.NET Core Web API → ADO.NET → SQL Server Database.</p></div>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-0"><span className="tech-pill">Axios API</span><span className="tech-pill">React Router</span><span className="tech-pill">Tailwind CSS</span><span className="tech-pill">Validation</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-blue-100 bg-white px-5 py-11">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {projectFeatures.map(([value, label]) => <div key={label}><p className="text-3xl font-black text-blue-900">{value}</p><p className="mt-1 text-xs font-semibold text-slate-500">{label}</p></div>)}
        </div>
      </section>

      <section className="bg-blue-50 px-5 py-20 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 rounded-[2rem] border border-blue-100 bg-white p-8 shadow-sm md:flex-row md:p-12">
          <div><div className="flex items-center gap-2 text-blue-700"><CheckCircle2 size={18} /><p className="text-xs font-black uppercase tracking-[.18em]">Ready to participate</p></div><h2 className="mt-3 text-3xl font-black text-slate-950">Access the Online Voting System.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">Sign in with your registered account to open the correct role-based dashboard.</p></div>
          <Link to="/login" className="btn-primary shrink-0 px-7 py-4"><Vote size={19} /> Sign In</Link>
        </div>
      </section>
    </div>
  )
}
