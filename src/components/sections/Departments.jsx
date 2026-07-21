import {
  Stethoscope, HeartPulse, Brain, Bone, Baby, Sparkles, Ear, Flower2, Smile, Activity, ArrowRight,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { departments } from '../../data.js'

const iconMap = { Stethoscope, HeartPulse, Brain, Bone, Baby, Sparkles, Ear, Flower2, Smile, Activity }

export default function Departments() {
  return (
    <section id="departments" className="py-24 bg-accent/40 dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="Our Departments"
          title="Specialist Care Across 10 Departments"
          subtitle="From routine checkups to advanced surgery, every department is staffed by specialists who know your case, not just your chart."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {departments.map((d, i) => {
            const Icon = iconMap[d.icon]
            return (
              <Reveal key={d.name} delay={i * 0.04}>
                <div className="group relative bg-white dark:bg-night-card rounded-xl2 p-6 shadow-soft hover:shadow-card border border-transparent hover:border-primary/30 transition-all duration-300 h-full overflow-hidden">
                  <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 relative group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-ink dark:text-white mb-1.5 relative">{d.name}</h3>
                  <p className="text-xs text-ink-soft dark:text-slate-400 leading-relaxed relative">{d.desc}</p>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity relative">
                    Learn more <ArrowRight size={12} />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
