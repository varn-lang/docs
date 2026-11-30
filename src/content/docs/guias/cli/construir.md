---
title: "Construir y formatear"
description: "vn build, fmt y std-bundle: artefactos y formato."
sidebar:
  order: 1
---

Tres salidas según para qué sea el artefacto:

- `bytecode` (por defecto): portable `.vnc` para distribuir sin recompilar (`vn run app.vnc` lo ejecuta).
- `exe`: autocontenido (lleva la std usada, el grafo y un trailer `VEXE`; no lee `.env` ni la std del entorno).
- `native`: ejecutable vía Cranelift + `lld-link` + `vn-rt` (prototipo AOT, solo x86_64 Windows/MSVC).

`vn build` informa y embebe el manifiesto de capabilities del programa:

```bash
vn build app.vn --emit bytecode
# Built 'app.vn' -> 'app.vnc' (8 KB, target: bytecode)
# [Varn] requires fs.read, ui
```

| Comando | Uso | Notas |
|---|---|---|
| `build` | `vn build FILE [-o PATH] [-t bytecode\|exe\|native] [-v]` | `bytecode` escribe un artefacto portable `.vnc` (grafo de módulos compilado; `vn run app.vnc` lo ejecuta). `exe` copia el `vn` en ejecución y le añade la imagen de la std que usa, el grafo y un trailer `VEXE`: el resultado es autocontenido (no lee `.env` ni la std del entorno) y un trailer ilegible es un error. `native` emite un ejecutable vía Cranelift + `lld-link` + `vn-rt` (prototipo AOT, solo x86_64 Windows/MSVC) |
| `fmt` | `vn fmt [PATH] [--check] [-v]` | `--check` no escribe, falla si hay cambios |
| `std-bundle` | `vn std-bundle [--std-dir std] [--out dist/std.vnb]` | Construye la imagen de la std |
