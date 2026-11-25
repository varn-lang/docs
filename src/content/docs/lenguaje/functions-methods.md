---
title: "Funciones y métodos"
description: "Funciones, métodos, closures y genéricos."
---

---

## 1. Declaración de Funciones

### Forma estándar

```ts
function add(a: int, b: int): int {
    return a + b
}

function greet(name: str): void {
    print("Hello, " + name)
}
```

### Inferencia de retorno

Cuando el tipo de retorno se puede inferir, la anotación es opcional:

```ts
function double(n: int) { return n * 2 }   // retorno inferido: int
```

---

## 2. Parámetros Nombrados (Named Arguments)

Los parámetros pueden pasarse por nombre en cualquier orden:

```ts
function describe(name: str, age: int, city: str | null = null): str {
    if (city == null) { city = "Unknown" }
    return name + " is " + age.toString() + " years old and lives in " + city
}

// Básico en orden
print(describe(name: "Alice", age: 30, city: "London") == "Alice is 30 years old and lives in London")  // true

// Fuera de orden
print(describe(age: 25, name: "Bob") == "Bob is 25 years old and lives in Unknown")  // true

// Mezcla de posicional y nombrado
print(describe("Charlie", age: 40) == "Charlie is 40 years old and lives in Unknown")  // true
```

---

## 3. Parámetros con Valor por Defecto

```ts
function describe(name: str, age: int, city: str | null = null): str { /* … */ }

function greet(greeting: str, formal: bool | null = null): str {
    if (formal == true) return greeting + ", " + this.name
    return greeting + " " + this.name
}

```

---

## 4. Funciones Genéricas

```ts
function identity<T>(v: T): T { return v }
print(identity<int>(42) === 42)  // true
print(identity<str>("hi") === "hi")  // true

function swap<A, B>(a: A, b: B): B { return b }
print(swap<int, str>(1, "x") === "x")  // true

function applyFunc<T, U>(f: (T) => U, val: T): U {
    return f(val)
}
print(applyFunc((x: int) => x.toString(), 123) === "123")  // true
```

Funciones genéricas con named args:

```ts
function identity<T>(value: T, label: str): T { return value }
print(identity<int>(value: 42, label: "Answer") == 42)  // true

```

---

## 5. Funciones de Orden Superior (HOF)

```ts
function pipe<A, B, C>(f: (A) => B, g: (B) => C): (A) => C {
    return (x: A) => g(f(x))
}

function flip<A, B, C>(f: (A, B) => C): (B, A) => C {
    return (b: B, a: A) => f(a, b)
}

const toStr = (n: int) => `${n}`
const addBang = (s: str) => s + "!"
const numToExclaim = pipe(toStr, addBang)
print(numToExclaim(42) === "42!")  // true

const sub = (a: int, b: int) => a - b
const flippedSub = flip(sub)
print(flippedSub(3, 10) === 7)  // true
```

---

## 6. Closures

```ts
function makeAdder(n: int): (a: int) => int {
    return (x: int) => x + n       // captura 'n' del ámbito exterior
}
const add5 = makeAdder(5)
const add10 = makeAdder(10)
print(add5(3) === 8)  // true
print(add10(3) === 13)  // true
print(add5(0) !== add10(0))  // true

// Contador con estado mutable
function makeCounter(): () => int {
    let c = 0
    return () => {
        c = c + 1
        return c
    }
}
const cnt = makeCounter()
print(cnt() === 1)  // true
print(cnt() === 2)  // true
```

---

## 7. Funciones Recursivas

```ts
function fib(n: int): int {
    if (n <= 1) return n
    return fib(n - 1) + fib(n - 2)
}
print(fib(10) === 55)  // true

function power(base: int, exp: int): int {
    if (exp === 0) return 1
    return base * power(base, exp - 1)
}
print(power(2, 10) === 1024)  // true
```

### Recursión mutua

```ts
function isEven2(n: int): bool {
    if (n === 0) return true
    return isOdd2(n - 1)
}
function isOdd2(n: int): bool {
    if (n === 0) return false
    return isEven2(n - 1)
}
print(isEven2(4))  // true
print(isOdd2(7))  // true
```

---

## 8. Funciones Asíncronas (`async`)

```ts
import { sleep, spawn, parallel } from "std:task"

async function asyncAdd(a: int, b: int): int {
    return a + b
}

async function asyncChain(): str {
    const x = await asyncAdd(3, 4)
    const y = await asyncAdd(x, 10)
    return `result=${y}`
}
```

Ver [concurrencia async](/lenguaje/async-concurrency/) para cobertura completa.

---

## 9. Generadores (`function*`)

```ts
function* range_gen(start: int, end: int) {
    let i = start
    while (i < end) {
        yield i
        i = i + 1
    }
}

const gen = range_gen(0, 5)
const g0 = gen.next()
print(g0.value === 0)  // true
print(!g0.done)  // true
```

Ver [generadores](/lenguaje/generators/) para cobertura completa.

---

## 10. Tagged Template Functions

Funciones que reciben strings e interpolaciones de un template literal:

```ts
function customTag(strings: str[], ...values: dynamic[]): str {
    let res = ""
    for (let i = 0; i < strings.length; i = i + 1) {
        res = res + strings[i]
        if (i < values.length) { res = res + "[" + values[i] + "]" }
    }
    return res
}

let name = "Varn"
let version = 1
let output = customTag`Language: ${name}, Version: ${version}!`
print(output)  // "Language: [Varn], Version: [1]!"
```

---

## 11. Memoización con Genéricos

```ts
function memoize<T>(f: (a:int) => T): (int) => T {
    const cache: T[] = []
    const seen: bool[] = []
    return (n: int) => {
        if (n < seen.length && seen[n]) return cache[n]
        const result = f(n)
        while (cache.length <= n) { cache.push(result); seen.push(false) }
        cache[n] = result
        seen[n] = true
        return result
    }
}

let callCount = 0
const cached = memoize((n) => { callCount = callCount + 1; return n })
cached(5); cached(5); cached(5)
print(callCount === 1)  // true
```

---

## 12. Acumuladores Genéricos

```ts
function makeAccumulator<T>(init: T, combine: (T, T) => T): (v: T) => T {
    let state = init
    return (v: T) => {
        state = combine(state, v)
        return state
    }
}

const sumAcc = makeAccumulator<int>(0, (a, b) => a + b)
sumAcc(5); sumAcc(3)
const total = sumAcc(2)
print(total === 10)  // true

const strAcc = makeAccumulator<str>("", (a, b) => a + b)
strAcc("foo"); strAcc("bar")
const built = strAcc("!")
print(built === "foobar!")  // true
```

---

## 13. Firmas de Tipos de Función

```ts
// Función que recibe una función
function compose<A, B, C>(f: (a:B) => C, g: (b:A) => B): (c:A) => C

// Lambda con tipo anotado explícito
const add5: (a: int) => int = makeAdder(5)

// Rest parameters
function rolesDeco(...r: str[]) { /* r es str[] */ }
```

