import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, Stethoscope, Users, Building2, CreditCard, BarChart3,
  Bell, Settings, ArrowLeft, Sun, Moon, Menu, X, TrendingUp, TrendingDown,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import { doctors } from '../data.js'

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const kpis = [
  { label: 'Total Appointments', value: '1,284', delta: '+12.4%', up: true },
  { label: 'Active Patients', value: '20,412', delta: '+4.8%', up: true },
  { label: 'Monthly Revenue', value: '$84,210', delta: '+8.1%', up: true },
  { label: 'Cancellations', value: '2.3%', delta: '-0.6%', up: false },
]

const revenueData = [42, 55, 48, 63, 58, 70, 66, 78, 74, 85, 80, 92]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const recentAppointments = [
  { patient: 'Sonal Bhatt', doctor: 'Dr. Rajesh Kumar', time: '10:00 AM', status: 'Confirmed' },
  { patient: 'Imran Sheikh', doctor: 'Dr. Ayesha Khan', time: '11:15 AM', status: 'Pending' },
  { patient: 'Latika Rao', doctor: 'Dr. Pooja Singh', time: '1:30 PM', status: 'Confirmed' },
  { patient: 'Devansh Mehra', doctor: 'Dr. Arjun Mehta', time: '3:00 PM', status: 'Cancelled' },
]

export default function Admin() {
  const [active, setActive] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-surface dark:bg-night-bg flex">
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-ink dark:bg-night-card text-slate-300 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-display font-bold text-xs">HC</span>
            </div>
            <span className="font-display font-bold text-white">Admin Panel</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => { setActive(n.id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active === n.id ? 'bg-primary text-white' : 'hover:bg-white/5'
              }`}
            >
              <n.icon size={17} /> {n.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium hover:text-white px-4 py-2">
            <ArrowLeft size={16} /> Back to Website
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-40 lg:hidden" />
      )}

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-night-card/90 backdrop-blur border-b border-slate-100 dark:border-night-border px-5 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-ink dark:text-white">
              <Menu size={20} />
            </button>
            <h1 className="font-display font-bold text-xl text-ink dark:text-white capitalize">{active}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button className="relative w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300">
              <Bell size={15} />
              <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-primary" />
            </button>
            <Avatar name="Admin User" size="sm" />
          </div>
        </header>

        <main className="p-5 lg:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {kpis.map((k) => (
              <div key={k.label} className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-5">
                <p className="text-xs text-ink-soft dark:text-slate-500 mb-2">{k.label}</p>
                <div className="flex items-end justify-between">
                  <span className="font-display font-bold text-2xl text-ink dark:text-white">{k.value}</span>
                  <span className={`flex items-center gap-1 text-xs font-semibold ${k.up ? 'text-success' : 'text-red-500'}`}>
                    {k.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />} {k.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-ink dark:text-white">Revenue Overview</h3>
                <span className="text-xs text-ink-soft dark:text-slate-500">Last 12 months</span>
              </div>
              <RevenueChart data={revenueData} labels={months} />
            </div>

            <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
              <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Top Doctors</h3>
              <div className="space-y-4">
                {doctors.slice(0, 4).map((d) => (
                  <div key={d.name} className="flex items-center gap-3">
                    <Avatar name={d.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-ink dark:text-white truncate">{d.name}</div>
                      <div className="text-xs text-ink-soft dark:text-slate-500">{d.dept}</div>
                    </div>
                    <span className="text-xs font-semibold text-primary">{d.rating}★</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-night-card rounded-xl2 border border-slate-100 dark:border-night-border p-6">
            <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Recent Appointments</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-ink-soft dark:text-slate-500 border-b border-slate-100 dark:border-night-border">
                    <th className="pb-3 font-medium">Patient</th>
                    <th className="pb-3 font-medium">Doctor</th>
                    <th className="pb-3 font-medium">Time</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAppointments.map((a) => (
                    <tr key={a.patient} className="border-b border-slate-50 dark:border-night-border last:border-0">
                      <td className="py-3.5 text-ink dark:text-white font-medium">{a.patient}</td>
                      <td className="py-3.5 text-ink-soft dark:text-slate-400">{a.doctor}</td>
                      <td className="py-3.5 text-ink-soft dark:text-slate-400">{a.time}</td>
                      <td className="py-3.5">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          a.status === 'Confirmed' ? 'bg-success/10 text-success' :
                          a.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'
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
        </main>
      </div>
    </div>
  )
}

function RevenueChart({ data, labels }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-2 h-48">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
          <div className="w-full flex items-end h-40">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-primary to-secondary group-hover:opacity-80 transition-opacity"
              style={{ height: `${(v / max) * 100}%` }}
            />
          </div>
          <span className="text-[9px] text-ink-soft dark:text-slate-500">{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}
