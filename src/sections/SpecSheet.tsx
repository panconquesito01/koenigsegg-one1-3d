const GROUPS: { title: string; rows: [string, string][] }[] = [
  { title: 'Motor', rows: [
    ['Arquitectura', 'V8 de aluminio, 5,0 litros, biturbo de geometría variable'],
    ['Potencia', '1 MW a 7.500 rpm'],
    ['Par máximo', '1.371 Nm a 6.000 rpm'],
    ['Corte', '8.250 rpm'],
    ['Cambio', '7 marchas, doble embrague'],
  ] },
  { title: 'Peso', rows: [
    ['En orden de marcha', '1.360 kg, con líquidos y medio depósito'],
    ['Reparto', '44 % delante, 56 % detrás'],
    ['Chasis', 'Monocasco de fibra de carbono, 72 kg'],
  ] },
  { title: 'Prestaciones', rows: [
    ['0 a 400 km/h', 'unos 20 s'],
    ['400 a 0 km/h', 'unos 10 s'],
    ['100 a 0 km/h', '28 m'],
    ['Aceleración lateral', '2,0 g'],
    ['Carga aerodinámica', '610 kg a 260 km/h, 830 kg a 440 km/h'],
  ] },
  { title: 'Medidas', rows: [
    ['Largo, ancho y alto', '4.500 × 2.060 × 1.150 mm'],
    ['Batalla', '2.662 mm'],
    ['Neumáticos', '265/35 R19 delante, 345/30 R20 detrás'],
  ] },
]

export default function SpecSheet() {
  return (
    <section id="ficha" className="mx-auto max-w-[88rem] px-5 pt-[14svh] pb-24 sm:px-10">
      <h2 className="titular">Ficha técnica</h2>
      <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="font-display text-2xl font-bold">{g.title}</h3>
            <dl className="mt-3">
              {g.rows.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 border-t border-current/35 py-3 sm:grid-cols-[13rem_1fr]">
                  <dt>{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-14 max-w-[60ch]">
        Datos publicados por Koenigsegg en su{' '}
        <a className="font-semibold underline underline-offset-4" href="https://www.koenigsegg.com/technical-specifications-one1">ficha del One:1</a> y su{' '}
        <a className="font-semibold underline underline-offset-4" href="https://www.koenigsegg.com/model/one1">página del modelo</a>.
      </p>
    </section>
  )
}
