export const BUSINESS = {
  name: 'Puff Palace',
  city: 'Pietermaritzburg',
  phoneDisplay: '+27 68 144 7155',
  whatsappNumber: '27681447155',
  instagram: 'puff_palace_pmb',
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`

export const SLIDES = [
  { src: '/hero/signature-blue.webp', title: 'The Signature Blue', caption: 'Large premium hubbly, set up and ready to go' },
  { src: '/hero/poolside.webp', title: 'Poolside Sessions', caption: 'Hosting a crowd? We bring the whole line-up' },
  { src: '/hero/golden-classic.webp', title: 'The Golden Classic', caption: 'Two hoses, crystal base, all the shine' },
  { src: '/hero/night-delivery.webp', title: 'Delivered Within the Hour', caption: `Anywhere in ${BUSINESS.city}` },
  { src: '/hero/premium-flavours.webp', title: 'Premium Flavours', caption: 'Included with every booking' },
]

export const RANGE = [
  { id: 'large', img: '/products/large.webp', emoji: '👑', name: 'Large Premium Hubbly', blurb: 'Our tallest pieces with crystal bases and multiple hoses. Made for parties and long sessions.' },
  { id: 'medium', img: '/products/medium.webp', emoji: '✨', name: 'Medium Hubbly', blurb: 'Compact and smooth. Right for a small group, a date night or a chilled evening in.' },
  { id: 'silicone', img: '/products/silicone-head.webp', emoji: '🔥', name: 'Silicone Head Set', blurb: 'An upgraded silicone bowl with a heat-management head for thicker clouds and even heat.' },
]

export const INCLUDES = ['Premium flavours', 'Charcoal included', 'Hygienic mouthpieces', 'Setup & collection', 'Complete premium setup']

export const FLAVOURS = [
  { brand: 'Adalya', emoji: '🔥', items: ['Lady Killer', 'Joker', 'Sheik Money', 'Miyagi'] },
  { brand: 'Ameren', emoji: '🌿', items: ['Gum & Mint', 'Mint Cream'] },
]

export const STEPS = [
  { title: 'Order', text: 'Build your session below in five quick taps and send it to us on WhatsApp.' },
  { title: 'Confirm', text: 'We reply with your quote and confirm your booking.' },
  { title: 'Delivered', text: 'We arrive within the hour, set up, and collect when you are done.' },
]