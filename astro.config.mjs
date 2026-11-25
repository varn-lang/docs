// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://varn-lang.github.io/varn-docs/',
  markdown: {
    shikiConfig: {
      // TODO: registrar la gramática TextMate real de varn-extension
      // (syntaxes/vn.tmLanguage.json) como lenguaje `vn` y quitar el alias.
      langAlias: { vn: 'typescript', ebnf: 'text' },
    },
  },
  integrations: [
    starlight({
      title: 'Varn',
      description:
        'Sintaxis de alto nivel, rendimiento de bajo nivel. Documentación oficial del lenguaje Varn.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
        en: { label: 'English', lang: 'en' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/varn-lang/varn-docs' }],
      sidebar: [
        {
          label: 'Guías',
          translations: { en: 'Guides' },
          items: [{ autogenerate: { directory: 'guias' } }],
        },
        {
          label: 'Lenguaje',
          translations: { en: 'Language' },
          items: [{ autogenerate: { directory: 'lenguaje' } }],
        },
        {
          label: 'Arquitectura',
          translations: { en: 'Architecture' },
          items: [{ autogenerate: { directory: 'arquitectura' } }],
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://varn-lang.github.io/og.png' },
        },
      ],
    }),
  ],
});
