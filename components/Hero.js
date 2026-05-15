'use client'

import { pillars } from './data'

const STATS = [
  { value: '7', label: 'Architectural Pillars' },
  { value: 'UAIF', label: 'Framework Name' },
  { value: '∞', label: 'Learning Horizon' },
  { value: 'ELG', label: 'Core Architecture' },
]

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#8b5cf6' }} />
        <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#f59e0b' }} />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#ec4899' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-full px-4 py-1.5 mb-8 text-sm text-slate-400">
          <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse-slow" />
          Research Hypothesis · Neuro-Symbolic AI
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-3 leading-tight tracking-tight">
          Unified Theory of{' '}
          <span
            className="text-gradient"
            style={{ backgroundImage: 'linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b)' }}
          >
            Intelligence
          </span>
        </h1>
        <p className="text-xl sm:text-2xl font-semibold text-slate-300 mb-2">
          Eternal Learning Graph
        </p>
        <p className="text-base text-slate-500 max-w-2xl mx-auto mb-10">
          A neuro-symbolic cognitive architecture integrating latent neural representations with
          persistent temporal knowledge graphs, causal reasoning, and adaptive world-model construction.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {STATS.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-white">{s.value}</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Main equation card */}
        <div id="equation" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
          <p className="text-xs text-slate-600 uppercase tracking-wider mb-4 font-semibold">
            Core State Evolution Law
          </p>
          <div className="space-y-3">
            <div className="rounded-xl px-5 py-3 border border-indigo-500/20 bg-indigo-500/5">
              <p className="font-mono text-indigo-300 text-base sm:text-lg font-semibold tracking-wide">
                S<sub>t</sub> = (E<sub>t</sub>, R<sub>t</sub>, L<sub>t</sub>, C<sub>t</sub>, U<sub>t</sub>, G<sub>t</sub>)
              </p>
              <p className="text-xs text-slate-500 mt-1">World state: Entities, Relations, Latents, Causals, Uncertainty, Goals</p>
            </div>
            <div className="rounded-xl px-5 py-3 border border-violet-500/20 bg-violet-500/5">
              <p className="font-mono text-violet-300 text-base sm:text-lg font-semibold tracking-wide">
                S<sub>t+1</sub> = F(S<sub>t</sub>, O<sub>t</sub>, A<sub>t</sub>, M<sub>t</sub>, Π<sub>t</sub>)
              </p>
              <p className="text-xs text-slate-500 mt-1">State evolves via Observations, Actions, Memory, and Attention</p>
            </div>
            <div className="rounded-xl px-5 py-3 border border-pink-500/20 bg-pink-500/5">
              <p className="font-mono text-pink-300 text-sm sm:text-base font-semibold tracking-wide">
                J = αP + βC + γM + δA + εN
              </p>
              <p className="text-xs text-slate-500 mt-1">Unified objective: Prediction · Causality · Memory · Adaptation · Novelty</p>
            </div>
          </div>
        </div>

        {/* Pillar colour chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {pillars.map(p => (
            <a
              key={p.id}
              href={`#pillar-${p.id}`}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: `${p.accent}15`,
                borderColor: `${p.accent}35`,
                color: p.accent,
              }}
            >
              <span>{p.icon}</span>
              {p.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
