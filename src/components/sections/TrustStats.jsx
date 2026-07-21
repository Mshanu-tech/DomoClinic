import { Users, UserRound, CalendarClock, Award } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Counter from '../ui/Counter.jsx'

const icons = [Users, UserRound, CalendarClock, Award]

import { trustStats } from '../../data.js'

export default function TrustStats() {
  return (
    <section className="relative -mt-8 z-10">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal direction="scale">
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-xl3 shadow-card px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustStats.map((s, i) => {
              const Icon = icons[i]
              return (
                <div key={s.label} className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl md:text-3xl text-white leading-none">
                      <Counter end={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                    </div>
                    <div className="text-xs md:text-sm text-white/80 mt-1">{s.label}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
