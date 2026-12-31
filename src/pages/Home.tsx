import { useState } from 'react'
import { Link } from 'react-router'
import { Flower2, Ruler, Shirt, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { Row, SectionHead } from '../components/ui'
import { CATEGORIES, percentOff, picture, productById, PRODUCTS, srcSet, type Product } from '../data/catalog'
import { useStore, useTitle } from '../lib/store'

const STRIP = ['sari-violet', 'wedding-orange', 'look-green', 'everyday-sari', 'lehenga-teal', 'look-violet']
const CUTOUTS = ['kurtas', 'kurta-sets', 'saris', 'dresses', 'tops', 'bottomwear', 'dupattas']
const OCCASION_TILES: [string, string, string, string][] = [
  ['wedding-orange', 'Wedding', 'wedding', 'row-span-2'], ['look-green', 'Festive', 'festive', 'row-span-2'],
  ['everyday-sari', 'Everyday', 'everyday', ''], ['workwear-street', 'Workwear', 'workwear', ''],
  ['party-coord', 'Party', 'party', ''], ['jacket-winter', 'New in', '', ''],
]
/** Craft, line, link text and a close-up picture of the cloth. */
const CRAFT_ROW: [string, string, string, string][] = [
  ['hand-block-print', 'Stamped by hand', 'Explore block print', '20230661-5'], ['chikankari', 'Fine thread on light cotton', 'Explore chikankari', '20253991-5'],
  ['kalamkari', 'Drawn like a story', 'Explore kalamkari', '20289511-5'], ['ikat', 'Dyed before it is woven', 'Explore ikat', '20323856-5'],
  ['ajrakh', 'Deep reds and indigo', 'Explore ajrakh', '20274237-5'], ['dabu', 'Printed with mud and indigo', 'Explore dabu', '20228014-5'], ['bagru', 'Earthy prints from Rajasthan', 'Explore bagru', '20300875-5'],
]
const TABS: [string, string, (p: Product) => boolean][] = [
  ['New arrivals', '/shop/new-in', (p) => p.isNew], ['Festive', '/shop/all?occasion=festive', (p) => p.occasions.includes('festive')],
  ['Workwear', '/shop/all?occasion=workwear', (p) => p.occasions.includes('workwear')], ['Sale', '/shop/sale', (p) => p.was > 0],
]
const LOOKS: [string, string, string][] = [
  ['look-violet', 'Kurta sets', '/shop/kurta-sets'], ['sari-violet', 'Silk saris', '/shop/saris/silk-saris'],
  ['look-green', 'Long kurtas', '/shop/kurtas/long-kurtas'], ['jacket-maroon', 'Jackets', '/shop/jackets'],
]
const topOff = Math.max(...PRODUCTS.map(percentOff))

/** One product from each category in turn, so a row is never eight kurtas. */
const mixed = (list: Product[], n = 10) => {
  const groups = CATEGORIES.map((c) => list.filter((p) => p.category === c.slug))
  return Array.from({ length: 20 }, (_, i) => groups.map((g) => g[i])).flat().filter(Boolean).slice(0, n)
}

function Arrivals() {
  const [tab, setTab] = useState(0)
  const [, to, test] = TABS[tab]
  return (
    <section className="wrap py-16 sm:py-24">
      <SectionHead title={<>Picked <i>for</i> You</>} note="The newest pieces, and the ones for a reason" action={<Link to={to} className="btn-line hidden sm:inline-flex">View all</Link>} />
      <div className="no-bar mb-6 flex gap-8 overflow-x-auto border-b border-line" role="tablist" aria-label="Product groups">
        {TABS.map(([name], i) => (
          <button key={name} type="button" role="tab" aria-selected={i === tab} onClick={() => setTab(i)} className={`-mb-px min-h-11 border-b-2 text-[13px] tracking-[0.05em] whitespace-nowrap uppercase ${i === tab ? 'border-brand text-brand' : 'border-transparent text-soft hover:text-ink'}`}>{name}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-4 sm:gap-x-5">{mixed(PRODUCTS.filter(test), 8).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      <Link to={to} className="btn-line mt-8 w-full sm:hidden">View all</Link>
    </section>
  )
}

export default function Home() {
  useTitle("Women's ethnic wear")
  const { recent } = useStore()
  const seen = recent.flatMap((id) => productById(id) ?? [])
  return (
    <>
      <section className="relative h-[86svh] min-h-[540px] overflow-hidden bg-brand-dark text-white lg:h-[calc(100svh-38px)]">
        <img src={picture('sari-violet')} alt="Woman in a violet silk sari" fetchPriority="high" className="size-full object-cover object-[60%_20%] md:hidden" />
        <div className="hidden h-full w-max animate-drift gap-5 md:flex" aria-hidden="true">
          {[...STRIP, ...STRIP].map((s, i) => <img key={i} src={picture(s)} alt="" className="h-full w-[clamp(20rem,30vw,38rem)] object-cover object-top" />)}
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-brand-deep via-brand-deep/45 to-transparent md:bg-linear-to-r md:from-brand-deep md:via-brand-dark/75 md:via-35% md:to-transparent md:to-70%" />
        <div className="wrap absolute inset-0 flex flex-col justify-end pb-12 md:justify-center md:pb-0">
          <h1 className="font-serif text-[2.9rem] leading-[1.02] font-medium sm:text-6xl 2xl:text-7xl"><i className="font-normal">Made to be</i><br />Worn <i className="font-normal text-gold">and</i> Remembered</h1>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/90">Kurtas, saris and full sets in block print, chikankari and handloom. For the wedding, the office and the days between.</p>
          <div className="mt-8 flex items-center gap-7">
            <Link to="/shop/kurtas" className="btn-paper">Shop kurtas</Link>
            <Link to="/shop/saris" className="link-line hover:text-gold">Shop saris</Link>
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-brand-dark via-brand to-brand-dark text-white">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
          {([[Flower2, 'Indian crafts', 'Block print, ikat, ajrakh, chikankari'], [Shirt, 'Easy fabrics', 'Cotton, silk blends, linen and wool'], [Ruler, 'Sizes XS to XXL', 'And XXXL in selected styles'], [Truck, 'Free shipping', 'On orders of ₹999 and above']] as const).map(([Icon, head, text]) => (
            <li key={head} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Icon size={28} strokeWidth={1.1} className="shrink-0 text-gold" aria-hidden="true" />
              <div><h2 className="font-serif text-xl leading-none">{head}</h2><p className="mt-2 text-[13px] text-white/75">{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-16 sm:py-24">
        <Row title={<>Shop <i>by</i> Category</>} note="Start with the shape you love">
          {CUTOUTS.map((slug) => {
            const c = CATEGORIES.find((x) => x.slug === slug)!
            return (
              <Link key={slug} to={`/shop/${slug}`} className="group w-36 shrink-0 snap-start text-center sm:w-48 xl:min-w-0 xl:flex-1">
                <span className="relative block before:absolute before:inset-x-0 before:top-[22%] before:bottom-[8%] before:bg-sand before:transition-colors group-hover:before:bg-[#e4e1d5]">
                  <img src={picture(`cat-${slug}`)} alt="" loading="lazy" width={400} height={412} className="relative mx-auto w-full bg-transparent transition-transform duration-500 group-hover:-translate-y-1.5" />
                </span>
                <span className="mt-3 block text-[15px]">{c.name}</span>
              </Link>
            )
          })}
        </Row>
      </section>

      <section className="wrap pb-16 sm:pb-24">
        <SectionHead title={<>Dress <i>for</i> the Day</>} note="From the office to the mandap" action={<Link to="/shop/all" className="btn-line hidden sm:inline-flex">View all</Link>} />
        <div className="grid auto-rows-[46vw] grid-cols-2 gap-2 md:auto-rows-[clamp(15rem,20vw,24rem)] md:grid-cols-[2fr_2fr_1fr_1fr]">
          {OCCASION_TILES.map(([img, name, key, span]) => (
            <Link key={name} to={key ? `/shop/all?occasion=${key}` : '/shop/new-in'} className={`group relative overflow-hidden ${span}`}>
              <img src={picture(img)} alt="" loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-deep/85 to-transparent px-5 pt-20 pb-5 text-xl font-light text-white sm:px-7 sm:text-2xl">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <div className="wrap">
          <Row title={<>Crafts <i>of</i> India</>} note="Shop by the way it was printed, woven or stitched">
            {CRAFT_ROW.map(([key, line, action, img]) => (
              <Link key={key} to={`/shop/all?craft=${key}`} className="group w-[68vw] shrink-0 snap-start sm:w-[calc((100%-3.75rem)/4.3)] sm:min-w-64">
                <span className="block overflow-hidden"><img src={`/images/products/${img}.webp`} srcSet={srcSet(`/images/products/${img}.webp`)} sizes="(min-width: 640px) 25vw, 68vw" alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></span>
                <span className="mt-4 mb-1.5 block text-lg">{line}</span>
                <span className="link-line group-hover:text-brand">{action}</span>
              </Link>
            ))}
          </Row>
        </div>
      </section>

      <Arrivals />

      <section className="grid bg-linear-to-br from-brand-dark to-brand text-white md:grid-cols-[3fr_4fr_3fr]">
        <img src={picture('friends-violet')} alt="Two women in violet silk" loading="lazy" className="aspect-[4/5] size-full object-cover md:aspect-[3/4]" />
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 xl:px-20">
          <h2 className="font-serif text-5xl leading-[1.02] font-medium xl:text-7xl"><i className="text-3xl font-normal text-gold xl:text-4xl">The</i><br />Wedding<br /><i className="font-normal text-gold">Lookbook</i></h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/85">Silk blends, zari borders and deep colour, for the haldi morning through to the reception.</p>
          <div className="mt-8 flex items-center gap-7"><Link to="/shop/all?occasion=wedding" className="btn-paper">Shop wedding</Link><Link to="/shop/saris/silk-saris" className="link-line hover:text-gold">Silk saris</Link></div>
        </div>
        <img src={picture('portrait-necklace')} alt="" loading="lazy" className="hidden aspect-[3/4] size-full object-cover md:block" />
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHead title={<>Shop <i>the</i> Look</>} note="Four outfits, head to toe" />
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {LOOKS.map(([img, name, to]) => (
            <Link key={img} to={to} className="group relative overflow-hidden">
              <img src={picture(img)} alt="" loading="lazy" className="aspect-[3/5] size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pt-20 pb-5 text-lg font-light text-white sm:px-6 sm:text-xl">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-deep text-white">
        <img src={picture('banner-dinner')} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover object-right md:object-[100%_22%] md:absolute md:inset-0 md:aspect-auto md:h-full" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-brand-deep via-brand-deep/80 via-35% to-transparent to-70% md:block" />
        <div className="wrap relative flex flex-col justify-center py-12 md:min-h-[clamp(34rem,42vw,52rem)]">
          <h2 className="font-serif text-7xl leading-none text-gold sm:text-8xl">Sale</h2>
          <p className="mt-3 text-2xl font-light">Up to {topOff}% off</p>
          <div className="mt-8 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
            {['kurtas', 'saris', 'dresses', 'tops', 'bottomwear'].map((s) => CATEGORIES.find((c) => c.slug === s)!).map((c) => <Link key={c.slug} to={`/shop/sale?category=${c.slug}`} className="grid h-11 place-items-center border border-gold/50 bg-black/25 hover:bg-gold hover:text-ink">{c.nav}</Link>)}
            <Link to="/shop/sale" className="grid h-11 place-items-center border border-gold bg-gold text-ink hover:bg-paper">Shop all</Link>
          </div>
        </div>
      </section>

      {seen.length > 0 && (
        <section className="wrap py-16 sm:py-24">
          <Row title="Recently Viewed" note="Pick up where you left off">{seen.map((p) => <ProductCard key={p.id} p={p} className="w-[44vw] shrink-0 snap-start sm:w-[calc((100%-3.75rem)/4)] sm:min-w-56" />)}</Row>
        </section>
      )}
    </>
  )
}
