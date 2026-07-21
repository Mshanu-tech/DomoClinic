import { Home, Stethoscope, CalendarHeart, Grid2x2, User } from 'lucide-react'

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  { id: 'appointment', label: 'Book', icon: CalendarHeart, elevated: true },
  { id: 'services', label: 'Services', icon: Grid2x2 },
  { id: 'profile', label: 'Profile', icon: User },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 dark:bg-night-card/95 backdrop-blur border-t border-slate-100 dark:border-night-border"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex items-stretch justify-between px-1">
        {tabs.map((t) => {
          const Icon = t.icon
          const isActive = active === t.id

          if (t.elevated) {
            return (
              <li key={t.id} className="flex-1 flex justify-center -mt-6">
                <button
                  onClick={() => onChange(t.id)}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-card flex flex-col items-center justify-center text-white"
                >
                  <Icon size={22} />
                </button>
              </li>
            )
          }

          return (
            <li key={t.id} className="flex-1">
              <button
                onClick={() => onChange(t.id)}
                className="w-full flex flex-col items-center justify-center gap-1 py-3"
              >
                <Icon size={20} strokeWidth={isActive ? 2.4 : 1.8} className={isActive ? 'text-primary' : 'text-ink-soft dark:text-slate-500'} />
                <span className={`text-[10px] font-medium ${isActive ? 'text-primary' : 'text-ink-soft dark:text-slate-500'}`}>
                  {t.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
