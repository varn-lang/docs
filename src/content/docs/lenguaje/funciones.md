---
title: "Funciones"
description: "Funciones, parámetros por defecto y rest, flechas, closures, genéricos e introspección con ::type."
---

## Declarar y llamar

```ts
function saludar(nombre: str): str {
    return `Hola, ${nombre}`
}

print(saludar("Mundo"))  // Hola, Mundo
```

Los parámetros llevan tipo y el retorno también. Sin `return`, la función
devuelve `void`. Llamar con el número o tipo equivocado es error de
compilación, no un `undefined` en runtime.

## Parámetros por defecto y opcionales

Un parámetro con valor por defecto puede omitirse; puede referirse a los
anteriores:

```ts
function omitir(n: int, k: int = 2): int { return n + k }
print(omitir(1))      // 3
print(omitir(1, 10))  // 11

function desde(hasta: int, inicio: int = 0): int { return hasta - inicio }
print(desde(10))      // 10
```

Un parámetro anulable (`int?`) con `??` es la otra forma de "opcional":

```ts
function total(base: int, extra: int?): int { return base + (extra ?? 0) }
print(total(5, null))  // 5
```

## Parámetros rest

`...nombre: T[]` recoge los argumentos sobrantes en un array:

```ts
function suma(primero: int, ...resto: int[]): int {
    let total = primero
    for (const n in resto) { total = total + n }
    return total
}
print(suma(1, 2, 3, 4))  // 10
```

## Flechas y closures

`(x: int) => x * 2` es una función anónima. Captura las variables que ve:

```ts
function fabrica(n: int): (a: int) => int {
    return (x: int) => x + n
}

const mas5 = fabrica(5)
print(mas5(3))  // 8
```

El tipo de una función se escribe igual: `(a: int) => int`. Un closure que
necesita varias líneas usa llaves con `return` explícito.

## Genéricos

`<T>` parametriza sobre tipos; el compilador especializa cada uso:

```ts
function identidad<T>(v: T): T { return v }

print(identidad<int>(42))    // 42
print(identidad("hola"))     // hola (T se infiere si lo omites)
```

Las clases también son genéricas (`class Caja<T>`) y los métodos pueden
introducir los suyos (`map<U>(f: (T) => U): Caja<U>`).

## Preguntar el tipo: `::type`

`valor::type` devuelve el nombre del tipo en runtime como `str`. Útil para
ramificar y para depurar:

```ts
function queEs(v: int | str): str {
    if (v is int) { return "entero" }
    return v::type  // "str"
}
print(queEs(1))    // entero
print(queEs("x"))  // str
```

Combínalo con `is`: `is` estrecha el tipo dentro de la rama, `::type` lo
describe como texto.
