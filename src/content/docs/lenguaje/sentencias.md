---
title: "Sentencias"
description: "Control de flujo en Varn: if, bucles for y while, break/continue y match como expresión y como sentencia."
---

## `if` y ternario

```ts
function nivel(puntos: int): str {
    if (puntos < 0) {
        return "negativo";
    } else if (puntos == 0) {
        return "cero";
    }
    return "positivo";
}
```

Para elegir entre dos valores, el ternario `cond ? a : b`:

```ts
function etiqueta(n: int): str {
    return n < 0 ? "neg" : n == 0 ? "cero" : "pos";
}
```

## `for` y `while`

El `for` clásico lleva inicialización, condición y paso. `break` sale del
bucle, `continue` salta a la siguiente iteración:

```ts
function sumaImpares(max: int): int {
    let total = 0
    for (let i = 0; i <= max; i = i + 1) {
        if (i % 2 == 0) continue;
        total = total + i
    }
    return total
}
print(sumaImpares(10))  // 25
```

`while` repite mientras la condición sea verdad:

```ts
function primeroMayor(lista: int[], tope: int): int {
    let i = 0
    while (i < lista.length) {
        if (lista[i] > tope) {
            return lista[i];
        }
        i = i + 1
    }
    return -1
}
```

El `for...in` recorre colecciones (arrays por valor, registros por clave,
`Map` por entrada desestructurada). No existe `for...of`: en Varn todo lo
recorrible se recorre con `in`.

## `match`

`match` compara un valor contra patrones, de arriba abajo, y exige cubrir
todos los casos (`_` es el comodín):

```ts
function describir(n: int): str {
    return match (n) {
        0 => "cero",
        1 | 2 => "uno o dos",
        _ => "muchos"
    };
}
```

Los patrones pueden ser literales, alternativas con `|`, variantes de enum
con payload (`Circulo(r)`), tuplas y tipos (`is`). También funciona como
sentencia, con bloques como brazos:

```ts
match (i) {
    1 => { continue },
    _ => { visto = visto + "." }
}
```

Un `break` dentro de un brazo sale del bucle que rodea al `match`, no del
`match`. No hay `switch`: `match` lo cubre todo.
