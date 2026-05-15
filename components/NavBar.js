'use client'

import Link from 'next/link'
import { pillars } from './data'

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 border-b border-slate-800/80 glass">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 via-pink-500 to-amber-500 flex items-center justify-center text-xs font-black text-white">
            ELG
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white leading-none">Eternal Learning Graph</p>
            <p className="text-xs text-slate-500 leading-none">UAIF Research</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1 overflow-x-auto">
          {pillars.map(p => (
            <Link
              key={p.id}
              href={`#pillar-${p.id}`}
              className="flex-shrink-0 text-xs px-2 py-1 rounded-lg text-slate-500 hover:text-white transition-colors duration-150"
            >
              <span className="font-mono">{p.number}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="#architecture"
            className="flex-shrink-0 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition-colors duration-150"
          >
            Architecture
          </Link>
          <Link
            href="#equation"
            className="flex-shrink-0 text-xs border px-3 py-1.5 rounded-lg transition-colors duration-150"
            style={{ backgroundColor: '#6366f115', borderColor: '#6366f140', color: '#818cf8' }}
          >
            S_t Equation
          </Link>
        </div>
      </div>
    </nav>
  )
}
