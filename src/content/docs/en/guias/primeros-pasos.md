---
title: "Getting started"
sidebar:
  order: 0
---


## 1. Build `vn`

```bash
git clone https://github.com/varn-lang/varn
cd varn
cargo build --profile quick --bin vn      # ~3 min; binary at target/quick/vn
```

Toolchain, profiles and PATH: [installation](/guias/instalacion/).

## 2. Hello world

`hello.vn`:

```ts
function greet(name: str): str {
    return `Hello, ${name} from Varn!`
}

print(greet("World"))
```

```bash
vn run hello.vn        # Hello, World from Varn!
vn check hello.vn      # types only, no execution
vn debug -p bytecode hello.vn
```

## 3. Something more real

```ts
class Counter {
    private n: int = 0
    inc(): int {
        this.n = this.n + 1
        return this.n
    }
}

async function double(n: int): int {
    return n * 2
}

const c = new Counter()
c.inc()
print(`counter = ${c.inc()}`)

const words = ["varn", "is", "typed"].map((w) => w.length)
print(words)
print(await double(21))
```

Key points:

- Static types with inference: `let x = 1` is `int`; `dynamic` exists but is explicit.
- Explicit nulls: `str?`, with `?.`, `??` and flow narrowing.
- `async`/`await`, generators (`function*`), `match`, payload enums, classes, interfaces, extensions.
- The std is imported by scheme: `std:fs`, `std:http`, `std:task`, `std:test`…

Language guide: [language guide](/lenguaje/indice/).

## 4. A project

```bash
vn init my-project
cd my-project
vn run main.vn
```

`vn init` creates `main.vn` and `vn.toml`. The cache is global (`~/.vn/cache`, or
`VN_HOME`/`VN_CACHE_DIR`); `vn run` never writes into the project.

## 5. Tests

Organize your tests in `*.test.vn` files and `vn test` discovers and runs them:

```bash
vn test                    # every .test.vn file in the project
vn test path/to/file.vn    # just one
```

The assertion framework lives in the `std:test` module (its full reference
will arrive with the `biblioteca-estandar` page).

## Next

- [CLI reference](/guias/cli/) — every command and environment variable.
- [Pipeline inspection](/guias/inspeccion/) — `vn debug -p …` to see each phase.
- [Architecture](/arquitectura/architecture/) — how the compiler is built.
