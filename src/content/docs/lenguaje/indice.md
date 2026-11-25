---
title: "El lenguaje Varn"
description: "Qué es Varn y cómo leer esta guía: tour ejecutable de 5 minutos y mapa de la referencia del lenguaje."
---

Varn es un lenguaje **estáticamente tipado** con sintaxis familiar (si vienes de
TypeScript, ya sabes leerlo) que compila a **bytecode de registros**: una VM propia
lo ejecuta y un JIT lo acelera. Sin máquina virtual externa, sin recolección de
basura impredecible: lo que declaras es lo que corre.

## Tour en 5 minutos

Guarda esto como `tour.vn` y corre `vn run tour.vn`:

```ts
function saludar(nombre: str): str {
    return `Hola, ${nombre} desde Varn!`
}

enum Forma { Circulo(float), Rect(float, float) }

function area(f: Forma): float {
    return match (f) {
        Circulo(r) => 3.14159 * r * r,
        Rect(w, h) => w * h,
    }
}

print(saludar("Mundo"))       // Hola, Mundo desde Varn!
print(area(Forma.Circulo(2.0))) // 12.56636
print(area(Forma.Rect(3.0, 4.0))) // 12.0
```

Lo que acabas de ver, en orden de aparición:

- **Tipos anotados** (`nombre: str`; en funciones, `: str` tras los paréntesis). Todo valor tiene un tipo conocido en compilación; `dynamic` existe pero es explícito y contagioso.
- **Enums con payload** (`Circulo(float)`): cada variante puede llevar datos.
- **`match` exhaustivo**: el compilador exige cubrir todas las variantes.
- **Interpolación** con backticks: `` `Hola, ${nombre}...` ``.

## Cómo leer esta guía

| Quieres… | Ve a… |
|---|---|
| Declarar valores de cada tipo | [tipos](/lenguaje/tipos/) |
| Declarar variables | [variables](/lenguaje/variables/) |
| Funciones, métodos y closures | [funciones](/lenguaje/funciones/) |
| Clases, interfaces y herencia | [clases y objetos](/lenguaje/clases-objetos/) |
| `match`, enums y control de flujo | [sentencias](/lenguaje/sentencias/) |
| Operadores y expresiones | [expresiones](/lenguaje/expresiones/) |
| Organizar código en módulos | [módulos](/lenguaje/modulos/) |
| Manejar errores | [errores](/lenguaje/errores/) |
| `async`, tareas y aislamiento | [async y concurrencia](/lenguaje/async-concurrency/) |
| Qué trae la estándar | [biblioteca estándar](/lenguaje/standard-library/) |

Las páginas marcadas "próximamente" aún conservan el texto migrado del repo original;
se están reescribiendo una por una con ejemplos verificados. Lo que leas aquí
corre: cada bloque de código de esta guía se ejecuta contra `vn` antes de publicarse.

## Convenciones

- `vn run archivo.vn` ejecuta; `vn check archivo.vn` solo revisa tipos.
- Los fragmentos se ejecutan tal cual con `vn run`: lo que ves impreso tras
  `//` es lo que sale por consola. Sin andamiaje: sin `describe`, sin `expect`.
- `str`, `int`, `float`, `bool` son los cuatro tipos que verás en todas partes;
  el resto está en [tipos](/lenguaje/tipos/).
