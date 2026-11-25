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

## Ejemplos

```bash
vn debug -p tokens hola.vn
vn debug -p ast hola.vn
vn debug -p bytecode hola.vn
vn debug -p tiers hola.vn
vn run --trace hola.vn
```
