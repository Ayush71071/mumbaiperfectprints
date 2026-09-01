import { useState } from 'react'
import Lightbox from './Lightbox'
import { ArrowRightIcon } from './Icons'
import { galleryItems } from '../data/site'

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="gallery" className="scroll-mt-28 bg-white pb-16 md:pb-20 lg:pb-24">
      <div className="container-site">
        <header className="reveal text-center">
          <h2 className="section-title">Our Work Speaks</h2>
          <span className="gradient-divider block" aria-hidden="true" />
        </header>

        {/* 5-up strip on desktop, 3-up tablet, 2-up mobile */}
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {galleryItems.map((item, i) => (
            <li
              key={item.src}
              className="reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group relative block aspect-square w-full overflow-hidden rounded-2xl
                  bg-bglight shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                aria-label={`View larger: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width="600"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/75 to-transparent
                    px-3 pb-3 pt-8 text-left font-display text-[14px] font-medium text-white transition-transform
                    duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0"
                >
                  {item.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 text-center">
          <button type="button" onClick={() => setOpenIndex(0)} className="btn-primary">
            View More Work
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      <Lightbox
        items={galleryItems}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  )
}
