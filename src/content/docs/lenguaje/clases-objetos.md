---
title: "Clases y objetos"
description: "Clases, herencia, interfaces, extensiones y clases abstractas en Varn, con ejemplos verificados."
---

## Clases

Una clase agrupa estado (campos) y comportamiento (métodos). Se instancia con
`new` y se construye con `constructor`:

```ts
class Mascota {
    nombre: str
    constructor(n: str) { this.nombre = n; }
    hablar(): str { return "..."; }
    presentarse(): str { return `Soy ${this.nombre}`; }
}

const firulais = new Mascota("Firulais")
print(firulais.presentarse())  // Soy Firulais
```

Los campos pueden llevar valor por defecto y `private` los oculta fuera de la
clase. Los métodos `get`/`set` definen propiedades calculadas.

## Herencia

`extends` hereda; `override` reimplementa; `super` invoca lo heredado:

```ts
class Perro extends Mascota {
    constructor(n: str) { super(n); }
    override hablar(): str { return "Guau"; }
}

class Gato extends Mascota {
    vidas: int = 9
    constructor(n: str) { super(n); }
    override hablar(): str { return "Miau"; }
}

print(new Perro("Firulais").hablar())  // Guau
print(new Gato("Michi").vidas)         // 9
```

Omitir `override` al redefinir, o ponerlo sin que haya nada que redefinir, es
error de compilación: la jerarquía queda explícita.

## Interfaces

Una interfaz es un contrato: nombra métodos sin implementarlos. `implements`
obliga a cumplirlo:

```ts
interface Nadador {
    nadar(metros: int): str
}

class Pato extends Mascota implements Nadador {
    constructor(n: str) { super(n); }
    override hablar(): str { return "Cua"; }
    nadar(metros: int): str { return `${this.nombre} nada ${metros}m`; }
}

function hacerNadar(n: Nadador): str { return n.nadar(10); }
print(hacerNadar(new Pato("Lucas")))  // Lucas nada 10m
```

Una función que recibe la interfaz acepta cualquier clase que la cumpla. Los
campos de interfaz pueden ser opcionales (`puerto?: int`).

## Extensiones

`extension Nombre on Tipo` añade métodos a un tipo existente sin tocar su
definición — también a `str`, `int` o `Array`:

```ts
extension Saludos on str {
    gritar(): str { return this.toUpperCase() + "!"; }
}

print("hola".gritar())  // HOLA!
```

Dentro de la extensión, `this` es el valor receptor.

## Clases abstractas

`abstract` marca lo que no se puede instanciar directamente; los métodos
abstractos los implementa cada hija:

```ts
abstract class Figura {
    abstract area(): float
    describir(): str { return `area ${this.area()}`; }
}

class Cuadrado extends Figura {
    lado: float
    constructor(l: float) { super(); this.lado = l; }
    override area(): float { return this.lado * this.lado; }
}

print(new Cuadrado(3.0).describir())  // area 9.0
```
