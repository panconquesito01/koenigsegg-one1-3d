export type PaintId = 'plata' | 'grafito' | 'naranja'
export const PAINTS: { id: PaintId; name: string; note: string; swatch: string; room: string; ink: string }[] = [
  { id: 'plata', name: 'Plata', note: 'El tono del modelo original, con el carbono a la vista y el filo naranja.', swatch: 'linear-gradient(120deg,#ffffff,#9a9ea3)', room: '#ee5f17', ink: '#170a03' },
  { id: 'grafito', name: 'Grafito', note: 'La carrocería se acerca al carbono y solo queda encendido el naranja.', swatch: 'linear-gradient(120deg,#6d7176,#1b1d1f)', room: '#cdd0d3', ink: '#14161a' },
  { id: 'naranja', name: 'Naranja', note: 'El color de las pinzas, llevado a todo el coche.', swatch: 'linear-gradient(120deg,#ff8a3c,#c63f04)', room: '#1d1f22', ink: '#f4f5f6' },
]
