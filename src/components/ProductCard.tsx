import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import { CRAFTS, isSoldOut, percentOff, rupees, siblings, srcSet, type Product } from '../data/catalog'
import { useStore } from '../lib/store'

export function Swatch({ p, size = 18 }: { p: Product; size?: number }) {
  const [a, b = a] = p.swatch
  return <span className="block rounded-full border border-black/15" style={{ width: size, height: size, background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }} />
}

export function WishButton({ p, className = '' }: { p: Product; className?: string }) {
  const { wishlist, toggleWish } = useStore()
  const on = wishlist.includes(p.id)
  return (
    <button type="button" aria-pressed={on} aria-label={`${on ? 'Remove from' : 'Add to'} wishlist: ${p.title}`} onClick={() => toggleWish(p.id)} className={`grid size-11 place-items-center text-brand ${className}`}>
      <Heart size={20} strokeWidth={1.5} fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}

export function Price({ p, large }: { p: Product; large?: boolean }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${large ? 'text-xl font-medium' : 'text-[15px]'}`}>
      <span>{rupees(p.price)}</span>
      {p.was > 0 && <>
        <s className="text-sm font-normal text-soft">{rupees(p.was)}</s>
        <span className="text-sm font-normal text-brand">{percentOff(p)}% off</span>
      </>}
    </p>
  )
}

export default function ProductCard({ p, className = '', eager }: { p: Product; className?: string; eager?: boolean }) {
  const { add } = useStore()
  const to = `/product/${p.slug}`
  const colours = siblings(p)
  return (
    <article className={`group relative min-w-0 ${className}`}>
      <div className="relative aspect-[1000/1270] overflow-hidden bg-sand">
        <Link to={to} aria-label={p.title}>
          <img src={p.images[0]} srcSet={srcSet(p.images[0])} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 48vw" alt={p.title} loading={eager ? 'eager' : 'lazy'} width={1000} height={1270} className="size-full object-cover" />
          <img src={p.images[1]} srcSet={srcSet(p.images[1])} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 48vw" alt="" loading="lazy" width={1000} height={1270} className="absolute inset-0 hidden size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block" />
        </Link>
        {(p.isNew || p.was > 0) && <span className="pointer-events-none absolute top-3 left-0 bg-white px-2 py-1 text-[11px] font-medium">{p.was > 0 ? `${percentOff(p)}% off` : 'New'}</span>}
        <WishButton p={p} className="absolute top-1 right-1 [&_svg]:drop-shadow-[0_0_3px_#fff]" />
        {/* Quick add, for mouse and keyboard; phones go to the product page */}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full flex-wrap justify-center bg-white/95 px-2 py-2 transition-transform duration-300 group-focus-within:translate-y-0 group-hover:translate-y-0 md:flex">
          {p.sizes.map((s) => (
            <button key={s} type="button" disabled={isSoldOut(p, s)} aria-label={`Add ${p.title} to bag, size ${s}`} onClick={() => add(p, s)} className="h-9 min-w-9 px-2 text-xs hover:bg-brand hover:text-white disabled:pointer-events-none disabled:text-soft/50 disabled:line-through">
              {s === 'Free Size' ? 'Add to bag' : s}
            </button>
          ))}
        </div>
      </div>
      <div className="pt-3 pr-1">
        <h3 className="line-clamp-2 leading-snug"><Link to={to} className="hover:text-brand">{p.title}</Link></h3>
        {p.crafts[0] && <p className="mt-1 text-xs text-soft">{CRAFTS[p.crafts[0]]}</p>}
        <div className="mt-2 flex gap-1.5">
          {colours.map((c) => <Link key={c.id} to={`/product/${c.slug}`} aria-label={c.colour} title={c.colour} className={`rounded-full p-0.5 ${c.id === p.id ? 'ring-1 ring-ink' : ''}`}><Swatch p={c} size={16} /></Link>)}
        </div>
        <div className="mt-2"><Price p={p} /></div>
      </div>
    </article>
  )
}
