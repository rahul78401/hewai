import { useState } from 'react'
import { Link } from 'react-router'
import ProductCard from '../components/ProductCard'
import { Crumbs, Empty } from '../components/ui'
import { picture, productById } from '../data/catalog'
import { useStore, useTitle } from '../lib/store'

export function Wishlist() {
  useTitle('Wishlist')
  const { wishlist } = useStore()
  const list = wishlist.flatMap((id) => productById(id) ?? [])
  return (
    <div className="wrap pb-24">
      <Crumbs items={[['Home', '/'], ['Wishlist']]} />
      {list.length ? <>
        <h1 className="title mb-8">Wishlist <span className="font-sans text-sm font-normal text-soft">({list.length})</span></h1>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </> : <Empty image={picture('kurta-yellow')} title="Your wishlist is empty" text="Tap the heart on anything you like and it will wait for you here." to="/shop/all" action="Browse clothing" />}
    </div>
  )
}

export function Account() {
  useTitle('My account')
  const [sent, setSent] = useState(false)
  return (
    <div className="grid md:grid-cols-2">
      <img src={picture('friends-violet')} alt="" className="hidden h-[80vh] w-full object-cover object-top md:block" />
      <div className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-16">
        <h1 className="title">Sign in or join</h1>
        <p className="mt-2 mb-7 text-soft">See your orders, addresses and wishlist in one place.</p>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <label className="mb-1.5 block" htmlFor="phone">Mobile number</label>
          <input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" maxLength={10} title="A 10-digit mobile number" className="field" />
          <button className="btn-brand mt-4 w-full">Continue</button>
          <p role="status" className="mt-4 text-soft">{sent && 'This is a design preview. Sign-in will work once the shop is connected.'}</p>
        </form>
        <Link to="/wishlist" className="link-line mt-4 self-start">Go to wishlist</Link>
      </div>
    </div>
  )
}

export function NotFound() {
  useTitle('Page not found')
  return <div className="wrap py-10"><Empty image={picture('workwear-indigo')} title="We could not find that page" text="It may have moved or sold out. The newest pieces are a good place to begin." to="/shop/new-in" action="See what is new" /></div>
}
