import { useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'

function classify(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-secondary' }
  if (bmi < 25) return { label: 'Healthy range', color: 'text-success' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-amber-500' }
  return { label: 'High risk', color: 'text-red-500' }
}

export default function BMICalculator({ compact = false }) {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(65)

  const bmi = useMemo(() => {
    const h = height / 100
    return weight / (h * h)
  }, [height, weight])

  const result = classify(bmi)
  const clampedPercent = Math.min(100, Math.max(0, ((bmi - 15) / (35 - 15)) * 100))

  return (
    <div className={`bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border shadow-soft p-6 ${compact ? '' : 'max-w-md'}`}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 rounded-full bg-accent dark:bg-primary/15 flex items-center justify-center">
          <Calculator size={18} className="text-primary" />
        </div>
        <h3 className="font-display font-semibold text-lg text-ink dark:text-white">BMI Calculator</h3>
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink-soft dark:text-slate-400">Height</span>
            <span className="font-semibold text-ink dark:text-white">{height} cm</span>
          </div>
          <input
            type="range"
            min="120"
            max="210"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink-soft dark:text-slate-400">Weight</span>
            <span className="font-semibold text-ink dark:text-white">{weight} kg</span>
          </div>
          <input
            type="range"
            min="30"
            max="150"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-night-border">
        <div className="flex items-end justify-between mb-3">
          <span className="font-display text-4xl font-bold text-ink dark:text-white">{bmi.toFixed(1)}</span>
          <span className={`text-sm font-semibold ${result.color}`}>{result.label}</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-night-border overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-secondary via-success to-primary transition-all duration-500"
            style={{ width: `${clampedPercent}%` }}
          />
        </div>
        <p className="text-xs text-ink-soft dark:text-slate-500 mt-3">
          This is an informational estimate, not a medical diagnosis. Talk to a doctor for personalized advice.
        </p>
      </div>
    </div>
  )
}
