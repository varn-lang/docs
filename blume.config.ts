import { defineConfig } from "blume";

export default defineConfig({
  title: "Varn",
  description:
    "Sintaxis de alto nivel, rendimiento de bajo nivel. Documentación oficial del lenguaje Varn.",
  content: {
    root: "src/content/docs",
  },
  i18n: {
    defaultLocale: "es",
    locales: [
      { code: "es", label: "Español" },
      { code: "en", label: "English" },
    ],
  },
  markdown: {
    code: {
      theme: { light: "one-light", dark: "one-dark-pro" },
    },
  },
  theme: {
    accent: "teal",
    radius: "lg",
    fonts: {
      display: "space-grotesk",
      body: "inter",
      mono: "jetbrains-mono",
    },
  },
  github: {
    owner: "varn-lang",
    repo: "docs",
  },
  deployment: {
    site: "https://varn.twwk.cc",
  },
});
