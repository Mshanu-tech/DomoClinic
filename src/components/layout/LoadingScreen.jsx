import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-surface dark:bg-night-bg flex flex-col items-center justify-center"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
            <span className="text-white font-display font-bold text-sm">HC</span>
          </div>
          <svg width="220" height="60" viewBox="0 0 220 60" fill="none">
            <path
              d="M0 30 H70 L85 5 L100 55 L115 30 L130 45 L145 30 H220"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="400"
              strokeDashoffset="400"
              className="animate-pulseLine"
            />
          </svg>
          <p className="mt-4 font-mono text-xs tracking-widest uppercase text-ink-soft dark:text-slate-400">
            Preparing your care team
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
