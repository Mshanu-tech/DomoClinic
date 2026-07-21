import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Mail, Stethoscope, CalendarDays, Clock, MessageSquare, CheckCircle2 } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { departments, doctors } from '../../data.js'

const fieldIcons = { name: User, phone: Phone, email: Mail, department: Stethoscope, date: CalendarDays, time: Clock, message: MessageSquare }

export default function AppointmentForm({ embedded = false }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()
  const [submitted, setSubmitted] = useState(false)
  const selectedDept = watch('department')

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900))
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputClass =
    'w-full bg-slate-50 dark:bg-night-bg border border-slate-200 dark:border-night-border rounded-xl pl-11 pr-4 py-3 text-sm text-ink dark:text-white placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors'
  const errClass = 'text-xs text-red-500 mt-1'

  return (
    <div className={embedded ? '' : 'bg-white dark:bg-night-card rounded-xl3 shadow-card border border-slate-100 dark:border-night-border p-7'}>
      {!embedded && (
        <>
          <h3 className="font-display font-bold text-xl text-ink dark:text-white mb-1">Book an Appointment</h3>
          <p className="text-sm text-ink-soft dark:text-slate-400 mb-6">We're here to help. Choose a time that works for you.</p>
        </>
      )}

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center py-10"
          >
            <CheckCircle2 size={44} className="text-success mb-3" />
            <h4 className="font-display font-semibold text-lg text-ink dark:text-white">Appointment Requested!</h4>
            <p className="text-sm text-ink-soft dark:text-slate-400 mt-1">
              Our care team will confirm your slot by phone or email shortly.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
                <input
                  {...register('name', { required: 'Please enter your name' })}
                  placeholder="Your Name"
                  className={inputClass}
                />
              </div>
              {errors.name && <p className={errClass}>{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
                  <input
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: { value: /^[0-9+\-\s]{7,15}$/, message: 'Enter a valid phone number' },
                    })}
                    placeholder="Phone Number"
                    className={inputClass}
                  />
                </div>
                {errors.phone && <p className={errClass}>{errors.phone.message}</p>}
              </div>
              <div>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                    })}
                    placeholder="Email Address"
                    className={inputClass}
                  />
                </div>
                {errors.email && <p className={errClass}>{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="relative">
                  <Stethoscope size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft z-10" />
                  <select
                    {...register('department', { required: 'Select a department' })}
                    className={`${inputClass} appearance-none`}
                    defaultValue=""
                  >
                    <option value="" disabled>Select Department</option>
                    {departments.map((d) => (
                      <option key={d.name} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                {errors.department && <p className={errClass}>{errors.department.message}</p>}
              </div>
              <div>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft z-10" />
                  <select {...register('doctor')} className={`${inputClass} appearance-none`} defaultValue="">
                    <option value="">Any Available Doctor</option>
                    {doctors
                      .filter((d) => !selectedDept || d.dept.toLowerCase().includes(selectedDept.split(' ')[0].toLowerCase()) || true)
                      .map((d) => (
                        <option key={d.name} value={d.name}>{d.name}</option>
                      ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="relative">
                  <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft z-10" />
                  <input
                    type="date"
                    {...register('date', { required: 'Select a date' })}
                    className={inputClass}
                  />
                </div>
                {errors.date && <p className={errClass}>{errors.date.message}</p>}
              </div>
              <div>
                <div className="relative">
                  <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft z-10" />
                  <input
                    type="time"
                    {...register('time', { required: 'Select a time' })}
                    className={inputClass}
                  />
                </div>
                {errors.time && <p className={errClass}>{errors.time.message}</p>}
              </div>
            </div>

            <div className="relative">
              <MessageSquare size={16} className="absolute left-4 top-3.5 text-ink-soft" />
              <textarea
                {...register('message')}
                placeholder="Message (optional)"
                rows={3}
                className={`${inputClass} py-3 resize-none`}
              />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center">
              {isSubmitting ? 'Booking...' : 'Book Appointment'}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
