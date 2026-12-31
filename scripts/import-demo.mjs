// Builds the DUMMY catalogue (src/data/products.json + public/images/products).
// Usage: node scripts/import-demo.mjs <folder with the raw feeds> [--images]
// Then run scripts/small-images.mjs for the phone-size copies.
// The pictures belong to Fabindia and are placeholders for design review only.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const raw = process.argv[2]
const withImages = process.argv.includes('--images')

const COLOURS = {
  white: '#f4f1ea', offwhite: '#f1ece0', natural: '#e6dcc6', ivory: '#f3ead7', beige: '#d9c7a5', cream: '#efe4c9', black: '#1d1b1b', grey: '#8b8b8b', charcoal: '#444444',
  red: '#b3202c', maroon: '#6d1a26', wine: '#64172f', rust: '#a8482a', brown: '#6b4630', carrot: '#d9622b', orange: '#d9702b', peach: '#f0b795', coral: '#e8725c', mustard: '#c8962e', ochre: '#c2882f', yellow: '#e6b93d', lemon: '#efe07a', gold: '#c5a052',
  green: '#4c7048', olive: '#73703a', sage: '#a3b18a', mint: '#b4d8c1', emerald: '#1c7a5c', forestgreen: '#28503a', teal: '#1f6d73', turquoise: '#36a3a6', aqua: '#8fcad0',
  blue: '#3b62a0', navy: '#1e2a4a', navyblue: '#1e2a4a', royalblue: '#2c4aa8', indigo: '#2b3a67', purple: '#5c3a78', lilac: '#b9a0cf', lavender: '#b9a7d6', mauve: '#a67b91', violet: '#6a4a9c',
  pink: '#d9799a', fuchsia: '#c2246c', dustypink: '#cf9a99', magenta: '#b32567', multi: '#b98a5e', silver: '#bfc0c2', burgundy: '#5e1428', khaki: '#a89a6e', copper: '#a8653e', tan: '#b58d63',
}
const CRAFTS = [
  ['chikankari', /chikankari/i], ['kalamkari', /kalamkari/i], ['ajrakh', /ajrakh/i], ['ikat', /ikat/i], ['dabu', /dabu/i], ['bagru', /bagru/i],
  ['maheshwari', /maheshwari/i], ['hand-block-print', /block print/i], ['hand-woven', /hand ?woven/i], ['embroidered', /embroider|cutwork/i],
]
const FABRICS = [['cotton-silk', /cotton silk/i], ['cotton-linen', /cotton linen|linen/i], ['silk', /silk/i], ['wool', /wool/i], ['rayon', /rayon|viscose|modal/i], ['cotton', /cotton/i]]
const OCC = { 'Everyday Living': 'everyday', Workwear: 'workwear', Festive: 'festive', Wedding: 'wedding', Party: 'party' }

/** Category and subcategory from the feed's own tags and title. */
function place(p) {
  const t = p.title, has = (x) => p.tags.some((k) => k.replace(/[^\w &-]/g, '').trim() === x)
  if (has('Kurta Sets')) return ['kurta-sets', /skirt|choli|lehenga/i.test(t) ? 'skirt-sets' : /dupatta/i.test(t) ? 'sets-with-dupatta' : /salwar|patiala|sharara|garara/i.test(t) ? 'salwar-sharara-sets' : 'kurta-pant-sets']
  if (has('Kurtas & Kurtis')) return ['kurtas', p.tags.some((k) => k.startsWith('Short Kurtas')) ? 'short-kurtis' : has('Knee Length Kurtas') ? 'knee-length-kurtas' : 'long-kurtas']
  if (has('Saris & Blouses')) return ['saris', /blouse/i.test(t) ? 'blouses' : /silk/i.test(t) ? 'silk-saris' : 'cotton-saris']
  if (has('Dupattas')) return ['dupattas', 'dupattas']
  if (has('Stoles')) return ['dupattas', 'stoles']
  if (has('Shawls')) return ['dupattas', 'shawls']
  if (has('Co-Ord Sets')) return ['dresses', 'co-ord-sets']
  if (/kaftan|maxi/i.test(t) || has('Maxis')) return ['dresses', 'maxi-kaftans']
  if (has('Dresses')) return ['dresses', has('Short Dresses') ? 'short-dresses' : 'midi-dresses']
  if (has('Jackets & Shrugs')) return ['jackets', /shrug/i.test(t) ? 'shrugs' : /bundi|quilt/i.test(t) ? 'quilted-bundis' : 'jackets']
  if (has('Tops') || has('Shirts & Tunics')) return ['tops', /tunic/i.test(t) ? 'tunics' : /shirt/i.test(t) ? 'shirts' : 'tops']
  if (has('Bottomwear')) return ['bottomwear', /skirt/i.test(t) ? 'skirts' : /palazzo|culotte/i.test(t) ? 'palazzos-culottes' : /salwar|churidar|ijar|patiala/i.test(t) ? 'salwars-churidars' : 'pants']
  return null
}

