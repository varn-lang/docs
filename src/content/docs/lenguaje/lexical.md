---
title: "Sintaxis léxica"
description: "Comentarios, literales y tokens."
---

## 1. Identificadores

Los identificadores siguen la convención *camelCase* (variables, funciones) y *PascalCase* (clases, interfaces, enums). Reglas:

- Deben comenzar con letra o guión bajo (`_`).
- Pueden contener letras Unicode, dígitos y `_`.
- El guión bajo solitario (`_`) actúa como identificador de descarte en destructuring.

```ts
let count = 0
const _ignored = 42
const [head, _] = [1, 2]
```

---

## 2. Palabras Reservadas

Lista exacta del lexer (reservadas aunque no todas tengan sentencia; `switch` no existe como sentencia: `match` lo cubre):

```
let  const  var  function  class  struct  interface  type  enum
namespace  extension  on  if  else  switch  case  default
while  for  do  break  continue  return  throw  try  catch  finally
using  with  import  export  from  as  async  await  yield
new  this  super  delete  in  of  void  is
true  false  null  public  private  protected  static  abstract
override  readonly  mut  out  declare  native  extends  implements
get  set  constructor  match
```

NO son keywords: `record`, `spawn`, `parallel`, `dynamic`, `meta` (en `import.meta`).

---

## 3. Comentarios

```ts
// Comentario de una sola línea

/* Comentario
   multilínea */
```

---

## 4. Literales

### 4.1 Literales enteros (`int`)

```ts
print(1 + 2 == 3)  // true
print(2 ** 10 == 1024)  // true
print((12 & 10) == 8)  // true
print(1 << 4 == 16)  // true
```

Soporta notación decimal. `0xFF` (hex), `0b101` (binario) y `0o17` (octal)
valen 255, 5 y 15; `_` separa dígitos (`1_000_000`). Las operaciones son: `+`, `-`, `*`, `/`, `%`, `**` (potencia), `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`. `>>` y `>>>` se parten cuando cierran argumentos de tipo (`Map<K, List<V>>`).

### 4.2 Literales flotantes (`float`)

```ts
print(0.1 + 0.2 > 0.29 && 0.1 + 0.2 < 0.31)  // true
print(1.0 / 3.0 > 0.333 && 1.0 / 3.0 < 0.334)  // true
```

Requiere punto decimal. `int / int` es `int` truncado; la división `float` usa operandos `float`.

### 4.3 Literales `decimal`

Sufijo `d`. Precisión exacta para cálculos financieros.

```ts
const d1: decimal = 1.5d
const d2: decimal = 2.5d
print(d1 + d2 == 4.0d)  // true
print((3.14159d).toFixed(2) == "3.14")  // true
```

### 4.4 Literales `bigint`

Sufijo `n`. Enteros de precisión arbitraria.

```ts
const bi1: bigint = 100n
print(bi1.toString() == "100")  // true
print(bi1.toInt() == 100)  // true
print(1n < 100n)  // true
```

### 4.5 Literales booleanos (`bool`)

```ts
print((false && (1/0 == 0)) == false)  // true
print(true  || (1/0 == 0) == true)  // true
print(!false == true)  // true
print(null == null)  // true
```

### 4.6 Literales de cadena (`str`)

Entre comillas dobles. Admiten secuencias de escape estándar: `\n`, `\t`, `\r`, `\\`, `\"`.

```ts
const s = "  Hello, World!  "
print(s.trim() == "Hello, World!")  // true
print("hello world".slice(6, 11) == "world")  // true
print("hello".length == 5)  // true
```

### 4.7 Raw String Literals (`"""…"""`)

Cadenas delimitadas por triple comilla. No procesan secuencias de escape; el contenido se preserva tal cual.

```ts
let jsonStr = """{
  "name": "Varn",
  "path": "C:\Program Files\Varn",
  "escapes": "\n \t \r"
}""";

let text = """Hello "world" and 'quotes' without escapes!""";

```

- Pueden ser multilínea sin barras invertidas adicionales.
- Permiten comillas dobles internas sin escape.
- El tipo resultado es `str`.

### 4.8 Template Literals (`` ` `` `` ` ``)

```ts
const tval = 42
print(`answer = ${tval}` == "answer = 42")  // true
print(`${tval * 2}` == "84")  // true
print(`prefix_${"mid"}_suffix` == "prefix_mid_suffix")  // true
print(`a${1 + 1}b` + "c" == "a2bc")  // true
```

Las interpolaciones `${expr}` admiten cualquier expresión.

### 4.9 Literales de carácter (`char`)

Entre comillas simples. Tipo primitivo distinto de `str`.

```ts
const a: char = 'a'
print('A'.charCodeAt() == 65)  // true
print(char.fromCode(65) == 'A')  // true
print('x'.toString() == "x")  // true
```

### 4.10 Literal `null`

```ts
const p3: Profile? = null
print(null == null)  // true
```

### 4.11 Literales de expresión regular (`Regex`)

