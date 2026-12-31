import raw from './products.json'

export type Product = {
  id: string; slug: string; title: string; style: string
  category: string; sub: string
  colour: string; swatch: string[]
  fabric: string | null; crafts: string[]; occasions: string[]
  pockets: boolean; isNew: boolean
  price: number; was: number
  sizes: string[]; images: string[]
}

export type Sub = { slug: string; name: string }
export type Category = { slug: string; name: string; nav: string; subs: Sub[]; tiles: [string, string, string][] }

/** The menu, listing pages and filters all come from this list. A tile is [picture, label, link]. */
export const CATEGORIES: Category[] = [
  { slug: 'kurtas', name: 'Kurtas & Kurtis', nav: 'Kurtas', subs: [
    { slug: 'long-kurtas', name: 'Long Kurtas' }, { slug: 'knee-length-kurtas', name: 'Knee Length Kurtas' }, { slug: 'short-kurtis', name: 'Short Kurtis' },
  ], tiles: [['kurta-yellow', 'Festive', '/shop/kurtas?occasion=festive'], ['kurta-stole', 'Everyday', '/shop/kurtas?occasion=everyday']] },
  { slug: 'kurta-sets', name: 'Kurta Sets', nav: 'Kurta Sets', subs: [
    { slug: 'kurta-pant-sets', name: 'Kurta & Pant Sets' }, { slug: 'sets-with-dupatta', name: 'Sets with Dupatta' }, { slug: 'salwar-sharara-sets', name: 'Salwar & Patiala Sets' }, { slug: 'skirt-sets', name: 'Skirt Sets' },
  ], tiles: [['wedding-orange', 'Wedding', '/shop/kurta-sets?occasion=wedding'], ['lehenga-teal', 'Skirt sets', '/shop/kurta-sets/skirt-sets']] },
  { slug: 'saris', name: 'Saris & Blouses', nav: 'Saris', subs: [
    { slug: 'silk-saris', name: 'Silk & Silk Blend Saris' }, { slug: 'cotton-saris', name: 'Cotton Saris' }, { slug: 'blouses', name: 'Stitched Blouses' },
  ], tiles: [['everyday-sari', 'Cotton saris', '/shop/saris/cotton-saris'], ['sari-violet', 'Silk saris', '/shop/saris/silk-saris']] },
  { slug: 'dresses', name: 'Dresses & Co-ords', nav: 'Dresses', subs: [
    { slug: 'midi-dresses', name: 'Midi Dresses' }, { slug: 'maxi-kaftans', name: 'Maxis' }, { slug: 'short-dresses', name: 'Short Dresses' }, { slug: 'co-ord-sets', name: 'Co-ord Sets' },
  ], tiles: [['indigo-garden', 'Indigo', '/shop/dresses?colour=blue'], ['party-coord', 'Co-ord sets', '/shop/dresses/co-ord-sets']] },
  { slug: 'tops', name: 'Tops & Tunics', nav: 'Tops', subs: [
    { slug: 'tops', name: 'Tops' }, { slug: 'tunics', name: 'Tunics' }, { slug: 'shirts', name: 'Shirts' },
  ], tiles: [['street-shirt', 'Shirts', '/shop/tops/shirts'], ['workwear-street', 'Workwear', '/shop/tops?occasion=workwear']] },
  { slug: 'bottomwear', name: 'Bottomwear', nav: 'Bottoms', subs: [
    { slug: 'pants', name: 'Pants' }, { slug: 'salwars-churidars', name: 'Salwars & Ijars' }, { slug: 'palazzos-culottes', name: 'Palazzos & Culottes' },
  ], tiles: [['bottoms-magenta', 'Pants', '/shop/bottomwear/pants'], ['workwear-indigo', 'Workwear', '/shop/bottomwear?occasion=workwear']] },
  { slug: 'dupattas', name: 'Dupattas & Stoles', nav: 'Dupattas', subs: [
    { slug: 'dupattas', name: 'Dupattas' }, { slug: 'stoles', name: 'Stoles' }, { slug: 'shawls', name: 'Shawls' },
  ], tiles: [['look-violet', 'Dupattas', '/shop/dupattas/dupattas'], ['kurta-stole', 'Stoles', '/shop/dupattas/stoles']] },
  { slug: 'jackets', name: 'Jackets & Shrugs', nav: 'Jackets', subs: [
    { slug: 'jackets', name: 'Jackets' }, { slug: 'shrugs', name: 'Shrugs' }, { slug: 'quilted-bundis', name: 'Quilted & Bundis' },
  ], tiles: [['jacket-winter', 'Jackets', '/shop/jackets/jackets'], ['jacket-maroon', 'Winter wool', '/shop/jackets?fabric=wool']] },
]

