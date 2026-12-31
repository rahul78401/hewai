import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export function SectionHead({ title, note, action }: { title: ReactNode; note?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-6 sm:mb-10">
      <div>
        <h2 className="title">{title}</h2>
        {note && <p className="mt-2 text-soft">{note}</p>}
      </div>
      {action}
    </div>
  )
}

/** A sideways row with square arrows; it swipes on phones. */
export function Row({ title, note, children, more }: { title: ReactNode; note?: string; children: ReactNode; more?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const check = () => {
    const el = ref.current
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  useEffect(() => {
    check()
    addEventListener('resize', check)
    return () => removeEventListener('resize', check)
  }, [children])
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  const arrow = 'grid size-10 place-items-center border border-ink bg-ink text-paper transition-colors disabled:border-line disabled:bg-transparent disabled:text-soft'
  return (
    <>
      <SectionHead title={title} note={note} action={
        <div className="hidden items-center gap-3 sm:flex">
          {more}
          {!(edge.start && edge.end) && <>
            <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)} className={arrow}><ChevronLeft size={18} /></button>
            <button type="button" aria-label="Next" disabled={edge.end} onClick={() => go(1)} className={arrow}><ChevronRight size={18} /></button>
          </>}
        </div>
      } />
      <div ref={ref} onScroll={check} className="no-bar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0">{children}</div>
    </>
  )
}

/** Side panel or centred window. Escape, the backdrop and the cross all close it. */
export function Sheet({ label, side = 'right', onClose, children, footer }: { label: string; side?: 'left' | 'right' | 'centre'; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
      if (e.key !== 'Tab' || !box.current) return
      const all = [...box.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input,select,summary')]
      const first = all[0], last = all.at(-1)
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last?.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
    }
    addEventListener('keydown', key)
    // Keep the page from shifting when its scrollbar goes away.
    document.body.style.paddingRight = `${innerWidth - document.documentElement.clientWidth}px`
    document.documentElement.style.overflow = 'hidden'
    box.current?.focus()
    return () => {
      removeEventListener('keydown', key)
      document.documentElement.style.overflow = ''
      document.body.style.paddingRight = ''
      before?.focus({ preventScroll: true })
    }
  }, [])
  const place = { left: 'left-0 top-0 h-dvh w-[min(26rem,92vw)] animate-from-left', right: 'right-0 top-0 h-dvh w-[min(28rem,100vw)] animate-from-right', centre: 'left-1/2 top-1/2 max-h-[88dvh] w-[min(44rem,94vw)] -translate-x-1/2 -translate-y-1/2 animate-fade' }[side]
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 animate-fade bg-black/45" onClick={onClose} />
      <div ref={box} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={`absolute flex flex-col bg-white outline-none ${place}`}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
          <p className="text-[15px] font-medium">{label}</p>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 place-items-center"><X size={20} strokeWidth={1.5} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="shrink-0 border-t border-line p-5">{footer}</div>}
      </div>
    </div>
  )
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="no-bar flex overflow-x-auto py-5 text-xs whitespace-nowrap text-soft">
      {items.map(([name, to], i) => (
        <span key={name}>
          {i > 0 && <span className="mx-2">/</span>}
          {to ? <Link to={to} className="hover:text-ink">{name}</Link> : <span className="text-ink" aria-current="page">{name}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Empty({ image, title, text, to, action }: { image: string; title: string; text: string; to: string; action: string }) {
  return (
    <div className="mx-auto grid max-w-3xl items-center gap-8 py-10 sm:grid-cols-2">
      <img src={image} alt="" className="aspect-4/5 w-full object-cover" />
      <div>
        <h2 className="title">{title}</h2>
        <p className="mt-3 mb-7 text-soft">{text}</p>
        <Link to={to} className="btn-brand">{action}</Link>
      </div>
    </div>
  )
}
