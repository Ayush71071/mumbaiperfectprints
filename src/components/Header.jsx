import { useEffect, useState } from 'react'
import Logo from './Logo'
import { CloseIcon, MenuIcon, PhoneIcon } from './Icons'
import { business, navLinks } from '../data/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  /*
   * Transparent at the very top: the hero plate's wall runs behind it, and any
   * opaque bar would draw a visible seam where its white met that wall.
   * Gains a solid background and shadow as soon as the page scrolls.
   */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* scroll-spy: underline the nav link for whichever section is in view */
  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  /* lock body scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-[0_2px_16px_rgba(17,24,39,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-4 md:h-[88px]">
        <Logo />

        {/* desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navLinks.map(({ label, href }) => {
              const isActive = active === href
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 font-body text-[15px] font-medium transition-colors duration-200
                      after:absolute after:-bottom-0.5 after:left-0 after:h-[2.5px] after:rounded-full
                      after:bg-purple-brand after:transition-all after:duration-300 hover:text-purple-brand
                      ${
                        isActive
                          ? 'text-purple-brand after:w-full'
                          : 'text-textdark after:w-0 hover:after:w-full'
                      }`}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* call now pill */}
          <a
            href={business.phonePrimary.href}
            className="hidden items-center gap-2.5 rounded-full bg-purple-brand py-2.5 pl-4 pr-5 text-white
              transition-all duration-200 hover:bg-purple-dark hover:shadow-btn sm:inline-flex"
          >
            <PhoneIcon className="h-[18px] w-[18px] shrink-0" />
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[11px] font-medium text-white/80">Call Now</span>
              <span className="font-display text-[15px] font-semibold">
                {business.phonePrimary.display}
              </span>
            </span>
          </a>

          {/* hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-xl border border-gray-200 text-textdark
              transition-colors duration-200 hover:border-purple-brand hover:text-purple-brand lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* mobile / tablet drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-gray-100 bg-white transition-[max-height,opacity]
          duration-300 lg:hidden ${menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <nav aria-label="Mobile" className="container-site py-4">
          <ul className="flex flex-col">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`block border-b border-gray-100 py-3.5 font-body text-[15px] font-medium
                    transition-colors duration-200 hover:text-purple-brand ${
                      active === href ? 'text-purple-brand' : 'text-textdark'
                    }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={business.phonePrimary.href}
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-5 w-full sm:hidden"
          >
            <PhoneIcon className="h-[18px] w-[18px]" />
            Call Now · {business.phonePrimary.display}
          </a>
        </nav>
      </div>
    </header>
  )
}
