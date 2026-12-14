---
title: "Proyecto y paquetes"
description: "vn init, pkg, task, cache, doctor y el manifiesto vn.toml."
sidebar:
  order: 2
---

| Comando | Uso |
|---|---|
| `init` | `vn init [DIR] [--name NAME]` |
| `pkg` | `vn pkg add ALIAS ORIGIN` · `remove ALIAS` · `install` · `update` · `tree` · `doctor` · `clean` |
| `task` | `vn task [NAME] [-- ARGS...]` — sin nombre lista las tareas de `vn.toml`; con nombre ejecuta sus líneas en orden desde la raíz del proyecto |
| `cache` | `vn cache clean` |
| `doctor` | `vn doctor` — diagnóstico de instalación y de la std resuelta |

## El manifiesto `vn.toml`

Un solo archivo, `vn.toml`, con campos planos: `name`, `version`, `edition`, `main`, `std`, `exports`, `dependencies`, `dev_dependencies`, `peer_dependencies`, `workspaces` y `tasks`, `fmt` y `test`. Una clave desconocida es un error que nombra la clave y el archivo. Las secciones `[package]` y `[project]` ya no existen.

```toml
name = "app"
version = "0.1.0"
main = "main.vn"

[dependencies]

[tasks]
dev = ["check main.vn", "run main.vn"]
```

### Ediciones

`edition` es el año de la superficie del lenguaje y de la biblioteca estándar con la que se escribió el proyecto: `edition = 2026`. `vn init` la escribe con la más nueva que conoce.

- Un año **más nuevo** que el de tu `vn` es un error del manifiesto que pide actualizar `vn`.
- Un año **anterior** al más antiguo soportado es un error del manifiesto.
- Si falta, se asume la más antigua soportada, de modo que un proyecto sin `edition` no cambia de significado al actualizar `vn`.

### Migrar con `vn fix`

Una API que cambia de nombre se marca `@deprecated("mensaje", replacedBy: "nombre")`. Durante una edición el nombre viejo sigue compilando con el aviso `VN3025`, y `vn fix` lo reescribe por el nuevo, tanto en el `import` como en cada uso:

```sh
vn fix --check   # no escribe; sale con error si algún archivo cambiaría
vn fix           # aplica los reemplazos
```

Solo aplica los reemplazos que el compilador marca como automáticos. Un `import { viejo as v }` conserva el alias y cambia solo el nombre importado. Si el nombre nuevo ya se importa en la misma línea, el `import` viejo queda sin reescribir (lo retira `vn lint --fix` por no usarse).

`vn doctor` muestra la más nueva, la más antigua soportada y la del proyecto.

`[fmt]` y `[test]` aceptan `include` y `exclude`: patrones relativos a la raíz del
proyecto con `*`, `?` y `**`. Limitan lo que recorren `vn fmt` y `vn test`;
un archivo dado explícitamente no se filtra.

Cada línea de una tarea es una línea de comando de `vn` (sin el `vn`): la primera que
falla corta la secuencia, `task otra` dentro de una tarea la encadena y un ciclo es un
error. Los argumentos tras `--` se añaden a la última línea.

La raíz del proyecto es el `vn.toml` más cercano al archivo (comandos con archivo)
o al cwd (comandos de proyecto). Al arrancar se leen en este orden `.env.local`,
`.env` y `.vn/.env` del cwd y de la raíz; lo mismo vale para el `std` de `vn.toml`.
`vn task` entra en la raíz del proyecto después de eso.
