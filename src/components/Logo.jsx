import { business } from '../data/site'

/**
 * Logo mark + wordmark. `tone` switches the wordmark colours for the dark footer.
 */
export default function Logo({ tone = 'light', className = '' }) {
  const isDark = tone === 'dark'

  return (
    <a
      href="#home"
      className={`group flex items-center gap-3 ${className}`}
      aria-label={`${business.name} — home`}
    >
      <span
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[22px]
          font-extrabold leading-none text-white shadow-[0_4px_12px_rgba(108,78,227,0.35)]
          transition-transform duration-200 group-hover:scale-105"
        style={{ background: 'var(--color-gradient)' }}
        aria-hidden="true"
      >
        P
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-bold tracking-tight sm:text-[21px] ${
            isDark ? 'text-white' : 'text-textdark'
          }`}
        >
          Perfect Prints
        </span>
        <span
          className={`mt-1 text-[11px] font-medium tracking-[0.03em] ${
            isDark ? 'text-white/60' : 'text-textmuted'
          }`}
        >
          {business.tagline}
        </span>
      </span>
    </a>
  )
}
