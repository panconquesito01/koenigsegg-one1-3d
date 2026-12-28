import type React from 'react'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type Lenis from 'lenis'
import CountUp from '@/components/CountUp'
import Magnet from '@/components/Magnet'
import SplitText from '@/components/SplitText'
import { PAINTS, type PaintId } from '@/lib/paints'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { SHOTS, clamp, sample } from '@/stage/shots'
import type { Stage } from '@/stage/Stage'
import PaintPicker from './PaintPicker'

const LAST = SHOTS.length - 1
const at = (left: boolean) => `inset-x-5 top-[12svh] sm:inset-x-10 landscape:inset-y-0 landscape:flex landscape:flex-col landscape:justify-center ${left ? 'landscape:right-[56%] [@media(min-aspect-ratio:1/1)_and_(max-aspect-ratio:3/2)]:right-[62%]' : ''}`

type SceneProps = { on: boolean; paint: PaintId; onPaint: (p: PaintId) => void; onTurn: (deg: number) => void }

function Figure({ value, unit, on, big = false, stack = false, from }: { value: number; unit: string; on: boolean; big?: boolean; stack?: boolean; from?: number }) {
  return (
    <p className={`font-display font-extrabold leading-[0.9] tracking-[-0.03em] whitespace-nowrap ${big ? 'text-[clamp(4.5rem,13vw,13rem)]' : 'text-[clamp(4.5rem,9.5vw,11rem)] landscape:text-[clamp(3rem,9.5vw,11rem)]'}`}>
      <CountUp mode="roll" to={value} from={from ?? Math.round(value * 0.6)} separator="." duration={1.3} easing="expo" startWhen={on} />{' '}
      <span className={`text-[0.32em] font-bold tracking-normal ${stack ? 'landscape:mt-2 landscape:block' : ''}`}>{unit}</span>
    </p>
  )
}

const CONTENT: Record<string, (p: SceneProps) => ReactNode> = {
  inicio: () => null,
  aire: () => (
    <>
      <h2 className="titular max-w-[11ch]">El aire trabaja aquí.</h2>
      <p className="mt-5 max-w-[36ch] text-lg">Cada aleta empuja el morro contra el suelo. Por debajo, túneles Venturi delante y detrás hacen el resto.</p>
    </>
  ),
  freno: ({ on }) => (
    <>
      <h2 className="text-xl font-semibold">De 400 km/h a cero</h2>
      <Figure value={10} from={40} unit="s aprox." on={on} />
      <p className="mt-5 max-w-[34ch] text-lg">Discos cerámicos ventilados y pinzas de seis pistones delante. La llanta es de fibra de carbono.</p>
    </>
  ),
  velocidad: ({ on }) => (
    <div className="landscape:flex landscape:items-end landscape:justify-between landscape:gap-10">
      <div>
        <h2 className="text-xl font-semibold">De cero a 400 km/h</h2>
        <Figure value={20} from={0} unit="s aprox." on={on} big />
      </div>
      <p className="mt-5 max-w-[34ch] text-lg landscape:mb-3">V8 biturbo de 5,0 litros y 1.371 Nm. Corta a 8.250 vueltas.</p>
    </div>
  ),
  uno: ({ on }) => (
    <div className="flex h-full flex-col justify-between landscape:grid landscape:grid-cols-2 landscape:content-center landscape:gap-x-[27vw]">
      <div className="landscape:text-right">
        <h2 className="titular landscape:ml-auto ">Un caballo <br className="hidden landscape:block" />por cada kilo.</h2>
        <div className="mt-4 landscape:mt-10"><Figure value={1360} unit="CV" on={on} stack /></div>
      </div>
      <div className="landscape:flex landscape:flex-col landscape:justify-end">
        <p className="mb-4 hidden max-w-[26ch] text-lg landscape:mb-10 landscape:block">De ahí sale el nombre. Toda esa potencia junta es un megavatio.</p>
        <Figure value={1360} unit="kg" on={on} stack />
      </div>
    </div>
  ),
  ala: ({ on }) => (
    <>
      <h2 className="text-xl font-semibold">Carga aerodinámica a 440 km/h</h2>
      <Figure value={830} unit="kg" on={on} />
      <p className="mt-5 max-w-[34ch] text-lg">A 260 km/h ya son 610 kg. El ala trasera cambia de posición según lo que necesite el coche.</p>
    </>
  ),
  siete: () => (
    <>
      <h2 className="titular max-w-[9ch]">Solo hay siete.</h2>
      <p className="mt-5 max-w-[34ch] text-lg">Se fabricaron entre 2014 y 2015. Si algún día te cruzas con uno, seguramente lo verás así.</p>
    </>
  ),
  tono: ({ paint, onPaint, onTurn }) => (
    <>
      <h2 className="titular max-w-[10ch]">Dale la vuelta.</h2>
      <PaintPicker value={paint} onChange={onPaint} onTurn={onTurn} />
    </>
  ),
}
const TONO = 'inset-x-5 top-[12svh] bottom-[3svh] flex flex-col justify-between sm:inset-x-10 landscape:top-[16svh] landscape:right-[60%] landscape:bottom-[8svh]'
const PLACE: Record<string, string> = {
  aire: at(true), freno: at(true), ala: at(true), siete: at(true),
  velocidad: 'inset-x-5 top-[12svh] sm:inset-x-10',
  uno: 'inset-x-5 top-[11svh] bottom-[4svh] sm:inset-x-10 landscape:inset-y-0',
  tono: TONO,
}

