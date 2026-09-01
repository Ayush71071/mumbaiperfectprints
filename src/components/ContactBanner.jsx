import { MailIcon, PhoneIcon } from './Icons'
import { business } from '../data/site'

export default function ContactBanner() {
  return (
    <section id="contact" className="scroll-mt-28 bg-white pb-16 md:pb-20 lg:pb-24">
      <div className="container-site">
        <div
          className="reveal gradient-bg grid gap-10 rounded-[28px] px-6 py-12 md:px-12 md:py-14
            lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14"
        >
          <div className="text-center lg:text-left">
            <h2 className="font-display text-[26px] font-bold leading-tight text-white sm:text-[32px] md:text-[36px]">
              Let&rsquo;s Print Something Amazing Together!
            </h2>
            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/85 lg:mx-0">
              Have a project in mind? Get in touch with us today for best printing solutions.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            <li>
              <a
                href={business.phonePrimary.href}
                className="group flex items-center gap-4 rounded-2xl bg-white/15 px-5 py-4 text-white
                  transition-colors duration-200 hover:bg-white/25"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20
                    transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
                  aria-hidden="true"
                >
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span className="font-display text-[17px] font-semibold sm:text-[19px]">
                  {business.phonePrimary.compact}
                </span>
              </a>
            </li>

            <li>
              <a
                href={business.email.href}
                className="group flex items-center gap-4 rounded-2xl bg-white/15 px-5 py-4 text-white
                  transition-colors duration-200 hover:bg-white/25"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20
                    transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
                  aria-hidden="true"
                >
                  <MailIcon className="h-5 w-5" />
                </span>
                <span className="break-words font-display text-[15px] font-semibold sm:text-[17px]">
                  {business.email.display}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
