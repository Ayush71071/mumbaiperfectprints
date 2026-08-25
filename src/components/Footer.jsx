import Logo from './Logo'
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons'
import { business, navLinks } from '../data/site'

const quickLinks = navLinks.filter(({ label }) => label !== 'Why Us?')

const socials = [
  { label: 'Facebook', href: business.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: business.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: business.whatsapp, Icon: WhatsAppIcon },
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="container-site pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.2fr] lg:gap-10">
          {/* col 1 — brand */}
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
              Perfect Prints is a trusted name in the printing industry in Mumbai. We deliver
              quality prints with perfection.
            </p>
          </div>

          {/* col 2 — quick links */}
          <nav aria-label="Footer">
            <h2 className="font-display text-[17px] font-semibold text-white">Quick Links</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-gradient" aria-hidden="true" />
            <ul className="mt-5 space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block text-[15px] text-white/65 transition-all duration-200
                      hover:translate-x-1 hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* col 3 — location + contact */}
          <div>
            <h2 className="font-display text-[17px] font-semibold text-white">Our Location</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-gradient" aria-hidden="true" />

            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-purple-light" />
                <a
                  href={business.mapsShareLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-white/65 transition-colors duration-200 hover:text-white"
                >
                  {business.address}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-purple-light" />
                <span className="flex flex-wrap items-center gap-x-2 text-white/65">
                  <a
                    href={business.phonePrimary.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {business.phonePrimary.compact}
                  </a>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <a
                    href={business.phoneSecondary.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {business.phoneSecondary.compact}
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 shrink-0 text-purple-light" />
                <a
                  href={business.email.href}
                  className="break-all text-white/65 transition-colors duration-200 hover:text-white"
                >
                  {business.email.display}
                </a>
              </li>

              <li className="flex items-center gap-2 text-[14px] font-medium text-[#3DD68C]">
                <span className="h-2 w-2 rounded-full bg-[#3DD68C]" aria-hidden="true" />
                {business.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* google maps embed */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            title="Perfect Prints location on Google Maps — Kanchpada, Malad West, Mumbai"
            src={business.mapsEmbed}
            className="h-[280px] w-full border-0 md:h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {/* socials */}
        <ul className="mt-10 flex items-center justify-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white
                  transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-brand"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-site text-center text-[13px] text-white/50">
          © 2024 Perfect Prints. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
