import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <Reveal className={`max-w-2xl mb-12 ${alignment} ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="w-6 h-0.5 bg-primary rounded-full" />
          <span className="text-primary dark:text-primary-light font-semibold text-sm tracking-wide uppercase">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display font-bold text-3xl md:text-4xl text-ink dark:text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-ink-soft dark:text-slate-400 text-base leading-relaxed">{subtitle}</p>
      )}
    </Reveal>
  )
}