export const CRAFTS: Record<string, string> = {
  'hand-block-print': 'Hand Block Print', chikankari: 'Chikankari', kalamkari: 'Kalamkari', ajrakh: 'Ajrakh', ikat: 'Ikat',
  dabu: 'Dabu', bagru: 'Bagru', maheshwari: 'Maheshwari', 'hand-woven': 'Hand Woven', embroidered: 'Embroidered',
}
export const FABRICS: Record<string, string> = { cotton: 'Cotton', 'cotton-silk': 'Cotton Silk', 'cotton-linen': 'Cotton Linen', silk: 'Silk', wool: 'Wool', rayon: 'Rayon & Viscose' }
export const OCCASIONS: Record<string, string> = { everyday: 'Everyday', workwear: 'Workwear', festive: 'Festive', wedding: 'Wedding', party: 'Party' }
export const PRICES: Record<string, string> = { '0-999': 'Under ₹999', '1000-1999': '₹1,000 to ₹1,999', '2000-2999': '₹2,000 to ₹2,999', '3000-4999': '₹3,000 to ₹4,999', '5000-99999': '₹5,000 and above' }

/** Exact shades are grouped into a few families, so the colour filter stays short. */
const FAMILY: [string, string, string, RegExp][] = [
  ['white', 'White & Natural', '#f4f1ea', /white|natural|ivory|cream|beige/i], ['black', 'Black & Grey', '#1d1b1b', /black|grey|charcoal/i],
  ['red', 'Red & Maroon', '#8d1f2b', /red|maroon|wine|burgundy|coral/i], ['pink', 'Pink', '#d9799a', /pink|fuchsia|magenta|peach/i],
  ['yellow', 'Yellow & Mustard', '#d9a63a', /yellow|mustard|ochre|lemon|gold/i], ['orange', 'Orange & Rust', '#c25a2c', /orange|rust|carrot/i],
  ['green', 'Green', '#4c7048', /green|olive|sage|emerald|mint/i], ['blue', 'Blue & Indigo', '#2f4a86', /blue|indigo|navy|teal|aqua|turquoise/i],
  ['purple', 'Purple', '#6b4a8a', /purple|lilac|lavender|violet|mauve/i], ['brown', 'Brown', '#6b4630', /brown|copper|tan|khaki/i],
]
export const COLOURS = Object.fromEntries(FAMILY.map(([k, name]) => [k, name]))
export const COLOUR_HEX = Object.fromEntries(FAMILY.map(([k, , hex]) => [k, hex]))
export const colourKeys = (p: Product) => FAMILY.filter(([, , , r]) => r.test(p.colour)).map(([k]) => k)

export const PRODUCTS = raw as Product[]
const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]))
const byId = new Map(PRODUCTS.map((p) => [p.id, p]))
export const findProduct = (slug?: string) => bySlug.get(slug ?? '')
export const productById = (id: string) => byId.get(id)
export const findCategory = (slug?: string) => CATEGORIES.find((c) => c.slug === slug)

/** The same style in other colours. */
export const siblings = (p: Product) => {
  const list = PRODUCTS.filter((x) => x.style === p.style && x.category === p.category)
  return list.filter((x, i) => x.id === p.id || (x.colour !== p.colour && list.findIndex((y) => y.colour === x.colour) === i))
}

/** Dummy stock: a few sizes show as sold out so the client can see that state. */
export const isSoldOut = (p: Product, size: string) => {
  const i = p.sizes.indexOf(size)
  return p.sizes.length > 3 && (Number(p.id.slice(-3)) + i * 7) % 11 === 0
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
export const percentOff = (p: Product) => (p.was ? Math.round((1 - p.price / p.was) * 100) : 0)
/** Small and full size, so phones download the small one. Made by scripts/small-images.mjs. */
export const smallImage = (src: string) => src.replace('.webp', '-s.webp')
export const srcSet = (src: string) => `${smallImage(src)} 600w, ${src} 1000w`
export const picture = (name: string) => `/images/editorial/${name}.webp`

export const search = (q: string) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/^sarees?$/, 'sari').replace(/^(\w{3,})s$/, '$1'))
  if (!words.length) return []
  return PRODUCTS.filter((p) => {
    const sub = findCategory(p.category)
    const text = [p.title, p.colour, sub?.name, sub?.subs.find((s) => s.slug === p.sub)?.name, p.fabric, ...p.crafts, ...p.occasions].join(' ').toLowerCase()
    return words.every((w) => text.includes(w))
  })
}

export const FREE_SHIPPING = 999
export const SHIPPING_FEE = 99
