/**
 * Inline line-style SVG icons.
 * Everything is stroke-based on a 24x24 grid so the whole set shares one visual weight
 * and inherits `currentColor` from its parent.
 */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

const Svg = ({ className = 'h-6 w-6', children, ...rest }) => (
  <svg className={className} {...base} {...rest}>
    {children}
  </svg>
)

/* ---------- UI / navigation ---------- */

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </Svg>
)

export const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2.5 6.5 9.5 6.5 9.5-6.5" />
  </Svg>
)

export const MessageIcon = (p) => (
  <Svg {...p}>
    <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2 1.5-4A7.5 7.5 0 1 1 20 11.5Z" />
    <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" strokeWidth="2.5" />
  </Svg>
)

export const MapPinIcon = (p) => (
  <Svg {...p}>
    <path d="M20 10.5c0 5.5-8 11.5-8 11.5s-8-6-8-11.5a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10.5" r="2.8" />
  </Svg>
)

export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
  </Svg>
)

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
)

export const ArrowRightIcon = (p) => (
  <Svg {...p}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </Svg>
)

export const ChevronLeftIcon = (p) => (
  <Svg {...p}>
    <path d="m15 5-7 7 7 7" />
  </Svg>
)

export const ChevronRightIcon = (p) => (
  <Svg {...p}>
    <path d="m9 5 7 7-7 7" />
  </Svg>
)

/* ---------- hero trust indicators ---------- */

/* scalloped award rosette, built once at module load rather than hand-writing 24 points */
const ROSETTE = Array.from({ length: 24 }, (_, i) => {
  const a = ((i * 15 - 90) * Math.PI) / 180
  const r = i % 2 ? 7.5 : 9.1
  return `${(12 + r * Math.cos(a)).toFixed(2)},${(9.8 + r * Math.sin(a)).toFixed(2)}`
}).join(' ')

export const BadgeCheckIcon = (p) => (
  <Svg {...p}>
    {/* ribbon tails */}
    <path d="M8.6 17.4 6.9 22.6l3.1-1.5 2 1.8 1.5-4.8" />
    <polygon points={ROSETTE} />
    <path d="m9.1 9.9 2.1 2.1 3.8-4" />
  </Svg>
)

export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 6.8V12l3.4 2" />
  </Svg>
)

export const ThumbsUpIcon = (p) => (
  <Svg {...p}>
    <path d="M7 10.5v9.3H4.6a1.6 1.6 0 0 1-1.6-1.6v-6.1a1.6 1.6 0 0 1 1.6-1.6H7Z" />
    <path d="M7 10.5 11.4 3a2.4 2.4 0 0 1 2.3 3l-.8 3.4h4.9a2.2 2.2 0 0 1 2.1 2.8l-1.6 6a2.2 2.2 0 0 1-2.1 1.6H7" />
  </Svg>
)

/* ---------- service icons ---------- */

export const TShirtIcon = (p) => (
  <Svg {...p}>
    <path d="M8.6 3 4 5.4l1.7 4 2-.8V21h8.6V8.6l2 .8 1.7-4L15.4 3a3.4 3.4 0 0 1-6.8 0Z" />
  </Svg>
)

export const MugIcon = (p) => (
  <Svg {...p}>
    <path d="M4 6h12v9.5A4.5 4.5 0 0 1 11.5 20h-3A4.5 4.5 0 0 1 4 15.5V6Z" />
    <path d="M16 8.5h2.2a2.8 2.8 0 0 1 0 5.6H16" />
  </Svg>
)

export const PenIcon = (p) => (
  <Svg {...p}>
    <path d="M15.5 3.6 20.4 8.5 9 19.9l-5.6.7.7-5.6L15.5 3.6Z" />
    <path d="m13.4 5.7 4.9 4.9" />
  </Svg>
)

export const StickerCutIcon = (p) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="2.4" />
    <circle cx="6" cy="18" r="2.4" />
    <path d="M8 7.6 20 17M20 7 8 16.4" />
  </Svg>
)

