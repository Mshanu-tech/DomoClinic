import { motion } from 'framer-motion'

const directions = {
  up: { y: 32, x: 0 },
  left: { y: 0, x: 48 },
  right: { y: 0, x: -48 },
  scale: { y: 0, x: 0, scale: 0.92 },
}

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
  as: Component = motion.div,
}) {
  const offset = directions[direction] || directions.up

  return (
    <Component
      initial={{ opacity: 0, ...offset, scale: offset.scale ?? 1 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  )
}
