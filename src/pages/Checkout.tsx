import { useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { Link } from 'react-router'
import { Crumbs, Empty } from '../components/ui'
import { picture, rupees, smallImage } from '../data/catalog'
import { useStore, useTitle } from '../lib/store'

function Field({ label, wide, ...rest }: { label: string; wide?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className={wide ? 'sm:col-span-2' : ''}><span className="mb-1.5 block">{label}</span><input required className="field" {...rest} /></label>
}
const PAY: [string, string][] = [['upi', 'UPI'], ['card', 'Credit or debit card'], ['cod', 'Cash on delivery']]

export default function Checkout() {
  useTitle('Checkout')
  const { lines, subtotal, shipping, total, clear } = useStore()
  const [done, setDone] = useState(false)
  const place = (e: FormEvent) => { e.preventDefault(); clear(); setDone(true); scrollTo({ top: 0, behavior: 'instant' }) }
  if (done) return <div className="wrap py-10"><Empty image={picture('look-green')} title="Thank you" text="This is a design preview, so no order was placed and nothing was charged. On the live shop, the order number and delivery date appear here." to="/shop/all" action="Keep shopping" /></div>
  if (!lines.length) return <div className="wrap py-10"><Empty image={picture('kurta-stole')} title="Your bag is empty" text="Add something you like, then come back to check out." to="/shop/new-in" action="See what is new" /></div>
  return (
    <div className="wrap pb-24">
      <Crumbs items={[['Home', '/'], ['Checkout']]} />
      <h1 className="title mb-8">Checkout</h1>
      <form onSubmit={place} className="grid gap-12 lg:grid-cols-[1fr_26rem]">
        <div>
          <h2 className="mb-5 text-lg font-medium">Delivery address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" autoComplete="name" />
            <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} title="A 10-digit mobile number" />
            <Field label="Flat, house or building" name="line1" autoComplete="address-line1" wide />
            <Field label="Street and area" name="line2" autoComplete="address-line2" wide />
            <Field label="PIN code" name="pin" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" maxLength={6} title="A 6-digit PIN code" />
            <Field label="City" name="city" autoComplete="address-level2" />
          </div>
          <fieldset className="mt-10">
            <legend className="mb-5 text-lg font-medium">Payment</legend>
            <div className="border border-line bg-white">{PAY.map(([k, name], i) => <label key={k} className={`flex min-h-14 items-center gap-3 px-4 ${i ? 'border-t border-line' : ''}`}><input type="radio" name="pay" value={k} defaultChecked={!i} className="size-4 accent-brand" />{name}</label>)}</div>
          </fieldset>
        </div>
        <aside className="self-start bg-sand p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-medium">Your order</h2>
          <ul className="space-y-4">{lines.map(({ product: p, size, qty }) => <li key={p.id + size} className="flex gap-3"><img src={smallImage(p.images[0])} alt="" className="w-16 self-start" width={1000} height={1270} /><div className="flex-1"><Link to={`/product/${p.slug}`} className="line-clamp-2">{p.title}</Link><p className="mt-1 text-xs text-soft">Size {size}, quantity {qty}</p></div><span>{rupees(p.price * qty)}</span></li>)}</ul>
          <dl className="mt-6 space-y-2 border-t border-black/10 pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupees(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? rupees(shipping) : 'Free'}</dd></div>
            <div className="flex justify-between pt-2 text-lg font-medium"><dt>Total</dt><dd>{rupees(total)}</dd></div>
          </dl>
          <button className="btn-brand mt-5 h-12 w-full">Place order</button>
          <p className="mt-3 text-xs text-soft">Design preview: no order is sent and no money is taken.</p>
        </aside>
      </form>
    </div>
  )
}
