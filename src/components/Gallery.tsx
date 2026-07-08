import type { GalleryImage } from '../content'
import SectionHeading from './SectionHeading'

type GalleryProps = {
  images: GalleryImage[]
}

function Gallery({ images }: GalleryProps) {
  const track = [...images, ...images]

  return (
    <section id="gallery" className="scroll-mt-20 py-24">
      <SectionHeading align="center" className="mx-auto max-w-6xl px-6">
        Gallery
      </SectionHeading>
      <div className="mt-12 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 px-6 hover:[animation-play-state:paused]">
          {track.map((image, index) => {
            const isDuplicate = index >= images.length
            return (
              <img
                key={`${image.id}-${index}`}
                src={image.src}
                alt={isDuplicate ? '' : image.alt}
                aria-hidden={isDuplicate}
                loading="lazy"
                className="aspect-4/3 w-72 flex-none rounded-lg object-cover sm:w-96"
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Gallery
