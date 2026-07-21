import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { faqs } from '../../data.js'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you might want to know before your first visit."
          align="center"
        />

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 overflow-hidden shadow-soft">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="font-display font-semibold text-ink dark:text-white">{f.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-primary shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 text-sm text-ink-soft dark:text-slate-400 leading-relaxed">{f.a}</p>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