const seen = new Map()
for (const f of fs.readdirSync(raw).filter((f) => f.endsWith('.json'))) {
  let list = []
  try { list = JSON.parse(fs.readFileSync(path.join(raw, f), 'utf8')).products ?? [] } catch { continue }
  for (const p of list) {
    if (seen.has(p.id) || !p.tags.includes('Women')) continue
    const at = place(p)
    if (!at) continue
    // Only model and fabric pictures: no size charts and no craft-mark cards.
    const images = p.images.filter((i) => /[-_]0\d(_[\w-]+)?\.jpe?g/i.test(i.src) && i.width === 1000 && i.height === 1270)
    if (images.length < 4) continue
    const words = p.title.toLowerCase().split(/\s+/)
    const w = words.find((x) => x.split('-').every((c) => COLOURS[c]))
      ?? words.find((x) => x.split('-').some((c) => COLOURS[c]))
    if (!w) continue
    const cols = w.split('-').filter((c) => COLOURS[c])
    const title = p.title.replace(/\bfab\w*\b/gi, '').replace(/\s+/g, ' ').trim()
    const style = title.toLowerCase().replace(w, '').replace(/\s+/g, ' ').trim()
    const v = p.variants[0]
    const price = Math.round(+v.price), was = v.compare_at_price ? Math.round(+v.compare_at_price) : 0
    const sizeOpt = p.options.find((o) => /size/i.test(o.name))
    const sizes = sizeOpt && !/free|default/i.test(sizeOpt.values[0]) ? sizeOpt.values : ['Free Size']
    const id = String(v.sku || p.id)
    seen.set(p.id, {
      id, slug: p.handle.replace(/fab\w*-?/gi, ''), title, style, category: at[0], sub: at[1],
      colour: cols.map((c) => c[0].toUpperCase() + c.slice(1)).join(' & '), swatch: cols.slice(0, 2).map((c) => COLOURS[c]),
      fabric: FABRICS.find(([, r]) => r.test(title))?.[0] ?? null, crafts: CRAFTS.filter(([, r]) => r.test(title)).map(([k]) => k),
      occasions: [...new Set(p.tags.map((k) => OCC[k]).filter(Boolean))],
      pockets: p.tags.includes('Kurta with Pocket'), isNew: p.tags.includes('New In'),
      price, was: was > price ? was : 0, sizes, src: images.slice(0, 5).map((i) => i.src),
    })
  }
}

// A balanced pick: go round the subcategories, festive, new and craft styles first, at most 2 colours of one style.
const TARGET = { kurtas: 20, 'kurta-sets': 16, saris: 16, dresses: 16, tops: 12, bottomwear: 12, dupattas: 12, jackets: 10 }
const picked = []
for (const [cat, n] of Object.entries(TARGET)) {
  const groups = {}
  for (const p of seen.values()) if (p.category === cat) (groups[p.sub] ??= []).push(p)
  const score = (p) => (p.crafts.length ? 1 : 0) + (p.isNew ? 1 : 0) + (p.occasions.some((o) => ['festive', 'wedding', 'party'].includes(o)) ? 1.5 : 0)
  for (const g of Object.values(groups)) g.sort((a, b) => score(b) - score(a))
  const styles = {}, crafts = {}
  let left = n
  for (let round = 0; left > 0 && round < 60; round++) {
    for (const g of Object.values(groups)) {
      if (!left) break
      const i = g.findIndex((p) => (styles[p.style] ?? 0) < 2 && (!p.crafts[0] || (crafts[p.crafts[0]] ?? 0) < Math.ceil(n / 8)))
      if (i < 0) continue
      const [p] = g.splice(i, 1)
      styles[p.style] = (styles[p.style] ?? 0) + 1
      if (p.crafts[0]) crafts[p.crafts[0]] = (crafts[p.crafts[0]] ?? 0) + 1
      picked.push(p); left--
    }
  }
}

const dir = 'public/images/products'
if (withImages) {
  const jobs = picked.flatMap((p) => p.src.map((src, i) => ({ src, out: `${dir}/${p.id}-${i + 1}.webp` }))).filter((j) => !fs.existsSync(j.out))
  console.log('images to fetch', jobs.length)
  let failed = 0
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let j; (j = jobs.pop()); ) {
      try {
        const r = await fetch(`${j.src}&width=1000`)
        if (!r.ok) throw new Error(r.status)
        await sharp(Buffer.from(await r.arrayBuffer())).webp({ quality: 80 }).toFile(j.out)
      } catch (e) { failed++; console.log('failed', j.src, e.message) }
    }
  }))
  console.log('failed', failed)
  const keep = new Set(picked.flatMap((p) => p.src.map((_, i) => `${p.id}-${i + 1}.webp`)))
  for (const f of fs.readdirSync(dir)) if (!keep.has(f)) fs.unlinkSync(path.join(dir, f))
}
const out = picked.map(({ src, style, ...p }) => ({ ...p, style, images: src.map((_, i) => `/images/products/${p.id}-${i + 1}.webp`) }))
fs.writeFileSync('src/data/products.json', JSON.stringify(out, null, 1))
const count = (f) => out.reduce((a, p) => { for (const k of [f(p)].flat()) a[k] = (a[k] ?? 0) + 1; return a }, {})
console.log(out.length, count((p) => p.category + '/' + p.sub), count((p) => p.crafts), count((p) => p.occasions), count((p) => p.fabric), 'sale', out.filter((p) => p.was).length, 'new', out.filter((p) => p.isNew).length)
