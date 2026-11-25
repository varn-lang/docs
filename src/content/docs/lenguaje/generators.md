---
title: "Generadores"
description: "function*, yield, yield* y consumo con for...in."
---

Una función marcada con `*` es un **generador**: cada `next()` avanza hasta el siguiente `yield` y devuelve el valor, o `null` cuando termina.

```ts
function* range_gen(start: int, end: int) {
    let i = start
    while (i < end) {
        yield i
        i = i + 1
    }
}

const gen = range_gen(0, 5)
print(gen.next())  // 0
print(gen.next())  // 1
```

## Consumo

La forma normal es `for...in` (Varn no tiene `for...of`); también vale `while` con asignación:

```ts
let total = 0
for (const v in range_gen(0, 5)) {
    total = total + v
}
print(total)  // 10

const g = range_gen(0, 3)
while (const v = g.next()) {
    print(v)
}
// 0, 1, 2
```

Un generador no puede ceder `null`: `null` marca el final.

## Infinitos

```ts
function* fib() {
    let a = 0
    let b = 1
    while (true) {
        yield a
        const tmp = a + b
        a = b
        b = tmp
    }
}

const f = fib()
let n = 0
for (const v in f) {
    if (n == 7) { print(v) break }  // 13
    n = n + 1
}
```

## `yield*`: delegar

```ts
function* ab() {
    yield 1
    yield 2
}

function* cd() {
    yield* ab()  // equivale a ceder 1, luego 2
    yield 3
}

let s = 0
for (const v in cd()) {
    s = s + v
}
print(s)  // 6
```

## Cierre

Un generador suspendido dentro de `try/finally` ejecuta sus `finally` al cerrarse:

- `gen.close()` lo cierra y corren los `finally` de dentro hacia fuera.
- `for...in` y `for await` lo cierran al salir por `break`, `return` o `throw`.

## Async generators

Combinan `async`/`await` con `yield`. La función devuelve `Task`, el generador cede valores asíncronos:

```ts
async function diez(n: int): Task<int> {
    return n * 10
}

async function* serie(): AsyncGenerator<int> {
    yield await diez(1)  // 10
    yield await diez(2)  // 20
}

let total = 0
for await (const v in serie()) {
    total = total + v
}
print(total)  // 30
```

En un `async function*`, `close()` devuelve una `Task`: `await gen.close()`.
