import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import PillarCard from '../components/PillarCard'
import ArchitectureFlow from '../components/ArchitectureFlow'
import { pillars } from '../components/data'

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />

      {/* Pillars section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-3">
            The Seven Pillars
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Architectural Layers of the UAIF
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto mt-3">
            Each pillar is a critical component of the Unified Adaptive Intelligence Framework.
            Together they form a complete cognitive architecture for persistent, causal, explainable intelligence.
          </p>
        </div>

        {/* Timeline vertical line (desktop) */}
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-rose-600/20 via-violet-600/20 via-amber-600/20 to-indigo-600/20" />

          <div className="space-y-12">
            {pillars.map((pillar, index) => (
              <PillarCard key={pillar.id} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Architecture flow */}
      <ArchitectureFlow />

      {/* Prototypes section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-3">
            Implementation Roadmap
          </p>
          <h2 className="text-3xl font-black text-white mb-3">Prototype Targets</h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Four concrete prototypes that validate the UAIF architecture from the ground up.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              num: 'P1',
              title: 'Persistent Entity Memory for LLMs',
              stack: 'Python · Neo4j · LangChain · Open-source LLM',
              goal: 'Store explicit entities extracted from conversations, maintain temporal state changes, and retrieve them across sessions.',
              accent: '#3b82f6',
              status: 'Planned',
            },
            {
              num: 'P2',
              title: 'Temporal Knowledge Graph Engine',
              stack: 'Python · Neo4j · PyTorch Geometric',
              goal: 'Track evolving entity states over time with causal relation tracking. Example: Engine_A: healthy → overheating → damaged → repaired.',
              accent: '#f59e0b',
              status: 'Planned',
            },
            {
              num: 'P3',
              title: 'Neuro-Symbolic Reasoner',
              stack: 'Python · Hugging Face · NetworkX · PyKEEN',
              goal: 'Pipeline: Encoder → Latent Embedding → KG Mapping → Symbolic Reasoning → Decoder. Combines neural abstraction with explicit graph inference.',
              accent: '#8b5cf6',
              status: 'Planned',
            },
            {
              num: 'P4',
              title: 'Cross-Domain Analogy Generator',
              stack: 'Python · Graph Neural Networks · LLM',
              goal: 'Discover structural similarities between unrelated knowledge domains. Example: Biology ↔ Economics ↔ Network Theory via shared graph patterns.',
              accent: '#ec4899',
              status: 'Planned',
            },
          ].map(proto => (
            <div
              key={proto.num}
              className="rounded-2xl p-6 border"
              style={{ borderColor: `${proto.accent}25`, backgroundColor: `${proto.accent}06` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black"
                  style={{ backgroundColor: `${proto.accent}20`, color: proto.accent }}
                >
                  {proto.num}
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium border"
                  style={{ backgroundColor: `${proto.accent}10`, color: proto.accent, borderColor: `${proto.accent}30` }}
                >
                  {proto.status}
                </span>
              </div>
              <h3 className="font-bold text-white text-base mb-2">{proto.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{proto.goal}</p>
              <div
                className="rounded-lg px-3 py-2 font-mono text-xs"
                style={{ backgroundColor: `${proto.accent}10`, color: proto.accent }}
              >
                {proto.stack}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Author section */}
      <section className="border-t border-slate-800 bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-3">Research Author</p>
            <h2 className="text-2xl font-black text-white">About the Researcher</h2>
          </div>

          <div
            className="max-w-2xl mx-auto rounded-2xl border p-8"
            style={{ borderColor: '#6366f130', backgroundColor: '#6366f108' }}
          >
            {/* Avatar + name */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
              <div
                className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b)' }}
              >
                VR
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-black text-white mb-1">Vijayagopalan Raveendran</h3>
                <p className="text-sm text-slate-400 mb-3">Independent AI Researcher · Neuro-Symbolic Intelligence</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <span
                    className="text-xs px-3 py-1 rounded-full font-semibold border"
                    style={{ backgroundColor: '#6366f115', borderColor: '#6366f140', color: '#818cf8' }}
                  >
                    UAIF Architect
                  </span>
                  <span
                    className="text-xs px-3 py-1 rounded-full font-semibold border"
                    style={{ backgroundColor: '#f59e0b15', borderColor: '#f59e0b40', color: '#fbbf24' }}
                  >
                    ELG Research
                  </span>
                  <span
                    className="text-xs px-3 py-1 rounded-full font-semibold border"
                    style={{ backgroundColor: '#ec489915', borderColor: '#ec489940', color: '#f472b6' }}
                  >
                    PhD Candidate
                  </span>
                </div>
              </div>
            </div>

            {/* Research topic */}
            <div
              className="rounded-xl px-5 py-4 mb-6 border"
              style={{ backgroundColor: '#8b5cf608', borderColor: '#8b5cf630' }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">Research Topic</p>
              <p className="text-base font-bold text-white">
                Unified Theory of Intelligence — Eternal Learning Graph
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Neuro-symbolic continual architecture integrating latent neural representations with persistent temporal knowledge graphs, causal reasoning, and adaptive world-model construction.
              </p>
            </div>

            {/* Contact grid */}
            <div className="grid sm:grid-cols-3 gap-3">
              <a
                href="mailto:rvijayagopalan.us@gmail.com"
                className="flex items-center gap-3 rounded-xl px-4 py-3 border transition-all duration-200 hover:-translate-y-0.5 group"
                style={{ backgroundColor: '#3b82f608', borderColor: '#3b82f625' }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#3b82f620' }}>
                  <svg className="w-4 h-4" style={{ color: '#60a5fa' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 leading-none mb-0.5">Email</p>
                  <p className="text-xs font-medium text-slate-300 truncate group-hover:text-white transition-colors">rvijayagopalan.us@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+14706517372"
                className="flex items-center gap-3 rounded-xl px-4 py-3 border transition-all duration-200 hover:-translate-y-0.5 group"
                style={{ backgroundColor: '#14b8a608', borderColor: '#14b8a625' }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#14b8a620' }}>
                  <svg className="w-4 h-4" style={{ color: '#2dd4bf' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-slate-500 leading-none mb-0.5">Mobile</p>
                  <p className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">+1 470 651 7372</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/rvijayagopalan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl px-4 py-3 border transition-all duration-200 hover:-translate-y-0.5 group"
                style={{ backgroundColor: '#0ea5e908', borderColor: '#0ea5e925' }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0ea5e920' }}>
                  <svg className="w-4 h-4" style={{ color: '#38bdf8' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-slate-500 leading-none mb-0.5">LinkedIn</p>
                  <p className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">rvijayagopalan</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 via-pink-500 to-amber-500 flex items-center justify-center text-xs font-black text-white">
                ELG
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-none">Eternal Learning Graph</p>
                <p className="text-xs text-slate-600">UAIF Research · v1.0</p>
              </div>
            </div>
            <div className="text-center">
              <p className="font-mono text-xs text-slate-600">
                S<sub>t+1</sub> = F(S<sub>t</sub>, O<sub>t</sub>, A<sub>t</sub>, M<sub>t</sub>, Π<sub>t</sub>)
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-600">7 Pillars · Neuro-Symbolic AI · Persistent World Models</span>
            </div>
          </div>
          {/* Copyright */}
          <div className="border-t border-slate-800/60 pt-4 text-center">
            <p className="text-xs text-slate-600">
              © 2026 Vijayagopalan Raveendran. All rights reserved.
            </p>
            <p className="text-xs text-slate-700 mt-1">
              <span className="font-semibold text-slate-600">Unified Theory of Intelligence — Eternal Learning Graph</span>
              {' '}is an original research concept by Vijayagopalan Raveendran. Copyright © 2026.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
