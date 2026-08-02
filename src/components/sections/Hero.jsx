import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowRight, ShieldCheck, Clock, HeartHandshake, Activity } from 'lucide-react'
import Button from '../ui/Button.jsx'

const trustRow = [
  { icon: ShieldCheck, title: 'Trusted Care', desc: 'Experienced Doctors' },
  { icon: Clock, title: '24/7 Support', desc: 'Always Here For You' },
  { icon: HeartHandshake, title: 'Patient First', desc: 'Your Health Is Our Priority' },
]

export default function Hero() {
  const blobRef = useRef(null)
  const blob2Ref = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40
      gsap.to(blobRef.current, { x, y, duration: 1.2, ease: 'power3.out' })
      gsap.to(blob2Ref.current, { x: -x * 0.6, y: -y * 0.6, duration: 1.4, ease: 'power3.out' })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 bg-gradient-to-b from-accent/60 to-surface dark:from-primary/10 dark:to-night-bg">
      <div ref={blobRef} className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div ref={blob2Ref} className="absolute top-40 right-0 w-[360px] h-[360px] bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/70 dark:bg-white/5 backdrop-blur px-4 py-2 rounded-full mb-6 shadow-soft"
          >
            <Activity size={14} className="text-primary" />
            <span className="text-sm font-medium text-primary">Welcome to HealthCare Clinic</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-5xl md:text-6xl leading-[1.05] text-ink dark:text-white"
          >
            Your Health,
            <br />
            Our <span className="text-primary">Priority</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-ink-soft dark:text-slate-400 text-lg max-w-md leading-relaxed"
          >
            We provide comprehensive healthcare services with compassion, excellence, and advanced technology —
            for every stage of your family's life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button as="a" href="#appointment">
              Book Appointment <ArrowRight size={16} />
            </Button>
            <Button as="a" href="#services" variant="secondary">
              Explore Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid grid-cols-3 gap-4 max-w-lg"
          >
            {trustRow.map((t) => (
              <div key={t.title} className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white dark:bg-night-card shadow-soft flex items-center justify-center shrink-0">
                  <t.icon size={16} className="text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-ink dark:text-white leading-tight">{t.title}</div>
                  <div className="text-xs text-ink-soft dark:text-slate-500 leading-tight mt-0.5">{t.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
<div className="relative h-[650px] rounded-[32px] overflow-hidden shadow-card bg-slate-100 flex items-center justify-center">

  {/* Background image */}
  <img
    src="/images/doctor-child.png"
    alt="Doctor and patient"
    className="w-full h-full object-cover object-center"
    loading="eager"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-cyan-100/10" />

  {/* Heart rate card */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 5, repeat: Infinity }}
    className="absolute top-8 left-8 glass rounded-3xl px-6 py-4 shadow-xl"
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
        <Activity className="text-green-500" size={20} />
      </div>

      <div>
        <p className="text-gray-500 text-sm">Heart Rate</p>
        <h3 className="font-bold text-2xl">72 bpm</h3>
      </div>
    </div>
  </motion.div>

  {/* Expert doctor card */}
  <motion.div
    animate={{ y: [0, 12, 0] }}
    transition={{ duration: 6, repeat: Infinity }}
    className="absolute bottom-10 left-8 bg-blue-600 text-white rounded-3xl p-6 w-[260px]"
  >
    <h3 className="text-xl font-bold">Expert Doctors</h3>

    <p className="text-sm mt-2 opacity-90">
      Our team of specialists is here to care for you.
    </p>

    <div className="flex mt-4">
      <img
        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
        alt="Doctor avatar"
        className="w-10 h-10 rounded-full border-2 border-white object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
        alt="Doctor avatar"
        className="w-10 h-10 rounded-full border-2 border-white -ml-3 object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80"
        alt="Doctor avatar"
        className="w-10 h-10 rounded-full border-2 border-white -ml-3 object-cover"
      />
    </div>
  </motion.div>

  {/* Appointment card */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 6, repeat: Infinity }}
    className="absolute bottom-8 right-8 glass rounded-3xl p-5 shadow-xl"
  >
    <p className="text-gray-500 text-sm">Next Appointment</p>

    <h3 className="font-bold text-xl">
      Tomorrow
    </h3>

    <p className="text-blue-600 font-semibold">
      10:00 AM
    </p>
  </motion.div>

</div>


        </motion.div>
      </div>
    </section>
  )
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="200" fill="none" />
      <circle cx="290" cy="110" r="70" fill="#2563EB" opacity="0.08" />
      <circle cx="110" cy="310" r="90" fill="#06B6D4" opacity="0.1" />
      {/* doctor */}
      <g transform="translate(90,60)">
        <rect x="30" y="90" width="120" height="170" rx="40" fill="#FFFFFF" />
        <rect x="30" y="90" width="120" height="170" rx="40" fill="#2563EB" opacity="0.06" />
        <circle cx="90" cy="55" r="45" fill="#FDE1C7" />
        <path d="M45 55a45 45 0 0 1 90 0v10H45z" fill="#0F172A" opacity="0.85" />
        <rect x="70" y="140" width="40" height="60" rx="10" fill="#06B6D4" opacity="0.5" />
        <circle cx="90" cy="150" r="10" fill="none" stroke="#2563EB" strokeWidth="4" />
        <path d="M60 150 q30 40 60 0" fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* patient */}
      <g transform="translate(210,150)">
        <rect x="10" y="70" width="100" height="140" rx="36" fill="#FFFFFF" />
        <rect x="10" y="70" width="100" height="140" rx="36" fill="#10B981" opacity="0.08" />
        <circle cx="60" cy="40" r="36" fill="#F4C9A1" />
        <path d="M24 40a36 36 0 0 1 72 0v6H24z" fill="#3B2417" />
      </g>
      {/* heartbeat line across the middle */}
      <path
        d="M20 230 H150 L165 200 L185 260 L205 230 L220 245 L235 230 H380"
        fill="none"
        stroke="#2563EB"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  )
}
