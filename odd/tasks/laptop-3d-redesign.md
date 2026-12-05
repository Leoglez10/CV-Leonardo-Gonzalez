# Laptop 3D redesign
Branch: feat/laptop-3d · Delivery: ask-on-risk · Tests: no runner (tsc, vite build, visual check)

## Specs
- S1: "volver a hacer la web con un diseño distinto y con ese efecto al hacer scroll, threejs. y efectos 3d en muchos lados"
- S2: Idea 2, "Escritorio explotado": a 3D laptop in the centre; on scroll it comes apart into layers (interface, logic, database, infrastructure); Finanzas, Nubi and Agent Skills appear as screens coming out of it.
- S3: Text stays in HTML; static version for reduced motion; Three.js loads after the content.
- S4: Assumption: current palette and typography are kept for the first slice.

## Tasks
- T1 · projects + page parallax · S1 · inline · done (e2755c6; build, tsc, screenshots)
- T2 · 3D laptop hero stage · S2-S4 · inline · done (4be9d08)
- T3 · 3D effects and new layout in the remaining sections, after the user reviews T2 · S1 · inline · pending

## Log
- L1 (2026-12-05): "quieromejorar mi paina con lo s proyectis nuevos que acabo de poner en mi linkedin Agregué: Finanzas, Nubi y Agent Skills [...]" then "pero efectos en toda la pagina web eh la que tengo", S1, "proponme 3 ideas nuevas", "la 2".
- History: an earlier Three.js version was removed (2b8a6cf "chore: drop Three.js").
- 2026-12-05: T2 verified with tsc, vite build, headless Chrome at 1280 and 390 px. Fixed oversized first frame and narrow alternate panel. Not checked: real device, reduced motion. Next: user review, then T3.
