const palette = [
  'from-blue-500 to-cyan-400',
  'from-cyan-500 to-emerald-400',
  'from-indigo-500 to-blue-400',
  'from-sky-500 to-teal-400',
  'from-blue-600 to-indigo-400',
]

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

export default function Avatar({ name, size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-24 h-24 text-2xl',
    xl: 'w-full aspect-[4/5] text-5xl rounded-xl2',
  }
  const gradient = palette[hashIndex(name, palette.length)]

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-white font-display font-bold shrink-0 ${sizes[size]} ${className}`}
    >
      {initials(name)}
    </div>
  )
}
