---
title: "Biblioteca estándar"
description: "Qué trae cada módulo std."
---

Todo se importa por esquema: `import { x } from "std:modulo"`. Sin rutas.

## Concurrencia

- **`std:task`**: `async`/`await`, `spawn`, `parallel`, `TaskGroup`, canales e isolates. Guía en [concurrencia](/lenguaje/async-concurrency/).

## Ficheros y sistema

- **`std:fs`**: `readText`, `writeText`, `remove`, `exists`.

```ts
import { readText, writeText, remove, exists } from "std:fs"

writeText("albaran.tmp", "tornillos:120")
print(exists("albaran.tmp"))  // true
print(readText("albaran.tmp"))  // tornillos:120
remove("albaran.tmp")
print(exists("albaran.tmp"))  // false
```
- **`std:path`**: `join`, `dirname`, `basename`, `extname`, `normalize`,
  `resolve`, `isAbsolute`.
- **`std:env`**: variables de entorno (`Env.get` devuelve `str`, nunca `null`).

```ts
import { join, basename } from "std:path"

print(join("taller", "repuestos", "stock.vn"))
print(basename("taller/stock.vn"))  // stock.vn
```
- **`std:process`**: procesos, args y salida.
- **`std:sys`**: plataforma y directorio actual.
- **`std:io`**: streams y binario.
- **`std:signals`**: señales del sistema.

## Red

- **`std:http`**: cliente y servidor.
- **`std:net`**: TCP/UDP y utilidades (`urlsearchparams`).
- **`std:ws`**: websockets.

Servidor y cliente en el mismo programa (puerto `0` = aleatorio). La red exige
capability, pero no tienes que declararla: el checker la calcula y
`vn check` te dice qué pedir (`requires net.client, net.server`):

```ts
import { fetch, HttpServer, json, Request } from "std:http"
import { delay } from "std:task"

async function inventario(): Task<void> {
    let almacen = new HttpServer()
    almacen.get("/stock", async (req: Request) =>
        json(#{ tornillos: 120, tuercas: 80 }))
    almacen.listen(0)
    await delay(150)

    let res = await fetch(`http://127.0.0.1:${almacen.port}/stock`)
    print(res.status)  // 200
    almacen.close()
}

await inventario()
```

## Datos

- **`std:encoding`**: `Json`, `Csv`, `Base64`, `Toml`, `msgpack`.

```ts
import { Csv, Base64 } from "std:encoding"

const filas = Csv.parse("nombre,stock\ntornillos,120")
print(filas[0]["nombre"])  // tornillos
print(Base64.decode(Base64.encode("tornillo-120")))  // tornillo-120
```
- **`std:crypto`**: hash, KDF, UUID (`Uuid.v4/v7`, `Uuid.isValid`).
- **`std:time`**: fechas (`DateTime.now`), duraciones (`new Duration(ms)` con
  `.totalMilliseconds`) y parseo estricto.

```ts
import { Uuid } from "std:crypto"
import { Duration } from "std:time"

print(Uuid.isValid(Uuid.v4()))  // true
print(new Duration(5000).seconds)  // 5
```
- **`std:math`**: `sqrt`, `sin`, `cos`, `floor`, `ceil`, `pow`, `random`,
  `Stats` (suma compensada…).

```ts
import { sqrt } from "std:math"

print(sqrt(144.0))  // 12.0
```
- **`std:collections`**: `List`, `Stack`, `Queue`, `PriorityQueue`, `LRUCache`.

```ts
import { Stack } from "std:collections/stack"

const bandeja = new Stack<str>()
bandeja.push("tornillos")
bandeja.push("tuercas")
print(bandeja.pop())  // tuercas (LIFO)
```

- **`std:compress`**: `Compress` (gzip/deflate), `Tar`, `Zip`.

```ts
import { Compress } from "std:compress/gzip"

const datos = Compress.gzip("tornillos:120")
print(Compress.gunzip(datos).length > 0)  // true
```
- **`std:markdown`**: parseo y render (`Markdown.render`, `slugify`,
  `extractHeadings`).
- **`std:compress`**: compresión y binario.
- **`std:sqlite`**: base embebida.
- **`std:db`**: `db.sql`, `db.sqlOne` con tagged templates (parametriza solo).

```ts
import { Database } from "std:sqlite"

const db = new Database(":memory:")
db.exec("CREATE TABLE repuestos (id INTEGER PRIMARY KEY, nombre TEXT, stock INTEGER);")
db.exec("INSERT INTO repuestos VALUES (1, 'tornillo', 120);")

const nombre = "tornillo"
const filas = db.sql`SELECT id, nombre, stock FROM repuestos WHERE nombre = ${nombre};`
print(filas[0]["stock"])  // 120
db.close()
```

`Json.parse<T>` valida la forma: campos desconocidos o mal tipados son error,
no `undefined` silencioso. Al serializar, solo hay finitos: `NaN` e `Infinity`
no tienen forma JSON y `Json.stringify` lanza. El parseo de tiempo es estricto
(un `2023-02-29` no existe y falla en vez de corregirse solo):

```ts
import { Json } from "std:encoding"
import { fromISO, toISOString } from "std:time"

const albaran = Json.parse<#{ id: int, cliente: str }>(
    "{\"id\": 7, \"cliente\": \"Taller Ruiz\"}")
print(albaran.cliente)  // Taller Ruiz
print(toISOString(fromISO("2024-02-29T12:00:00Z")))
// 2024-02-29T12:00:00.000Z
```

## App

- **`std:ui`**: ventanas y widgets (headless por defecto; `VN_UI_REAL=1` para real).
- **`std:gpu`**: cómputo.
- **`std:cli`**: color, tablas y prompts.
- **`std:log`**: niveles y destinos: `trace`, `debug`, `info`, `warn`, `error`, o `getLogger(nombre, nivel)`.

## Herramientas

- **`std:signals`**: reactivo (`signal`, `computed`, `effect`, `batch`).
  `signal(120)` guarda; `computed(() => ...)` deriva; `.peek()` lee sin
  suscribirse (dentro de un `computed`, `.value`); `batch` agrupa avisos:

```ts
import { signal, computed, batch } from "std:signals"

const stock = signal(120)
const doble = computed((): int => stock.value * 2)
print(doble.peek())  // 240
batch(() => { stock.set(100) })
print(doble.peek())  // 200
```

- **`std:test`**: `describe`, `it`, `expect` y aserciones. Solo en `*.test.vn` con `vn test`, nunca en programas.
- **`std:reflect`**: `MetaKey` y reflexión para decoradores.
- **`std:pm`**: paquetes.
- **`std:ffi`**: llamadas nativas.
- **`std:error`**: base de errores.

Mapa de paquetes y diseño en [arquitectura de la std](/arquitectura/stdlib-architecture/).
