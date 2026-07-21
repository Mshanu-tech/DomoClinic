import { ShieldCheck } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { insurancePartners } from '../../data.js'

export default function InsurancePartners() {
  const loop = [...insurancePartners, ...insurancePartners]

  return (
    <section className="py-16 border-y border-slate-100 dark:border-night-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-8">
        <Reveal className="text-center">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-1">Trusted Partners</p>
          <h3 className="font-display font-bold text-2xl text-ink dark:text-white">Insurance &amp; Hospital Partners</h3>
        </Reveal>
      </div>
      <div className="flex whitespace-nowrap animate-marquee">
        {loop.map((name, i) => (
          <div
            key={i}
            className="flex items-center gap-2 mx-6 px-6 py-3 rounded-full bg-slate-50 dark:bg-night-card border border-slate-100 dark:border-night-border shrink-0"
          >
            <ShieldCheck size={16} className="text-primary" />
            <span className="font-display font-semibold text-ink-soft dark:text-slate-400">{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
