export default function Home() {
  const faqs = [
    {
      q: 'What file formats are supported?',
      a: 'RedlineDiff supports PDF, DOCX, and plain text contracts. Simply upload two versions and the diff engine highlights every change at the clause level.'
    },
    {
      q: 'How does clause-level tracking work?',
      a: 'Our parser segments contracts into numbered clauses and sub-clauses, then runs a semantic diff so you see additions, deletions, and modifications per clause — not just raw line diffs.'
    },
    {
      q: 'Can I cancel my subscription anytime?',
      a: 'Yes. Cancel from your billing portal at any time. You keep access until the end of your billing period with no questions asked.'
    }
  ]

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Legal Contract Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Track every change across<br />
          <span className="text-[#58a6ff]">contract negotiation rounds</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          RedlineDiff gives lawyers and contract managers a visual, clause-by-clause diff between any two contract versions — so nothing slips through during negotiations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Tracking — $19/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-medium text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {['Clause-level diffs', 'PDF & DOCX support', 'Version history', 'Redline annotations', 'Secure storage'].map((f) => (
            <span key={f} className="px-4 py-1.5 rounded-full bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$19</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to track contract changes</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited contract comparisons',
              'Clause-level change annotations',
              'PDF, DOCX & TXT support',
              'Full version history',
              'Shareable diff reports',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
          <p className="mt-4 text-xs text-[#8b949e]">Cancel anytime. No contracts. Billed monthly.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} RedlineDiff. Built for legal professionals.
      </footer>
    </main>
  )
}
