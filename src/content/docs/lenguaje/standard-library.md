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

`Json.parse<T>` valida la forma: campos desconocidos o mal tipados son error,
no `undefined` silencioso. El parseo de tiempo es estricto (un `2023-02-29` no
existe y falla en vez de corregirse solo):

```ts
import { Json } from "std:encoding"
import { fromISO, toISOString } from "std:time"

const albaran = Json.parse<{ id: int; cliente: str }>(
    "{\"id\": 7, \"cliente\": \"Taller Ruiz\"}")
print(albaran.cliente)  // Taller Ruiz
print(toISOString(fromISO("2024-02-29T12:00:00Z")))
// 2024-02-29T12:00:00.000Z
```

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
