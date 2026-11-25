---
title: "Ejemplos"
description: "Programas cortos que corren."
---
> Verificado contra tests/*.vn citados. Código manda.

Colección de ejemplos completos extraídos directamente de los archivos de prueba `tests/*.vn` (347 archivos, 345 importados por `tests/main.vn`).

---

## 01 — Aritmética (`tests/arithmetic.test.vn`)

```ts
print(1 + 2 === 3)  // true
print(3 - 5 === -2)  // true
print(42 * 0 === 0)  // true
print(10 / 2 === 5)  // true
print(17 % 5 === 2)  // true
print(-7 % 3 === -1)  // true
print(2 ** 10 === 1024)  // true
print(0.1 + 0.2 > 0.29 && 0.1 + 0.2 < 0.31)  // true
print(-(5) === -5)  // true
print((12 & 10) === 8)  // true
print((12 | 3) === 15)  // true
print((12 ^ 10) === 6)  // true
print(~0 === -1)  // true
print(1 << 4 === 16)  // true
print(64 >> 2 === 16)  // true
```

---

## 02 — Booleanos (`tests/boolean.test.vn`)

```ts
print((false && (1/0 === 0)) === false)  // true
print(true  || (1/0 === 0) === true)  // true
print(!!true === true)  // true
print("abc" === "abc")  // true
print("abc" !== "def")  // true
print(null === null)  // true
```

---

## 03 — Cadenas de Texto (`tests/strings.test.vn`)

```ts
const s = "  Hello, World!  "
print(s.trim() === "Hello, World!")  // true
print("hello".toUpperCase() === "HELLO")  // true
print("typescript".includes("script"))  // true
print("hello world".startsWith("hello"))  // true
print("abcabc".indexOf("c") === 2)  // true
print("hello world".slice(6, 11) === "world")  // true
print("foo bar foo".replace("foo", "baz") === "baz bar foo")  // true
print("foo bar foo".replaceAll("foo", "baz") === "baz bar baz")  // true
print("a,b,c".split(",").length === 3)  // true
print("ab".repeat(3) === "ababab")  // true
print("5".padStart(3, "0") === "005")  // true
print("hello".length === 5)  // true
print("A".charCode() === 65)  // true
print("".isEmpty())  // true
print("hello".capitalize() === "Hello")  // true
print("a\nb\nc".lines().length === 3)  // true
print(str.from(42) === "42")  // true
print(str.EMPTY === "")  // true
print(str.fromCharCode(72, 105) === "Hi")  // true
print(str.join(["a", "b", "c"], "-") === "a-b-c")  // true
```

---

## 04 — Template Literals (`tests/templates.test.vn`)

```ts
const tval = 42
print(`answer = ${tval}` === "answer = 42")  // true
print(`${tval * 2}` === "84")  // true
print(`prefix_${"mid"}_suffix` === "prefix_mid_suffix")  // true
print(`a${1 + 1}b` + "c" === "a2bc")  // true
```

---

## 05 — Arrays (`tests/arrays.test.vn`)

```ts
const nums = [3, 1, 4, 1, 5, 9, 2, 6]
print(nums.length === 8)  // true
print(nums.indexOf(5) === 4)  // true
print(nums.includes(9))  // true

const doubled = nums.map((n) => n * 2)
print(doubled[0] === 6)  // true

const evens = nums.filter((n) => n % 2 === 0)
print(evens.length === 3)  // true

const sum = nums.reduce((acc, n) => acc + n, 0)
print(sum === 31)  // true

const found = nums.find((n) => n > 5)
print(found === 9)  // true

const mut = [1, 2, 3]
mut.push(4)
print(mut[3] === 4)  // true
const popped = mut.pop()
print(popped === 4)  // true

const spread = [...[1, 2], ...[3, 4]]
print(spread[2] === 3)  // true

// Semantic identity: Array<T> ↔ T[]
let explicitGeneric: Array<int> = [10, 20, 30]
let explicitBracket: int[] = explicitGeneric
print(explicitBracket[1] === 20)  // true
```

---

## 06 — Destructuring (`tests/destructuring.test.vn`)

```ts
const obj1 = { a: 1, b: 2, c: 3 }
const { a, b } = obj1
print(a === 1 && b === 2)  // true

const { a: renamed } = obj1
print(renamed === 1)  // true

const { name = "default", age = 0 } = { name: "Alice" }
print(name === "Alice")  // true
print(age === 0)  // true

const [f1, f2, f3] = [10, 20, 30]
const [head, ...tail] = [1, 2, 3, 4]
print(head === 1)  // true
print(tail.length === 3)  // true

const base = { x: 1, y: 2 }
const ext  = { ...base, z: 3 }
print(ext.z === 3)  // true
```

---

## 07 — Closures (`tests/closures.test.vn`)

```ts
function makeAdder(n: int): (a: int) => int {
    return (x: int) => x + n
}
const add5 = makeAdder(5)
print(add5(3) === 8)  // true
print(add5(0) !== makeAdder(10)(0))  // true

function makeCounter(): () => int {
    let c = 0
    return () => { c = c + 1; return c }
}
const cnt1 = makeCounter()
print(cnt1() === 1)  // true
print(cnt1() === 2)  // true

function compose<A, B, C>(f: (a:B) => C, g: (b:A) => B): (c:A) => C {
    return (x: A) => f(g(x))
}
const double = (n: int) => n * 2
const inc    = (n: int) => n + 1
const doubleInc = compose(double, inc)
print(doubleInc(4) === 10)  // true
```

---

## 08 — Null Safety (`tests/null-safety.test.vn`)

```ts
interface Profile { name: str; address?: Address }

const p1: Profile? = { name: "Alice", address: { city: "NY" } }
const p3: Profile? = null

print(p1?.address?.city === "NY")  // true
print(p3?.name === null)  // true
const maybe: int? = 42
print((maybe ?? 0) === 42)  // true
print((null ?? 99) === 99)  // true
print((p3?.name ?? "anon") === "anon")  // true
print((null ?? null ?? 7) === 7)  // true
```

---

## 09 — Control de Flujo (`tests/control-flow.test.vn`)

```ts
function classify(n: int): str {
    return n < 0 ? "neg" : n === 0 ? "zero" : "pos"
}

// for con break
function firstAbove(arr: int[], threshold: int): int {
    let i = 0; let result = -1
    while (i < arr.length) {
        if (arr[i] > threshold) { result = arr[i]; break }
        i = i + 1
    }
    return result
}

// for con continue
function sumOdds(max: int): int {
    let total = 0
    for (let i = 0; i <= max; i = i + 1) {
        if (i % 2 === 0) continue
        total = total + i
    }
    return total
}
print(sumOdds(10) === 25)  // true

// for-in
let forOfSum = 0
for (const n in [10, 20, 30]) { forOfSum = forOfSum + n }
print(forOfSum === 60)  // true

// for-in
const obj2 = { x: 1, y: 2, z: 3 }
let keyCount = 0
for (const k in obj2) { keyCount = keyCount + 1 }
print(keyCount === 3)  // true
```

---

## 10 — Match (`tests/match.test.vn`)

```ts
function describeNum(n: int): str {
    return match (n) {
        0 => "zero",
        1 => "one",
        2 | 3 => "two or three",
        _ => "other"
    }
}
print(describeNum(2) === "two or three")  // true
print(describeNum(99) === "other")  // true
```

---

## 11 — Manejo de Errores (`tests/errors.test.vn`)

```ts
// try/catch
try {
    throw new TypeError("bad type")
} catch (e) {
    print(e.name === "TypeError")  // true
}

// Error personalizado
class ValidationError extends Error {
    field: str
    constructor(field: str, msg: str) {
        super(msg)
        this.name = "ValidationError"
        this.field = field
    }
}

// finally
function withFinally(): int {
    try { return 42 } finally { finallyRan = true }
}
print(withFinally() === 42)  // true
print(finallyRan)  // true
```

---

## 16 — Enums (`tests/enums.test.vn`)

```ts
enum Direction { North, South, East, West }
enum HttpMethod { GET = 0, POST = 1, PUT = 2, DELETE = 3 }

print(Direction.North === Direction.North)  // true
print(Direction.North !== Direction.South)  // true
print(HttpMethod.POST.rawValue === 1)  // true
print(Direction.East.rawValue === 2)  // true

function describeDir(d: Direction): str {
    return match (d) {
        Direction.North => "going north",
        Direction.South => "going south",
        Direction.East  => "going east",
        Direction.West  => "going west"
    }
}
```

---

## 19 — Pipeline (`tests/pipeline.test.vn`)

```ts
print(5 |> double2 === 10)  // true
print(7 |> addN(_, 3) === 10)  // true
print(4 |> addN(_, _) === 8)  // true
print(-5 |> clamp2(0, 10, _) === 0)  // true
const piped = (3 |> double2) |> double2
print(piped === 12)  // true
```

---

## 20 — Generadores (`tests/generators.test.vn`)

```ts
function* range_gen(start: int, end: int) {
    let i = start
    while (i < end) { yield i; i = i + 1 }
}
const gen = range_gen(0, 5)
print(gen.next().value === 0)  // true
print(!gen.next().done)  // true

function* fib_gen() {
    let a = 0; let b = 1
    while (true) {
        yield a
        const tmp = a + b; a = b; b = tmp
    }
}
const fibs: int[] = []
const fib2 = fib_gen()
for (let i = 0; i < 8; i = i + 1) { fibs.push(fib2.next().value) }
print(fibs[7] === 13)  // true
```

---

## 21 — Async/Await (`tests/async.test.vn`)

```ts
import { sleep, TaskGroup, spawn, parallel } from "std:task"

async function asyncAdd(a: int, b: int): int { return a + b }

async function runAsync(): void {
    print(await asyncAdd(5, 6) === 11)  // true

    const all = await parallel([asyncSquare(2), asyncSquare(3), asyncSquare(4)])
    print(all[0] === 4)  // true

    using group = new TaskGroup<int>()
    const g1 = group.spawn(asyncAdd(7, 8))
    const joined = await group.join()
    print(joined[0] === 15)  // true
}
await runAsync()
```

---

## 25 — Extension Methods (`tests/extensions.test.vn`)

```ts
extension StringUtils on str {
    shout(): str { return this + "!" }
    times(n: int): str {
        let result = ""; let i = 0
        while (i < n) { result = result + this; i = i + 1 }
        return result
    }
}
extension IntUtils on int {
    isEven(): bool { return this % 2 === 0 }
    clamp(lo: int, hi: int): int {
        if (this < lo) return lo
        if (this > hi) return hi
        return this
    }
}

print("hello".shout() === "hello!")  // true
print("ab".times(3) === "ababab")  // true
print((4).isEven() === true)  // true
print((2).clamp(5, 10) === 5)  // true
```

---

## 41 — Enums Avanzados (`tests/advanced-enums.test.vn`)

```ts
// Payload variant
enum Token {
    Identifier(name: str),
    Number(value: float),
    Plus, Minus
}
const t1 = Token.Number(123)
print(t1.value === 123)  // true

// Shared fields + constructor
enum HttpStatus {
    Ok(200, "OK"),
    NotFound(404, "Not Found");
    code: int; message: str
    constructor(code: int, message: str) { this.code = code; this.message = message }
}
print(HttpStatus.Ok.code === 200)  // true

// Enum with methods
enum Shape {
    Circle(radius: float),
    Rectangle(width: float, height: float);
    area(): float {
        return match (this) {
            Circle(radius)           => 3.14159 * radius * radius,
            Rectangle(width, height) => width * height
        }
    }
}
print(Shape.Circle(10.0).area() === 314.159)  // true

// Generic enum
enum Result<T, E> { Ok(value: T), Err(error: E) }
const resOk = Result.Ok<int, str>(42)
const valOk = match (resOk) { Ok(val) => val, Err(err) => 0 }
print(valOk === 42)  // true
```

---

## 47 — Isolates (`tests/isolates-multithread.test.vn`)

```ts
import { spawnIsolate, channel, Sender, Receiver } from "std:task"

export async function workerMain(rx: Receiver<ValueMsg>, tx: Sender<int>) {
    const data = await rx.receive()
    await tx.send(data.value * 2)
}

const in1 = channel<ValueMsg>(1)
const out1 = channel<int>(1)
const h1 = await spawnIsolate(workerMain, [in1.rx, out1.tx])
await in1.tx.send({ value: 10 })
print(await out1.rx.receive() === 20)  // true
await h1.join()
```

---

## 69 — Tuples y Structs (`tests/tuples-structs.test.vn`)

```ts
let t1 = (1, "hello", true)
print(t1[0] == 1)  // true
print(t1.length == 3)  // true
let t2 = (1, "hello", true)
print(t1 == t2)  // true

struct Release { name: str; version: int }
let r1 = new Release("Varn", 1)
print(r1.name == "Varn")  // true
let r2 = new Release("Varn", 1)
print(r1 == r2)  // true

struct Marker { point: (int, int); active: bool }
let nested1 = new Marker((10, 20), true)
let nested2 = new Marker((10, 20), true)
print(nested1 == nested2)  // true
```

---

## 86 — Tagged Templates (`tests/tagged-templates.test.vn`)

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

// Safe SQL with tagged templates
let rows = db.sql`SELECT * FROM users WHERE role = ${targetRole} AND active = ${isActive}`
```

---

## 87 — Primary Constructors y `??=` (`tests/primary-constructors-nullish-assign.test.vn`)

```ts
// C# style primary constructor
class User(public id: int, public name: str, private role: str = "guest") {
    greet(): str { return `User #${this.id}: ${this.name} [${this.role}]` }
}
let u1 = new User(1, "Alice", "admin")
print(u1.greet())  // "User #1: Alice [admin]"

// TypeScript style parameter properties
class Hero {
    constructor(public id: int, public name: str, private power: float = 95.5) {}
}

// ??= operator
let a: int? = null
a ??= 42
print(a)  // 42
a ??= 999    // no cambia
print(a)  // 42
```

---

## 88 — Range Indexing (`tests/range-indexing.test.vn`)

```ts
let text = "Hello, World!"
let greeting = text[0..5]
print(greeting)  // "Hello"

let numbers = [10, 20, 30, 40, 50, 60]
let slice = numbers[1..4]    // [20, 30, 40]
print(slice.length)  // 3
print(slice[0])  // 20

let slice2 = numbers[1..=3]   // inclusivo
print(slice2.length)  // 3

let fruits = ["apple", "banana", "cherry", "date"]
let start = 1; let end = 4
let picked = fruits[start..end]
print(picked[0])  // "banana"
```

---

## 89 — Raw Strings y `with` (`tests/raw-strings-and-with-expressions.test.vn`)

```ts
// Raw String Literals
let jsonStr = """{
  "name": "Varn",
  "path": "C:\Program Files\Varn"
}""";
print(jsonStr.includes("\"name\": \"Varn\""))  // true

let text = """Hello "world" and 'quotes' without escapes!""";
print(text)  // "Hello \"world\" and 'quotes' without escapes!"

// with expressions
class User(public id: int, public name: str, public role: str = "guest") {}

let u1 = new User(10, "Alice", "admin")
let u2 = u1 with { name: "Bob", role: "editor" }
print(u2.id)  // 10
print(u2.name)  // "Bob"
print(u1.name)  // "Alice"

// with en objetos planos
let baseConfig = { host: "localhost", port: 3000, debug: true }
let prodConfig = baseConfig with { port: 8080, debug: false }
print(prodConfig.host)  // "localhost"
print(prodConfig.port)  // 8080
print(baseConfig.port)  // 3000
```

