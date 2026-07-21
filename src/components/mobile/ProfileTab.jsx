import { Link } from 'react-router-dom'
import {
  FileText, History, Bell, Pill, Settings, CircleHelp, LogOut, ChevronRight, LayoutDashboard,
} from 'lucide-react'
import Avatar from '../ui/Avatar.jsx'

const menu = [
  { icon: FileText, label: 'Medical Records' },
  { icon: History, label: 'Appointment History' },
  { icon: Pill, label: 'Medicine Reminders' },
  { icon: Bell, label: 'Notifications' },
  { icon: Settings, label: 'Account Settings' },
  { icon: CircleHelp, label: 'Help & Live Chat' },
]

export default function ProfileTab() {
  return (
    <div className="px-4 pt-5 pb-8">
      <h1 className="font-display font-bold text-2xl text-ink dark:text-white mb-5">Profile</h1>

      <div className="bg-gradient-to-br from-primary to-secondary rounded-xl3 p-5 text-white flex items-center gap-4 mb-5">
        <Avatar name="Rohan Kapoor" size="lg" className="ring-4 ring-white/20" />
        <div>
          <div className="font-display font-semibold text-lg">Rohan Kapoor</div>
          <div className="text-xs text-white/80 mt-0.5">Patient ID: HC-20481</div>
        </div>
      </div>

      <Link
        to="/dashboard"
        className="flex items-center justify-between bg-accent dark:bg-primary/10 rounded-xl2 p-4 mb-5"
      >
        <div className="flex items-center gap-3">
          <LayoutDashboard size={18} className="text-primary" />
          <span className="font-semibold text-sm text-primary">Open Full Dashboard</span>
        </div>
        <ChevronRight size={16} className="text-primary" />
      </Link>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-3 text-center">
          <div className="font-display font-bold text-lg text-ink dark:text-white">6</div>
          <div className="text-[10px] text-ink-soft dark:text-slate-500 mt-0.5">Visits</div>
        </div>
        <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-3 text-center">
          <div className="font-display font-bold text-lg text-ink dark:text-white">3</div>
          <div className="text-[10px] text-ink-soft dark:text-slate-500 mt-0.5">Reports</div>
        </div>
        <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-3 text-center">
          <div className="font-display font-bold text-lg text-ink dark:text-white">1</div>
          <div className="text-[10px] text-ink-soft dark:text-slate-500 mt-0.5">Upcoming</div>
        </div>
      </div>

      <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 divide-y divide-slate-100 dark:divide-night-border overflow-hidden mb-6">
        {menu.map((m) => (
          <button key={m.label} className="w-full flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <m.icon size={17} className="text-ink-soft dark:text-slate-400" />
              <span className="text-sm text-ink dark:text-slate-200">{m.label}</span>
            </div>
            <ChevronRight size={16} className="text-ink-soft dark:text-slate-500" />
          </button>
        ))}
      </div>

      <button className="w-full flex items-center justify-center gap-2 text-red-500 font-semibold text-sm py-3">
        <LogOut size={15} /> Log out
      </button>
    </div>
  )
}
