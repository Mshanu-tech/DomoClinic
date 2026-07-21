import { useState } from 'react'
import { CheckCircle2, ArrowRight, Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import Avatar from '../ui/Avatar.jsx'
import AppointmentForm from './AppointmentForm.jsx'
import { testimonials } from '../../data.js'

const aboutPoints = [
  'Experienced & Qualified Doctors',
  'Advanced Medical Technology',
  'Patient-Centered Approach',
  'Affordable Healthcare',
]

export default function AboutAppointment() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const next = () => setI((v) => (v + 1) % testimonials.length)
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="appointment" className="py-24 bg-accent/40 dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
        <Reveal direction="left">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-primary rounded-full" />
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">About Us</span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink dark:text-white leading-tight mb-5">
            Caring for Your Health, Every Step of the Way
          </h2>
          <p className="text-ink-soft dark:text-slate-400 leading-relaxed mb-7 max-w-lg">
            At HealthCare Clinic, we're committed to delivering personalized, high-quality medical care in a
            comfortable, welcoming environment — backed by 15+ years of clinical experience.
          </p>

          <ul className="space-y-3 mb-8">
            {aboutPoints.map((p) => (
              <li key={p} className="flex items-center gap-3 text-ink dark:text-slate-200 font-medium">
                <CheckCircle2 size={18} className="text-success shrink-0" />
                {p}
              </li>
            ))}
          </ul>

          <Button as="a" href="#departments" variant="primary">
            Learn More About Us <ArrowRight size={16} />
          </Button>
        </Reveal>

        <Reveal direction="right" delay={0.1} className="space-y-6">
          <AppointmentForm />

          <div className="bg-white dark:bg-night-card rounded-xl2 shadow-soft border border-slate-100 dark:border-night-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-primary rounded-full" />
                <span className="text-primary font-semibold text-xs tracking-wide uppercase">What Our Patients Say</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={prev} className="w-7 h-7 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink dark:text-white">
                  <ChevronLeft size={13} />
                </button>
                <button onClick={next} className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white">
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
            <Quote size={22} className="text-primary/30 mb-2" />
            <p className="text-sm text-ink dark:text-slate-300 leading-relaxed mb-4">{t.quote}</p>
            <div className="flex items-center gap-3">
              <Avatar name={t.name} size="sm" />
              <div>
                <div className="font-semibold text-sm text-ink dark:text-white">{t.name}</div>
                <div className="text-xs text-ink-soft dark:text-slate-500">{t.tag}</div>
              </div>
              <div className="ml-auto flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={12} className={idx < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
