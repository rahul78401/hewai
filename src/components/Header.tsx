import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { CATEGORIES, CRAFTS, FABRICS, OCCASIONS, PRODUCTS, picture, type Category } from '../data/catalog'
import { useStore } from '../lib/store'
import Logo from './Logo'
import { Sheet } from './ui'

/** Only links that lead to at least one product are shown. */
const links = (c: Category, key: 'occasion' | 'craft' | 'fabric', names: Record<string, string>): [string, string][] =>
  Object.entries(names)
    .filter(([k]) => PRODUCTS.some((p) => p.category === c.slug && (key === 'occasion' ? p.occasions.includes(k) : key === 'craft' ? p.crafts.includes(k) : p.fabric === k)))
    .map(([k, name]) => [name, `/shop/${c.slug}?${key}=${k}`])

function MegaMenu({ c }: { c: Category }) {
  const columns: [string, [string, string][]][] = [
    ['Shop by product', [[`All ${c.name}`, `/shop/${c.slug}`], ...c.subs.map((s): [string, string] => [s.name, `/shop/${c.slug}/${s.slug}`])]],
    ['Shop by occasion', links(c, 'occasion', OCCASIONS)],
    ['Shop by craft', links(c, 'craft', CRAFTS)],
    ['Shop by fabric', links(c, 'fabric', FABRICS)],
  ]
  return (
    <div className="absolute inset-x-0 top-full animate-fade border-t border-line bg-white shadow-[0_18px_30px_-18px_rgb(0_0_0/0.25)]">
      <div className="wrap flex justify-between gap-10 py-8">
        <div className="grid grid-cols-4">
          {columns.filter(([, l]) => l.length).map(([head, list], i) => (
            <div key={head} className={`min-w-36 pr-6 xl:min-w-44 ${i ? 'border-l border-line pl-6' : ''}`}>
              <p className="mb-3 font-medium">{head}</p>
              <ul>{list.map(([name, to]) => <li key={to}><Link to={to} className="block py-1.5 text-[13px] text-soft hover:text-brand">{name}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-4">
          {c.tiles.map(([img, label, to], i) => (
            <Link key={label} to={to} className={`relative w-56 overflow-hidden ${i ? 'hidden 2xl:block' : ''}`}>
              <img src={picture(img)} alt="" className="aspect-[4/5] w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-4 pt-12 pb-3 text-lg font-light text-white">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const { count, wishlist, setPanel } = useStore()
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState<string | null>(null)
  const [top, setTop] = useState(true)
  useEffect(() => setOpen(null), [pathname, search])
  useEffect(() => {
    const on = () => setTop(scrollY < 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  // Over the home picture the bar is see-through, as on the reference site.
  const clear = pathname === '/' && top && !open
  const icon = 'relative grid size-11 place-items-center'
  const badge = 'absolute top-1 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-medium text-white'
  const item = 'flex h-full items-center border-b-2 px-2 text-[12.5px] font-medium tracking-[0.02em] uppercase whitespace-nowrap xl:px-2.5 2xl:px-3'
  return (
    <>
      <div className="bg-linear-to-r from-brand-dark via-brand to-brand-dark px-4 py-2.5 text-center text-xs text-gold">
        Free shipping on orders of <b className="font-semibold">₹999 and above</b>
      </div>
      <header onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === 'Escape' && setOpen(null)} className={`sticky top-0 z-40 transition-colors ${pathname === '/' ? '-mb-[69px]' : ''} ${clear ? 'border-b border-transparent bg-origin-border bg-linear-to-b from-black/60 to-transparent text-white' : 'border-b border-line bg-paper'}`}>
        <div className="wrap flex h-[68px] items-center">
          <button type="button" aria-label="Open menu" onClick={() => setPanel('menu')} className={`${icon} -ml-3 lg:hidden`}><Menu size={22} strokeWidth={1.5} /></button>
          <Logo light={clear} />
          <nav aria-label="Main" className="ml-5 hidden h-full lg:flex 2xl:ml-8">
            <Link to="/shop/new-in" onMouseEnter={() => setOpen(null)} className={`${item} border-transparent hover:border-current`}>New in</Link>
            {CATEGORIES.map((c) => (
              <div key={c.slug} className="h-full" onMouseEnter={() => setOpen(c.slug)}>
                <Link to={`/shop/${c.slug}`} aria-expanded={open === c.slug} onFocus={() => setOpen(c.slug)} className={`${item} ${open === c.slug ? 'border-brand text-brand' : 'border-transparent'}`}>{c.nav}</Link>
                {open === c.slug && <MegaMenu c={c} />}
              </div>
            ))}
            <Link to="/shop/sale" onMouseEnter={() => setOpen(null)} onFocus={() => setOpen(null)} className={`${item} border-transparent hover:border-current ${clear ? '' : 'text-brand'}`}>Sale</Link>
          </nav>
          <div className="ml-auto flex items-center">
            <button type="button" onClick={() => setPanel('search')} className={`mr-3 hidden h-11 w-56 items-center gap-3 border px-4 text-left 2xl:flex ${clear ? 'border-white/40 bg-white/15' : 'border-line bg-white text-soft'}`}><Search size={17} strokeWidth={1.5} /> Search...</button>
            <button type="button" aria-label="Search" onClick={() => setPanel('search')} className={`${icon} 2xl:hidden`}><Search size={20} strokeWidth={1.5} /></button>
            <Link to="/account" aria-label="Account" className={`${icon} hidden sm:grid`}><User size={21} strokeWidth={1.5} /></Link>
            <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`} className={icon}><Heart size={21} strokeWidth={1.5} />{wishlist.length > 0 && <span className={badge}>{wishlist.length}</span>}</Link>
            <button type="button" aria-label={`Bag, ${count} items`} onClick={() => setPanel('bag')} className={`${icon} -mr-3`}><ShoppingBag size={21} strokeWidth={1.5} />{count > 0 && <span className={badge}>{count}</span>}</button>
          </div>
        </div>
      </header>
    </>
  )
}

export function MobileMenu() {
  const { setPanel } = useStore()
  const row = 'flex min-h-12 items-center justify-between border-b border-line text-[15px]'
  return (
    <Sheet label="Menu" side="left" onClose={() => setPanel(null)}>
      <div className="px-5 pb-10">
        <Link to="/shop/new-in" className={row}>New in</Link>
        {CATEGORIES.map((c) => (
          <details key={c.slug} name="menu" className="group border-b border-line">
            <summary className="flex min-h-12 list-none items-center justify-between text-[15px]">{c.name}<ChevronDown size={18} strokeWidth={1.5} className="transition-transform group-open:rotate-180" /></summary>
            <div className="pb-3 pl-4">
              {[['View all', `/shop/${c.slug}`], ...c.subs.map((s) => [s.name, `/shop/${c.slug}/${s.slug}`])].map(([n, to]) => <Link key={to} to={to} className="flex min-h-11 items-center text-soft">{n}</Link>)}
            </div>
          </details>
        ))}
        <Link to="/shop/sale" className={`${row} text-brand`}>Sale</Link>
        <Link to="/account" className={`${row} mt-6`}>My account</Link>
        <Link to="/wishlist" className={row}>Wishlist</Link>
        <Link to="/info/contact" className={row}>Contact us</Link>
      </div>
    </Sheet>
  )
}
