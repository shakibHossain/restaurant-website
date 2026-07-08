type AboutProps = {
  heading: string
  quote: string
  body: string
  image: string
}

function About({ heading, quote, body, image }: AboutProps) {
  return (
    <section id="about" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-6 py-24 sm:grid-cols-2 sm:items-center sm:gap-16">
      <div className="relative">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-lg bg-brand-accent sm:translate-x-6 sm:translate-y-6" />
        <img
          src={image}
          alt="Lounge seating at a rooftop restaurant in Dhaka"
          loading="lazy"
          className="relative aspect-4/5 w-full rounded-lg object-cover"
        />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-brand-charcoal sm:text-5xl">
          {heading}
        </h2>
        <p className="font-display text-xl italic text-brand-accent-dark sm:text-2xl">{quote}</p>
        <p className="text-lg leading-relaxed text-neutral-600">{body}</p>
      </div>
    </section>
  )
}

export default About