export const CatalogueIcon = (p) => (
  <Svg {...p}>
    <path d="M12 6.6C10.4 5.3 8.4 4.7 5 4.7v13c3.4 0 5.4.6 7 1.9 1.6-1.3 3.6-1.9 7-1.9v-13c-3.4 0-5.4.6-7 1.9Z" />
    <path d="M12 6.6v13" />
  </Svg>
)

export const IdCardIcon = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.2" />
    <circle cx="8.2" cy="11.2" r="2" />
    <path d="M5 16.2c.6-1.4 1.8-2.1 3.2-2.1s2.6.7 3.2 2.1M14.5 10h4.2M14.5 13.4h4.2" />
  </Svg>
)

export const FlyerIcon = (p) => (
  <Svg {...p}>
    <path d="M21 3 10.6 13.4" />
    <path d="M21 3l-6.6 18-3.8-7.6L3 9.6 21 3Z" />
  </Svg>
)

export const StandeeIcon = (p) => (
  <Svg {...p}>
    <rect x="6" y="2.8" width="12" height="13" rx="1.6" />
    <path d="M12 15.8V21M8.4 21h7.2M9 6.6h6M9 9.6h4" />
  </Svg>
)

export const VinylRollIcon = (p) => (
  <Svg {...p}>
    <ellipse cx="7" cy="12" rx="2.6" ry="8.4" />
    <path d="M7 3.6h10c1.4 0 2.6 3.8 2.6 8.4S18.4 20.4 17 20.4H7" />
    <ellipse cx="17" cy="12" rx="2.6" ry="8.4" />
  </Svg>
)

export const OffsetPressIcon = (p) => (
  <Svg {...p}>
    <circle cx="7.6" cy="12" r="3.6" />
    <circle cx="16.4" cy="12" r="3.6" />
    <path d="M3 19.6h18M4.4 4.4h15.2" />
  </Svg>
)

export const PrinterIcon = (p) => (
  <Svg {...p}>
    <path d="M7 9V3.6h10V9" />
    <rect x="3" y="9" width="18" height="7.4" rx="2" />
    <rect x="7" y="14" width="10" height="6.4" rx="1" />
    <path d="M6.4 12h1.4" />
  </Svg>
)

export const StickerSheetIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2.4" />
    <circle cx="8.4" cy="8.4" r="2" />
    <circle cx="15.6" cy="8.4" r="2" />
    <circle cx="8.4" cy="15.6" r="2" />
    <circle cx="15.6" cy="15.6" r="2" />
  </Svg>
)

export const CanvasIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <circle cx="8.6" cy="9.2" r="1.6" />
    <path d="m3.6 15.6 4.6-4.2 3.5 3.2 3-2.7 5.7 5.1" />
  </Svg>
)

/* ---------- why choose us ---------- */

export const TechChipIcon = (p) => (
  <Svg {...p}>
    <rect x="6.6" y="6.6" width="10.8" height="10.8" rx="2" />
    <rect x="10" y="10" width="4" height="4" rx="0.8" />
    <path d="M10 3.4v3.2M14 3.4v3.2M10 17.4v3.2M14 17.4v3.2M3.4 10h3.2M3.4 14h3.2M17.4 10h3.2M17.4 14h3.2" />
  </Svg>
)

export const DiamondIcon = (p) => (
  <Svg {...p}>
    <path d="M6.2 3.4h11.6l3.4 5-9.2 12.2L2.8 8.4l3.4-5Z" />
    <path d="M2.8 8.4h18.4M9 3.4l3 5 3-5M12 8.4v12.2" />
  </Svg>
)

export const RupeeTagIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M9.2 7.6h5.6M9.2 10.6h5.6M13 7.6a3 3 0 0 1 0 6H9.6l4.6 4.4" />
  </Svg>
)

