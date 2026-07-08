import { toTelHref } from '../content'

type FooterProps = {
  restaurantName: string
  phone: string
  address: string
}

function Footer({ restaurantName, phone, address }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="px-6 py-10 text-center text-sm text-neutral-500">
      <p className="font-display font-medium text-brand-charcoal">{restaurantName}</p>
      <p className="mt-2">
        {address} · <a href={toTelHref(phone)} className="hover:text-neutral-900">{phone}</a>
      </p>
      <p className="mt-4">© {year} {restaurantName}. All rights reserved.</p>
    </footer>
  )
}

export default Footer
