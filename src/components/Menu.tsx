import type { MenuItem } from '../content'
import MenuCard from './MenuCard'
import SectionHeading from './SectionHeading'

type MenuProps = {
  dishes: MenuItem[]
}

function Menu({ dishes }: MenuProps) {
  return (
    <section id="menu" className="scroll-mt-20 bg-brand-cream px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading align="center">Menu Highlights</SectionHeading>
        <div className="mt-12 divide-y divide-brand-charcoal/10">
          {dishes.map((dish) => (
            <MenuCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
