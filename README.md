# varn-docs — página oficial y documentación de Varn

Sitio Astro + Starlight (bilingüe es/en). Es es el idioma por defecto; en vive bajo `/en/`.

## Comandos (usar `pnpm`, nunca `npm`)

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # compila a dist/
pnpm preview
```

## Estructura

- `src/content/docs/` — contenido español (idioma por defecto).
  - `guias/` — primeros pasos, instalación, CLI, inspección, estabilidad, roadmap.
  - `lenguaje/` — especificación del lenguaje (migrada de `varn-lang/docs/lang/`).
  - `arquitectura/` — arquitectura del compilador/VM/JIT (migrada de `varn-lang/docs/internals/`).
- `src/content/docs/en/` — espejo inglés. Traducido: landing, primeros pasos, instalación.
  El resto son stubs ("Translation in progress" → enlazan a la página española).
- `astro.config.mjs` — locales, sidebar (autogenerate por sección), social.
- `site` es `https://varn-lang.github.io/varn-docs/` (Pages del repo `varn-lang/varn-docs`).
  Si el dominio cambia, es una línea en `astro.config.mjs`.

## Resaltado de código

Los bloques ` ```vn ` se resaltan como TypeScript (alias temporal en
`markdown.shikiConfig.langAlias` de `astro.config.mjs`) y los ` ```ebnf `
como texto plano. El TODO es registrar la gramática TextMate real de
`varn-extension/syntaxes/vn.tmLanguage.json` como lenguaje `vn` y quitar el alias.

## Reglas de contribución

- Fuente de verdad: `varn-lang/docs/` y el código. Si la doc contradice al código, manda el código.
- Cada página necesita `title` en el frontmatter (lo exige Starlight).
- Los stubs `en/` se reemplazan por traducción real, nunca se borran sin traducir.
- No commitear `node_modules/` ni `dist/` (ver `.gitignore`).
