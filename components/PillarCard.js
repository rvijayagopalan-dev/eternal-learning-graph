'use client'

import Link from 'next/link'

export default function PillarCard({ pillar, index }) {
  const isEven = index % 2 === 0
  const p = pillar

  return (
    <div
      id={`pillar-${p.id}`}
      className={`relative flex flex-col lg:flex-row gap-0 items-stretch ${
        isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
      }`}
    >
      {/* Timeline node */}
      <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center">
        <div
          className={`w-14 h-14 rounded-full border-4 border-slate-950 flex items-center justify-center text-xl shadow-lg ${p.dot}`}
          style={{ boxShadow: `0 0 20px ${p.accent}60` }}
        >
          <span>{p.icon}</span>
        </div>
      </div>

      {/* Card */}
      <div className={`w-full lg:w-[calc(50%-3rem)] ${isEven ? 'lg:mr-auto lg:pr-8' : 'lg:ml-auto lg:pl-8'}`}>
        <div
          className={`relative rounded-2xl border ${p.border} bg-gradient-to-br ${p.bg} p-6 card-hover glass overflow-hidden`}
          style={{ boxShadow: `0 4px 30px ${p.accent}15` }}
        >
          {/* Watermark number */}
          <span className="absolute top-4 right-4 text-7xl font-black opacity-5 text-white select-none leading-none">
            {p.number}
          </span>

          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ backgroundColor: `${p.accent}25` }}
            >
              {p.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${p.badge}`}>
                  PILLAR {p.number}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">{p.title}</h2>
              <p className="text-sm text-slate-400">{p.subtitle}</p>
            </div>
          </div>

          {/* Equation */}
          {p.equation && (
            <div
              className="rounded-xl p-3 mb-4 font-mono"
              style={{ backgroundColor: `${p.accent}12`, border: `1px solid ${p.accent}30` }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-1" style={{ color: p.accent }}>
                Key Equation
              </p>
              <p className="text-sm font-semibold text-white">{p.equation}</p>
              {p.equationLabel && (
                <p className="text-xs text-slate-400 mt-1">{p.equationLabel}</p>
              )}
            </div>
          )}

          {/* Capabilities / Tags */}
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-70" style={{ color: p.accent }}>
              {p.keyLimitations ? 'Key Limitations' : p.keyCapabilities ? 'Key Capabilities' : 'Capabilities'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(p.keyLimitations || p.keyCapabilities || []).map(item => (
                <span
                  key={item}
                  className="text-xs px-2 py-0.5 rounded-md text-slate-300"
                  style={{ backgroundColor: `${p.accent}12`, border: `1px solid ${p.accent}25` }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Overview snippet */}
          <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
            {p.detail.overview.summary}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {p.leadsTo && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-600">Connects to</span>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${p.accent}20`, color: p.accent, border: `1px solid ${p.accent}40` }}
                >
                  {p.leadsTo} →
                </span>
              </div>
            )}
            <Link
              href={`/layer/${p.id}`}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 hover:scale-105 ml-auto"
              style={{
                backgroundColor: `${p.accent}20`,
                color: p.accent,
                border: `1px solid ${p.accent}40`,
              }}
            >
              Deep Dive
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
