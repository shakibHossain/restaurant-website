import type { ReactNode } from 'react'

type SectionHeadingProps = {
  children: ReactNode
  align?: 'left' | 'center'
  variant?: 'charcoal' | 'white'
  className?: string
}

function SectionHeading({
  children,
  align = 'left',
  variant = 'charcoal',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : ''
  const colorClass = variant === 'white' ? 'text-white' : 'text-brand-charcoal'

  return (
    <h2
      className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${colorClass} ${alignClass} ${className}`}
    >
      {children}
    </h2>
  )
}

export default SectionHeading
