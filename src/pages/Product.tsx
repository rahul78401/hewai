import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ChevronDown, MapPin, RotateCcw, ShoppingBag, Truck } from 'lucide-react'
import { Stepper } from '../components/Panels'
import ProductCard, { Price, Swatch, WishButton } from '../components/ProductCard'
import SizeTable from '../components/SizeTable'
import { Crumbs, Row, Sheet } from '../components/ui'
import { CRAFTS, FABRICS, findCategory, findProduct, isSoldOut, OCCASIONS, productById, PRODUCTS, siblings, srcSet, type Product } from '../data/catalog'
import { useStore, useTitle } from '../lib/store'
import { NotFound } from './Other'

export default function ProductPage() {
  const p = findProduct(useParams().slug)
  return p ? <Detail key={p.id} p={p} /> : <NotFound />
}

function Detail({ p }: { p: Product }) {
  const { add, viewed, recent } = useStore()
  const go = useNavigate()
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : '')
  const [qty, setQty] = useState(1)
  const [ask, setAsk] = useState(false)
  const [guide, setGuide] = useState(false)
  const [pin, setPin] = useState('')
  const [pinNote, setPinNote] = useState('')
  const [slide, setSlide] = useState(0)
  useTitle(p.title)
  useEffect(() => viewed(p.id), [p.id, viewed])

  const cat = findCategory(p.category)!
  const sub = cat.subs.find((s) => s.slug === p.sub)!
  const colours = siblings(p)
  const fabric = p.fabric ? FABRICS[p.fabric] : null
  const buy = (now: boolean) => {
    if (!size) return setAsk(true)
    add(p, size, qty, !now)
    if (now) go('/checkout')
  }
  const near = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category)
  const like = [...near.filter((x) => x.sub === p.sub), ...near.filter((x) => x.sub !== p.sub)].slice(0, 8)
  const pairs = PRODUCTS.filter((x) => (p.category === 'saris' ? x.sub !== p.sub && x.category === 'saris' : ['kurtas', 'tops'].includes(p.category) ? ['bottomwear', 'dupattas'].includes(x.category) : false) && x.occasions.some((o) => p.occasions.includes(o))).slice(0, 8)
  const seen = recent.filter((id) => id !== p.id).flatMap((id) => productById(id) ?? [])
  const rowCard = 'w-[44vw] shrink-0 snap-start sm:w-[calc((100%-3.75rem)/4)] sm:min-w-56'
  const facts: [string, string][] = [['Type', sub.name], ['Colour', p.colour], ...(fabric ? [['Fabric', fabric] as [string, string]] : []), ...(p.crafts.length ? [['Craft', p.crafts.map((c) => CRAFTS[c]).join(', ')] as [string, string]] : []), ...(p.occasions.length ? [['Good for', p.occasions.map((o) => OCCASIONS[o]).join(', ')] as [string, string]] : []), ...(p.pockets ? [['Pockets', 'Yes'] as [string, string]] : []), ['Item code', p.id]]
  return (
    <>
      <div className="wrap"><Crumbs items={[['Home', '/'], [cat.name, `/shop/${cat.slug}`], [sub.name, `/shop/${cat.slug}/${sub.slug}`], [p.title]]} /></div>
      <div className="lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(24rem,1fr)]">
        {/* Phone: swipe. Laptop: the first picture stays while the others scroll. */}
        <div className="lg:hidden">
          <div className="no-bar flex snap-x snap-mandatory overflow-x-auto" onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {p.images.map((src, i) => <img key={src} src={src} srcSet={srcSet(src)} sizes="100vw" alt={`${p.title}, picture ${i + 1}`} width={1000} height={1270} loading={i ? 'lazy' : 'eager'} className="w-full shrink-0 snap-center" />)}
          </div>
          <div className="flex justify-center gap-1.5 py-3" aria-hidden="true">{p.images.map((s, i) => <span key={s} className={`h-0.5 w-7 ${i === slide ? 'bg-brand' : 'bg-line'}`} />)}</div>
        </div>
        <div className="hidden grid-cols-2 items-start gap-1 lg:grid">
          <img src={p.images[0]} alt={p.title} width={1000} height={1270} className="sticky top-[68px] w-full" />
          <div className="grid gap-1">{p.images.slice(1).map((src, i) => <img key={src} src={src} alt={`${p.title}, picture ${i + 2}`} width={1000} height={1270} loading={i ? 'lazy' : 'eager'} className="w-full" />)}</div>
        </div>

        <div className="px-4 pb-10 sm:px-8 xl:pr-14">
          <div className="lg:sticky lg:top-[88px]">
            <h1 className="mt-2 text-[1.6rem] leading-snug font-light lg:mt-0">{p.title}</h1>
            <div className="mt-3"><Price p={p} large /></div>
            <p className="mt-1 text-xs text-soft">Includes all taxes</p>

            <div className="mt-6 border-t border-line pt-5">
              <p className="mb-2.5">Colour: <span className="text-soft">{p.colour}</span></p>
              <div className="flex gap-2">{colours.map((c) => <Link key={c.id} to={`/product/${c.slug}`} aria-label={c.colour} title={c.colour} aria-current={c.id === p.id || undefined} className={`rounded-full border-2 p-0.5 ${c.id === p.id ? 'border-ink' : 'border-transparent hover:border-line'}`}><Swatch p={c} size={28} /></Link>)}</div>
            </div>

            <fieldset className="mt-6">
              <div className="mb-2.5 flex justify-between"><legend className="contents"><span>Size{size && size !== 'Free Size' && <span className="text-soft">: {size}</span>}</span></legend>{p.sizes.length > 1 && <button type="button" onClick={() => setGuide(true)} className="underline underline-offset-4 hover:text-brand">Size guide</button>}</div>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => <button key={s} type="button" disabled={isSoldOut(p, s)} aria-pressed={size === s} aria-label={isSoldOut(p, s) ? `${s}, sold out` : s} onClick={() => { setSize(s); setAsk(false) }} className={`h-11 min-w-12 border px-3 disabled:text-soft/60 disabled:line-through ${size === s ? 'border-ink bg-ink text-paper' : 'border-line bg-white enabled:hover:border-ink'}`}>{s}</button>)}
              </div>
              {ask && <p role="alert" className="mt-2 text-brand">Please choose a size first.</p>}
            </fieldset>

            <div className="mt-6 flex items-center justify-between"><Stepper qty={qty} min={1} set={setQty} /><WishButton p={p} /></div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => buy(false)} className="btn-line h-12 px-2"><ShoppingBag size={16} strokeWidth={1.6} className="hidden sm:block" />Add to bag</button>
              <button type="button" onClick={() => buy(true)} className="btn-brand h-12 px-2">Buy now</button>
            </div>

            <form className="mt-7 flex items-center gap-3 border-b border-line" onSubmit={(e) => { e.preventDefault(); setPinNote(/^[1-9]\d{5}$/.test(pin) ? `Usually delivered to ${pin} in 4 to 7 days.` : 'Please enter a 6-digit PIN code.') }}>
              <MapPin size={18} strokeWidth={1.5} />
              <input inputMode="numeric" maxLength={6} aria-label="PIN code" placeholder="Enter your PIN code" value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, '')); setPinNote('') }} className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm" />
              <button className="h-11 px-2 font-medium">Check</button>
            </form>
            <p aria-live="polite" className={pinNote ? 'mt-2 text-[13px] text-soft' : ''}>{pinNote}</p>
            <ul className="mt-5 space-y-2.5">
              <li className="flex gap-3"><Truck size={18} strokeWidth={1.4} /> Free shipping on orders of ₹999 and above</li>
              <li className="flex gap-3"><RotateCcw size={18} strokeWidth={1.4} /> <span>Easy returns. <Link to="/info/returns" className="underline underline-offset-4">Read more</Link></span></li>
            </ul>

            <div className="mt-7 border-t border-line">
              {([
                ['Product details', <dl key="d" className="grid grid-cols-[7rem_1fr] gap-y-2">{facts.map(([k, v]) => <div key={k} className="contents"><dt className="text-soft">{k}</dt><dd>{v}</dd></div>)}</dl>],
                ['Care', <p key="c">{p.fabric === 'cotton' || p.fabric === 'cotton-linen' ? 'Wash dark colours separately in cold water. Dry in the shade. Warm iron on the reverse.' : 'Dry clean for the first wash. Keep folded in a cotton cloth, away from direct sunlight.'}{p.crafts.length > 0 && ' Small differences in print, thread or colour are part of handwork.'}</p>],
                ['Delivery and returns', <p key="r">See <Link to="/info/shipping" className="underline">shipping</Link> and <Link to="/info/returns" className="underline">returns</Link> for how long it takes and how to send something back.</p>],
              ] as const).map(([head, body], i) => (
                <details key={head} open={i === 0} className="group border-b border-line">
                  <summary className="flex min-h-13 list-none items-center justify-between font-medium">{head}<ChevronDown size={16} className="transition-transform group-open:rotate-180" /></summary>
                  <div className="pb-5 leading-relaxed">{body}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap space-y-16 py-14 sm:space-y-24 sm:py-20">
        {pairs.length > 3 && <section><Row title={<>Wear <i>it</i> With</>}>{pairs.map((x) => <ProductCard key={x.id} p={x} className={rowCard} />)}</Row></section>}
        <section><Row title={<>You May <i>also</i> Like</>}>{like.map((x) => <ProductCard key={x.id} p={x} className={rowCard} />)}</Row></section>
        {seen.length > 0 && <section><Row title="Recently Viewed">{seen.map((x) => <ProductCard key={x.id} p={x} className={rowCard} />)}</Row></section>}
      </div>

      {guide && <Sheet label="Size guide" side="centre" onClose={() => setGuide(false)}><div className="p-5"><SizeTable bottoms={p.category === 'bottomwear'} /></div></Sheet>}
    </>
  )
}
