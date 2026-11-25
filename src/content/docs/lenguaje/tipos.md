---
title: "Tipos"
description: "El sistema de tipos de Varn: primitivos, nulos explícitos, uniones, tuplas, registros, colecciones y alias. Todo con ejemplos que corren."
---

Todo valor en Varn tiene un tipo conocido en compilación. Anotas cuando quieres
precisión; el compilador infiere el resto. `dynamic` existe para las fronteras
(FFI, JSON sin esquema), pero es explícito y contagioso: en cuanto toca un valor,
el resultado es `dynamic`.

## Primitivos

| Tipo | Valores | Literal |
|---|---|---|
| `int` | Entero de 64 bits con signo | `42`, `-7` |
| `float` | Punto flotante de 64 bits | `3.14159` |
| `str` | Texto UTF-8 | `"hola"`, `` `hola ${x}` `` |
| `bool` | Booleano | `true`, `false` |
| `char` | Un punto de código | `'V'` |
| `bigint` | Entero arbitrario | `123n` (sufijo `n`) |
| `decimal` | Decimal exacto | `19.99d` (sufijo `d`) |
| `bytes` | Secuencia de bytes | ver `std` |

Anchos fijos cuando los necesitas: `i8`, `i16`, `i32`, `u8`, `u16`, `u32`, `u64`,
`f32`. `int` es `i64` y `float` es `f64`. La aritmética entre anchos no mezcla
sola: convierte con `as` (`x as u64`).

```ts
const entero: int = 42
const pi: float = 3.14159
const nombre: str = "Varn"
const activo: bool = true
const inicial: char = 'V'
const grande: bigint = 123456789012345678901234567890n
const preciso: decimal = 19.99d

print(entero)   // 42
print(grande)   // 123456789012345678901234567890
print(preciso)  // 19.99
```

Sin anotación, el literal manda: `42` es `int`, `3.14` es `float`, `"x"` es `str`.

## Nulos explícitos: `T?`

No hay `null` silencioso. Un tipo que admite ausencia se marca con `?`:

```ts
const ausente: str? = null
const presente: str? = "Ada"

print(ausente)            // null
print(ausente == null)    // true
print(ausente ?? "anon")  // anonimo
```

- `?.` encadena sin romper: `usuario?.direccion?.ciudad` vale `null` si
  cualquier eslabón es `null`.
- `??` pone el valor por defecto: `nombre ?? "anónimo"`.
- `T?` es azúcar de `T | null`; ambas formas son el mismo tipo.

Cuidado con la posición del `?`:

```ts
const a: str?[] = [null, "x"];   // array de str? (elementos ausentes)
const b: str[]? = null;          // array ausente (o array de str)
const c: str?[]? = [null, "x"];  // ambas cosas
```

## Uniones con `|`

Un valor puede ser de varios tipos. Se declara con `|` y se distingue con `is`,
que **estrecha** el tipo dentro de la rama:

```ts
type EnteroONada = int | null

function doblar(v: int | str): str {
    if (v is int) {
        return `${v * 2}`;   // aquí v es int
    }
    return v + v;            // aquí v es str
}
```

`type Nombre = ...` crea un alias: mismo tipo, otro nombre. Úsalo para
documentar intención (`type UsuarioId = str`).

## Tuplas y registros

La tupla agrupa valores heterogéneos de tamaño fijo; se indexa por posición:

```ts
const par: (int, str) = (1, "uno")
print(par[0])  // 1
print(par[1])  // uno
```

El registro agrupa por nombre; la interfaz le pone contrato:

```ts
const registro = { nombre: "Ada", edad: 36 }
print(registro.nombre)  // Ada

interface Direccion {
    ciudad: str
    cp?: int        // campo opcional
}
```

## Colecciones

- **Array**: `[1, 2, 3]`, tipo `int[]` o `Array<int>`. `.length`, `.map`, `.filter`,
  `.reduce`, `.find`, `.includes`, `.slice`, `.join`, `.concat`.
- **Map**: `new Map([("a", 1), ("b", 2)])`, tipo `Map<str, int>`. `.get(k)`,
  `m[k]`, `k in m`, `.size`. Nunca un literal de objeto: `{...}` es
  registro, no `Map`.
- **Set**: `new Set([...])`, pertenencia sin duplicados.

```ts
const lista: int[] = [1, 2, 3]
print(lista.length)              // 3
print(lista.map((n) => n * 2))   // [2, 4, 6]

const edades = new Map([("ann", 30)])
print(edades.get("ann"))         // 30
print("ann" in edades)           // true
```

## `is`: preguntar el tipo

```ts
print(42 is int)      // true
print("hola" is str)  // true
```

`is` funciona con primitivos, clases, enums y errores; dentro de un `if`,
estrecha el tipo del valor.

## Qué NO es un tipo

- `void`: una función que no devuelve nada útil.
- `never`: una expresión que no termina (un `throw`, un bucle infinito).
- `dynamic`: "no lo sé todavía". Úsalo en la frontera (JSON, FFI) y
  conviértelo a un tipo real cuanto antes con `as` o validación.
