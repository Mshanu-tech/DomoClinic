import { Link } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface dark:bg-night-bg px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
        <HeartPulse size={26} className="text-white" />
      </div>
      <h1 className="font-display font-bold text-4xl text-ink dark:text-white mb-2">404</h1>
      <p className="text-ink-soft dark:text-slate-400 mb-6">This page took a wrong turn at the front desk.</p>
      <Link to="/" className="bg-primary text-white font-display font-semibold px-6 py-3 rounded-full">
        Back to Home
      </Link>
    </div>
  )
}
