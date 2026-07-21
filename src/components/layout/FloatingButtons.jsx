import { motion } from 'framer-motion'
import { MessageCircle, Phone, CalendarPlus } from 'lucide-react'
import { emergencyNumber } from '../../data.js'

export default function FloatingButtons({ variant = 'desktop' }) {
  const isMobile = variant === 'mobile'

  return (
    <div
      className={`fixed z-40 flex flex-col gap-3 ${
        isMobile ? 'right-4 bottom-24' : 'right-6 bottom-8'
      }`}
    >
      {!isMobile && (
        <motion.a
          href="#appointment"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-primary text-white shadow-card flex items-center justify-center"
          aria-label="Book appointment"
        >
          <CalendarPlus size={22} />
        </motion.a>
      )}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={`rounded-full bg-success text-white shadow-card flex items-center justify-center ${
          isMobile ? 'w-12 h-12' : 'w-14 h-14'
        }`}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={isMobile ? 18 : 22} />
      </motion.a>
      <motion.a
        href={`tel:${emergencyNumber.replace(/\s/g, '')}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={`rounded-full bg-ink dark:bg-white text-white dark:text-ink shadow-card flex items-center justify-center ${
          isMobile ? 'w-12 h-12' : 'w-14 h-14'
        }`}
        aria-label="Call emergency number"
      >
        <Phone size={isMobile ? 18 : 22} />
      </motion.a>
    </div>
  )
}
