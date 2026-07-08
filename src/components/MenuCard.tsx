import type { MenuItem } from '../content'

type MenuCardProps = {
  dish: MenuItem
}

function MenuCard({ dish }: MenuCardProps) {
  return (
    <article className="flex items-baseline justify-between gap-6 py-5">
      <div>
        <h3 className="font-display text-lg font-semibold text-brand-charcoal">{dish.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-neutral-600">{dish.description}</p>
      </div>
      <span className="whitespace-nowrap text-lg font-semibold text-brand-accent-dark">
        {dish.price}
      </span>
    </article>
  )
}

export default MenuCard
