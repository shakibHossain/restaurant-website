import { toTelHref, type DayHours } from '../content'
import SectionHeading from './SectionHeading'

type HoursLocationProps = {
  hours: DayHours[]
  address: string
  phone: string
}

function HoursLocation({ hours, address, phone }: HoursLocationProps) {
  return (
    <section id="hours" className="scroll-mt-20 bg-brand-cream px-6 py-24">
      <div className="mx-auto grid max-w-4xl gap-12 sm:grid-cols-2">
        <div>
          <SectionHeading>Hours</SectionHeading>
          <dl className="mt-8 flex flex-col gap-3">
            {hours.map(({ day, hours: dayHours }) => (
              <div key={day} className="flex justify-between gap-4 text-neutral-600">
                <dt className="font-medium text-neutral-900">{day}</dt>
                <dd>{dayHours}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <SectionHeading>Location</SectionHeading>
          <div className="mt-8 flex flex-col gap-3 text-neutral-600">
            <p>{address}</p>
            <a href={toTelHref(phone)} className="hover:text-neutral-900">
              {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HoursLocation
