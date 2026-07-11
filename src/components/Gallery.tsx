import { motion } from 'motion/react'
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
              <motion.img
                key={`${image.id}-${index}`}
                src={image.src}
                alt={isDuplicate ? '' : image.alt}
                aria-hidden={isDuplicate}
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.3 }}
                className="aspect-4/5 w-96 flex-none rounded-lg object-cover sm:w-lg"
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Gallery
