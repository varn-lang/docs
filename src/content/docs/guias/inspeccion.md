---
title: "Inspección por fases"
description: "Usa vn debug para ver tokens, AST, tipos, bytecode, TIR y JIT de cualquier programa."
sidebar:
  order: 3
---

`vn debug` muestra lo que ve el compilador en cada fase. Es la forma más rápida de entender por qué un programa no compila o por qué el JIT decide no acelerar una función.

## Uso

```bash
vn debug --list-phases
vn debug -p <fase> archivo.vn
vn debug -p <fase> -e 'codigo'
vn debug -p bytecode --fn nombre archivo.vn
```

La lista exacta de fases la da `--list-phases`; esta página la resume.

## Fases

| Id | Qué muestra |
|---|---|
| `tokens` | Flujo de tokens del lexer. |
| `ast` | Árbol sintáctico. |
| `modules` | Imports y exports del módulo. |
| `symbols` | Tabla de símbolos con tipos inferidos. |
| `check:types` | Volcado determinista de la tabla de tipos, apto para diff. |
| `bytecode` | Bytecode por función. |
| `scope` | Árbol de scopes. |
| `caps` | Traza de capabilities (`cap` y `cap-trace` son alias). |
| `graph` | Grafo de dependencias de módulos. |
| `summary` | Tamaños, exports y top-10 de funciones. |
| `typeloss` | Opcodes genéricos con equivalente tipado: dónde se pierde lo estático. |
| `tir` | IR tipado que emite el checker. |
| `layout` | Layout de cada clase: offset, bytes y representación por campo. |
| `tiers` | Tier por función: `clif`, `gate` o `bail`. |
| `bails` | Solo lo que no rutea al JIT, agrupado por causa. |
| `clif` | Lowering Cranelift desde SSA (`route`, `kinds`, `ir`, `asm`, `check`). |
| `gc` | Estado de young/old-gen e interners al terminar (la única fase que ejecuta el programa). |

Grupos: `check` equivale a símbolos más tipos; `all` equivale a todas las fases incluidas en el volcado completo.

## Sub-fases

```bash
vn debug -p check:types archivo.vn
vn debug -p tir:check archivo.vn
vn debug -p clif:route archivo.vn
vn debug -p clif:kinds archivo.vn
vn debug -p clif:ir archivo.vn
vn debug -p clif:asm archivo.vn
vn debug -p clif:check archivo.vn
vn debug -p clif:all archivo.vn
```

`clif:check` solo informa los bails, sin volcado.

Las vistas del IDE usan el mismo análisis que el LSP: `lsp:hovers`, `lsp:semantic`, `lsp:types`, `lsp:completions`, `lsp:symbols`, `lsp:colorize`, `lsp:hints`, `lsp:all`, y `lsp:interact@Ln:Col;...` para consultas puntuales.

## Filtros

- `--fn <nombre>`: limita los volcados a las funciones cuyo nombre coincide.
- `types:N`, `types:all`, `expr:N`: limitan el volcado a un rango de líneas.
- `VN_GC_TRACE=1`: una línea por colección menor, en cualquier comando.
- `VN_GC_STRESS=N`: colecciona cada `N` objetos jóvenes (por ejemplo `64`); sirve para cazar raíces perdidas.

## Ejemplos reales

Programa base (`hola.vn`):

```ts
function saludar(nombre: str): str {
    return `Hola, ${nombre} desde Varn!`
}

print(saludar("Mundo"))
```

### Tokens: qué ve el lexer

```bash
vn debug -p tokens hola.vn
```

```text
Idx | Loc | Kind       | Lexeme
0   | 2:0 | Function   | "function"
1   | 2:9 | Identifier | "saludar"
2   | 2:16| LParen     | "("
3   | 2:17| Identifier | "nombre"
4   | 2:23| Colon      | ":"
5   | 2:25| Identifier | "str"
11  | 3:11| TemplateHead| "`Hola, ${"
12  | 3:20| Identifier | "nombre"
13  | 3:27| TemplateTail| "} desde Varn!`"
```

La interpolación no es un string plano: el lexer la parte en `TemplateHead`, expresión y `TemplateTail`.

### AST: la forma del programa

```bash
vn debug -p ast hola.vn
```

```text
├── FunctionDecl saludar
│   └── BlockStmt
│       └── ReturnStmt
│           └── Template
│               ├── "Hola, "
│               ├── nombre (id)
│               └── " desde Varn!"
└── ExprStmt
    └── Call print
        └── Call saludar
            └── "Mundo" (str)
```

### Bytecode: qué corre la VM

```bash
vn debug -p bytecode --fn saludar hola.vn
```

```text
fn saludar (arity: 2, regs: 7, upvalues: 0)
  constants (2)
  [000] "Hola, "
  [001] " desde Varn!"
  code (10) words
  Off | Lin | Opcode    | Operands / Hint
  0000|  2  | LoadConst | r2 = #0 ; "Hola, "
  0002|  2  | StrConcat | r3 = r2 + r1
  0004|  2  | LoadConst | r2 = #1 ; " desde Varn!"
  0006|  2  | StrConcat | r4 = r3 + r2
  0008|  2  | Return    | r4
```

Sin `--fn`, el volcado incluye también `<module>` (el toplevel). Cada instrucción cita su línea de origen.

### Tiers: qué acelera el JIT

```bash
vn debug -p tiers hola.vn
```

```text
función  | words | tier | razón
<module> |  26   | clif | (native: alloc+boxed)
saludar  |  10   | clif | (native: alloc+boxed)
```

`clif` significa que el JIT la baja a Cranelift. Si una función cae a `gate` o `bail`, `vn debug -p bails` agrupa la causa.

### Summary: el módulo de un vistazo

```bash
vn debug -p summary hola.vn
```

```text
funciones: 2 · bytecode: 36 words · constantes: 6 · exports: 0
<module> 26 words · saludar 10 words
```

### Traza de ejecución

```bash
vn run --trace hola.vn
```

Ejecuta y vuelca cada instrucción con su valor. Para programas grandes, combina con `--fn` en `debug` antes de trazar.
