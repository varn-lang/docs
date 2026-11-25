---
title: "Clases y objetos"
description: "Clases, interfaces, herencia y extensiones."
---

---

## 1. Declaración de Clases

### Forma estándar

```ts
class Animal {
    name: str
    constructor(n: str) { this.name = n }
    speak() { return "..." }
    toString() { return `Animal(${this.name})` }
}
```

### Clases con visibilidad de campos

```ts
class Temperature {
    private _celsius: float
    constructor(c: float) { this._celsius = c }
    get celsius() { return this._celsius }
    set celsius(v: float) { this._celsius = v }
    get fahrenheit() { return this._celsius * 1.8 + 32.0 }
}

const t = new Temperature(100.0)
print(t.celsius === 100.0)  // true
print(t.fahrenheit === 212.0)  // true
t.celsius = 0.0
print(t.celsius === 0.0)  // true
```

---

## 2. Constructores Primarios (Primary Constructors)

### Estilo C#/Kotlin: parámetros en la declaración de clase

```ts
class User(public id: int, public name: str, private role: str = "guest") {
    greet(): str {
        return `User #${this.id}: ${this.name} [${this.role}]`
    }
    getRole(): str { return this.role }
}

let u1 = new User(1, "Alice", "admin")
print(u1.id === 1)  // true
print(u1.name === "Alice")  // true
print(u1.greet() === "User #1: Alice [admin]")  // true

let u2 = new User(2, "Bob")   // usa el default "guest"
print(u2.getRole() === "guest")  // true
```

```ts
class Point(public x: int, public y: int) {
    sum(): int { return this.x + this.y }
}
let pt = new Point(10, 25)
print(pt.sum() === 35)  // true
```

### Estilo TypeScript: parámetros con modificadores en el constructor

```ts
class Hero {
    constructor(public id: int, public name: str, private power: float = 95.5) {}
    getPower(): float { return this.power }
}

let h = new Hero(101, "Superman")
print(h.id === 101)  // true
print(h.getPower() === 95.5)  // true
```

---

## 3. Herencia

```ts
class Dog extends Animal {
    constructor(n: str) { super(n) }
    override speak() { return "Woof" }
}
class PoliceDog extends Dog {
    badge: int
    constructor(n: str, badge: int) {
        super(n)
        this.badge = badge
    }
    override speak() { return super.speak() + "!" }
}

const pd = new PoliceDog("K9", 42)
print(pd.speak() === "Woof!")  // true
print(pd instanceof PoliceDog)  // true
print(pd instanceof Dog)  // true
print(pd instanceof Animal)  // true
```

---

## 4. Clases Abstractas

```ts
abstract class Shape {
    abstract area(): float
    describe(): str { return `shape with area ${this.area()}` }
}
class Circle extends Shape {
    r: float
    constructor(r: float) { super(); this.r = r }
    override area(): float { return 3.14159 * this.r * this.r }
}
class Rect extends Shape {
    w: float
    h: float
    constructor(w: float, h: float) { super(); this.w = w; this.h = h }
    override area(): float { return this.w * this.h }
}

const circ = new Circle(1.0)
print(circ.area() > 3.14 && circ.area() < 3.15)  // true
print(circ.describe().startsWith("shape with area"))  // true
```

---

## 5. Métodos y Campos Estáticos

```ts
class IdGen {
    private static _next: int = 1
    static next(): int {
        const id = IdGen._next
        IdGen._next = IdGen._next + 1
        return id
    }
    static reset(): void { IdGen._next = 1 }
}

print(IdGen.next() === 1)  // true
print(IdGen.next() === 2)  // true
IdGen.reset()
print(IdGen.next() === 1)  // true
```

---

## 6. Clases Genéricas

```ts
class Box<T> {
    value: T
    constructor(v: T) { this.value = v }
    get(): T { return this.value }
    map<U>(f: (T) => U): Box<U> { return new Box<U>(f(this.value)) }
}

class Node<T> {
    value: T
    next: Node<T> | null
    constructor(v: T) { this.value = v; this.next = null }
}
```

---

## 7. Extension Methods

Las extensiones añaden métodos a un tipo existente sin modificar su definición original.

```ts
extension StringUtils on str {
    shout(): str { return this + "!" }
    times(n: int): str {
        let result = ""
        let i = 0
        while (i < n) { result = result + this; i = i + 1 }
        return result
    }
    wordCount(): int { /* ... */ }
}

