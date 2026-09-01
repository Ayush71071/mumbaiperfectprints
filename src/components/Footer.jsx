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
      <div className="container-site pb-8 pt-12 md:pt-16 lg:pt-20">
        <div className="grid gap-8 md:gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.2fr] lg:gap-10">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
              Perfect Prints is a trusted name in the printing industry in Mumbai. We deliver
              quality prints with perfection.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-[17px] font-semibold text-white">Quick Links</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-gradient" aria-hidden="true" />
            <ul className="mt-5 space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="inline-block text-[15px] text-white/65 transition-all duration-200 hover:translate-x-1 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-[17px] font-semibold text-white">Our Location</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-gradient" aria-hidden="true" />
            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-purple-light" />
                <a href={business.mapsShareLink} target="_blank" rel="noopener noreferrer" className="leading-relaxed text-white/65 transition-colors duration-200 hover:text-white">
                  {business.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-purple-light" />
                <span className="flex flex-wrap items-center gap-x-2 text-white/65">
                  <a href={business.phonePrimary.href} className="transition-colors duration-200 hover:text-white">{business.phonePrimary.compact}</a>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <a href={business.phoneSecondary.href} className="transition-colors duration-200 hover:text-white">{business.phoneSecondary.compact}</a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 shrink-0 text-purple-light" />
                <a href={business.email.href} className="break-words text-white/65 transition-colors duration-200 hover:text-white">{business.email.display}</a>
              </li>
              <li className="flex items-center gap-2 text-[14px] font-medium text-[#3DD68C]">
                <span className="h-2 w-2 rounded-full bg-[#3DD68C]" aria-hidden="true" />
                {business.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="location-map mt-14 overflow-hidden rounded-2xl border border-white/10">
          <div className="location-map-preview relative min-h-[320px] overflow-hidden p-6 md:min-h-[360px] md:p-10">
            <div className="map-road map-road-one" aria-hidden="true" />
            <div className="map-road map-road-two" aria-hidden="true" />
            <div className="map-road map-road-three" aria-hidden="true" />
            <div className="map-road map-road-four" aria-hidden="true" />
            <div className="map-label map-label-one" aria-hidden="true">Malad West</div>
            <div className="map-label map-label-two" aria-hidden="true">Kanchpada</div>
            <div className="relative z-10 flex h-full min-h-[232px] flex-col justify-between md:min-h-[240px]">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">Find us in Mumbai</p>
                  <h2 className="mt-2 max-w-md font-display text-[25px] font-semibold leading-tight text-white md:text-[32px]">Your next print starts here.</h2>
                </div>
                <span className="map-pin-badge grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-purple-brand shadow-lg">
                  <MapPinIcon className="h-6 w-6" />
                </span>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-sm text-[14px] leading-relaxed text-white/70">{business.address}</p>
                <a href={business.mapsShareLink} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-navy-dark transition-transform duration-200 hover:-translate-y-0.5">
                  Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-10 flex items-center justify-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-brand">
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-site text-center text-[14px] text-white/50">© 2024 Perfect Prints. All Rights Reserved.</p>
        <p className="container-site mt-2 text-center text-[14px] text-white/50">Managed by Tcongs Infotech</p>
      </div>
    </footer>
  )
}