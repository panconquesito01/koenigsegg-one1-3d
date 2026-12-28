import { PAINTS, type PaintId } from '@/lib/paints'
import { useMediaQuery } from '@/lib/useMediaQuery'

const Arrow = ({ flip = false }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-6 ${flip ? '-scale-x-100' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13a8 5 0 1 0 8-5H5M8.500 4.500 5 8l3.500 3.500" /></svg>
)

export default function PaintPicker({ value, onChange, onTurn }: { value: PaintId; onChange: (p: PaintId) => void; onTurn: (deg: number) => void }) {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <div className="pointer-events-auto">
      {!still && (
        <div className="mb-5 flex items-center gap-1">
          <button type="button" aria-label="Girar a la izquierda" onClick={() => onTurn(-45)} className="-ml-3 grid size-12 place-items-center"><Arrow /></button>
          <button type="button" aria-label="Girar a la derecha" onClick={() => onTurn(45)} className="grid size-12 place-items-center"><Arrow flip /></button>
          <p className="ml-2">Arrastra el coche para girarlo.</p>
        </div>
      )}
      <fieldset>
        <legend className="sr-only">Tono de la carrocería</legend>
        <div className="-ml-1 flex gap-2">
          {PAINTS.map((p) => (
            <label key={p.id} className="flex min-w-22 cursor-pointer flex-col items-center gap-2 border-2 border-transparent p-3 font-semibold transition-colors has-checked:border-current has-focus-visible:outline-3 has-focus-visible:outline-offset-4">
              <input type="radio" name="tono" value={p.id} checked={p.id === value} onChange={() => onChange(p.id)} className="sr-only" />
              <span aria-hidden="true" className="size-11 rounded-full ring-1 ring-current/50" style={{ background: p.swatch }} />
              {p.name}
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-4 min-h-[3.2em] max-w-[36ch]">{PAINTS.find((p) => p.id === value)!.note}</p>
    </div>
  )
}
