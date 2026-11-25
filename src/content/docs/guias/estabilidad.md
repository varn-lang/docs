---
title: "Estabilidad y versionado"
description: "Qué puede cambiar antes de 1.0 y qué será estable después."
sidebar:
  order: 4
---

Varn está en **pre-1.0**. Mientras la versión mayor sea `0`:

- Un cambio incompatible sube la versión *minor* (`0.1` → `0.2`). Se acepta cuando trae una ganancia medible.
- Un fix compatible sube la *patch*.
- Todo cambio incompatible aparece en [CHANGELOG](https://github.com/varn-lang/varn/blob/main/CHANGELOG.md) bajo `Changed` o `Removed`, con la migración.

## Qué cubre la compatibilidad (desde 1.0)

| Superficie | Compromiso |
|---|---|
| Sintaxis y semántica del lenguaje ([guía del lenguaje](/lenguaje/indice/)) | Estable dentro de una *edición* |
| Biblioteca estándar `std:*` | Estable salvo módulos marcados `experimental` |
| CLI (`vn`) | Subcomandos y flags documentados en [referencia del CLI](/guias/cli/) |
| Formatos internos (bytecode, `std.vnb`, caché JIT) | **No** estables: se invalidan por versión del binario |
| Crates de Rust | **No** son API pública |

## Ediciones (a partir de 1.0)

Los cambios incompatibles del lenguaje posteriores a 1.0 se agruparán en ediciones
nombradas por año. El proyecto declarará su edición en su manifiesto y el compilador
aceptará las anteriores. Cada edición nueva pasará por el proceso de [RFCs](https://github.com/varn-lang/varn/tree/main/rfcs/).

