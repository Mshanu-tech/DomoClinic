import { ArrowRight, Calendar, Clock } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { blogPosts } from '../../data.js'

const gradients = [
  'from-primary/30 to-secondary/20',
  'from-secondary/30 to-success/20',
  'from-success/30 to-primary/20',
  'from-primary/25 to-accent',
]

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-accent/40 dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="Health Blog"
          title="Latest From Our Medical Blog"
          subtitle="Practical, doctor-reviewed guidance for staying healthy between visits."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06}>
              <a href="#" className="group block bg-white dark:bg-night-card rounded-xl2 overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 h-full">
                <div className={`h-36 bg-gradient-to-br ${gradients[i % gradients.length]}`} />
                <div className="p-5">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wide bg-primary/10 text-primary px-2.5 py-1 rounded-full mb-3">
                    {b.category}
                  </span>
                  <h3 className="font-display font-semibold text-ink dark:text-white leading-snug mb-3 group-hover:text-primary transition-colors">
                    {b.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-ink-soft dark:text-slate-500 mb-4">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {b.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {b.read}</span>
                  </div>
                  <span className="flex items-center gap-1 text-primary text-sm font-semibold">
                    Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
