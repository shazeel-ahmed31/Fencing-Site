export type ImageAsset = {
  id: string
  alt: string
  credit: string
  source: string
  widths: number[]
  format?: 'webp' | 'jpg'
  position?: string
}

// Replace these example images with your own project photography when available.
export const images = {
  feature: {
    id: 'pexels-922797',
    widths: [1800],
    format: 'jpg',
    alt: 'Warm horizontal cedar fencing and an open gate beside a landscaped outdoor living space',
    credit: 'Gerritt Tisdale / Pexels',
    source: 'https://www.pexels.com/photo/photo-of-opened-brown-wooden-sliding-house-gate-922797/',
    position: 'center 55%',
  },
  backyard: {
    id: '1792628953895-5d46f431b402',
    widths: [640, 1200],
    alt: 'Wood privacy fence bordering a landscaped residential backyard',
    credit: 'Josh Lemmon / Unsplash',
    source: 'https://unsplash.com/photos/x1rFTWcXoOc',
    position: 'center 54%',
  },
  deck: {
    id: '1792630862865-de1de38f1740',
    widths: [640, 1200],
    alt: 'Residential backyard with a wood privacy fence and deck',
    credit: 'Josh Lemmon / Unsplash',
    source: 'https://unsplash.com/photos/Nptyr53J5tw',
    position: 'center 55%',
  },
  gate: {
    id: '1769831190663-95fe8454d8c9',
    widths: [1200],
    alt: 'Wooden backyard gate and fence in evening light',
    credit: 'QY Liu / Unsplash',
    source: 'https://unsplash.com/photos/EE2R5Mh9Dro',
    position: 'center',
  },
  vinyl: {
    id: '1792780096052-5e0421e15d63',
    widths: [640, 1200],
    alt: 'White vinyl fence with dappled leaf shadows',
    credit: 'Jessica Fadel / Unsplash',
    source: 'https://unsplash.com/photos/0CQsyd_iOZU',
    position: 'center',
  },
  metal: {
    id: '1763976433953-cd194371639c',
    widths: [1200],
    alt: 'Ornamental black metal fence with decorative detailing',
    credit: 'Tanya Barrow / Unsplash',
    source: 'https://unsplash.com/photos/0mVwL-cRpto',
    position: 'center',
  },
  chain: {
    id: '1582058989417-5b48e919ff84',
    widths: [640],
    alt: 'Close-up of a black chain link fence',
    credit: 'Jake Nackos / Unsplash',
    source: 'https://unsplash.com/photos/MLK-Wa6FbEE',
    position: 'center',
  },
} satisfies Record<string, ImageAsset>

export function imageUrl(image: ImageAsset, width = 1400) {
  const size = imageWidths(image).find(w => w >= width) ?? imageWidths(image).at(-1)!
  return `/images/${image.id}-${size}.${image.format ?? 'webp'}`
}

export function imageWidths(image: ImageAsset) {
  return image.widths
}
export const company = {
  name: 'Boundary & Beam',
  descriptor: 'Florida Fencing & Outdoor Works',
  phone: '', // Add a real number, including country code, to enable calling.
  phoneLabel: 'Phone number to be added',
  email: '', // Add a real address to enable email links.
  area: 'Serving Florida',
}

export const services = [
  { title: 'Wood Fencing', short: 'Wood', image: images.backyard, category: 'Privacy & character', description: 'Warm, natural wood adds privacy and character. Explore board styles, heights, and finishes tailored to your property.', details: ['Cedar and wood styles', 'Privacy and board-on-board designs', 'Custom layouts and finishes'] },
  { title: 'Vinyl Fencing', short: 'Vinyl', image: images.vinyl, category: 'Clean & low maintenance', description: 'A crisp, consistent finish with low maintenance needs. Choose from privacy and open styles for a clean-lined boundary.', details: ['Privacy and picket profiles', 'Easy-care surfaces', 'Consistent color and finish'] },
  { title: 'Metal Fencing', short: 'Metal', image: images.metal, category: 'Defined & durable', description: 'Aluminum and ornamental metal options frame outdoor spaces while keeping sightlines open.', details: ['Aluminum and ornamental styles', 'Open sightlines', 'Coordinated gates'] },
  { title: 'Chain Link', short: 'Chain link', image: images.chain, category: 'Practical & resilient', description: 'A versatile boundary for residential and commercial sites, with options for coatings and privacy screening.', details: ['Residential and commercial layouts', 'Coated mesh options', 'Gate and access planning'] },
  { title: 'Gates & Repairs', short: 'Gates & repairs', image: images.gate, category: 'Access & renewal', description: 'Bring access points and existing fences back into working order with matched gates, hardware, and targeted repairs.', details: ['Custom gate installation', 'Hardware and alignment', 'Fence panel and post replacement'] },
]

export const projects = [
  { title: 'Residential Privacy', type: 'Wood', image: images.backyard, description: 'A wood privacy boundary frames the backyard and defines the outdoor living area.' },
  { title: 'Garden Boundary', type: 'Vinyl', image: images.vinyl, description: 'A bright vinyl profile offers a clean visual edge with low-maintenance surfaces.' },
  { title: 'Ornamental Detail', type: 'Metal', image: images.metal, description: 'Decorative metalwork adds an architectural finish while keeping the boundary open.' },
  { title: 'Gate & Entry', type: 'Wood', image: images.gate, description: 'A matching wood gate creates a cohesive entrance to a private outdoor space.' },
]

export const heroImages = [
  { image: images.feature, label: 'Custom cedar fencing' },
  { image: images.deck, label: 'Outdoor living boundaries' },
  { image: images.gate, label: 'Custom gate details' },
]

export const processSteps = [
  ['Request an Estimate', 'Tell us about your property, priorities, and the work you have in mind.'],
  ['Site Inspection & Consultation', 'Review the site, access, measurements, and any special requirements.'],
  ['Design & Material Selection', 'Compare materials, styles, and finishes before approving the scope.'],
  ['Professional Installation', 'Schedule the work and build to the agreed project specifications.'],
  ['Final Inspection', 'Walk through the completed work and review care recommendations.'],
]

// Sample text for layout preview only; replace with verified, attributed customer reviews.
export const testimonials = [
  { quote: 'The crew walked us through the options and left the yard looking better than they found it.', label: 'Illustrative sample · Homeowner', location: 'Wood fence · Orlando, FL' },
  { quote: 'The new gate closes smoothly and looks like it was designed with the house.', label: 'Illustrative sample · Customer', location: 'Gate installation · Tampa, FL' },
  { quote: 'We knew what was happening at each step, from the first measurements to the final cleanup.', label: 'Sample homeowner', location: 'Privacy fencing · Jacksonville, FL' },
  { quote: 'The team worked carefully around our garden and the finished line is beautifully straight.', label: 'Sample customer', location: 'Residential project · Naples, FL' },
  { quote: 'Clear communication, a tidy site, and a fence that gives our family the privacy we wanted.', label: 'Sample homeowner', location: 'Backyard fencing · Miami, FL' },
  { quote: 'They helped us choose a durable option and made the whole project feel straightforward.', label: 'Illustrative sample · Property manager', location: 'Boundary replacement · Sarasota, FL' },
]
