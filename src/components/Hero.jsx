import { ArrowRightIcon, PhoneIcon } from './Icons'
import { trustIndicators } from '../data/site'

/*
 * Hero. From `lg` up the product plate is the section's own background,
 * anchored right and scaled by height, with its left edge feathered to the
 * section colour so it merges into the page rather than sitting in a card.
 * Below `lg` the copy is centred and a product-only crop runs full-bleed
 * underneath. Type scale lives in the `.hero-*` rules in index.css.
 */
export default function Hero() {
  return (
    <section id="home" className="hero relative overflow-hidden">
      {/*
        Both splashes are lifted out of the plate and pinned to the section's
        corners, so they hug the viewport instead of floating mid-screen and are
        never sliced by the section boundary. `multiply` drops their white ground.
        The top-left one only appears from `xl` up: below that the container
        padding shrinks and the header logo would sit in its densest corner.
      */}
      <img
        src="/images/hero-splash.webp"
        width="430"
        height="268"
        alt=""
        aria-hidden="true"
        className="hero-splash pointer-events-none absolute left-0 top-0 hidden
          w-[clamp(150px,13vw,210px)] select-none xl:block"
        decoding="async"
      />
      <img
        src="/images/hero-splash-br.webp"
        width="460"
        height="215"
        alt=""
        aria-hidden="true"
        className="hero-splash pointer-events-none absolute bottom-0 right-0 hidden
          w-[clamp(230px,26vw,400px)] select-none lg:block"
        decoding="async"
      />

      <div
        id="about"
        className="container-site relative scroll-mt-32 pb-14 pt-[104px] md:pb-16 md:pt-[124px] lg:py-0"
      >
        <div className="hero-copy">
          <h1 className="hero-h1 font-body">
            <span className="hero-line-1 block">We Print</span>
            <span className="hero-line-2 block">Your Ideas</span>
          </h1>

          <p className="hero-sub font-body">Quality Printing. On Time. Every Time.</p>

          <p className="hero-lead font-body">
            <strong className="font-semibold">Perfect Prints</strong> is your one-stop destination
            for <br className="hidden lg:inline" />
            all types of{' '}
            <a
              href="#services"
              className="font-semibold text-[#5149D8] transition-opacity duration-200 hover:opacity-80"
            >
              Printing Solutions
            </a>{' '}
            in Mumbai.
          </p>

          <div className="hero-cta flex flex-wrap items-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-transparent
                bg-[#5149D8] font-display font-semibold text-white transition-all duration-200
                hover:bg-[#4038c4] hover:shadow-btn"
            >
              Explore Services
              <ArrowRightIcon />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#B9B4F0]
                bg-white/70 font-display font-semibold text-[#5149D8] transition-all duration-200
                hover:border-[#5149D8] hover:bg-[#5149D8] hover:text-white"
            >
              Contact Us
              <PhoneIcon />
            </a>
          </div>

          <ul className="hero-trust flex flex-wrap items-center">
            {trustIndicators.map(({ top, bottom, Icon }) => (
              <li key={top} className="flex items-center gap-2.5">
                <Icon className="shrink-0 text-[#5149D8]" />
                <span className="flex flex-col text-left leading-tight">
                  <span className="t1 font-display font-bold text-[#141414]">{top}</span>
                  <span className="t2 font-body text-[#45474E]">{bottom}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* below lg the plate becomes a full-bleed product crop under the copy */}
      <img
        src="/images/hero-mobile.webp"
        width="1000"
        height="890"
        alt="Perfect Prints product range — a printed T-shirt reading Your Design Here, a custom mug, a stack of Perfect Prints business cards and a roll-up standee reading We Print Your Ideas"
        className="block w-full lg:hidden"
        fetchPriority="high"
        decoding="async"
      />
    </section>
  )
}
