---
title: "Primeros pasos"
sidebar:
  order: 0
---

## 1. Compilar `vn`

```bash
git clone https://github.com/varn-lang/varn
cd varn
cargo build --profile quick --bin vn      # ~3 min; binario en target/quick/vn
```

Toolchain, perfiles y PATH: [`INSTALL.md`](/guias/instalacion/).

## 2. Hola mundo

`hola.vn`:

```ts
function saludar(nombre: str): str {
    return `Hola, ${nombre} desde Varn!`
}

print(saludar("Mundo"))
```

```bash
vn run hola.vn        # Hola, Mundo desde Varn!
vn check hola.vn      # solo tipos, sin ejecutar
vn debug -p bytecode hola.vn
```

## 3. Algo más real

```ts
class Contador {
    private n: int = 0
    inc(): int {
        this.n = this.n + 1
        return this.n
    }
}

async function doble(n: int): int {
    return n * 2
}

const c = new Contador()
c.inc()
print(`contador = ${c.inc()}`)

const palabras = ["varn", "es", "tipado"].map((w) => w.length)
print(palabras)
print(await doble(21))
```

Puntos clave:

- Tipos estáticos con inferencia: `let x = 1` es `int`; `dynamic` existe pero es explícito.
- Nulos explícitos: `str?`, con `?.`, `??` y estrechamiento por flujo.
- `async`/`await`, generadores (`function*`), `match`, enums con payload, clases, interfaces, extensiones.
- La std se importa por esquema: `std:fs`, `std:http`, `std:task`, `std:test`…

Guía del lenguaje: [`lang/README.md`](/lenguaje/indice/).

## 4. Un proyecto

```bash
vn init mi-proyecto
cd mi-proyecto
vn run main.vn
```

`vn init` crea `main.vn` y `vn.toml`. La caché es global (`~/.vn/cache`, o
`VN_HOME`/`VN_CACHE_DIR`); `vn run` no escribe en el proyecto.

## 5. Tests

Organiza tus pruebas en archivos `*.test.vn` y `vn test` los descubre y ejecuta:

```bash
vn test                    # todos los .test.vn del proyecto
vn test ruta/al/archivo.vn # uno solo
```

El framework de aserciones vive en el módulo `std:test` (su referencia completa
llegará con la página de la `biblioteca-estandar`).

## Siguiente

- [`CLI_REFERENCE.md`](/guias/cli/) — todos los comandos y variables de entorno.
- [`CLI_INSPECT.md`](/guias/inspeccion/) — `vn debug -p …` para ver cada fase.
- [`ARCHITECTURE.md`](/arquitectura/architecture/) — cómo está hecho el compilador.






