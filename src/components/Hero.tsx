import { motion } from 'motion/react'
import CTAButton from './CTAButton'

type HeroProps = {
  restaurantName: string
  tagline: string
  backgroundImage: string
  ctaLabel: string
  ctaHref: string
}

function Hero({ restaurantName, tagline, backgroundImage, ctaLabel, ctaHref }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-20 items-center justify-center px-6 text-center"
    >
      <img
        src={backgroundImage}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-brand-charcoal/60" />
      <div className="relative flex flex-col items-center gap-6">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '-0.025em' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="font-display text-5xl font-semibold text-white sm:text-6xl"
        >
          {restaurantName}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0em' }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="max-w-xl text-lg text-white/90 sm:text-xl"
        >
          {tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.8, ease: 'easeOut' }}
        >
          <CTAButton href={ctaHref} className="mt-2">
            {ctaLabel}
          </CTAButton>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
