import { serviceTints, services } from '../data/site'

export default function Services() {
  return (
    <section id="services" className="scroll-mt-28 bg-white py-16 md:py-20 lg:py-24">
      <div className="container-site">
        <header className="reveal mx-auto max-w-2xl text-center">
          <h2 className="section-title">Our Speciality</h2>
          <span className="gradient-divider block" aria-hidden="true" />
          <p className="mt-5 text-base text-textmuted">
            We offer a wide range of printing services to meet your personal and business needs.
          </p>
        </header>

        {/*
          Flex-wrap rather than a strict grid: with 13 cards the trailing row
          (3 on desktop) stays centred instead of hanging off to the left.
          2 cols < 640px · 3 cols 640–1024px · 5 cols > 1024px
        */}
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {services.map(({ title, description, Icon, tint }, i) => (
            <li
              key={title}
              className="reveal basis-[calc(50%-10px)] sm:basis-[calc(33.333%-13.34px)] lg:basis-[calc(20%-16px)]"
              style={{ transitionDelay: `${Math.min(i, 9) * 45}ms` }}
            >
              <article
                className="group flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white
                  px-5 py-8 text-center shadow-card transition-all duration-300
                  hover:-translate-y-1.5 hover:border-purple-brand/20 hover:shadow-card-hover"
              >
                <span
                  className={`mb-4 grid h-16 w-16 shrink-0 place-items-center rounded-full transition-transform
                    duration-300 group-hover:scale-110 group-active:scale-95 ${serviceTints[tint]}`}
                  aria-hidden="true"
                >
                  <Icon className="h-8 w-8" />
                </span>

                <h3 className="font-display text-[15px] font-semibold leading-snug text-textdark sm:text-base">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-textmuted">{description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
