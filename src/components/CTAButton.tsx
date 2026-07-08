import type { ReactNode } from 'react'

type CTAButtonProps = {
  href: string
  children: ReactNode
  size?: 'sm' | 'lg'
  className?: string
}

function CTAButton({ href, children, size = 'lg', className = '' }: CTAButtonProps) {
  const sizeClasses =
    size === 'lg' ? 'px-8 py-3 tracking-wide text-brand-charcoal-dark' : 'px-5 py-2 text-white'

  return (
    <a
      href={href}
      className={`rounded-full bg-brand-accent text-sm font-medium transition hover:bg-brand-accent-dark ${sizeClasses} ${className}`}
    >
      {children}
    </a>
  )
}

export default CTAButton