print("hello".shout() === "hello!")  // true
print("ab".times(3) === "ababab")  // true
```

Extensiones con `get`/`set` (NO-VERIFICADO: sin cita en `tests/*.vn`):

```ts
extension SlotAccessor on Slot {
    get label(): str { return "Slot(" + this.value + ")" }
    set label(s: str) { this.value = s.length }
}
print(slot.label === "Slot(5)")  // true
```

Extensiones sobre primitivos:

```ts
extension IntUtils on int {
    isEven(): bool { return this % 2 === 0 }
    clamp(lo: int, hi: int): int {
        if (this < lo) return lo
        if (this > hi) return hi
        return this
    }
}
print((4).isEven() === true)  // true
print((2).clamp(5, 10) === 5)  // true
```

Extensiones sobre clases propias:

```ts
extension PointOps on Point {
    distanceTo(other: Point): float {
        let dx: float = this.x - other.x
        let dy: float = this.y - other.y
        return (dx * dx + dy * dy) ** 0.5
    }
    isOrigin(): bool { return this.x === 0 && this.y === 0 }
    negate(): Point { return new Point(-this.x, -this.y) }
}

const p1 = new Point(3, 4)
const p2 = new Point(0, 0)
print(p1.distanceTo(p2) > 4.9 && p1.distanceTo(p2) < 5.1)  // true
print(p1.negate().x === -3)  // true
```

---

## 8. Decoradores

Los decoradores son funciones aplicadas a clases o métodos en tiempo de declaración.

### Decoradores de clase

```ts
import { ClassRef, FunctionRef } from "std:reflect"
// los bloques siguientes de esta sección reutilizan este import

let deco_log: str[] = []
function trackClass(cls: ClassRef): void {
    deco_log.push(cls.name)
}

@trackClass
class DecoratedA {}
print(deco_log.length === 1)  // true
print(deco_log[0] === "DecoratedA")  // true
```

### Decoradores con argumentos

```ts
function markDeco(label: str) {
    return (cls: ClassRef) => {
        deco_log.push(label + ":" + cls.name)
    }
}

@markDeco("outer")
@markDeco("inner")     // los decoradores se aplican de dentro hacia fuera
class DecoratedB {}
print(deco_log[1] === "inner:DecoratedB")  // true
print(deco_log[2] === "outer:DecoratedB")  // true
```

### Metadatos con `MetaKey`

```ts
const RouteKey = MetaKey.create<str>()
function routeDeco(path: str) {
    return (cls: ClassRef) => { RouteKey.set(cls, path) }
}

@routeDeco("/api/items")
class ItemController {}

print(RouteKey.get(ItemController) === "/api/items")  // true
```

### Decoradores de métodos

Los contextos (`MethodContext`, `GetterContext`, `SetterContext`,
`ConstructorContext`, `PropertyContext`) son globales: no se importan.

```ts
function logMethod(fn: FunctionRef, ctx: MethodContext): FunctionRef {
    const name = ctx.name
    return (...args: int[]) => {
        method_log.push(name + ":static=" + ctx.isStatic)
        return fn(...args)
    }
}

class DecoratedCalc {
    @logMethod
    mul(a: int, b: int): int { return a * b }
}
print((new DecoratedCalc()).mul(3, 5) === 15)  // true
```

### Decoradores de accessors y propiedades

```ts
function watchGet(fn: FunctionRef, ctx: GetterContext): FunctionRef {
    return (...args: dynamic[]) => {
        getter_log.push(ctx.name + ":" + ctx.kind)
        return fn(...args)
    }
}

function watchSet(fn: FunctionRef, ctx: SetterContext): FunctionRef {
    return fn
}

function tagProp(target: dynamic, ctx: PropertyContext): void {
    prop_log.push(ctx.name + ":" + ctx.kind + ":static=" + ctx.isStatic)
}

class Watched {
    @watchGet
    get v(): int { return 1 }

    @watchSet
    set v(x: int) {}

    @tagProp
    label: str = "a"
}
```

---

## 9. `with` Expressions (Mutación no-destructiva)

Clona un objeto o instancia de clase sobreescribiendo solo los campos especificados; el original permanece inmutable.

### En instancias de clase

```ts
class User(public id: int, public name: str, public role: str = "guest") {}

let u1 = new User(10, "Alice", "admin")
let u2 = u1 with { name: "Bob", role: "editor" }

print(u2.id === 10)  // true
print(u2.name === "Bob")  // true
print(u2.role === "editor")  // true
print(u1.name === "Alice")  // true
```

### En objetos planos

```ts
let baseConfig = { host: "localhost", port: 3000, debug: true }
let prodConfig = baseConfig with { port: 8080, debug: false }

print(prodConfig.host === "localhost")  // true
print(prodConfig.port === 8080)  // true
print(baseConfig.port === 3000)  // true
```

### Cadenas de `with`

```ts
class ServerNode(public host: str, public port: int, public isMaster: bool = false) {}

let node1 = new ServerNode("10.0.0.1", 5000, false)
let node2 = node1 with { port: 5001 }
let node3 = node2 with { isMaster: true }

print(node3.host === "10.0.0.1")  // true
print(node3.port === 5001)  // true
print(node3.isMaster === true)  // true
```

---

## 10. Errores y Excepciones Personalizadas

```ts
class ValidationError extends Error {
    field: str
    constructor(field: str, msg: str) {
        super(msg)
        this.name = "ValidationError"
        this.field = field
    }
}

try {
    throw new ValidationError("email", "invalid format")
} catch (e) {
    if (e instanceof ValidationError) {
        print(e.name === "ValidationError")  // true
        print(e.message === "invalid format")  // true
        print(e.field === "email")  // true
        print(e instanceof Error)  // true
    }
}
```

---

## 11. Patrón Builder (Método Chaining)

```ts
class Builder {
    private parts: str[]
    constructor() { this.parts = [] }
    add(s: str): Builder {
        this.parts.push(s)
        return this
    }
    build(): str { return this.parts.join(" ") }
}

const result = new Builder().add("hello").add("from").add("builder").build()
print(result === "hello from builder")  // true
```

## Structs

`struct` es un tipo valor nominal: una clase restringida cuyos campos, en orden, son su constructor.

```ts

struct Point {
    x: int;
    y: int;
    manhattan(): int { return this.x + this.y; }
}

const p = new Point(1, 2);
const q = p with { y: 9 };
p == new Point(1, 2);
```

- Se construye con `new`; los campos admiten valor por defecto y argumentos con nombre.
- Los campos son inmutables. No hay `extends`, constructor, destructor ni setters.
- Admite métodos, getters, miembros estáticos, genéricos e `implements`.
- `==` compara campo a campo si todos los campos son tipos valor; con un campo de clase o array es error `VN3010`.
- `with { campo: valor }` crea otra instancia y valida existencia (`VN3004`) y tipo (`VN3001`) de cada campo.
- Dos structs iguales son la misma clave en `Map` y `Set`.
- Las clases ya no se llaman sin `new` (`VN3003`).

