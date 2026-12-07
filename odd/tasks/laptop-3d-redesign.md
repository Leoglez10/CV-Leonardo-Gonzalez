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
- T3 · 3D effects in the remaining sections + better laptop · S1 · inline · done (0a66593)

## Log
- L1 (2026-12-05): "quieromejorar mi paina con lo s proyectis nuevos que acabo de poner en mi linkedin Agregué: Finanzas, Nubi y Agent Skills [...]" then "pero efectos en toda la pagina web eh la que tengo", S1, "proponme 3 ideas nuevas", "la 2".
- History: an earlier Three.js version was removed (2b8a6cf "chore: drop Three.js").
- 2026-12-05: T2 verified with tsc, vite build, headless Chrome at 1280 and 390 px. Fixed oversized first frame and narrow alternate panel. Not checked: real device, reduced motion. Next: user review, then T3.
- 2026-12-05: user: "haz el rediseño 3D en las demás secciones. y mejora el rediseño 3d". Done: Backdrop3D, depth.ts, laptop refinements. Verified tsc, build, headless screenshots 1280/390, no horizontal overflow. Not checked: real device, smoothness, pointer effects, reduced motion. Nothing pushed.
- 2026-12-05: user: "que detecte bien la posicion de la pantalla, ya casi que me voy a la siguiente seccion se ve la de arriba" and "que haya variedad en la animacion del scroll, diferente en toda la pagina". Done (7677799): distinct entrance per section, section exits, tighter spacing, overflow clip. Nav detection measured correct. Interpretation of the first quote is an assumption pending user confirmation.
- 2026-12-05: user screenshots: "mira como se ve mal esa seccio" (experience, Finanzas panel). Fixed (ec1a6e4): explicit grid cells (bug already on main), brackets measured from layout, 16:10 Finanzas shot capped to viewport height.
- 2026-12-05: user: "toda esa seccion se me hace super general, como que no es personal, es como muy ambigua". Stage layers now narrate real jobs from data.ts (ce725ed). Pending: personal story/motivation from the user.
- 2026-12-05: user: "ahra los proyectos se repiten cmo rn 3 partes". Projects now only in the stage (panels are the no-3D fallback); jobs only in #experience (8f3ddd9). Open question: #work domain list still summarizes the jobs. No-3D fallback not visually checked this round.
- 2026-12-05: user on Finanzas: "es una manera facil y buena de manejar tus finanzas, no excel, mas visual, con avisos, con maneras mejores de regosrtar todo". Copy updated (3ee52c4).
- 2026-12-05: user on Nubi: "para aprender aws aprendiendo y jugando en tiempo real sin cobros reales". Copy updated (e7b010f).
- 2026-12-05: user: "y ya has push cuando termines", "actulizami cv". CV replaced (76be454); no-motion panels visually checked; pushed feature branch only. Pending: merge to main, Agent Skills motivation, site data vs new CV differences.

- 2026-12-05: user: "si, agrégalas. y en cel la parte de 3d se traba mucho". Experience figures synced with the Dec 2026 CV (data.ts, index.html, llms.txt). Touch devices: no backdrop canvas, stage DPR 1.25 without MSAA, instanced keys, eager texture upload, no animated blur or header backdrop-filter, ignoreMobileResize. tsc + build pass; simulated 390px touch screenshots OK, no errors. Smoothness on a real phone unverified. Not committed.
- 2026-12-05: added three courses (list under education axis). User: "se sigue trabando ... le cambiamos el diseño en cel?" -> touch devices now get the flat design: no WebGL, no scrubbed depth, FeaturedProjects panels. tsc + build + simulated phone OK. Uncommitted, not published.
- 2026-12-05: user: "hagamos algo nuevo que reemplace ... en cel, con paralax" -> components/PocketStage.tsx (touch only): bands + one scene per project, CSS scroll-driven parallax, static where unsupported. Replaces FeaturedProjects on touch. tsc + build + simulated phone OK. Uncommitted, not published.
- 2026-12-05: user: "mas pro aun, que juege con el scroll, oigual como si la pantalla se parara y van apareciendo los proyectos" -> PocketStage pins for 520svh; projects take over with rise, iris and swing, CSS only. build OK, simulated 390x844 and 375x600 OK. Uncommitted, not published.
