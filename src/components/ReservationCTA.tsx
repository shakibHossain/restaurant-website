import CTAButton from './CTAButton'
import SectionHeading from './SectionHeading'

type ReservationCTAProps = {
  heading: string
  subheading: string
  ctaLabel: string
  ctaHref: string
}

function ReservationCTA({ heading, subheading, ctaLabel, ctaHref }: ReservationCTAProps) {
  return (
    <section id="reservation" className="scroll-mt-20 bg-brand-charcoal px-6 py-24 text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <SectionHeading variant="white">{heading}</SectionHeading>
        <p className="text-lg text-white/80">{subheading}</p>
        <CTAButton href={ctaHref} className="mt-2">
          {ctaLabel}
        </CTAButton>
      </div>
    </section>
  )
}

export default ReservationCTA
