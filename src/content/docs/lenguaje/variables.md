---
title: "Variables"
description: "Declarar valores con let y const, inferencia de tipos, ámbito y reasignación en Varn."
---

`let` declara una variable que puede cambiar; `const`, una que no. El tipo se
infiere del valor inicial, y puedes anotarlo cuando quieras ser explícito.

## `let` y `const`

```ts
let contador = 0        // int, por inferencia
contador = contador + 1
contador += 1           // atajo: +=, -=, *=, /=, %=

const nombre = "Ada"   // str, no se puede reasignar
const limite: int = 100 // anotación explícita
```

Reasignar un `const` es error de compilación (`VN3005: cannot reassign to constant`). Usa `const` por defecto y `let` solo para lo que cambia: el
lector sabe de un vistazo qué es estable.

## Inferencia

El tipo se deduce del valor inicial. `let x = 1` es `int`, no `dynamic`:

```ts
let entero = 42        // int
let texto = "hola"     // str
let lista = [1, 2, 3]  // int[]

print(entero is int)   // true
```

Si el valor inicial es `null`, anota: `let nombre: str? = null`. Sin
anotación el compilador no puede adivinar de qué puede dejar de ser nulo.

## Ámbito

Las variables viven en el bloque donde se declaran (`{...}`, funciones,
bucles). No hay hoisting: usar antes de declarar es error.

```ts
function ejemplo(): int {
    let total = 0
    for (let i = 0; i < 3; i = i + 1) {
        total = total + i
    }
    return total  // 3
}
```

Cada iteración del `for` tiene su propia variable: un closure creado dentro del
cuerpo captura el valor de **esa** iteración, no una variable compartida.

```ts
const potencias: (() => int)[] = []
for (let i = 1; i <= 3; i = i + 1) {
    const base = i * 10
    potencias.push(() => base + i)
}
print(potencias[0]())  // 11
print(potencias[1]())  // 22
print(potencias[2]())  // 33
```

## Desestructuración

Tuplas, arrays y registros se desempacan en la declaración con `#[...]`,
`[...]` y `#{...}`. Vale renombrar, dar defecto, anidar y recoger el resto
con `...`:

```ts
const #[codigo, mensaje] = #[200, "ok"]
print(codigo)   // 200

const punto = #{ x: 1, y: 2 }
const #{ x, y } = punto
print(x + y)    // 3

const #{ total: base, iva = 0 } = #{ total: 150 }
print(base + iva)  // 150

const #{ zona: #{ pasillo } } = #{ zona: #{ pasillo: "A", estante: 3 } }
print(pasillo)  // A

const [primero, ...resto] = [10, 20, 30, 40]
print(resto.length)  // 3

for (const #[_, v] in new Map([#["a", 1]])) {
    print(v)    // 1 (`_` descarta la clave)
}
```

El guion bajo solitario (`_`) es el identificador de descarte: declara la
posición sin ligar ningún nombre.
