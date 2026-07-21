import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const variants = {
  primary: 'bg-primary hover:bg-primary-dark text-white shadow-card',
  secondary: 'bg-white dark:bg-night-card border border-slate-200 dark:border-night-border text-ink dark:text-white hover:border-primary',
  ghost: 'bg-accent dark:bg-night-card text-primary dark:text-primary-light hover:bg-primary/10',
}

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  magnetic = true,
  className = '',
  children,
  ...props
}) {
  const ref = useRef(null)
  const [ripples, setRipples] = useState([])
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 })
  const sy = useSpring(y, { stiffness: 200, damping: 15 })

  const handleMouseMove = (e) => {
    if (!magnetic || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const id = Date.now()
    setRipples((r) => [
      ...r,
      { id, size, left: e.clientX - rect.left - size / 2, top: e.clientY - rect.top - size / 2 },
    ])
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600)
    props.onClick?.(e)
  }

  return (
    <motion.div style={{ x: sx, y: sy }} className="inline-block">
      <Tag
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
        onClick={handleClick}
        className={`ripple-btn inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded transition-colors duration-200 active:scale-95 ${variants[variant]} ${className}`}
      >
        {children}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-span"
            style={{ width: r.size, height: r.size, left: r.left, top: r.top }}
          />
        ))}
      </Tag>
    </motion.div>
  )
}
