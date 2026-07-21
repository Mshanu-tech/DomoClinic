import { useState } from 'react'
import { Facebook, Twitter, Instagram, Linkedin, HeartPulse, Send } from 'lucide-react'
import { clinicInfo } from '../../data.js'

const quickLinks = ['About Us', 'Our Services', 'Our Doctors', 'Departments', 'Contact Us', 'FAQs']
const deptLinks = ['General Medicine', 'Pediatrics', 'Cardiology', 'Gynecology', 'Orthopedics', 'Dermatology']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <footer className="bg-ink dark:bg-night-surface text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <HeartPulse size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-white text-lg">
                {clinicInfo.name}<span className="text-primary-light"> {clinicInfo.tagline}</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm mb-5">
              We are dedicated to providing high-quality healthcare services with compassion, technology,
              and excellence — for every stage of life.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary flex items-center justify-center transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary-light transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Departments</h4>
            <ul className="space-y-2.5 text-sm">
              {deptLinks.map((l) => (
                <li key={l}>
                  <a href="#departments" className="hover:text-primary-light transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Health tips and clinic updates, once a month.</p>
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="w-10 h-10 shrink-0 rounded-full bg-primary hover:bg-primary-dark flex items-center justify-center transition-colors"
                aria-label="Subscribe"
              >
                <Send size={15} />
              </button>
            </form>
            {sent && <p className="text-success text-xs mt-2">Subscribed! Check your inbox soon.</p>}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {clinicInfo.name} Clinic. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
