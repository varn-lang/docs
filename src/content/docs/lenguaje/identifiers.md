---
title: "Identificadores"
description: "Identificadores y palabras reservadas."
---

---

## 1. Reglas de Identificadores

- Deben comenzar con una **letra Unicode** o **guión bajo** (`_`).
- Pueden contener letras, dígitos y `_`.
- **No** pueden comenzar con un dígito.
- El identificador `_` solitario se usa como **marcador de descarte** en destructuring y placeholders de pipeline.
- Son sensibles a mayúsculas: `Foo` ≠ `foo`.

---

## 2. Convenciones de Nomenclatura

> NO-VERIFICADO como regla: solo estilo observado en `tests/*.vn`.

| Ámbito | Convención | Ejemplo |
|--------|-----------|---------|
| Variables y funciones | `camelCase` | `makeCounter`, `forOfSum` |
| Clases, interfaces, enums, tipos | `PascalCase` | `Animal`, `Direction`, `TokenKind` |
| Constantes de módulo | `UPPER_SNAKE_CASE` o `camelCase` | `str.EMPTY`, `tval` |
| Parámetros | `camelCase` | `firstName`, `maxRetries` |
| Campos privados | `_camelCase` | `_celsius`, `_next` |

---

## 3. Palabras Reservadas

Lista exacta del lexer (`crates/vn-core/src/token/keywords.rs:19-85`):

```
let  const  var  function  class  struct  interface  type  enum
namespace  extension  on
if  else  switch  case  default  while  for  do  break  continue
return  throw  try  catch  finally  using  with
import  export  from  as
async  await  yield
new  this  super  delete  in  of  void  is
true  false  null
public  private  protected  static  abstract  override  readonly  mut  out
declare  native  extends  implements  get  set  constructor
match
```

`_` es token `Placeholder`, no identificador. NO son keywords:
`record`, `spawn`, `parallel` (imports de `std:task`), `dynamic` (nombre
de tipo contextual).

---

## 4. Identificadores Predefinidos (no reservados)

Estos identificadores tienen significado especial pero **no** son palabras reservadas (pueden usarse como nombres en otros contextos, aunque no se recomienda):

| Identificador | Descripción |
|--------------|-------------|
| `str` | Tipo primitivo de cadena |
| `int` | Tipo primitivo entero |
| `float` | Tipo primitivo flotante |
| `bool` | Tipo primitivo booleano |
| `char` | Tipo primitivo carácter |
| `decimal` | Tipo numérico de precisión exacta |
| `bigint` | Tipo entero de precisión arbitraria |
| `void` | Tipo de retorno sin valor |
| `null` | Valor nulo (sí es reservado) |
| `assert` | Función de testing integrada |
| `print` | Función de salida integrada |
| `Range` | Clase integrada de rangos |
| `Array` | Alias de tipo array |
| `Map` | Colección de clave-valor |
| `Set` | Colección de valores únicos |
| `Error` | Clase base de errores |
| `TypeError` | Error de tipo |
| `RangeError` | Error de rango |

---

## 5. Marcador de Descarte (`_`)

En destructuring y en el operador pipeline, `_` tiene significado especial:

```ts
// Descarte en destructuring de array
const [skip1, _, skip3] = [100, 200, 300]
print(skip1 == 100 && skip3 == 300)  // true

// Placeholder en pipeline
print(7 |> addN(_, 3) == 10)  // true
print(4 |> addN(_, _) == 8)  // true
```

---

## 6. Nombres de tipos con `::type`

El operador `::type` devuelve el nombre del tipo en runtime como `str`:

```ts
print("abc"::type)   // str
print((1)::type)     // int
print((1.5)::type)   // float
print(true::type)    // bool
print(1.5d::type)    // decimal
print(10n::type)     // bigint
print(null::type)    // null
```

Nombres canónicos: `"str"` nunca `"string"`, `"int"` nunca `"integer"`. Las
clases devuelven su nombre (`"Gato"`), los arrays `"Array"`.

