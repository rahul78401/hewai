import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import SizeTable from '../components/SizeTable'
import { Crumbs } from '../components/ui'
import { picture } from '../data/catalog'
import { useTitle } from '../lib/store'
import { NotFound } from './Other'

/** SAMPLE TEXT. The client must confirm every policy and contact detail before launch. */
const PAGES: Record<string, { title: string; image?: string; parts: [string, ReactNode][] }> = {
  about: { title: 'About Hewai', image: 'banner-dinner', parts: [
    ['Clothes for women, from the crafts of India', 'Hewai brings together kurtas, saris, sets and dresses in the prints and weaves India is known for. Some are for the big days. Most are for the ordinary ones.'],
    ['The client’s story goes here', 'Who started Hewai, where the clothes are made, and what makes them different. Two or three honest paragraphs and a photo of the workshop work best.'],
  ] },
  crafts: { title: 'Crafts We Carry', image: 'friends-violet', parts: [
    ['Hand block print', <>Carved wooden blocks are dipped in colour and pressed onto the cloth by hand, one repeat at a time. <Link to="/shop/all?craft=hand-block-print" className="underline">See block print</Link></>],
    ['Chikankari', <>Fine hand embroidery from Lucknow, traditionally white thread on light cotton. <Link to="/shop/all?craft=chikankari" className="underline">See chikankari</Link></>],
    ['Ikat', <>The threads are tied and dyed before weaving, which gives the pattern its soft, feathered edge. <Link to="/shop/all?craft=ikat" className="underline">See ikat</Link></>],
    ['Ajrakh', <>Geometric block prints in deep red and indigo, long practised in Kutch and Barmer. <Link to="/shop/all?craft=ajrakh" className="underline">See ajrakh</Link></>],
    ['Kalamkari', <>Flowing plants, birds and figures, drawn with a pen or printed with blocks, from Andhra Pradesh and Telangana. <Link to="/shop/all?craft=kalamkari" className="underline">See kalamkari</Link></>],
    ['Dabu', <>A mud paste covers parts of the cloth before it is dyed, so the pattern stays light against the colour. <Link to="/shop/all?craft=dabu" className="underline">See dabu</Link></>],
  ] },
  contact: { title: 'Contact Us', parts: [['Write or call', 'The shop’s phone number, WhatsApp number and email address go here.'], ['Visit', 'The shop address and opening hours go here.']] },
  faqs: { title: 'Questions', parts: [
    ['How do I choose my size?', <>Use the <Link to="/info/size-guide" className="underline">size guide</Link>. Between two sizes, take the larger one for a relaxed fit.</>],
    ['How long does delivery take?', 'Usually 4 to 7 days. Enter your PIN code on the product page to check. (Sample answer)'],
    ['Will the colour match the picture?', 'Very nearly. Screens differ a little, and handmade prints and dyes vary slightly from piece to piece.'],
  ] },
  shipping: { title: 'Shipping', parts: [['Charges', 'Free on orders of ₹999 and above. Below that, shipping is ₹99. (Sample policy)'], ['Time', 'Usually 4 to 7 days within India. (Sample policy)']] },
  returns: { title: 'Returns & Exchanges', parts: [['Sending something back', 'The number of days, the condition items must be in, and who pays for return shipping go here, once the client decides.'], ['Refunds', 'How and when the money is returned goes here.']] },
  'size-guide': { title: 'Size Guide', parts: [['Kurtas, sets, dresses and tops', <SizeTable key="t" />], ['Bottomwear', <SizeTable key="b" bottoms />]] },
  privacy: { title: 'Privacy Policy', parts: [['To be written before launch', 'What details the shop collects, why, and how customers can ask for them to be removed.']] },
  terms: { title: 'Terms of Use', parts: [['To be written before launch', 'The terms for buying from and using the shop.']] },
}

export default function Info() {
  const page = PAGES[useParams().page ?? '']
  useTitle(page?.title ?? 'Page not found')
  if (!page) return <NotFound />
  return (
    <>
      {page.image && <img src={picture(page.image)} alt="" className="h-[42vh] w-full object-cover object-[50%_25%]" />}
      <div className="wrap pb-24">
        <Crumbs items={[['Home', '/'], [page.title]]} />
        <div className="max-w-3xl">
          <h1 className="title mb-8">{page.title}</h1>
          {page.parts.map(([head, body]) => <section key={head} className="border-t border-line py-7"><h2 className="mb-2.5 text-lg font-medium">{head}</h2><div className="text-[15px] leading-relaxed text-[#3d3b35]">{body}</div></section>)}
        </div>
      </div>
    </>
  )
}
