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

Un solo archivo, `vn.toml`, con campos planos: `name`, `version`, `main`, `std`, `exports`, `dependencies`, `dev_dependencies`, `peer_dependencies`, `workspaces` y `tasks`, `fmt` y `test`. Una clave desconocida es un error que nombra la clave y el archivo. Las secciones `[package]` y `[project]` ya no existen.

```toml
name = "app"
version = "0.1.0"
main = "main.vn"

[dependencies]

[tasks]
dev = ["check main.vn", "run main.vn"]
```

`[fmt]` y `[test]` aceptan `include` y `exclude`: patrones relativos a la raíz del proyecto con `*`, `?` y `**`, que limitan los archivos que `vn fmt` y `vn test` recorren (un archivo dado explícitamente no se filtra).

Cada línea de una tarea es una línea de comando de `vn` (sin el `vn`); la primera que falla corta la secuencia, `task otra` dentro de una tarea la encadena y un ciclo es un error. Los argumentos tras `--` se añaden a la última línea. La raíz del proyecto es el directorio con `vn.toml` más cercano al archivo (comandos con archivo) o al cwd (comandos de proyecto). Al arrancar, antes de interpretar el comando, se leen en este orden de prioridad `.env.local`, `.env` y `.vn/.env` del cwd y de la raíz del proyecto que contiene el cwd; lo mismo vale para el `std` de `vn.toml`. `vn task` entra en la raíz del proyecto después de eso.
