import { doctors, testimonials } from '../../data.js'

const palette = [
  'from-blue-500 to-cyan-400',
  'from-cyan-500 to-emerald-400',
  'from-indigo-500 to-blue-400',
  'from-sky-500 to-teal-400',
  'from-blue-600 to-indigo-400',
]

const profileImages = new Map([
  ...doctors.map((doc) => [doc.name, doc.image]),
  ...testimonials.map((t) => [t.name, t.image]),
  ['Rohan Kapoor', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'],
  ['Admin User', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'],
])

function initials(name) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
}

function hashIndex(str, mod) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % mod
  return h
}

export default function Avatar({ name, size = 'md', className = '', image }) {
  const sizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-24 h-24 text-2xl',
    xl: 'w-full aspect-[4/5] text-5xl',
  }
  const gradient = palette[hashIndex(name, palette.length)]
  const resolvedImage = image || profileImages.get(name)
  const shapeClass = size === 'xl' ? 'rounded-xl2' : 'rounded-full'

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} text-white font-display font-bold shrink-0 ${sizes[size]} ${shapeClass} ${className}`}
    >
      {resolvedImage ? (
        <img src={resolvedImage} alt={name} loading="lazy" className="w-full h-full object-cover" />
      ) : (
        initials(name)
      )}
    </div>
  )
}