export const Intro = () => (
  <>
    <p className="max-w-[46ch] text-lg">Koenigsegg juntó 1.360 caballos y 1.360 kilos en el mismo coche. Baja y dale la vuelta entera.</p>
    <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-3">
      <Magnet padding={50} magnetStrength={5}>
        <a href="#ficha" className="flex min-h-13 items-center bg-carbono px-7 font-semibold text-acero transition-colors duration-200 hover:bg-acero hover:text-carbono">Ver la ficha técnica</a>
      </Magnet>
      <a href="#tono" className="flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-8">Cambiar el tono</a>
    </div>
  </>
)

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const mix = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})` }

export default function Film({ paint, onPaint }: { paint: PaintId; onPaint: (p: PaintId) => void }) {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<Stage | null>(null)
  const paintRef = useRef(paint)
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState(false)
  const set = useMediaQuery('(min-aspect-ratio: 1/1)') ? 'd' : 'm'

  useLayoutEffect(() => { paintRef.current = paint; stage.current?.setPaint(paint) }, [paint])

  useEffect(() => {
    const el = root.current!, cv = canvas.current!, html = document.documentElement
    const captions = [...el.querySelectorAll<HTMLElement>('[data-caption]')]
    const sala = el.querySelector<HTMLElement>('.sala-viva')!
    const shown = captions.map(() => true)
    const word = el.querySelector<HTMLElement>('[data-word]')!
    let raf = 0, last = performance.now(), smooth = -1, now = -1, disposed = false, loading = false, colors = '', inks = '', behind = ''
    let room = PAINTS.find((p) => p.id === paintRef.current)!
    let fade = 1, from = room
    let lenis: Lenis | undefined

    const progress = () => window.scrollY / innerHeight / 1.1
    const load = async () => {
      if (loading || disposed) return
      loading = true
      try {
        if (!document.createElement('canvas').getContext('webgl2')) return setFailed(true)
        const { createStage } = await import('@/stage/Stage')
        const s = await createStage(cv)
        if (disposed) return s.dispose()
        stage.current = s; s.setPaint(paintRef.current)
        s.tick(progress(), 0, LAST)
        el.dataset.stage = 'ready'
        if (import.meta.env.DEV) Object.assign(window, { stage: s })
      } catch (e) { console.warn('Escena 3D no disponible', e); if (!disposed) setFailed(true) }
    }

    const frame = (time: number) => {
      raf = requestAnimationFrame(frame)
      const dt = (time - last) / 1000; last = time
      lenis?.raf(time)
      const u = progress()
      smooth = smooth < 0 ? u : smooth + (u - smooth) * (1 - Math.exp(-9 * Math.min(dt, 0.05)))
      const next = PAINTS.find((p) => p.id === paintRef.current)!
      if (next !== room) { from = room; room = next; fade = 0 }
      const visible = smooth < LAST + 1.05
      if (visible && stage.current) stage.current.tick(Math.min(u, LAST), dt, LAST)
      const paintMoving = fade < 1
      if (Math.abs(smooth - now) < 0.0003 && !paintMoving) return
      now = smooth
      fade = Math.min(1, fade + dt / 0.9)
      const v = Math.min(smooth, LAST)
      captions.forEach((c) => {
        const i = Number(c.dataset.caption), d = v - i
        const o = clamp((0.4 - Math.abs(d)) / 0.16)
        if (!o && !shown[i]) return
        shown[i] = o > 0
        c.style.opacity = o.toFixed(3)
        c.style.transform = `translate3d(0,${(-d * 16).toFixed(2)}svh,0)`
        c.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
      })
      word.style.opacity = clamp(1 - (v - 0.06) / 0.36).toFixed(3)
      word.style.transform = `translate3d(0,${(-v * 26).toFixed(2)}svh,0) scale(${(1 + v * 0.25).toFixed(4)})`

      const s = sample(v, innerWidth >= innerHeight)
      const e = 1 - (1 - fade) ** 3
      const pr = mix(from.room, room.room, e), last_ = room
      const A = s.A.room!, tone = s.B.room ? mix(A, s.B.room, s.t) : `color-mix(in srgb, ${pr} ${(s.t * 100).toFixed(1)}%, ${A})`
      const ink = s.t < 0.5 ? (s.A.ink ?? last_.ink) : (s.B.ink ?? last_.ink)
      // El tono cambia en cada fotograma: se escribe solo en la sala, sin herencia. Lo que afecta
      // a toda la página (la tinta) se escribe solo cuando cambia.
      if (tone !== colors) { colors = tone; sala.style.setProperty('--sala', tone) }
      const tinta = ink + last_.id
      if (tinta !== inks) {
        inks = tinta
        html.style.setProperty('--tinta', ink)
        html.style.setProperty('--campo', last_.room); html.style.setProperty('--trazo', last_.ink)
      }
      const past = String(smooth > LAST + 0.3)
      if (past !== behind) { behind = past; html.dataset.tras = past }
      setActive(Math.round(v))
    }

    const fine = matchMedia('(pointer: fine)').matches
    const move = (e: PointerEvent) => { if (fine) stage.current?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1) }
    // Arrastrar en el plano del tono hace girar el coche
    let grab: number | null = null
    const down = (e: PointerEvent) => { if (now > LAST - 0.45 && now < LAST + 0.4) { grab = e.clientX; cv.setPointerCapture(e.pointerId) } }
    const drag = (e: PointerEvent) => { if (grab !== null) { stage.current?.turn(((grab - e.clientX) / innerWidth) * 200); grab = e.clientX } }
    const up = () => { grab = null }
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', drag); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up)
    window.addEventListener('pointermove', move, { passive: true })
    const observer = new ResizeObserver(() => { stage.current?.resize(); now = -1 })
    observer.observe(cv)
    // Al llegar con el teclado a un control de otro plano, la toma se mueve hasta él
    const focus = (e: FocusEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>('[data-caption]')
      if (c && Math.abs(now - Number(c.dataset.caption)) > 0.3) window.scrollTo({ top: Number(c.dataset.caption) * innerHeight * 1.1 })
    }
    el.addEventListener('focusin', focus)

    void import('lenis').then(({ default: L }) => { if (!disposed) lenis = new L({ lerp: 0.085, wheelMultiplier: 0.95, anchors: { duration: 1.8 } }) })
    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200))
    const begin = () => idle(() => void load())
    if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin, { once: true })
    raf = requestAnimationFrame(frame)

    return () => {
      disposed = true
      cancelAnimationFrame(raf); observer.disconnect(); lenis?.destroy()
      window.removeEventListener('load', begin); window.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', drag); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up)
      el.removeEventListener('focusin', focus)
      stage.current?.dispose(); stage.current = null
      for (const v of ['--tinta', '--campo', '--trazo']) html.style.removeProperty(v)
      delete html.dataset.tras
    }
  }, [])

  return (
    <section ref={root} aria-label="Koenigsegg One:1" data-film="live" data-active={SHOTS[active].id} className="relative" style={{ height: `${LAST * 110 + 100}svh` }}>
      {SHOTS.slice(1).map((s, i) => <div key={s.id} id={s.id} aria-hidden="true" className="absolute" style={{ top: `${(i + 1) * 110}svh` }} />)}
      <div className="sala-viva sticky top-0 h-svh overflow-hidden">
        <div data-word className="absolute inset-x-0 bottom-[55svh] text-center will-change-transform">
          <SplitText tag="h1" text="One:1" trigger="load" delay={45} duration={1.1} ease="expo.out" from={{ y: '0.35em' }} to={{ y: 0 }}
            className="font-display text-[min(21vw,43svh)] font-extrabold leading-none tracking-[-0.03em] portrait:text-[29vw]" />
        </div>
        <img data-poster src={failed ? `${import.meta.env.BASE_URL}media/still/${SHOTS[active].id}-${set}.webp` : `${import.meta.env.BASE_URL}media/still/inicio-${set}.webp`} alt="" fetchPriority="high" className="pointer-events-none absolute inset-0 size-full object-contain" />
        <canvas ref={canvas} role="img" aria-label="El One:1 en 3D. Al desplazarte, la cámara lo rodea en una sola toma." className="absolute inset-0 size-full touch-pan-y" />
        <div data-caption={0} className="absolute inset-x-5 bottom-[4svh] flex flex-col gap-5 sm:inset-x-10 landscape:flex-row landscape:items-end landscape:justify-between">
          <Intro />
        </div>
        {SHOTS.slice(1).map((s, i) => {
          const Content = CONTENT[s.id]
          return <div key={s.id} data-caption={i + 1} className={`pointer-events-none absolute will-change-transform ${PLACE[s.id]}`} style={{ opacity: 0 }}>
            <Content on={active === i + 1} paint={paint} onPaint={onPaint} onTurn={(deg) => stage.current?.turn(deg)} />
          </div>
        })}
      </div>
    </section>
  )
}

/** Sin animación: los mismos planos y textos como imágenes fijas, en flujo normal. */
export function StillFilm({ paint, onPaint }: { paint: PaintId; onPaint: (p: PaintId) => void }) {
  const set = useMediaQuery('(min-aspect-ratio: 1/1)') ? 'd' : 'm'
  const size = set === 'd' ? { width: 1600, height: 900 } : { width: 780, height: 1560 }
  return (
    <section aria-label="Koenigsegg One:1" data-film="still">
      {SHOTS.map((s, i) => {
        const Content = CONTENT[s.id]
        const chosen = PAINTS.find((p) => p.id === paint)!
        return (
          <div key={s.id} id={i ? s.id : undefined} className="relative min-h-svh overflow-hidden" style={{ background: s.room ?? chosen.room, color: s.ink ?? chosen.ink, '--tinta': s.ink ?? chosen.ink } as React.CSSProperties}>
            {i === 0 && <h1 className="absolute inset-x-0 bottom-[55svh] text-center font-display text-[min(21vw,43svh)] font-extrabold leading-none tracking-[-0.03em] portrait:text-[29vw]">One:1</h1>}
            <img src={`${import.meta.env.BASE_URL}media/still/${s.id === 'tono' ? `tono-${paint}` : s.id}-${set}.webp`} {...size} alt="" loading={i ? 'lazy' : undefined} className="absolute inset-0 size-full object-contain" />
            <div className={`absolute ${i ? PLACE[s.id] : 'inset-x-5 bottom-[4svh] flex flex-col gap-5 sm:inset-x-10 landscape:flex-row landscape:items-end landscape:justify-between'}`}>
              {i ? <Content on paint={paint} onPaint={onPaint} onTurn={() => {}} /> : <Intro />}
            </div>
          </div>
        )
      })}
    </section>
  )
}
