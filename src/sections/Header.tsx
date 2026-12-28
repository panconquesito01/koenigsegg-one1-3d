import { useState } from 'react'

const LINKS = [
  ['#aire', 'Aire'],
  ['#uno', '1:1'],
  ['#tono', 'Tono'],
  ['#ficha', 'Ficha técnica'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="cabecera fixed inset-x-0 top-0 z-30 px-5 py-4 sm:px-10 sm:py-6" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="flex items-center justify-between">
        <a href="#contenido" className="flex min-h-11 items-center font-display text-xl font-bold [font-stretch:125%]">One:1</a>
        <button type="button" className="min-h-11 px-3 font-semibold underline underline-offset-8 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu" aria-label="Principal" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col bg-carbono px-5 py-3 text-acero md:static md:text-inherit md:flex md:flex-row md:gap-8 md:bg-transparent md:p-0`}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-medium decoration-2 underline-offset-8 hover:underline">{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
