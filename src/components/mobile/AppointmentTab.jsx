import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarHeart, X } from 'lucide-react'
import AppointmentForm from '../sections/AppointmentForm.jsx'

export default function AppointmentTab() {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <div className="px-4 pt-5 pb-8">
      <h1 className="font-display font-bold text-2xl text-ink dark:text-white mb-1">Appointments</h1>
      <p className="text-sm text-ink-soft dark:text-slate-400 mb-5">Book a new visit or check today's slots.</p>

      <button
        onClick={() => setSheetOpen(true)}
        className="w-full bg-gradient-to-br from-primary to-secondary rounded-xl3 p-6 text-white text-left mb-6 relative overflow-hidden"
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full" />
        <CalendarHeart size={26} className="mb-3 relative" />
        <div className="font-display font-semibold text-lg relative">New Appointment</div>
        <div className="text-sm text-white/80 relative mt-1">Tap to open the booking form</div>
      </button>

      <h3 className="font-display font-semibold text-ink dark:text-white mb-3">Today's Availability</h3>
      <div className="space-y-3">
        {['9:00 AM', '11:30 AM', '2:00 PM', '4:30 PM'].map((time) => (
          <div key={time} className="flex items-center justify-between bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-4">
            <div>
              <div className="font-display font-semibold text-ink dark:text-white">{time}</div>
              <div className="text-xs text-ink-soft dark:text-slate-500">General Medicine · Available</div>
            </div>
            <button
              onClick={() => setSheetOpen(true)}
              className="text-xs font-semibold bg-accent dark:bg-primary/15 text-primary px-4 py-2 rounded-full"
            >
              Select
            </button>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
              className="fixed inset-0 bg-black/50 z-[80]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120) setSheetOpen(false)
              }}
              className="fixed bottom-0 inset-x-0 z-[90] bg-white dark:bg-night-card rounded-t-3xl max-h-[88vh] overflow-y-auto app-scroll"
            >
              <div className="sticky top-0 bg-white dark:bg-night-card pt-3 pb-2 flex flex-col items-center border-b border-slate-100 dark:border-night-border">
                <span className="w-10 h-1.5 rounded-full bg-slate-200 dark:bg-night-border mb-3" />
                <div className="w-full flex items-center justify-between px-5 pb-2">
                  <span className="font-display font-semibold text-lg text-ink dark:text-white">Book Appointment</span>
                  <button onClick={() => setSheetOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-night-bg flex items-center justify-center">
                    <X size={15} className="text-ink dark:text-white" />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <AppointmentForm embedded />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
