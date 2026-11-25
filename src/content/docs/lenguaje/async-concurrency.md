---
title: "Concurrencia async"
description: "Tareas, async/await, canales e isolates."
---

## 1. `async` / `await`

Una función `async` devuelve una `Task<T>`; `await` espera su resultado:

```ts
import { sleep } from "std:task"

async function asyncAdd(a: int, b: int): Task<int> {
    return a + b
}

async function asyncChain(): Task<str> {
    const x = await asyncAdd(3, 4)
    const y = await asyncAdd(x, 10)
    return `result=${y}`
}

await asyncChain()  // top-level await en módulo
```

Los errores se capturan igual que en síncrono:

```ts
async function asyncError(): Task<str> {
    try {
        throw new Error("async fail")
    } catch (e) {
        return "caught:" + e.message
    }
}

print(await asyncError())  // caught:async fail
```

## 2. `spawn`: tareas concurrentes

```ts
import { spawn } from "std:task"

const h = spawn(asyncAdd(1, 2))
print(await h)  // 3
```

## 3. `parallel`: ejecución en paralelo

```ts
import { parallel } from "std:task"

const all = await parallel([
    asyncAdd(2, 2),
    asyncAdd(3, 3),
    asyncAdd(4, 4),
])
print(all)  // [4, 6, 8]
```

Ejecuta todas las tareas en paralelo y devuelve los resultados en el mismo orden. El primer rechazo gana.

### Combinadores

```ts
import { Task } from "std:task"

const winner = await Task.race([rapida, lenta])
const todos = await Task.all([t1, t2])
const estados = await Task.allSettled([ok, fallo])
```

## 4. `TaskGroup`: grupos de tareas

```ts
using group = new TaskGroup<int>()
const g1 = group.spawn(asyncAdd(7, 8))
const g2 = group.spawn(asyncAdd(9, 10))
const joined = await group.join()
print(joined)  // [15, 19]
```

`cancel()` marca el grupo y descarta los joins en vuelo; `join()` posterior lanza error. Los hijos ya completados no se ven afectados.

```ts
using g = new TaskGroup<int>()
const c = g.spawn(asyncAdd(10, 20))
g.cancel()
try {
    await c
} catch (e) {
    print("cancelado")  // cancelado
}
```

## 5. Isolates: hilos con heap propio

Un **isolate** corre con su propio heap y GC. Se comunica con el padre solo por **canales tipados**. El worker debe ser una función top-level exportada:

```ts
import { spawnIsolate, channel, Sender, Receiver } from "std:task"

export async function worker(rx: Receiver<int>, tx: Sender<int>): Task<void> {
    const n = await rx.receive()
    await tx.send(n * 2)
}

const entrada = channel<int>(1)
const salida = channel<int>(1)
const h = await spawnIsolate(worker, [entrada.rx, salida.tx])
await entrada.tx.send(21)
print(await salida.rx.receive())  // 42
await h.join()
```

Solo funciones top-level exportadas valen como worker; una lambda o una función no exportada es error. El hijo carga el módulo del worker y ejecuta su top-level; `import.meta.main` es `true` solo en el módulo de entrada del proceso.

## 6. Canales tipados

```ts
import { channel, ChannelClosed } from "std:task"

const ch = channel<int>(2)
await ch.tx.send(1)
await ch.tx.send(2)
print(await ch.rx.receive())  // 1
print(await ch.rx.receive())  // 2
```

Cerrar y detectar el cierre:

```ts
const ch = channel<str>(1)
ch.tx.close()
try {
    await ch.rx.receive()
} catch (e) {
    print(e is ChannelClosed)  // true
}
```

Recorrer con `for await` y auto-cierre con `using`:

```ts
const ch = channel<int>(4)
await ch.tx.send(10)
await ch.tx.send(20)
ch.tx.close()

let sum = 0
for await (const v in ch.rx) {
    sum = sum + v
}
print(sum)  // 30
```

## 7. Diálogos con enums

Para ciclos de vida bien definidos, usa un enum como protocolo:

```ts
enum Msg { Val(int), Exit }

export async function dialogo(rx: Receiver<Msg>, tx: Sender<int>): Task<void> {
    for await (const msg in rx) {
        match (msg) {
            Val(n) => await tx.send(n + 1),
            Msg.Exit => break,
        }
    }
    tx.close()
}
```

## 8. `sleep` y top-level `await`

```ts
await sleep(1)  // pausa de ~1ms
```

Varn soporta `await` a nivel de módulo: el toplevel puede esperar tareas directamente.
