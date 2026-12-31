import { Link } from 'react-router'
import { CATEGORIES } from '../data/catalog'
import Logo from './Logo'

const COLUMNS: [string, [string, string][]][] = [
  ['Shop', [['New in', '/shop/new-in'], ...CATEGORIES.map((c): [string, string] => [c.name, `/shop/${c.slug}`]), ['Sale', '/shop/sale']]],
  ['Help', [['Contact us', '/info/contact'], ['Questions', '/info/faqs'], ['Shipping', '/info/shipping'], ['Returns & exchanges', '/info/returns'], ['Size guide', '/info/size-guide']]],
  ['Hewai', [['About us', '/info/about'], ['Crafts we carry', '/info/crafts'], ['Privacy policy', '/info/privacy'], ['Terms of use', '/info/terms']]],
]

export default function Footer() {
  return (
    <footer className="bg-brand-deep text-[#f3f0e4]">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:py-20">
        <div className="max-w-sm">
          <Logo light className="h-11" />
          <p className="mt-5 font-serif text-2xl leading-snug">Kurtas, saris and sets for women, in the prints and weaves of India.</p>
        </div>
        {COLUMNS.map(([head, list]) => (
          <div key={head}>
            <p className="mb-3 font-serif text-xl text-gold">{head}</p>
            <ul>{list.map(([name, to]) => <li key={to}><Link to={to} className="inline-block py-1.5 text-[#f3f0e4]/80 hover:text-white">{name}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/15"><p className="wrap py-5 text-xs text-[#f3f0e4]/70">© {new Date().getFullYear()} Hewai. All rights reserved.</p></div>
    </footer>
  )
}
