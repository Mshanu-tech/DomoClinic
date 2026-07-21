import { MapPin, Phone, Mail, Clock, Siren } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { clinicInfo, emergencyNumber } from '../../data.js'

const infoItems = [
  { icon: MapPin, label: 'Address', value: clinicInfo.address },
  { icon: Phone, label: 'Phone', value: emergencyNumber },
  { icon: Mail, label: 'Email', value: clinicInfo.email },
  { icon: Clock, label: 'Working Hours', value: clinicInfo.hours },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-accent/40 dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Come Visit or Reach Out Anytime"
          subtitle="Our front desk and emergency line are ready to help, day or night."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Reveal direction="left" className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {infoItems.map((item) => (
              <div key={item.label} className="bg-white dark:bg-night-card rounded-xl2 p-6 shadow-soft border border-slate-100 dark:border-night-border">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-primary" />
                </div>
                <h4 className="font-display font-semibold text-ink dark:text-white mb-1">{item.label}</h4>
                <p className="text-sm text-ink-soft dark:text-slate-400 leading-relaxed">{item.value}</p>
              </div>
            ))}
            <a
              href={`tel:${emergencyNumber.replace(/\s/g, '')}`}
              className="sm:col-span-2 flex items-center gap-3 bg-ink dark:bg-white text-white dark:text-ink rounded-xl2 p-6"
            >
              <Siren size={20} />
              <div>
                <div className="font-display font-semibold">24/7 Emergency Line</div>
                <div className="text-sm opacity-80">{emergencyNumber}</div>
              </div>
            </a>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="rounded-xl2 overflow-hidden shadow-soft border border-slate-100 dark:border-night-border min-h-[340px]">
            <iframe
              title="Clinic location map"
              src="https://www.google.com/maps?q=New+Delhi,India&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '340px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
