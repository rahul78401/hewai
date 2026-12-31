import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { FREE_SHIPPING, productById, SHIPPING_FEE, type Product } from '../data/catalog'

export type Line = { id: string; size: string; qty: number }
type Panel = 'bag' | 'menu' | 'search' | null

function useSaved<T>(key: string, start: T) {
  const [value, set] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '') as T } catch { return start }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ } }, [key, value])
  return [value, set] as const
}

function useStoreValue() {
  const [saved, setBag] = useSaved<Line[]>('hewai.bag', [])
  const [wishlist, setWishlist] = useSaved<string[]>('hewai.wishlist', [])
  const [recent, setRecent] = useSaved<string[]>('hewai.recent', [])
  const [panel, setPanel] = useState<Panel>(null)

  // Products that have left the catalogue drop out of old saved bags.
  const lines = useMemo(() => saved.flatMap((l) => { const product = productById(l.id); return product ? [{ ...l, product }] : [] }), [saved])
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0)
  const shipping = !subtotal || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE

  const add = (p: Product, size: string, qty = 1, open = true) => {
    setBag((b) => {
      const at = b.findIndex((l) => l.id === p.id && l.size === size)
      return at < 0 ? [...b, { id: p.id, size, qty }] : b.map((l, i) => (i === at ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
    })
    if (open) setPanel('bag')
  }
  const setQty = (id: string, size: string, qty: number) =>
    setBag((b) => (qty < 1 ? b.filter((l) => l.id !== id || l.size !== size) : b.map((l) => (l.id === id && l.size === size ? { ...l, qty: Math.min(10, qty) } : l))))
  const toggleWish = (id: string) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [id, ...w]))
  const viewed = useCallback((id: string) => setRecent((r) => (r[0] === id ? r : [id, ...r.filter((x) => x !== id)].slice(0, 9))), [setRecent])

  return { lines, count: lines.reduce((n, l) => n + l.qty, 0), subtotal, shipping, total: subtotal + shipping, add, setQty, clear: () => setBag([]), wishlist, toggleWish, recent, viewed, panel, setPanel }
}

const Store = createContext<ReturnType<typeof useStoreValue> | null>(null)
export const StoreProvider = ({ children }: { children: ReactNode }) => <Store value={useStoreValue()}>{children}</Store>
export const useStore = () => {
  const s = useContext(Store)
  if (!s) throw new Error('StoreProvider is missing')
  return s
}
export function useTitle(title: string) {
  useEffect(() => { document.title = `${title} | Hewai` }, [title])
}
