import { ShieldCheck, Cpu, FileClock, BadgeDollarSign, Siren, Smile } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { whyChooseUs } from '../../data.js'

const icons = [ShieldCheck, Cpu, FileClock, BadgeDollarSign, Siren, Smile]

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Caring for Your Health, Every Step of the Way"
          subtitle="At HealthCare Clinic, we combine clinical expertise with genuine warmth — so every visit feels personal, not procedural."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((f, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="group h-full bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-7 shadow-soft hover:shadow-card hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent dark:bg-primary/15 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                    <Icon size={22} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ink dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-ink-soft dark:text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
