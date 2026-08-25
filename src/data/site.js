import {
  BadgeCheckIcon,
  CanvasIcon,
  CatalogueIcon,
  ClockIcon,
  DiamondIcon,
  FlyerIcon,
  IdCardIcon,
  MugIcon,
  OffsetPressIcon,
  PenIcon,
  PrinterIcon,
  RupeeTagIcon,
  SmileIcon,
  StandeeIcon,
  StickerCutIcon,
  StickerSheetIcon,
  TShirtIcon,
  TechChipIcon,
  ThumbsUpIcon,
  TruckIcon,
  VinylRollIcon,
} from '../components/Icons'

/* ---------- business details (single source of truth) ---------- */

export const business = {
  name: 'Perfect Prints',
  tagline: 'Print Your Imagination',
  phonePrimary: { display: '98330 37852', compact: '9833037852', href: 'tel:+919833037852' },
  phoneSecondary: { display: '98196 14869', compact: '9819614869', href: 'tel:+919819614869' },
  email: { display: 'perfectprint07@gmail.com', href: 'mailto:perfectprint07@gmail.com' },
  whatsapp: 'https://wa.me/919833037852',
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  address:
    'Gala no.9, B, Perfect Prints, J.Industrial Estate, Kanchpada, Malad (w), Mumbai, Maharashtra 400064',
  hours: 'Open · Closes 6 pm',
  mapsShareLink:
    'https://www.google.com/maps/place/Perfect+Prints/@19.1904467,72.8369203,17.5z/data=!4m6!3m5!1s0x3be7b7787c0f782d:0xc342c36b902bd307!8m2!3d19.1890756!4d72.8377204!16s%2Fg%2F11k9dbr013?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D',
  mapsEmbed:
    'https://www.google.com/maps?q=Perfect+Prints,+Gala+no.9,+B,+J.Industrial+Estate,+Kanchpada,+Malad+West,+Mumbai,+Maharashtra+400064&output=embed',
}

/* ---------- header navigation ---------- */

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us?', href: '#why-us' },
  { label: 'Contact Us', href: '#contact' },
]

/* ---------- hero trust indicators ---------- */

/* two-line labels, as in the reference: bold top line, lighter second line */
export const trustIndicators = [
  { top: 'High Quality', bottom: 'Printing', Icon: BadgeCheckIcon },
  { top: 'On Time', bottom: 'Delivery', Icon: ClockIcon },
  { top: '100%', bottom: 'Satisfaction', Icon: ThumbsUpIcon },
]

/* ---------- our speciality: 13 service cards ---------- */
/* `tint` rotates across five pastel badge colours, matching the reference. */

export const services = [
  {
    title: 'T-shirt Printing',
    description: 'High quality custom T-shirt Printing for events, brands & more.',
    Icon: TShirtIcon,
    tint: 'purple',
  },
  {
    title: 'Mug Printing',
    description: 'Personalized mugs for gifts, events and promotional use.',
    Icon: MugIcon,
    tint: 'teal',
  },
  {
    title: 'Customize Pen Printing',
    description: 'Branded pens with your logo or name.',
    Icon: PenIcon,
    tint: 'yellow',
  },
  {
    title: 'Any Shape Sticker Cutting',
    description: 'Custom shape stickers in any size & quantity.',
    Icon: StickerCutIcon,
    tint: 'pink',
  },
  {
    title: 'Catalogue Printing',
    description: 'Professional catalogs that represent your brand perfectly.',
    Icon: CatalogueIcon,
    tint: 'blue',
  },
  {
    title: 'Visiting Cards, Letter Head',
    description: 'Premium visiting cards, letter heads & more.',
    Icon: IdCardIcon,
    tint: 'purple',
  },
  {
    title: 'Flyers',
    description: 'Eye-catching flyers for promotions & marketing.',
    Icon: FlyerIcon,
    tint: 'teal',
  },
  {
    title: 'Standees, Sunboard',
    description: 'High quality standees and sunboards.',
    Icon: StandeeIcon,
    tint: 'yellow',
  },
  {
    title: 'Flex - Vinyl',
    description: 'Durable flex and vinyl printing for all purposes.',
    Icon: VinylRollIcon,
    tint: 'pink',
  },
  {
    title: 'Offset Printing',
    description: 'High volume printing with perfect finishing.',
    Icon: OffsetPressIcon,
    tint: 'blue',
  },
  {
    title: 'Digital Printing',
    description: 'Quick digital printing solutions for all your needs.',
    Icon: PrinterIcon,
    tint: 'purple',
  },
  {
    title: '5 Types of Sticker Printing',
    description: 'Sticker printing in multiple finishes & variants.',
    Icon: StickerSheetIcon,
    tint: 'teal',
  },
  {
    title: 'Wallpaper & Canvas Printing',
    description: 'Beautiful wallpapers & canvas prints for homes & offices.',
    Icon: CanvasIcon,
    tint: 'yellow',
  },
]

export const serviceTints = {
  purple: 'bg-[#EFEAFE] text-[#6C4EE3]',
  teal: 'bg-[#E2F7F3] text-[#16A394]',
  yellow: 'bg-[#FEF3DA] text-[#D99400]',
  pink: 'bg-[#FDE9F2] text-[#E94E9C]',
  blue: 'bg-[#E6F0FE] text-[#2F73D8]',
}

/* ---------- why choose perfect prints ---------- */

export const whyUs = [
  { label: 'Advanced Printing Technology', Icon: TechChipIcon, badge: 'bg-[#6C4EE3]' },
  { label: 'Premium Quality Materials', Icon: DiamondIcon, badge: 'bg-[#14B8A6]' },
  { label: 'Affordable Pricing', Icon: RupeeTagIcon, badge: 'bg-[#F1B211]' },
  { label: 'Timely Delivery', Icon: TruckIcon, badge: 'bg-[#E94E9C]' },
  { label: 'Customer Satisfaction', Icon: SmileIcon, badge: 'bg-[#22B551]' },
]

/* ---------- our work speaks: gallery strip ---------- */

export const galleryItems = [
  {
    src: '/images/work-tshirts.webp',
    alt: 'Custom printed T-shirts produced by Perfect Prints, Mumbai',
    caption: 'Custom T-shirt Printing',
  },
  {
    src: '/images/work-mug.webp',
    alt: 'Personalised printed coffee mug with a colourful design',
    caption: 'Personalised Mug Printing',
  },
  {
    src: '/images/work-pens.webp',
    alt: 'Branded promotional pens printed with a company logo',
    caption: 'Branded Pen Printing',
  },
  {
    src: '/images/work-cards.webp',
    alt: 'Premium printed visiting cards fanned out on a desk',
    caption: 'Visiting Card Printing',
  },
  {
    src: '/images/work-standees.webp',
    alt: 'Roll-up standee banners printed and set up for display',
    caption: 'Standee & Banner Printing',
  },
]
