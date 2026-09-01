import { whyUs } from '../data/site'

export default function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-28 bg-white pb-16 md:pb-20 lg:pb-24">
      <div className="container-site">
        <div className="reveal rounded-[28px] bg-navy-dark px-6 py-14 md:px-12 md:py-16 lg:py-[72px]">
          <h2 className="text-center font-display text-[24px] font-bold uppercase tracking-[0.02em] text-white sm:text-[30px] md:text-[36px]">
            Why Choose Perfect Prints?
          </h2>

          {/* 5 across on desktop, wrapping to 2 rows on mobile */}
          <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-10">
            {whyUs.map(({ label, Icon, badge }, i) => (
              <li
                key={label}
                className="reveal flex basis-[calc(33.333%-16px)] flex-col items-center text-center lg:basis-[calc(20%-19.2px)]"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full text-white transition-transform
                    duration-300 hover:scale-110 active:scale-95 sm:h-[68px] sm:w-[68px] ${badge}`}
                  aria-hidden="true"
                >
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>
                <span className="mt-4 max-w-[180px] font-display text-[14px] font-medium leading-snug text-white sm:text-[15px]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
