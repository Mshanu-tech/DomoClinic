import { Menu, Search, Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function AppHeader({ title, onMenuOpen }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header
      className="md:hidden sticky top-0 z-30 bg-white/95 dark:bg-night-card/95 backdrop-blur border-b border-slate-100 dark:border-night-border px-4 pb-3"
      style={{ paddingTop: 'calc(env(safe-area-inset-top) + 12px)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-display font-bold text-xs">HC</span>
          </div>
          <span className="font-display font-bold text-ink dark:text-white">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={onMenuOpen}
            className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300"
            aria-label="Open menu"
          >
            <Menu size={17} />
          </button>
        </div>
      </div>
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-500" />
        <input
          type="text"
          placeholder="Search doctors, departments..."
          className="w-full bg-slate-100 dark:bg-night-bg rounded-full pl-10 pr-4 py-2.5 text-sm text-ink dark:text-white placeholder:text-ink-soft dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>
    </header>
  )
}
