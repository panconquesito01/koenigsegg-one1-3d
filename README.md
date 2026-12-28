# Koenigsegg One:1 en 3D

Homenaje personal, no oficial y no comercial. Sin relación con Koenigsegg Automotive AB.

```
npm.cmd install
npm.cmd run dev          # para editar y ver los cambios al momento
npm.cmd run build        # versión final
npm.cmd run preview -- --host 127.0.0.1 --port 4327
```

Pruebas: `node node_modules/@playwright/test/cli.js test`. Rendimiento, con la vista previa abierta: `node lighthouse.mjs`.

- `src/stage/shots.ts`: planos de cámara, colores de sala y velocidad.
- `src/sections/Film.tsx`: textos de cada plano. `SpecSheet.tsx`: ficha técnica.
- `src/stage/Stage.ts`: luces, tonos y ruedas.

**Licencias.** Modelo 3D [2014 Koenigsegg One-1](https://sketchfab.com/3d-models/2014-koenigsegg-one-1-d21c0d3ee5094938889a26d7215b91e5) de Ddiaz Design, CC BY-NC-SA 4.0, modificado (piezas unidas, materiales, tonos, texturas). No permite uso comercial, la atribución del pie es obligatoria y las obras derivadas llevan la misma licencia. Tipografía Saira: SIL OFL. React Bits: MIT + Commons Clause.

**Datos.** De la [ficha](https://www.koenigsegg.com/technical-specifications-one1) y la [página](https://www.koenigsegg.com/model/one1) oficiales del One:1.
