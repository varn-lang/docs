---
title: "Editores"
description: "vn lsp, dap, completions y explain para el editor."
sidebar:
  order: 3
---

El editor habla con `vn` por stdio. La extensión oficial usa `lsp` por defecto;
`explain` traduce cualquier `VNxxxx` a lenguaje humano.

| Comando | Uso |
|---|---|
| `lsp` | `vn lsp [-p PORT] [--tcp HOST:PORT] [--stdio]` (stdio por defecto) |
| `dap` | `vn dap` (adaptador de depuración por stdio) |
| `completions` | `vn completions bash\|zsh\|fish\|power-shell\|elvish` |
| `explain` | `vn explain CODE` (explica un código de diagnóstico `VNxxxx`) |

```bash
$ vn explain VN3001
VN3001 type-mismatch (error, TypeChecker)

A value of one type is used where an incompatible type is required.
```
