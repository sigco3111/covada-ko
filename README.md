# COVADA

**[Jugar en la web](https://gavilanbe.github.io/covada/)** · en móvil, en vertical y en apaisado. Hecho con Claude Opus 5.6.

Juego de criar, atrapar y entrenar criaturas en una versión inventada del Baix Llobregat, el Besòs y Montserrat.
Mundo, criaturas, dibujos y música originales. 240×160, sin dependencias.

**Jugar:** doble clic en `Jugar-Covada.command` (o abrir `index.html`).

| Tecla | Acción |
|---|---|
| Flechas / WASD | Moverse |
| Z / Espacio | Aceptar, hablar |
| X / Esc | Volver, huir |
| Mayús | Correr |
| Intro | Menú |
| M | Silencio |

**En el móvil:** doble clic en `Jugar-en-el-movil.command` y abre la dirección que sale, con el móvil en la misma wifi. Palanca a la izquierda (si la llevas lejos, corre), A y B a la derecha, y todo lo de la pantalla se puede tocar: el suelo para caminar, las opciones, las criaturas. Al salir se guarda una copia sola.
Servido por https se instala como app y funciona sin conexión (`manifest.webmanifest`, `sw.js`; al publicar cambios, subir el número de `V`).

## Tocar cosas
- `tools/species.mjs`: esculturas de las criaturas. `node tools/bake.mjs id,id` las vuelve a hornear.
- `tools/people.mjs` (gente del mapa y su andar), `tools/portrait.mjs` (retratos de combate) y `tools/world.mjs` (quién lleva qué). `node tools/bakeworld.mjs`.
- `src/land.js` (suelos y sombras), `src/plants.js` (árboles, plantas y rocas), `src/build.js` (edificios).
- `src/habitat.js`: biomas, hierba y matas de cada comarca, fauna visible, tiempo y sonido ambiente.
- `src/escenas.js`: motor de cine y todas las escenas. `src/audio.js`: instrumentos, partituras y mezcla.
- `src/tactil.js`, `src/estil.css`: mando táctil y encaje en pantalla.
- `src/data.js`: tipos, movimientos, especies y apariciones por zona y momento del día.
- `src/maps.js`, `src/quests.js`: pueblos e historia.

## Probar
- `node tools/check.mjs`: datos y que se llegue a todas partes.
- `node tools/story.mjs a|b|c|d|e|f`: misiones, casales, cuevas, Aplec, cría y captura.
- `node tools/real.mjs`: partida nueva con teclado, guardado y recarga.
- `node tools/hidden.mjs`: que nada importante quede tapado. `node tools/walk.mjs`: tira de andares.
- `node tools/shots2.mjs title|battle|menus|titles|night`: láminas en `shots/`.
- `tools/musica.sh [wav]`: mide todos los temas (volumen, bandas, choques) y, con `wav`, los exporta a `shots/musica/`.
- `node tools/escenas.mjs riu,hatch…`, `node tools/habitat.mjs`: láminas de escenas y hábitats.
- `node tools/mobil.mjs`: cuatro pantallas con toques reales. `node tools/extra.mjs intro|fauna|so|off`.

Las pruebas usan `puppeteer-core` y Chrome: `PPTR=/ruta/a/un/package.json` dice dónde está instalado.
