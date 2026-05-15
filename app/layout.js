import './globals.css'

export const metadata = {
  title: 'Unified Theory of Intelligence — Eternal Learning Graph',
  description:
    'A neuro-symbolic cognitive architecture integrating latent neural representations with persistent temporal knowledge graphs, causal reasoning, and adaptive world-model construction.',
  openGraph: {
    title: 'Unified Theory of Intelligence — Eternal Learning Graph',
    description:
      'Explore the 7 architectural pillars of the Unified Adaptive Intelligence Framework (UAIF): from Perception to Substrate-Independent Intelligence.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