export const TruckIcon = (p) => (
  <Svg {...p}>
    <path d="M2.8 6.4h10.4v9.4H2.8z" />
    <path d="M13.2 9.6h3.6l3.4 3.2v3h-7z" />
    <circle cx="7" cy="18" r="1.9" />
    <circle cx="17" cy="18" r="1.9" />
  </Svg>
)

export const SmileIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M8.4 13.6a4.4 4.4 0 0 0 7.2 0" />
    <path d="M9.2 9.4h.01M14.8 9.4h.01" strokeWidth="2.2" />
  </Svg>
)

/* ---------- social (filled marks) ---------- */

export const FacebookIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M14 8.5V6.9c0-.8.2-1.2 1.4-1.2H17V2.6h-2.6c-3 0-4.1 1.5-4.1 4v1.9H8.3v3.1h2v9h3.7v-9h2.6l.4-3.1H14Z" />
  </svg>
)

export const InstagramIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 2.2c-2.7 0-3 0-4.1.1-1.1 0-1.8.2-2.4.4-.7.3-1.2.6-1.8 1.2S2.8 5 2.6 5.6c-.2.6-.4 1.3-.4 2.4C2.2 9 2.2 9.3 2.2 12s0 3 .1 4.1c0 1.1.2 1.8.4 2.4.3.7.6 1.2 1.2 1.8s1.1.9 1.8 1.2c.6.2 1.3.4 2.4.4 1 0 1.4.1 4.1.1s3 0 4.1-.1c1.1 0 1.8-.2 2.4-.4a4.9 4.9 0 0 0 1.8-1.2c.5-.5.9-1.1 1.2-1.8.2-.6.4-1.3.4-2.4.1-1 .1-1.4.1-4.1s0-3-.1-4.1c0-1.1-.2-1.8-.4-2.4a4.9 4.9 0 0 0-1.2-1.8 4.9 4.9 0 0 0-1.8-1.2c-.6-.2-1.3-.4-2.4-.4-1-.1-1.4-.1-4.1-.1Zm0 1.8c2.7 0 3 0 4 .1.9 0 1.4.2 1.8.3.4.2.8.4 1.1.7.3.3.5.6.7 1.1.1.4.3.9.3 1.8.1 1 .1 1.3.1 4s0 3-.1 4c0 .9-.2 1.4-.3 1.8-.2.4-.4.8-.7 1.1-.3.3-.6.5-1.1.7-.4.1-.9.3-1.8.3-1 .1-1.3.1-4 .1s-3 0-4-.1c-.9 0-1.4-.2-1.8-.3-.4-.2-.8-.4-1.1-.7a3 3 0 0 1-.7-1.1c-.1-.4-.3-.9-.3-1.8-.1-1-.1-1.3-.1-4s0-3 .1-4c0-.9.2-1.4.3-1.8.2-.4.4-.8.7-1.1.3-.3.6-.5 1.1-.7.4-.1.9-.3 1.8-.3 1-.1 1.3-.1 4-.1Zm0 3.1a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm6.3-8.3a1.2 1.2 0 1 1-2.3 0 1.2 1.2 0 0 1 2.3 0Z" />
  </svg>
)

export const WhatsAppIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 2.4a9.5 9.5 0 0 0-8.2 14.3L2.4 21.6l5-1.3A9.5 9.5 0 1 0 12 2.4Zm0 1.8a7.7 7.7 0 0 1 6.6 11.8l-.2.3.7 2.6-2.7-.7-.3.2A7.7 7.7 0 1 1 12 4.2Zm-3.4 4c-.2 0-.5 0-.7.4-.2.4-.9.9-.9 2.2s.9 2.5 1 2.7c.2.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.6-.3-1.7-.8c-.2-.1-.4-.2-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.3 6.3 0 0 1-1.9-1.2c-.7-.6-1.2-1.4-1.3-1.7-.2-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.5h-.5Z" />
  </svg>
)
