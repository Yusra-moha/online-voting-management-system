import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function NotFoundPage(){return <div className="grid min-h-screen place-items-center bg-slate-950 p-5 text-center text-white"><div><p className="text-8xl font-black text-blue-400">404</p><h1 className="mt-4 text-3xl font-black">Page not found</h1><p className="mt-3 text-slate-400">The requested page does not exist.</p><Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-black text-slate-950"><ArrowLeft size={18}/> Return home</Link></div></div>}
