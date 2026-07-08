import NavBar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import HoursLocation from './components/HoursLocation'
import ReservationCTA from './components/ReservationCTA'
import Footer from './components/Footer'
import { restaurantInfo, about, menuItems, galleryImages, hours, reservation, toTelHref } from './content'

function App() {
  return (
    <main>
      <NavBar restaurantName={restaurantInfo.name} />
      <Hero
        restaurantName={restaurantInfo.name}
        tagline={restaurantInfo.tagline}
        backgroundImage={restaurantInfo.heroImage}
        ctaLabel="Reserve a Table"
        ctaHref="#reservation"
      />
      <About heading={about.heading} quote={about.quote} body={about.body} image={about.image} />
      <Menu dishes={menuItems} />
      <Gallery images={galleryImages} />
      <HoursLocation hours={hours} address={restaurantInfo.address} phone={restaurantInfo.phone} />
      <ReservationCTA
        heading={reservation.heading}
        subheading={reservation.subheading}
        ctaLabel={reservation.ctaLabel}
        ctaHref={toTelHref(restaurantInfo.phone)}
      />
      <Footer restaurantName={restaurantInfo.name} phone={restaurantInfo.phone} address={restaurantInfo.address} />
    </main>
  )
}

export default App
