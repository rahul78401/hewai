import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { Crumbs, Empty, Sheet } from '../components/ui'
import { CATEGORIES, COLOUR_HEX, colourKeys, COLOURS, CRAFTS, FABRICS, findCategory, isSoldOut, OCCASIONS, percentOff, picture, PRICES, PRODUCTS, search, type Product } from '../data/catalog'
import { useTitle } from '../lib/store'
import { NotFound } from './Other'

const COLLECTIONS: Record<string, { name: string; list: (q: string) => Product[] }> = {
  all: { name: 'All Clothing', list: (q) => (q ? search(q) : PRODUCTS) },
  'new-in': { name: 'New In', list: () => PRODUCTS.filter((p) => p.isNew) },
  sale: { name: 'Sale', list: () => PRODUCTS.filter((p) => p.was > 0) },
}
const SORTS: Record<string, [string, (a: Product, b: Product) => number]> = {
  featured: ['Featured', () => 0], new: ['Newest', (a, b) => +b.isNew - +a.isNew], low: ['Price: low to high', (a, b) => a.price - b.price],
  high: ['Price: high to low', (a, b) => b.price - a.price], off: ['Biggest discount', (a, b) => percentOff(b) - percentOff(a)],
}
type Facet = { key: string; name: string; names: Record<string, string>; of: (p: Product) => string[] }
const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'Free Size']
const allSizes = [...new Set(PRODUCTS.flatMap((p) => p.sizes))].sort((a, b) => {
  const rank = (s: string) => { const i = SIZE_ORDER.indexOf(s); return i >= 0 ? i : 100 + (parseInt(s) || 99) }
  return rank(a) - rank(b)
})
const FACETS: Facet[] = [
  { key: 'category', name: 'Category', names: Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name])), of: (p) => [p.category] },
  { key: 'price', name: 'Price', names: PRICES, of: (p) => Object.keys(PRICES).filter((r) => { const [a, b] = r.split('-').map(Number); return p.price >= a && p.price <= b }) },
  { key: 'size', name: 'Size', names: Object.fromEntries(allSizes.map((s) => [s, s])), of: (p) => p.sizes.filter((s) => !isSoldOut(p, s)) },
  { key: 'colour', name: 'Colour', names: COLOURS, of: colourKeys },
  { key: 'fabric', name: 'Fabric', names: FABRICS, of: (p) => (p.fabric ? [p.fabric] : []) },
  { key: 'craft', name: 'Craft', names: CRAFTS, of: (p) => p.crafts },
  { key: 'occasion', name: 'Occasion', names: OCCASIONS, of: (p) => p.occasions },
]

