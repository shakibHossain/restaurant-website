import { motion } from 'motion/react'
import CTAButton from './CTAButton'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Hours', href: '#hours' },
]

type NavBarProps = {
  restaurantName: string
}

function NavBar({ restaurantName }: NavBarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-charcoal/10 bg-brand-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-lg font-semibold text-brand-charcoal">
          {restaurantName}
        </a>
        <nav className="hidden items-center gap-8 sm:flex">
          {links.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial="rest"
              whileHover="hover"
              className="relative text-sm font-medium text-brand-charcoal"
            >
              {link.label}
              <motion.span
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                style={{ originX: 0 }}
                className="absolute -bottom-1 left-0 h-px w-full bg-brand-accent-dark"
              />
            </motion.a>
          ))}
        </nav>
        <CTAButton href="#reservation" size="sm">
          Reserve
        </CTAButton>
      </div>
    </header>
  )
}

export default NavBar
