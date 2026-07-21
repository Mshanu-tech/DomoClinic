import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, FileText, Pill, CreditCard, Settings, ArrowLeft,
  Bell, Download, Clock3, CheckCircle2, Sun, Moon, Menu, X,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import BMICalculator from '../components/ui/BMICalculator.jsx'
import { doctors } from '../data.js'

const nav = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'records', label: 'Medical Records', icon: FileText },
  { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const appointmentHistory = [
  { doctor: 'Dr. Rajesh Kumar', dept: 'Cardiology', date: 'Jul 14, 2026', status: 'Completed' },
  { doctor: 'Dr. Ayesha Khan', dept: 'Dermatology', date: 'Jun 30, 2026', status: 'Completed' },
  { doctor: 'Dr. Arjun Mehta', dept: 'General Medicine', date: 'Jun 02, 2026', status: 'Cancelled' },
  { doctor: 'Dr. Pooja Singh', dept: 'Gynecology', date: 'May 18, 2026', status: 'Completed' },
]

const records = [
  { name: 'Blood Test Report', date: 'Jul 14, 2026', type: 'Lab Report' },
  { name: 'ECG Summary', date: 'Jul 14, 2026', type: 'Cardiology' },
  { name: 'Prescription — Amoxicillin', date: 'Jun 02, 2026', type: 'Prescription' },
]

export default function Dashboard() {
  const [active, setActive] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-surface dark:bg-night-bg flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-night-card border-r border-slate-100 dark:border-night-border flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-night-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-display font-bold text-xs">HC</span>
            </div>
            <span className="font-display font-bold text-ink dark:text-white">HealthCare</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-ink dark:text-white">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => { setActive(n.id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active === n.id
                  ? 'bg-primary text-white'
                  : 'text-ink-soft dark:text-slate-400 hover:bg-accent dark:hover:bg-white/5'
              }`}
            >
              <n.icon size={17} /> {n.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-night-border">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium text-ink-soft dark:text-slate-400 hover:text-primary px-4 py-2">
            <ArrowLeft size={16} /> Back to Website
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-40 lg:hidden" />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-night-card/90 backdrop-blur border-b border-slate-100 dark:border-night-border px-5 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-ink dark:text-white">
              <Menu size={20} />
            </button>
            <div>
              <h1 className="font-display font-bold text-xl text-ink dark:text-white capitalize">{active}</h1>
              <p className="text-xs text-ink-soft dark:text-slate-500">Welcome back, Rohan</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button className="relative w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300">
              <Bell size={15} />
              <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-primary" />
            </button>
            <Avatar name="Rohan Kapoor" size="sm" />
          </div>
        </header>

        <main className="p-5 lg:p-8">
          {active === 'overview' && <Overview />}
          {active === 'appointments' && <AppointmentsPanel />}
          {active === 'records' && <RecordsPanel />}
          {active === 'prescriptions' && <PrescriptionsPanel />}
          {active === 'billing' && <BillingPanel />}
          {active === 'settings' && <SettingsPanel />}
        </main>
      </div>
    </div>
  )
}

function Overview() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 space-y-6">
        <div className="bg-gradient-to-br from-primary to-secondary rounded-xl3 p-6 text-white flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/80 mb-2">Next Appointment</p>
            <h2 className="font-display font-bold text-2xl mb-1">Dr. Rajesh Kumar — Cardiology</h2>
            <p className="text-sm text-white/85 flex items-center gap-1.5"><Clock3 size={14} /> Tomorrow, 10:00 AM</p>
          </div>
          <button className="bg-white text-primary font-display font-semibold text-sm px-5 py-2.5 rounded-full shrink-0">
            Reschedule
          </button>
        </div>

        <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
          <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Appointment History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink-soft dark:text-slate-500 border-b border-slate-100 dark:border-night-border">
                  <th className="pb-3 font-medium">Doctor</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointmentHistory.map((a) => (
                  <tr key={a.date} className="border-b border-slate-50 dark:border-night-border last:border-0">
                    <td className="py-3.5 text-ink dark:text-white font-medium">{a.doctor}</td>
                    <td className="py-3.5 text-ink-soft dark:text-slate-400">{a.dept}</td>
                    <td className="py-3.5 text-ink-soft dark:text-slate-400">{a.date}</td>
                    <td className="py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        a.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <BMICalculator />
        <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
          <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Care Team</h3>
          <div className="space-y-3">
            {doctors.slice(0, 3).map((d) => (
              <div key={d.name} className="flex items-center gap-3">
                <Avatar name={d.name} size="sm" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-ink dark:text-white truncate">{d.name}</div>
                  <div className="text-xs text-ink-soft dark:text-slate-500">{d.dept}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AppointmentsPanel() {
  return (
    <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">All Appointments</h3>
      <div className="space-y-3">
        {appointmentHistory.map((a) => (
          <div key={a.date} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-night-bg">
            <div className="flex items-center gap-3">
              <Avatar name={a.doctor} size="sm" />
              <div>
                <div className="text-sm font-medium text-ink dark:text-white">{a.doctor}</div>
                <div className="text-xs text-ink-soft dark:text-slate-500">{a.dept} · {a.date}</div>
              </div>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              a.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-red-500/10 text-red-500'
            }`}>
              {a.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecordsPanel() {
  return (
    <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Medical Records</h3>
      <div className="space-y-3">
        {records.map((r) => (
          <div key={r.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-night-bg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent dark:bg-primary/15 flex items-center justify-center">
                <FileText size={17} className="text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-ink dark:text-white">{r.name}</div>
                <div className="text-xs text-ink-soft dark:text-slate-500">{r.type} · {r.date}</div>
              </div>
            </div>
            <button className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink dark:text-white">
              <Download size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function PrescriptionsPanel() {
  return (
    <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Active Prescriptions</h3>
      <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-night-bg">
        <Pill size={20} className="text-primary" />
        <div>
          <div className="text-sm font-medium text-ink dark:text-white">Amoxicillin 500mg — 3x daily, 7 days</div>
          <div className="text-xs text-ink-soft dark:text-slate-500">Prescribed by Dr. Arjun Mehta · Jun 02, 2026</div>
        </div>
        <CheckCircle2 size={18} className="text-success ml-auto shrink-0" />
      </div>
    </div>
  )
}

function BillingPanel() {
  return (
    <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Billing &amp; Insurance</h3>
      <p className="text-sm text-ink-soft dark:text-slate-400">
        Your Monthly membership is active. Next billing date: August 1, 2026. Insurance: StarHealth (Cashless).
      </p>
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Account Settings</h3>
      <p className="text-sm text-ink-soft dark:text-slate-400">
        Update your contact details, notification preferences, and password from here.
      </p>
    </div>
  )
}