export default function Shop() {
  const { category = 'all', sub } = useParams()
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(false)
  const [across, setAcross] = useState(4)
  const cat = findCategory(category)
  const set = COLLECTIONS[category]
  const subcat = cat?.subs.find((s) => s.slug === sub)
  const q = category === 'all' ? (params.get('q') ?? '').trim() : ''
  const name = q ? `Results for "${q}"` : (subcat?.name ?? cat?.name ?? set?.name ?? 'Shop')
  useTitle(name)

  const facets = cat ? FACETS.slice(1) : FACETS
  const chosen = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? []
  const change = (edit: (n: URLSearchParams) => void) => setParams((old) => { const n = new URLSearchParams(old); edit(n); return n }, { replace: true, preventScrollReset: true })
  const toggle = (key: string, value: string) => {
    const now = chosen(key)
    const next = now.includes(value) ? now.filter((x) => x !== value) : [...now, value]
    change((n) => (next.length ? n.set(key, next.join(',')) : n.delete(key)))
  }
  const clear = () => change((n) => facets.forEach((f) => n.delete(f.key)))

  const base = useMemo(() => (cat ? PRODUCTS.filter((p) => p.category === cat.slug && (!subcat || p.sub === subcat.slug)) : (set?.list(q) ?? [])), [cat, subcat, set, q])
  const passes = (p: Product, skip?: string) => facets.every((f) => { const c = chosen(f.key); return f.key === skip || !c.length || f.of(p).some((v) => c.includes(v)) })
  const sort = SORTS[params.get('sort') ?? ''] ? params.get('sort')! : 'featured'
  const list = base.filter((p) => passes(p)).sort(SORTS[sort][1])
  const active = facets.flatMap((f) => chosen(f.key).map((v) => ({ f, v })))

  if ((!cat && !set) || (sub && !subcat)) return <NotFound />

  const crumbs: [string, string?][] = [['Home', '/'], ...(cat && subcat ? ([[cat.name, `/shop/${cat.slug}`]] as [string, string][]) : []), [name]]
  const grid = { 3: 'md:grid-cols-3', 4: 'md:grid-cols-3 lg:grid-cols-4', 5: 'md:grid-cols-4 lg:grid-cols-5' }[across]
  const tab = (on: boolean) => `-mb-px flex min-h-11 items-center border-b-2 whitespace-nowrap ${on ? 'border-brand text-brand' : 'border-transparent text-soft hover:text-ink'}`
  return (
    <div className="wrap pb-24">
      <Crumbs items={crumbs} />
      <h1 className="title">{name} <span className="font-sans text-sm font-normal text-soft">({list.length} {list.length === 1 ? 'item' : 'items'})</span></h1>
      {cat && (
        <nav aria-label={`Types of ${cat.name}`} className="no-bar mt-4 flex gap-7 overflow-x-auto border-b border-line">
          <Link to={`/shop/${cat.slug}`} className={tab(!subcat)}>All</Link>
          {cat.subs.map((s) => <Link key={s.slug} to={`/shop/${cat.slug}/${s.slug}`} className={tab(s === subcat)}>{s.name}</Link>)}
        </nav>
      )}

      <div className="sticky top-[68px] z-30 -mx-4 mb-5 flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-3 sm:mx-0 sm:px-0">
        <button type="button" onClick={() => setOpen(true)} className="flex h-11 items-center gap-2.5 border border-line bg-white px-4 hover:border-ink"><SlidersHorizontal size={16} strokeWidth={1.5} />Filter{active.length > 0 && ` (${active.length})`}</button>
        <div className="flex items-center gap-6">
          <label className="hidden items-center gap-3 text-xs text-soft lg:flex">
            <input type="range" min={3} max={5} value={across} onChange={(e) => setAcross(+e.target.value)} aria-label="Products in a row" className="h-px w-32 accent-ink" />{across} in a row
          </label>
          <label className="relative flex h-11 items-center border border-line bg-white pr-9 pl-4 focus-within:border-ink">
            <span className="mr-1.5 hidden text-soft sm:inline">Sort by:</span>
            <select aria-label="Sort by" value={sort} onChange={(e) => change((n) => n.set('sort', e.target.value))} className="h-full appearance-none bg-transparent outline-none">
              {Object.entries(SORTS).map(([k, [label]]) => <option key={k} value={k}>{label}</option>)}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-3" />
          </label>
        </div>
      </div>

      {active.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {active.map(({ f, v }) => <button key={f.key + v} type="button" onClick={() => toggle(f.key, v)} aria-label={`Remove filter ${f.names[v] ?? v}`} className="flex h-9 items-center gap-2 border border-line bg-white px-3 text-[13px] hover:border-ink">{f.names[v] ?? v}<X size={13} /></button>)}
          <button type="button" onClick={clear} className="h-9 px-2 text-[13px] underline underline-offset-4">Clear all</button>
        </div>
      )}

      {list.length ? (
        <div className={`grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 ${grid}`}>{list.map((p, i) => <ProductCard key={p.id} p={p} eager={i < 4} />)}</div>
      ) : (
        <Empty image={picture('kurta-yellow')} title="Nothing matches yet" text={q ? 'Try a colour, a fabric or a craft, such as indigo, cotton or chikankari.' : 'Remove a filter or two to see more pieces.'} to={cat ? `/shop/${cat.slug}` : '/shop/all'} action={cat ? `All ${cat.name}` : 'All clothing'} />
      )}

      {open && (
        <Sheet label="Filter by" side="left" onClose={() => setOpen(false)} footer={<div className="grid grid-cols-2 gap-3"><button type="button" onClick={clear} className="btn-line px-2">Clear all</button><button type="button" onClick={() => setOpen(false)} className="btn-brand px-2">Show {list.length}</button></div>}>
          <div className="px-5">
            {facets.map((f) => {
              const pool = base.filter((p) => passes(p, f.key))
              const now = chosen(f.key)
              const options = Object.entries(f.names).map(([k, label]) => ({ k, label, n: pool.filter((p) => f.of(p).includes(k)).length })).filter((o) => o.n || now.includes(o.k))
              if (!options.length) return null
              return (
                <details key={f.key} open={now.length > 0 || undefined} className="group border-b border-line">
                  <summary className="flex min-h-16 list-none items-center justify-between py-3">
                    <span><span className="block font-medium">{f.name}</span><span className="text-xs text-soft">{now.length ? now.map((v) => f.names[v] ?? v).join(', ') : 'All'}</span></span>
                    <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-4">
                    {options.map((o) => (
                      <label key={o.k} className="flex min-h-10 items-center gap-3">
                        <input type="checkbox" checked={now.includes(o.k)} onChange={() => toggle(f.key, o.k)} className="size-4 accent-brand" />
                        {f.key === 'colour' && <span className="size-4 rounded-full border border-black/15" style={{ background: COLOUR_HEX[o.k] }} />}
                        <span className="flex-1">{o.label}</span><span className="text-xs text-soft">{o.n}</span>
                      </label>
                    ))}
                  </div>
                </details>
              )
            })}
          </div>
        </Sheet>
      )}
    </div>
  )
}
