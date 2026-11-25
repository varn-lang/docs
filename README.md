# varn-docs — página oficial y documentación de Varn

Sitio [Blume](https://useblume.dev) (antes Astro Starlight, migrado el 2026-11-25;
ver commit `baseline pre-blume`). Es es el idioma por defecto; en vive bajo `/en/`.

## Comandos (usar `pnpm`, nunca `npm`)

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # compila a dist/
pnpm preview
pnpm blume validate --strict  # enlaces, anclas, redirects; debe pasar en verde
```

## Estructura

- `blume.config.ts` — título, descripción, `content.root`, i18n es/en, `github`,
  `deployment.site` (Pages). Solo lo declarado; el resto son defaults de Blume.
- `src/content/docs/` — contenido español (idioma por defecto).
  - `guias/` — primeros pasos, instalación, cli, inspección, estabilidad, roadmap.
  - `lenguaje/` — especificación del lenguaje (migrada de `varn-lang/docs/lang/`).
  - `arquitectura/` — arquitectura del compilador/VM/JIT (migrada de `varn-lang/docs/internals/`).
  - Cada sección lleva su `meta.ts` (título con acentos + icono Lucide + orden);
    cada idioma espeja el suyo (`en/*/meta.ts`).
- `src/content/docs/en/` — espejo inglés. Traducido de verdad: landing, primeros
  pasos, instalación. El resto **no existe como archivo**: Blume sirve el fallback
  español automáticamente (canónico al original, fuera del índice en inglés).
- `public/favicon.svg` — favicon (Blume lo detecta por nombre).

## Reglas de contribución

- Fuente de verdad: el código y la suite de `varn-lang` (`vn test`), nunca
  ingeniería inversa de papeles viejos. Los ejemplos de la guía son originales
  y se ejecutan contra `vn` antes de publicarse: prohibido citar archivos
  `tests/*.vn` o copiar sus ejemplos. Los ejemplos son programas con `print()`,
  jamás andamiaje de test (`describe`/`it`/`expect`/`assert*` solo existen en
  `std:test`, que se documenta aparte).
- Cada página necesita `title` en el frontmatter (esquema estricto: claves
  desconocidas rompen el build).
- Enlaces internos en raíz (`/guias/instalacion/`): Blume los mueve al locale
  (`/en/...`) solo. No usar relativos `../`.
- Los bloques ```ts con código Varn usan resaltado TypeScript porque Blume 2.2
  no expone carga de gramáticas propias (verificado en su schema: solo ids
  bundled de Shiki). Hay gramática Varn corregida contra el lexer y verificada
  con Shiki en `grammars/vn.tmLanguage.json` (derivada de la de
  `varn-extension`: sin `typeof`/`instanceof`/`module`/`destructor`/`keyof`/`infer`,
  hover-labels recortados a los que emite `vn-lsp`). Activarla requiere que
  Blume soporte `langs` custom o hacer `blume eject`. ` ```text ` para EBNF
  y salida plana.
- Tema de código: One Dark Pro (`one-dark-pro` oscuro + `one-light` claro),
  vía `markdown.code.theme`.
- `blume translate` rellena traducciones pendientes; `blume translate --check`
  en CI falla si el español avanza sin su traducción.
- No commitear `node_modules/`, `dist/` ni `.blume/` (ver `.gitignore`).

## TODO editorial (la migración trajo el contenido tal cual)

- Reescribir las páginas (bilingüe real con `blume translate --check` en CI).
- Dominio final: hoy `site` apunta a `https://varn.twwk.cc/`.
