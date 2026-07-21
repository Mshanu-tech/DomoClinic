import {
  ClipboardCheck, Siren, TestTube, Syringe, Scissors, Video, Home as HomeIcon, PackageCheck, Calculator,
} from 'lucide-react'
import { useState } from 'react'
import { services } from '../../data.js'
import BMICalculator from '../ui/BMICalculator.jsx'

const iconMap = { ClipboardCheck, Siren, TestTube, Syringe, Scissors, Video, Home: HomeIcon, PackageCheck }

export default function ServicesTab() {
  const [showBmi, setShowBmi] = useState(false)

  return (
    <div className="px-4 pt-5 pb-8">
      <h1 className="font-display font-bold text-2xl text-ink dark:text-white mb-1">Services</h1>
      <p className="text-sm text-ink-soft dark:text-slate-400 mb-5">Everything your family needs, in one place.</p>

      <button
        onClick={() => setShowBmi((s) => !s)}
        className="w-full flex items-center gap-3 bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-4 mb-5"
      >
        <div className="w-10 h-10 rounded-xl bg-accent dark:bg-primary/15 flex items-center justify-center">
          <Calculator size={18} className="text-primary" />
        </div>
        <div className="text-left flex-1">
          <div className="font-display font-semibold text-sm text-ink dark:text-white">Health Tools</div>
          <div className="text-xs text-ink-soft dark:text-slate-500">Try the BMI calculator</div>
        </div>
      </button>

      {showBmi && (
        <div className="mb-6">
          <BMICalculator compact />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {services.map((s) => {
          const Icon = iconMap[s.icon]
          return (
            <div key={s.title} className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-4">
              <div className="w-11 h-11 rounded-xl bg-accent dark:bg-primary/15 flex items-center justify-center mb-3">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-sm text-ink dark:text-white mb-1">{s.title}</h3>
              <p className="text-xs text-ink-soft dark:text-slate-400 leading-snug">{s.desc}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
