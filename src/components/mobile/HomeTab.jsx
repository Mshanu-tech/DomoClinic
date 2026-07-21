import { motion } from 'framer-motion'
import { ArrowRight, HeartPulse, ShieldCheck, Star } from 'lucide-react'
import { departments, doctors, trustStats } from '../../data.js'
import Avatar from '../ui/Avatar.jsx'
import {
  Stethoscope, HeartPulse as HeartIcon, Brain, Bone, Baby, Sparkles,
} from 'lucide-react'

const iconMap = { Stethoscope, HeartPulse: HeartIcon, Brain, Bone, Baby, Sparkles }

export default function HomeTab({ onNavigate }) {
  return (
    <div className="pb-8">
      <div className="px-4 pt-5">
        <div className="relative rounded-xl3 overflow-hidden bg-gradient-to-br from-primary to-secondary p-6 text-white">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute right-10 bottom-0 w-20 h-20 bg-white/10 rounded-full" />
          <p className="text-xs uppercase tracking-widest text-white/80 mb-2 relative">Welcome back</p>
          <h1 className="font-display font-bold text-2xl leading-tight relative mb-4">
            Your Health,<br />Our Priority.
          </h1>
          <button
            onClick={() => onNavigate('appointment')}
            className="relative bg-white text-primary font-display font-semibold text-sm px-5 py-2.5 rounded-full flex items-center gap-1.5"
          >
            Book Appointment <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 px-4 mt-5">
        {trustStats.slice(0, 3).map((s) => (
          <div key={s.label} className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-3 text-center">
            <div className="font-display font-bold text-lg text-ink dark:text-white">{s.value.toLocaleString()}{s.suffix}</div>
            <div className="text-[10px] text-ink-soft dark:text-slate-500 mt-0.5 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between px-4 mb-3">
          <h3 className="font-display font-semibold text-ink dark:text-white">Departments</h3>
          <button className="text-xs font-semibold text-primary">See all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto app-scroll px-4 pb-1">
          {departments.slice(0, 6).map((d) => {
            const Icon = iconMap[d.icon] || Stethoscope
            return (
              <div key={d.name} className="shrink-0 w-24 flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Icon size={22} className="text-white" />
                </div>
                <span className="text-[11px] text-center text-ink dark:text-slate-300 leading-tight">{d.name}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-7 px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-ink dark:text-white">Top Doctors</h3>
          <button onClick={() => onNavigate('doctors')} className="text-xs font-semibold text-primary">See all</button>
        </div>
        <div className="space-y-3">
          {doctors.slice(0, 3).map((doc) => (
            <div key={doc.name} className="flex items-center gap-3 bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-3">
              <Avatar name={doc.name} size="md" />
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-sm text-ink dark:text-white truncate">{doc.name}</div>
                <div className="text-xs text-primary">{doc.dept}</div>
              </div>
              <div className="flex items-center gap-1 text-xs text-ink-soft dark:text-slate-400">
                <Star size={12} className="fill-amber-400 text-amber-400" /> {doc.rating}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 px-4">
        <motion.a
          href="tel:+919876543210"
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3 bg-ink dark:bg-white text-white dark:text-ink rounded-xl2 p-4"
        >
          <div className="w-10 h-10 rounded-full bg-white/15 dark:bg-ink/10 flex items-center justify-center">
            <ShieldCheck size={18} />
          </div>
          <div>
            <div className="font-display font-semibold text-sm">24/7 Emergency Care</div>
            <div className="text-xs opacity-75">Tap to call now</div>
          </div>
        </motion.a>
      </div>
    </div>
  )
}
