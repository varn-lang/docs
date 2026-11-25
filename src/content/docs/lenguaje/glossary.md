---
title: "Glosario"
description: "Términos y palabras clave del lenguaje."
---

## A

**`abstract`**
Clase que no se instancia directamente; un método abstracto no tiene cuerpo y cada hija lo implementa.

**`Array<T>` / `T[]`**
Colección mutable y ordenada. Las dos sintaxis son equivalentes.

**`as`**
Conversión explícita entre tipos numéricos (`x as u64`).

**`async`**
La función devuelve `Task<T>` y admite `await` dentro. También vale a nivel de módulo.

**`await`**
Espera una `Task`; pausa solo la tarea actual.

## B

**`bigint`**
Entero arbitrario. Literal con sufijo `n`: `100n`.

**`bool`**
`true` o `false`.

**`break`**
Sale del bucle más cercano (o del etiquetado). Un `break` dentro de un `match` sale del bucle que lo rodea, no del `match`.

## C

**`catch`**
Captura lo lanzado en su `try`. Admite tipo (`catch (e: MiError)`), unión (`catch (e: A | B)`) y general.

**`channel<T>(capacity)`**
Crea un canal tipado `{ tx, rx }` para tareas e isolates.

**`char`**
Punto de código. Literal entre comillas simples: `'a'`. Distinto de `str`.

**`ChannelClosed`**
Error al operar sobre un canal cerrado.

**`class`**
Campos, métodos, constructor y herencia. Modificadores: `public`, `private`, `abstract`, `override`, `static`.

**`const`**
Variable inmutable. Reasignar es error de compilación.

**`continue`**
Siguiente iteración del bucle más cercano.

## D

**`decimal`**
Decimal exacto con sufijo `d`: `1.5d`. Para dinero.

**`dynamic`**
Frontera explícita (FFI, JSON sin esquema). Contagia: en cuanto toca un valor, el resultado es `dynamic`.

## E

**`enum`**
Simple, con payload, con métodos o implementando interfaces. `match` debe cubrir todas las variantes.

**`export`**
Hace visible un símbolo fuera del módulo. Requerido para workers de isolates.

**`extends`**
Herencia simple de clase.

**`extension`**
Métodos nuevos sobre un tipo existente sin tocar su definición.

## F

**`finally`**
Corre siempre tras `try`/`catch`, haya error o `return`.

**`float`**
Flotante de 64 bits. `int / int` es `int`; con operandos `float` es `float`.

**`for`**
Clásico (`init; cond; paso`) o `for...in`, la única forma recorrible: arrays por valor, registros por clave, `Map` por entrada, generadores y canales. No existe `for...of`.

**`for await`**
Consume async generators y canales (`for await (const v in rx)`).

**`function`**
Con `*` es generador; con `async` devuelve `Task<T>`.

## G

**`get`**
Getter: propiedad calculada de lectura.

**Generator**
Función `function*`. `next()` devuelve el valor cedido o `null` al terminar; `close()` ejecuta los `finally`.

## I

**`if / else`**
Condicional. Estrecha tipos con `is`.

**`implements`**
La clase cumple el contrato de la interfaz.

**`import`**
`import { x } from "./mod.vn"` para vecinos; `import { readText } from "std:fs"` para la estándar (por esquema, sin ruta).

**`in`**
`for...in` y pertenencia (`k in mapa`, `k in conjunto`).

**`is`**
Pregunta el tipo en runtime y lo estrecha en la rama. La alternativa descriptiva es `::type`.

**`int`**
Entero de 64 bits con signo. Desbordar lanza `IntegerOverflow`; no envuelve.

**`interface`**
Contrato sin implementación. Campos opcionales con `?`.

**`import.meta.main`**
`true` solo en el módulo de entrada; `false` en importados y en isolates.

## J

**JIT**
Compila funciones calientes a nativo (Cranelift). `vn debug -p tiers` muestra qué rutea.

## L

**`let`**
Variable mutable. Usa `const` por defecto.

## M

**`Map<K, V>`**
`new Map([#["a", 1]])`. Acceso `m[k]`, `m.get(k)`, `k in m`, `.size`. Un literal `#{...}` nunca es `Map`.

**`match`**
Compara de arriba abajo y exige cubrir todos los casos (`_` comodín). Vale como expresión y como sentencia.

## N

**`new`**
Instancia clases y colecciones.

**`null`**
Ausencia. Solo en tipos `T?`.

## O

**`override`**
Obligatorio al redefinir y prohibido sin nada que redefinir.

## P

**Pipe (`|>`)**
Pasa la izquierda como primer argumento de la derecha. `_` marca la posición.

**Primary Constructor**
`class User(public id: int, public name: str)`: los parámetros con `public`/`private` se vuelven campos.

**`print`**
Salida integrada. Acepta varios valores y los separa con espacio: `print("tornillos", 120)`.

## R

**Raw string (`"""…"""`)**
Triple comilla, sin escapes, multilínea. Tipo `str`.

**`return`**
Devuelve y termina la función.

## S

**`set`**
Setter: propiedad calculada de escritura.

**Spread (`...`)**
Expande arrays y registros; `...resto: T[]` recoge argumentos sobrantes.

**SSA**
Representación intermedia del compilador tras el TIR tipado.

**`static`**
De la clase, no de la instancia.

**`str`**
Texto UTF-8 inmutable. Nunca `string`.

**`super`**
Constructor (`super(args)`) o método padre (`super.metodo()`).

## T

**Tagged Template**
``tag`texto ${expr}` ``: la función recibe `strings: str[]` y los valores.

**`this`**
Instancia actual (métodos) o receptor (extensiones).

**`throw`**
Lanza un error.

**Tuple (`#[…]`)**
Heterogénea, tamaño fijo, igualdad estructural. `#[ ]` es la unidad.

**`try`**
Protege un bloque; `try EXPR` desenvuelve `Result` o nulos con retorno temprano.

**`type`**
Alias: `type Id = str`. Mismo tipo, otro nombre.

## U

**Unión (`A | B`)**
Uno de varios tipos. Se distingue con `is`.

**`using`**
Recurso con disposición automática al salir del bloque.

## V

**`var`**
Reservada sin uso: el compilador la rechaza (usa `let` o `const`).

**`void`**
Función que no devuelve nada útil.

## W

**`with`**
`base with { campo: valor }`: clona con campos cambiados, original intacto.

**`while`**
Repite mientras la condición sea verdad.

## Y

**`yield`**
En un generador, produce un valor y suspende hasta el próximo `next()`. Solo como sentencia.
