import { motion } from 'motion/react'

type AboutProps = {
  heading: string
  quote: string
  body: string
  image: string
}

function About({ heading, quote, body, image }: AboutProps) {
  return (
    <section id="about" className="relative aspect-4/5 scroll-mt-20 overflow-hidden sm:aspect-2/1">
      <motion.img
        src={image}
        alt="Warmly lit restaurant dining room interior"
        loading="lazy"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 20, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-brand-charcoal/70" />
      <div className="relative flex h-full items-center justify-center px-6 py-12">
        <div className="w-full p-8 text-center sm:max-w-3xl sm:px-12 sm:py-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.3, delay: 0, ease: 'easeOut' }}
            className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            {heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
            className="mt-4 font-display text-xl italic text-white sm:text-2xl"
          >
            {quote}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
            className="mt-4 text-lg leading-relaxed text-white/90"
          >
            {body}
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default About
