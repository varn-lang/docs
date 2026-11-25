---
title: "Biblioteca estándar"
description: "Qué trae cada módulo std."
---

Todo se importa por esquema: `import { x } from "std:modulo"`. Sin rutas.

## Concurrencia

- **`std:task`**: `async`/`await`, `spawn`, `parallel`, `TaskGroup`, canales e isolates. Guía en [concurrencia](/lenguaje/async-concurrency/).

## Ficheros y sistema

- **`std:fs`**: `readText`, `writeText`, `remove`, `exists`.
- **`std:path`**: unir, resolver y normalizar rutas.
- **`std:env`**: variables de entorno.
- **`std:process`**: procesos, args y salida.
- **`std:sys`**: plataforma y directorio actual.
- **`std:io`**: streams y binario.
- **`std:signals`**: señales del sistema.

## Red

- **`std:http`**: cliente y servidor.
- **`std:net`**: TCP/UDP y utilidades (`urlsearchparams`).
- **`std:ws`**: websockets.

## Datos

- **`std:encoding`**: `Json`, `Csv`, `msgpack`.
- **`std:crypto`**: hash, KDF, UUID.
- **`std:time`**: fechas, duraciones y parseo estricto.
- **`std:math`**: avanzada (`sin`, `cos`, `sqrt`).
- **`std:collections`**: `PriorityQueue`, `LRUCache`.
- **`std:markdown`**: parseo y render.
- **`std:compress`**: compresión y binario.
- **`std:sqlite`**: base embebida.
- **`std:db`**: `db.sql`, `db.sqlOne` con tagged templates.

## App

- **`std:ui`**: ventanas y widgets (headless por defecto; `VN_UI_REAL=1` para real).
- **`std:gpu`**: cómputo.
- **`std:cli`**: color, tablas y prompts.
- **`std:log`**: niveles y destinos.

## Herramientas

- **`std:test`**: `describe`, `it`, `expect` y aserciones. Solo en `*.test.vn` con `vn test`, nunca en programas.
- **`std:reflect`**: `MetaKey` y reflexión para decoradores.
- **`std:pm`**: paquetes.
- **`std:ffi`**: llamadas nativas.
- **`std:error`**: base de errores.

Mapa de paquetes y diseño en [arquitectura de la std](/arquitectura/stdlib-architecture/).
