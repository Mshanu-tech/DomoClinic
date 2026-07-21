import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Phone, LayoutDashboard, ShieldCheck } from 'lucide-react'
import { emergencyNumber } from '../../data.js'

const links = [
  { label: 'About Us', to: '#about' },
  { label: 'Departments', to: '#departments' },
  { label: 'Testimonials', to: '#testimonials' },
  { label: 'Health Blog', to: '#blog' },
  { label: 'FAQ', to: '#faq' },
  { label: 'Contact Us', to: '#contact' },
]

export default function MobileMenu({ open, onClose, onNavigate }) {
  const handleAnchor = (href) => {
    onClose()
    // give overlay time to close before the tab switch scrolls
    setTimeout(() => {
      onNavigate?.('home')
      setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 60)
    }, 150)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden fixed inset-0 z-[70] bg-white dark:bg-night-bg flex flex-col"
        >
          <div className="flex items-center justify-between px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-4 border-b border-slate-100 dark:border-night-border">
            <span className="font-display font-bold text-lg text-ink dark:text-white">Menu</span>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-night-card flex items-center justify-center text-ink dark:text-white"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
            {links.map((l, i) => (
              <motion.button
                key={l.to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleAnchor(l.to)}
                className="w-full text-left font-display text-2xl text-ink dark:text-white py-3 border-b border-slate-50 dark:border-night-border"
              >
                {l.label}
              </motion.button>
            ))}

            <div className="pt-6 flex flex-col gap-3">
              <Link
                to="/dashboard"
                onClick={onClose}
                className="flex items-center gap-3 bg-accent dark:bg-primary/10 rounded-xl2 px-4 py-3.5 text-primary dark:text-primary-light font-semibold"
              >
                <LayoutDashboard size={18} /> Patient Dashboard
              </Link>
              <Link
                to="/admin"
                onClick={onClose}
                className="flex items-center gap-3 bg-slate-100 dark:bg-night-card rounded-xl2 px-4 py-3.5 text-ink dark:text-white font-semibold"
              >
                <ShieldCheck size={18} /> Admin Dashboard
              </Link>
            </div>
          </nav>

          <a
            href={`tel:${emergencyNumber.replace(/\s/g, '')}`}
            className="m-5 flex items-center justify-center gap-2 bg-ink dark:bg-white text-white dark:text-ink font-display text-lg tracking-wide py-4 rounded-xl2"
          >
            <Phone size={18} /> Emergency: {emergencyNumber}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
