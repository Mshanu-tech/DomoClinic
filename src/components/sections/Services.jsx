import {
  ClipboardCheck, Siren, TestTube, Syringe, Scissors, Video, Home as HomeIcon, PackageCheck,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { services } from '../../data.js'

const iconMap = { ClipboardCheck, Siren, TestTube, Syringe, Scissors, Video, Home: HomeIcon, PackageCheck }

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="Medical Services"
          title="Everything Your Family Needs, In One Place"
          subtitle="From routine checkups to same-day lab results, our services are designed around your schedule."
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-6 text-center shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-accent dark:bg-primary/15 flex items-center justify-center mb-4">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-ink dark:text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs text-ink-soft dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
