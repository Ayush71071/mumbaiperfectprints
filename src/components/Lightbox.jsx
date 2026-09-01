import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'

/**
 * Minimal dependency-free lightbox: arrow keys / buttons to page, Esc or
 * backdrop click to close. Roughly 1KB instead of pulling in a lightbox package.
 */
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const closeRef = useRef(null)
  const open = index !== null

  const next = useCallback(
    () => onIndexChange((index + 1) % items.length),
    [index, items.length, onIndexChange],
  )
  const prev = useCallback(
    () => onIndexChange((index - 1 + items.length) % items.length),
    [index, items.length, onIndexChange],
  )

  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, next, prev])

  if (!open) return null

  const item = items[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption} — image ${index + 1} of ${items.length}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute top-6 right-6 md:top-4 md:right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10
          text-white transition-colors duration-200 hover:bg-white/25"
      >
        <CloseIcon />
      </button>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous image"
        className="absolute left-2 sm:left-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white
          transition-colors duration-200 hover:bg-white/25"
      >
        <ChevronLeftIcon />
      </button>

      <figure className="max-h-full w-full max-w-3xl text-center">
        <img
          src={item.src}
          alt={item.alt}
          className="mx-auto max-h-[72vh] w-auto rounded-2xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 font-display text-[clamp(13px,2vw,16px)] font-medium text-white/85">
          {item.caption}
          <span className="ml-2 text-white/50">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={next}
        aria-label="Next image"
        className="absolute right-2 sm:right-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white
          transition-colors duration-200 hover:bg-white/25"
      >
        <ChevronRightIcon />
      </button>
    </div>
  )
}
