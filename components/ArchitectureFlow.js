import Link from 'next/link'
import { architectureFlow } from './data'

export default function ArchitectureFlow() {
  return (
    <section id="architecture" className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-3">
          Full Pipeline
        </p>
        <h2 className="text-3xl font-black text-white mb-3">UAIF Architecture</h2>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">
          The complete Unified Adaptive Intelligence Framework — from raw observation to
          environmental action and back.
        </p>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
          style={{
            background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6, #f59e0b, #ec4899, #14b8a6, #6366f1, #22c55e)',
          }}
        />

        <div className="space-y-3 relative">
          {architectureFlow.map((node, i) => {
            const isLeft = i % 2 === 0
            const href = node.id ? `/layer/${node.id}` : null
            const Wrapper = href ? Link : 'div'
            const isLast = i === architectureFlow.length - 1

            return (
              <div key={i} className={`flex items-center gap-4 ${isLeft ? '' : 'flex-row-reverse'}`}>
                {/* Card */}
                <div className="w-[calc(50%-2rem)]">
                  <Wrapper
                    href={href || '#'}
                    className={`block rounded-xl px-4 py-3 border transition-all duration-200 ${
                      node.id ? 'hover:-translate-y-0.5 cursor-pointer' : 'cursor-default'
                    } ${isLast ? 'opacity-50' : ''}`}
                    style={{
                      backgroundColor: `${node.color}10`,
                      borderColor: `${node.color}30`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{node.icon}</span>
                      <div>
                        <p className="text-xs font-semibold text-white leading-snug">{node.label}</p>
                        {node.id && (
                          <p className="text-xs mt-0.5" style={{ color: node.color }}>
                            Deep dive →
                          </p>
                        )}
                      </div>
                    </div>
                  </Wrapper>
                </div>

                {/* Centre dot */}
                <div className="flex-shrink-0 z-10">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-slate-950"
                    style={{ backgroundColor: node.color, boxShadow: `0 0 10px ${node.color}80` }}
                  />
                </div>

                {/* Spacer */}
                <div className="w-[calc(50%-2rem)]" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
