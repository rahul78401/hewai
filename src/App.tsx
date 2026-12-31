import { useEffect } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import Footer from './components/Footer'
import Header, { MobileMenu } from './components/Header'
import { BagPanel, SearchPanel } from './components/Panels'
import { useStore } from './lib/store'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import Info from './pages/Info'
import { Account, NotFound, Wishlist } from './pages/Other'
import ProductPage from './pages/Product'
import Shop from './pages/Shop'

export default function App() {
  const { panel, setPanel } = useStore()
  const { pathname, search } = useLocation()
  const type = useNavigationType()
  useEffect(() => setPanel(null), [pathname, search, setPanel])
  useEffect(() => { if (type !== 'POP') scrollTo({ top: 0, behavior: 'instant' }) }, [pathname, type])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <main id="main" className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop/:category?/:sub?" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/info/:page" element={<Info />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {panel === 'bag' && <BagPanel />}
      {panel === 'menu' && <MobileMenu />}
      {panel === 'search' && <SearchPanel />}
    </>
  )
}
