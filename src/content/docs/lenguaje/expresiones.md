---
title: "Expresiones"
description: "Operadores, precedencia, plantillas, pipe, rangos y acceso en Varn, con ejemplos verificados."
---

## Aritmética y comparación

```ts
print(2 + 3 * 4)    // 14 (`*` antes que `+`)
print((2 + 3) * 4)  // 20
print(10 % 3)       // 1
print(2 ** 10)      // 1024
```

Comparar es con `==` y `!=` (por valor; no existen `===` ni `!==`). Vale
para primitivos, tuplas, structs (igualdad estructural) y enums. En clases
es error de compilación (`VN3010`): la identidad se pregunta con `sameValue`
y la igualdad lógica con un método `equals` llamado explícito:

```ts
print("abc" == "abc")  // true
print("abc" != "def")  // true
```

```ts
class CajaLuz {
    sala: str = "taller"
}

const a = new CajaLuz()
print(sameValue(a, a))             // true
print(sameValue(a, new CajaLuz())) // false (otra instancia)
```

`&&`, `||` y `!` son lógicos con cortocircuito; `<`, `<=`, `>`, `>=` ordenan
números y cadenas.

## Plantillas

Los backticks interpolan con `${...}` y admiten varias líneas:

```ts
const usuario = #{ nombre: "Ada", edad: 36 }
print(`hola ${usuario.nombre}, tienes ${usuario.edad}`)
// hola Ada, tienes 36
print(`mayor: ${usuario.edad >= 18}`)  // mayor: true
```

## Plantillas etiquetadas

Prefijar con una función la convierte en etiqueta: recibe los fragmentos fijos
(`strings: str[]`) y los valores interpolados. Sirve para escapar, formatear o
parametrizar (como `db.sql` en `std:sqlite`, que parametriza sola):

```ts
function etiqueta(strings: str[], ...values: (str | int)[]): str {
    let res = "[ENVIO] "
    for (let i = 0; i < strings.length; i = i + 1) {
        res = res + strings[i]
        if (i < values.length) {
            res = res + `<${values[i]}>`
        }
    }
    return res
}

print(etiqueta`Destino ${"Burgos"}, peso ${12}kg`)
// [ENVIO] Destino <Burgos>, peso <12>kg
```

## `with`: clonar cambiando campos

`base with { campo: valor }` devuelve una copia con esos campos cambiados; el
original queda intacto:

```ts
const ficha = #{ nombre: "Iker", ruta: 7, turno: "manana" }
const cambio = ficha with { turno: "tarde" }

print(cambio.turno)  // tarde
print(ficha.turno)   // manana
```

## `|>` (pipe) y rangos

`|>` pasa el valor de la izquierda como primer argumento de la derecha:

```ts
const doblar = (n: int) => n * 2
print(5 |> doblar)             // 10
print(15 |> doblar |> doblar)  // 60
```

`a..b` (excluido) y `a..=b` (incluido) construyen rangos:

```ts
const r = 0..5
print(r.start)       // 0
print(r.end)         // 5
print(r.length)      // 5
print(r.contains(3)) // true
print((0..4).toArray().length)  // 4
```

## Acceso y pertenencia

Indexación con `[]` (arrays, tuplas, `Map`), `.` para campos y métodos:

```ts
const mapa = new Map([#["a", 1], #["b", 2]])
print(mapa["a"])      // 1
print("b" in mapa)    // true
print("z" in mapa)    // false
```

`in` pregunta pertenencia en `Map` y claves de registro (`in` no vale en
`Set`: ahí es `.has`).
