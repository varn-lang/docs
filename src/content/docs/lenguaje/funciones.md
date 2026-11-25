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
anteriores. Además, al llamar puedes nombrarlos (`nombre:`), en orden o no,
y mezclar posicionales con nombrados:

```ts
function ficha(nombre: str, edad: int, ciudad: str | null = null): str {
    const donde = ciudad ?? "desconocida"
    return `${nombre}, ${edad} anios, ${donde}`
}

print(ficha(nombre: "Ada", edad: 36, ciudad: "Burgos"))
// Ada, 36 anios, Burgos
print(ficha(edad: 20, nombre: "Iker"))
// Iker, 20 anios, desconocida
print(ficha("Luz", edad: 41))
// Luz, 41 anios, desconocida
```

```ts
function omitir(n: int, k: int = 2): int { return n + k }
print(omitir(1))      // 3
print(omitir(1, 10))  // 11

function desde(hasta: int, inicio: int = 0): int { return hasta - inicio }
print(desde(10))      // 10
```

Un parámetro anulable (`int?`) con `??` es la otra forma de "opcional":

```ts
function envio(peso: float, gratisDesde: float = 10.0): float {
    if (peso >= gratisDesde) { return 0.0 }
    return 4.99
}
print(envio(12.0))      // 0.0
print(envio(3.0))       // 4.99
print(envio(3.0, 2.0))  // 0.0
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

function suma3(a: int, b: int, c: int): int { return a + b + c }
print(suma3(...[10, 20, 30]))  // 60
```

`...` también desempaqueta al llamar.

## Flechas y closures

`(x: float) => x * 0.9` es una función anónima. Captura las variables que ve:

```ts
function descuento(porcentaje: float): (precio: float) => float {
    return (p: float) => p * (1.0 - porcentaje)
}

const blackFriday = descuento(0.25)
print(blackFriday(100.0))  // 75.0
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

## Restricciones: `<T extends Interfaz>`

Con `extends`, el parámetro promete una interfaz y el cuerpo puede usar sus
miembros; las extensiones genéricas solo existen donde se cumple:

```ts
interface Medible { peso(): int }

class Tornillo implements Medible {
    peso(): int { return 5 }
}

class Tuerca implements Medible {
    peso(): int { return 3 }
}

function pesaTotal<T extends Medible>(xs: T[]): int {
    let n = 0
    for (const x in xs) { n = n + x.peso() }
    return n
}

extension<T extends Medible> on T[] {
    pesoTotal(): int {
        let n = 0
        for (const x in this) { n = n + x.peso() }
        return n
    }
}

const caja: Medible[] = [new Tornillo(), new Tuerca()]
print(pesaTotal(caja))  // 8
print(caja.pesoTotal()) // 8
```

Los parámetros pueden traer defecto: `class Caja<T = str>` se usa como `Caja`
a secas y `T` vale `str`.

```ts
class Caja<T = str> {
    etiqueta: T
    constructor(etiqueta: T) { this.etiqueta = etiqueta }
}

const c: Caja = new Caja("tornillos")
print(c.etiqueta)  // tornillos
```

## Preguntar el tipo: `::type`

`valor::type` devuelve el nombre del tipo en runtime como `str`. Útil para
ramificar y para depurar:

```ts
function lee(config: int | str): str {
    if (config is int) {
        return `puerto ${config}`;
    }
    return `ruta ${config} (${config::type})`;
}
print(lee(8080))      // puerto 8080
print(lee("/tmp/x"))  // ruta /tmp/x (str)
```

Combínalo con `is`: `is` estrecha el tipo dentro de la rama, `::type` lo
describe como texto.
