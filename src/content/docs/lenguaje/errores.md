---
title: "Manejo de errores"
description: "throw, try/catch/finally, errores propios, catch tipado y el operador try para Result y nulos."
---

## Lanzar y capturar

`throw` lanza un valor como error; `try`/`catch` lo captura; `finally` corre
siempre:

```ts
function dividir(a: float, b: float): float {
    if (b == 0.0) { throw new RangeError("division por cero"); }
    return a / b;
}

function dividirSeguro(a: float, b: float): float {
    try {
        return dividir(a, b);
    } catch (e) {
        return -1.0;
    }
}

print(dividirSeguro(10.0, 2.0))  // 5.0
print(dividirSeguro(10.0, 0.0))  // -1.0
```

El `catch` sin tipo captura todo; `e.name` y `e.message` describen el error.

## Errores propios y `catch` tipado

Hereda de `Error`, ponle nombre, y captúralo por tipo. Los `catch` se prueban
en orden: del más específico al más general:

```ts
class ValidacionError extends Error {
    campo: str
    constructor(campo: str, mensaje: str) {
        super(mensaje);
        this.name = "ValidacionError";
        this.campo = campo;
    }
}

function validarEdad(edad: int): str {
    try {
        if (edad < 0) { throw new ValidacionError("edad", "negativa"); }
        if (edad > 150) { throw new RangeError("imposible"); }
        return "ok";
    } catch (e: ValidacionError) {
        return `campo ${e.campo}: ${e.message}`;
    } catch (e: RangeError | TypeError) {
        return `rango: ${e.message}`;
    } catch (e) {
        return `otro: ${e.name}`;
    }
}

print(validarEdad(30))   // ok
print(validarEdad(-5))   // campo edad: negativa
print(validarEdad(200))  // rango: imposible
```

Un `catch (e: A | B)` captura la unión. Un `catch` sin tipo al final es la red
de seguridad.

## `Result` y el `try` prefijo

Para errores esperados (validar, buscar, parsear), `Result<T, E>` evita
excepciones: `Result.Ok(valor)` o `Result.Err(motivo)`. El `try` prefijo
desenvuelve o retorna temprano:

```ts
function exigePositivo(n: float): Result<float, str> {
    if (n < 0.0) {
        return Result.Err("negativo");
    }
    return Result.Ok(n);
}

function procesar(a: float, b: float): Result<float, str> {
    let x: float = try exigePositivo(a);
    let y: float = try exigePositivo(b);
    return Result.Ok(x + y);
}

function mostrar(r: Result<float, str>): str {
    return match (r) {
        Ok(v) => `ok: ${v}`,
        Err(_) => "fallo"
    };
}

print(mostrar(procesar(9.0, 16.0)))  // ok: 25.0
print(mostrar(procesar(-1.0, 16.0))) // fallo
```

`try` también funciona sobre nulos: `try valorNulo` retorna `null`
inmediatamente — pero entonces la función que lo contiene **debe** devolver
un tipo anulable (`VN3001` si no):

```ts
function buscar(ids: Map<str, int>, clave: str): int? {
    let id: int = try ids.get(clave);
    return id + 1000;
}

const tabla = new Map([("ana", 101)])
print(buscar(tabla, "ana"))  // 1101
print(buscar(tabla, "zoe"))  // null
```
