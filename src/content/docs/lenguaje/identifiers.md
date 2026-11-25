---
title: "Identificadores"
description: "Reglas, convenciones y nombres predefinidos."
---

## Reglas

- Empiezan con letra Unicode o `_`; pueden contener letras, dígitos y `_`.
- No empiezan con dígito.
- `_` solitario es descarte (destructuring, placeholders de pipe).
- Sensibles a mayúsculas: `Foo` ≠ `foo`.

## Convenciones

| Ámbito | Convención | Ejemplo |
|---|---|---|
| Variables y funciones | `camelCase` | `makeCounter`, `sumAll` |
| Clases, interfaces, enums, tipos | `PascalCase` | `Animal`, `Direction` |
| Constantes de módulo | `UPPER_SNAKE_CASE` o `camelCase` | `MAX_RETRIES`, `tval` |
| Parámetros | `camelCase` | `firstName`, `maxRetries` |
| Campos privados | `_camelCase` | `_celsius`, `_next` |

## Reservadas

La lista exacta está en [sintaxis léxica](/lenguaje/lexical/); incluye `let`, `const`, `function`, `class`, `match`, `async`, `await`, `yield` y también `switch`, `case`, `default` (reservadas aunque no hay sentencia `switch`: se usa `match`). `_` es token `Placeholder`, no identificador.

No son keywords: `record`, `spawn`, `parallel`, `dynamic`.

## Predefinidos (no reservados)

Tienen significado especial pero pueden usarse como nombres en otros contextos (no recomendado):

| Identificador | Descripción |
|---|---|
| `str` | Texto UTF-8 |
| `int` | Entero de 64 bits |
| `float` | Punto flotante de 64 bits |
| `bool` | Booleano |
| `char` | Punto de código |
| `decimal` | Decimal exacto |
| `bigint` | Entero arbitrario |
| `print` | Salida integrada |
| `Range` | Rangos |
| `Array` | Alias de array |
| `Map` | Clave-valor |
| `Set` | Valores únicos |
| `Error` | Base de errores |
| `TypeError` | Error de tipo |
| `RangeError` | Error de rango |

Los tests viven en `std:test`; no hay `assert` global.

## Descarte (`_`)

```ts
const [primero, _, tercero] = [100, 200, 300]
print(primero == 100 && tercero == 300)  // true
```

## `::type`

```ts
print("abc"::type)   // str
print((1)::type)     // int
print((1.5)::type)   // float
print(true::type)    // bool
print(1.5d::type)    // decimal
print(10n::type)     // bigint
print(null::type)    // null
```

Nombres canónicos: `"str"` nunca `"string"`, `"int"` nunca `"integer"`. Las clases devuelven su nombre, los arrays `"Array"`.
