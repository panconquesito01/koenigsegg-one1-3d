import { useState } from 'react'
import Header from './sections/Header'
import Film, { StillFilm } from './sections/Film'
import SpecSheet from './sections/SpecSheet'
import type { PaintId } from './lib/paints'
import { useMediaQuery } from './lib/useMediaQuery'

export default function App() {
  const [paint, setPaint] = useState<PaintId>('plata')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <>
      <a href="#contenido" className="fixed left-4 top-4 z-50 -translate-y-24 opacity-0 bg-carbono px-4 py-3 text-acero focus:translate-y-0 focus:opacity-100">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        {reduced ? <StillFilm paint={paint} onPaint={setPaint} /> : <Film paint={paint} onPaint={setPaint} />}
        <div className="sala" data-pintura={paint}>
          <SpecSheet />
        </div>
      </main>
      <footer className="bg-carbono text-acero px-5 py-12 text-[0.9375rem] sm:px-10">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-6 md:flex-row md:justify-between">
          <p className="max-w-[56ch]">Homenaje personal y no comercial. No es una página de Koenigsegg Automotive AB ni tiene relación con la marca. Koenigsegg y One:1 son marcas de su propietario. Los tonos son una interpretación nuestra, no una carta de colores oficial.</p>
          <p className="max-w-[60ch]">
            Modelo 3D: <a className="underline underline-offset-4" href="https://sketchfab.com/3d-models/2014-koenigsegg-one-1-d21c0d3ee5094938889a26d7215b91e5">2014 Koenigsegg One-1</a>, de Ddiaz Design (modificado: optimizado, materiales y tonos), con licencia{' '}
            <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es">CC BY-NC-SA 4.0</a>; las imágenes derivadas se comparten igual. Componentes de{' '}
            <a className="underline underline-offset-4" href="https://reactbits.dev/">React Bits</a>.
          </p>
        </div>
      </footer>
    </>
  )
}
