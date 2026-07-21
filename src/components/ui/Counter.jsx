import { useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'

export default function Counter({ end, suffix = '', decimals = 0, duration = 2.4, className = '' }) {
  const [started, setStarted] = useState(false)

  return (
    <motion.span
      className={className}
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true, amount: 0.6 }}
    >
      {started ? (
        <CountUp end={end} duration={duration} decimals={decimals} suffix={suffix} separator="," />
      ) : (
        `0${suffix}`
      )}
    </motion.span>
  )
}
