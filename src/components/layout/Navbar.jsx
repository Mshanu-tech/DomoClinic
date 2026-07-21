import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ChevronDown, Moon, Sun, HeartPulse } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'
import { emergencyNumber } from '../../data.js'
import Button from '../ui/Button.jsx'

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#departments', label: 'Departments' },
  { href: '#appointment', label: 'Appointment' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact Us' },
]

const pagesDropdown = [
  { to: '/dashboard', label: 'Patient Dashboard' },
  { to: '/admin', label: 'Admin Dashboard' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`hidden md:flex fixed top-0 inset-x-0 z-40 justify-center transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <nav
        className={`w-[96%] max-w-7xl flex items-center justify-between px-6 py-2.5 rounded-full transition-all duration-300 ${
          scrolled ? 'glass shadow-soft' : 'bg-transparent'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <HeartPulse size={20} className="text-white" />
          </div>
          <div className="leading-none">
            <div className="font-display font-bold text-lg text-ink dark:text-white">
              Health<span className="text-primary">Care</span>
            </div>
            <div className="text-[9px] tracking-widest uppercase text-ink-soft dark:text-slate-400">
              Multispeciality Clinic
            </div>
          </div>
        </Link>

        <ul className="flex items-center gap-6 font-medium text-sm text-ink-soft dark:text-slate-300">
          {navLinks.slice(0, 6).map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-primary dark:hover:text-primary-light transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li className="relative">
            <button
              onMouseEnter={() => setPagesOpen(true)}
              onMouseLeave={() => setPagesOpen(false)}
              className="flex items-center gap-1 hover:text-primary dark:hover:text-primary-light transition-colors"
            >
              Pages <ChevronDown size={14} />
              <AnimatePresence>
                {pagesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 mt-2 w-52 bg-white dark:bg-night-card rounded-xl shadow-soft border border-slate-100 dark:border-night-border overflow-hidden text-left"
                  >
                    {pagesDropdown.map((p) => (
                      <Link
                        key={p.to}
                        to={p.to}
                        className="block px-4 py-3 text-sm text-ink dark:text-slate-200 hover:bg-accent dark:hover:bg-primary/10"
                      >
                        {p.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink-soft dark:text-slate-300 hover:text-primary transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={`tel:${emergencyNumber.replace(/\s/g, '')}`}
            className="hidden lg:flex items-center gap-2 border border-slate-200 dark:border-night-border rounded-full px-4 py-2 text-sm font-semibold text-ink dark:text-white"
          >
            <Phone size={14} className="text-primary" />
            {emergencyNumber}
          </a>
          <Button as="a" href="#appointment" className="!py-2.5 !px-5 text-sm">
            Book Appointment
          </Button>
        </div>
      </nav>
    </header>
  )
}
