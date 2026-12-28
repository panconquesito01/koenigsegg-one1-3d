/**
 * Guion de la toma. Cada plano es una posición de cámara en órbita alrededor de un punto del coche.
 * az/el en grados (az 0 = de frente, crece hacia su izquierda), d en metros, shift en fracción de pantalla.
 */
export type Cam = { az: number; el: number; d: number; t: [number, number, number]; shift: [number, number] }
export type Shot = { id: string; wide: Cam; tall: Cam; room: string | null; ink: string | null; speed: number; brake: number; steer: number }

export const FOV = 28
/** Proporciones de referencia: por debajo de ellas la imagen se reduce para que el coche quepa. */
export const REF = { wide: 16 / 9, tall: 0.5 }

const CLARA = '#f4f5f6', OSCURA = '#170a03'
export const SHOTS: Shot[] = [
  { id: 'inicio', room: '#ee5f17', ink: OSCURA, speed: 0, brake: 0, steer: 1,
    wide: { az: 40, el: 6, d: 6.9, t: [0, 0.5, 0], shift: [0, -0.07] }, tall: { az: 38, el: 7, d: 18.5, t: [0, 0.5, 0], shift: [0, -0.02] } },
  { id: 'aire', room: '#1b1d20', ink: CLARA, speed: 0, brake: 0, steer: 0.5,
    wide: { az: 20, el: 7, d: 4.7, t: [0.25, 0.5, 1.4], shift: [0.22, -0.04] }, tall: { az: 26, el: 9, d: 8, t: [0.3, 0.5, 1.4], shift: [0, -0.12] } },
  { id: 'freno', room: '#0d0e10', ink: CLARA, speed: 0.12, brake: 0, steer: 0,
    wide: { az: 74, el: 4, d: 3.9, t: [0.9, 0.42, 0.8], shift: [0.27, -0.02] }, tall: { az: 72, el: 5, d: 6.2, t: [0.9, 0.4, 1.2], shift: [0, -0.12] } },
  { id: 'velocidad', room: '#121316', ink: CLARA, speed: 1, brake: 0, steer: 0,
    wide: { az: 95, el: 3, d: 7.4, t: [0, 0.5, 0], shift: [0, -0.16] }, tall: { az: 104, el: 5, d: 20, t: [0, 0.5, 0], shift: [0, -0.08] } },
  { id: 'uno', room: '#e2e4e6', ink: '#14161a', speed: 0, brake: 0, steer: 0,
    wide: { az: 180, el: 86, d: 11.6, t: [0, 0.3, 0], shift: [0, -0.02] }, tall: { az: 180, el: 86, d: 22.5, t: [0, 0.3, 0], shift: [0, -0.08] } },
  { id: 'ala', room: '#ee5f17', ink: OSCURA, speed: 0, brake: 0, steer: 0,
    wide: { az: 214, el: 13, d: 4.9, t: [0, 0.85, -1.3], shift: [0.22, -0.03] }, tall: { az: 208, el: 15, d: 9.4, t: [0, 0.85, -1.4], shift: [0, -0.1] } },
  { id: 'siete', room: '#0f1012', ink: CLARA, speed: 0, brake: 1, steer: 0,
    wide: { az: 188, el: 5, d: 7, t: [0, 0.55, 0], shift: [0.21, -0.05] }, tall: { az: 188, el: 7, d: 12.5, t: [0, 0.6, 0], shift: [0, -0.12] } },
  { id: 'tono', room: null, ink: null, speed: 0, brake: 0, steer: 0.8,
    wide: { az: 322, el: 8, d: 7.6, t: [0, 0.5, 0], shift: [0.12, -0.02] }, tall: { az: 322, el: 9, d: 18.5, t: [0, 0.5, 0], shift: [0, 0] } },
]

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Casi quieta en cada plano y rápida entre ellos, pero sin llegar a pararse nunca. */
export function glide(t: number) {
  const s = clamp((t - 0.12) / 0.76)
  return 0.1 * t + 0.9 * s * s * s * (s * (s * 6 - 15) + 10)
}
export function sample(u: number, wide: boolean) {
  const x = clamp(u, 0, SHOTS.length - 1)
  const i = Math.min(SHOTS.length - 2, Math.floor(x))
  const t = glide(x - i)
  const A = SHOTS[i], B = SHOTS[i + 1]
  const a = wide ? A.wide : A.tall, b = wide ? B.wide : B.tall
  return {
    i, t, A, B,
    az: lerp(a.az, b.az, t), el: lerp(a.el, b.el, t), d: lerp(a.d, b.d, t),
    target: a.t.map((v, k) => lerp(v, b.t[k], t)), shift: a.shift.map((v, k) => lerp(v, b.shift[k], t)),
    speed: lerp(A.speed, B.speed, t), brake: lerp(A.brake, B.brake, t), steer: lerp(A.steer, B.steer, t),
  }
}