```ts
const fecha = /(\d{4})-(\d{2})/
const m = fecha.exec("el 2026-10")
print(m != null)   // true
print(m!.index)    // 3
print(m!.groups[0]) // 2026 (grupos desde 0)
print(m!.groups[1]) // 10
print(m!.match)    // 2026-10
print("a1b22c".replaceAll(/(\d)+/, "<$1>"))  // a<1>b<2>c
const ok = /^ab+c$/i.test("ABBC")
```

- Un literal `/cuerpo/flags` tiene tipo `Regex`, un tipo del núcleo como `Array` o `Range`: no se importa.
  `new Regex(patrón, flags?)` es la otra forma de construirlo (lanza `ParseError` si el patrón es inválido).
- `str.replace`, `str.replaceAll` y `str.split` aceptan un `Regex` donde aceptan un `str`: `replace` reescribe
  la primera coincidencia, `replaceAll` todas, y `$1`, `${nombre}` y `$$` expanden grupos en el reemplazo.
- `exec` devuelve la coincidencia o `null`. `!` afirma no-nulo (`m!.groups[0]`);
  `.match` es el texto completo, `.index` su posición (puntos de código) y
  `.groups[i]` cada captura desde `0`.
- Un módulo que declara su propia `Regex` no puede usar literales (`VN2021`): el literal construiría esa clase.
- El cuerpo y los flags se validan al **parsear**: un patrón inválido, un flag desconocido o una
  construcción que el motor no admite (retroreferencias, lookaround) es el error `VN2021`.
- Flags admitidos: `i`, `m`, `s`, `x`. No existe `g`: `findAll` y `replace` son siempre globales.
- Cada patrón con sus flags se construye **una vez por módulo**, al arrancar el módulo; dos literales
  iguales comparten la misma instancia.
- El motor es lineal (sin retroceso); `index` de una coincidencia cuenta puntos de código, igual que
  `indexOf` y `substring`.
- `/` es división después de un valor (identificador, literal, `)`, `]`, `}`); en cualquier otra
  posición empieza una expresión regular.

---

## 5. Operadores

### 5.1 Aritméticos
| Operador | Descripción |
|----------|-------------|
| `+` | Suma / concatenación de strings |
| `-` | Resta / negación unaria |
| `*` | Multiplicación |
| `/` | División: `int / int` es `int` truncado hacia cero; `float / float` es `float` |
| `%` | Módulo |
| `**` | Potencia |

### 5.2 Bit a bit
`&`, `|`, `^`, `~`, `<<`, `>>`

### 5.3 Comparación
`==`, `!=`, `<`, `<=`, `>`, `>=`  
`==` realiza igualdad estructural profunda (tuplas, records).

### 5.4 Lógicos
`&&`, `||`, `!`  
Con cortocircuito: `&&` no evalúa el lado derecho si el izquierdo es falso; `||` no evalúa si el izquierdo es verdadero.

### 5.5 Null-coalescing
```ts
const maybe: int? = 42
print((maybe ?? 0) == 42)  // true (`maybe` es `int?`, puede ser null)
print((null ?? 99) == 99)  // true
print((null ?? null ?? 7) == 7)  // true
```

`??` sobre un tipo que el compilador ya sabe no-nulo es error (`VN3028`):
solo tiene sentido donde puede haber `null`.

### 5.6 Null-coalescing Assignment (`??=`)
```ts
let a: int? = null
a ??= 42          // a es ahora 42
a ??= 999         // no cambia: a sigue siendo 42
```

Asigna el valor derecho únicamente si la variable (o propiedad, o índice) es `null`.

### 5.7 Optional Chaining (`?.`)
```ts
print(p1?.address?.city == "NY")  // true
print(p2?.address?.city == null)  // true
print(p3?.name == null)  // true
```

### 5.8 Pipeline (`|>`)
```ts
print(5 |> double2 == 10)  // true
print(7 |> addN(_, 3) == 10)  // true
print(4 |> addN(_, _) == 8)  // true
const piped = (3 |> double2) |> double2
print(piped == 12)  // true
```

El `_` en el lado derecho actúa como marcador de posición del valor del lado izquierdo.

### 5.9 Ternary
```ts
function classify(n: int): str {
    return n < 0 ? "neg" : n == 0 ? "zero" : "pos"
}
```

### 5.10 Spread (`...`)
```ts
const spread = [...[1, 2], ...[3, 4]]
const ext    = #{ ...base, z: 3 }
```

### 5.11 `is` y `::type`

```ts
print(pd is PoliceDog)  // true
print("abc"::type)  // str
```

### 5.12 Type Assertion (`is`)
```ts
function describeChar(c: char): str {
    if (c is char) return "yes"
    return "no"
}
```

---

## 6. Secuencias de escape en cadenas `str`

| Secuencia | Carácter |
|-----------|---------|
| `\n` | Nueva línea |
| `\t` | Tabulador |
| `\r` | Retorno de carro |
| `\\` | Barra invertida |
| `\"` | Comilla doble |
| `\'` | Comilla simple |

En **Raw Strings** (`"""…"""`), ninguna de estas secuencias se procesa; el texto es literal.

