import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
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
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > window.innerHeight)
  })

  const textColor = scrolled ? 'text-brand-charcoal' : 'text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-brand-charcoal/10 bg-brand-cream/95 backdrop-blur' : 'bg-black/20'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className={`font-display text-lg font-semibold ${textColor}`}>
          {restaurantName}
        </a>
        <nav className="hidden items-center gap-8 sm:flex">
          {links.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial="rest"
              whileHover="hover"
              className={`relative text-sm font-medium ${textColor}`}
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
        <div className="flex items-center gap-3">
          <CTAButton href="#reservation" size="sm">
            Reserve
          </CTAButton>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className={`sm:hidden ${textColor}`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav className="absolute inset-x-0 top-full border-t border-brand-charcoal/10 bg-brand-cream sm:hidden">
          <div className="flex flex-col px-6 py-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-3 text-sm font-medium text-brand-charcoal"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

export default NavBar
