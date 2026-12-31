import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Minus, Plus, Search } from 'lucide-react'
import { CATEGORIES, FREE_SHIPPING, PRODUCTS, picture, rupees, search, smallImage } from '../data/catalog'
import { useStore } from '../lib/store'
import { Price } from './ProductCard'
import { Sheet } from './ui'

export function Stepper({ qty, set, min = 0 }: { qty: number; set: (n: number) => void; min?: number }) {
  const b = 'grid size-10 place-items-center disabled:text-soft/40'
  return (
    <div className="inline-flex items-center border border-line">
      <button type="button" aria-label="One less" disabled={qty <= min} onClick={() => set(qty - 1)} className={b}><Minus size={14} /></button>
      <span className="w-7 text-center tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" aria-label="One more" disabled={qty >= 10} onClick={() => set(qty + 1)} className={b}><Plus size={14} /></button>
    </div>
  )
}

export function BagPanel() {
  const { lines, count, subtotal, setQty, setPanel } = useStore()
  const left = FREE_SHIPPING - subtotal
  return (
    <Sheet label={`Shopping bag (${count})`} onClose={() => setPanel(null)} footer={lines.length > 0 && (
      <>
        <p className="flex justify-between text-base font-medium"><span>Subtotal</span><span>{rupees(subtotal)}</span></p>
        <p className="mt-1 mb-4 text-xs text-soft">{left > 0 ? `Add ${rupees(left)} more for free shipping.` : 'Your order ships free.'} Prices include all taxes.</p>
        <Link to="/checkout" className="btn-brand w-full">Checkout</Link>
      </>
    )}>
      {lines.length === 0 ? (
        <div className="p-5">
          <img src={picture('kurta-stole')} alt="" className="aspect-[4/3] w-full object-cover object-top" />
          <h2 className="title mt-6">Your bag is empty</h2>
          <p className="mt-2 mb-6 text-soft">Add a kurta, a sari or a full set to begin.</p>
          <Link to="/shop/new-in" className="btn-brand w-full">See what is new</Link>
        </div>
      ) : (
        <ul className="px-5">
          {lines.map(({ product: p, size, qty }) => (
            <li key={p.id + size} className="flex gap-4 border-b border-line py-5">
              <Link to={`/product/${p.slug}`} className="shrink-0"><img src={smallImage(p.images[0])} alt="" className="w-24 object-cover" width={1000} height={1270} /></Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link to={`/product/${p.slug}`} className="line-clamp-2 leading-snug">{p.title}</Link>
                <p className="my-1 text-xs text-soft">Size: {size}</p>
                <Price p={p} />
                <div className="mt-auto flex items-center justify-between pt-2">
                  <Stepper qty={qty} min={1} set={(n) => setQty(p.id, size, n)} />
                  <button type="button" onClick={() => setQty(p.id, size, 0)} className="min-h-10 text-xs text-soft underline underline-offset-4 hover:text-brand">Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  )
}

export function SearchPanel() {
  const { setPanel } = useStore()
  const [q, setQ] = useState('')
  const go = useNavigate()
  const found = search(q)
  const show = q.trim() ? found.slice(0, 8) : PRODUCTS.filter((p) => p.isNew).slice(0, 4)
  return (
    <Sheet label="Search" onClose={() => setPanel(null)} footer={found.length > 8 && <Link to={`/shop/all?q=${encodeURIComponent(q.trim())}`} className="btn-brand w-full">See all {found.length} results</Link>}>
      <form role="search" className="relative p-5" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(`/shop/all?q=${encodeURIComponent(q.trim())}`) }}>
        <Search size={18} strokeWidth={1.5} className="absolute top-1/2 left-9 -translate-y-1/2 text-soft" />
        <input autoFocus type="search" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try maroon kurta or silk sari" className="field pl-11" />
      </form>
      <div className="px-5 pb-8">
        {!q.trim() && (
          <ul className="mb-7">{CATEGORIES.map((c) => <li key={c.slug}><Link to={`/shop/${c.slug}`} className="flex min-h-10 items-center hover:text-brand">{c.name}</Link></li>)}</ul>
        )}
        <p className="mb-4 text-soft" aria-live="polite">{q.trim() ? (found.length ? `${found.length} ${found.length === 1 ? 'item' : 'items'} found` : `Nothing found for "${q.trim()}". Try a colour, fabric or craft.`) : 'Just in'}</p>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6">
          {show.map((p) => (
            <li key={p.id}><Link to={`/product/${p.slug}`}><img src={smallImage(p.images[0])} alt="" width={1000} height={1270} className="mb-2 w-full" /><span className="line-clamp-2 text-[13px]">{p.title}</span><span className="mt-1 block text-[13px]">{rupees(p.price)}</span></Link></li>
          ))}
        </ul>
      </div>
    </Sheet>
  )
}
