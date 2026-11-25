---
title: "Roadmap"
description: "Hacia dónde va Varn: rendimiento, herramientas y lenguaje."
sidebar:
  order: 5
---

Varn está en **pre-1.0**. Este roadmap describe direcciones, no fechas. Lo que cuenta es lo medido: cada avance cita su evidencia y su puerta de validación.

## Rendimiento

Estado medido en `tests/benchmarks/` (Varn frente al mejor rival): hay brechas abiertas en `sort_objects`, `polymorphism` y `generator`, y paridad cercana en `matrix_local`, `http_routing`, `str_ops` y `json_pure`.

El trabajo abierto está en reducir el coste del puente entre código compilado y runtime, y el coste de promoción del GC en la creación masiva de objetos. Sin atajos: la ganancia debe medirse antes y después.

## Herramientas

- **LSP**: análisis en un hilo dedicado, con vistas de inspección (`vn debug -p lsp:*`) que usan el mismo análisis que el editor.
- **Depuración por fases**: `vn debug -p …` cubre tokens, AST, tipos, bytecode, TIR, tiers y JIT.
- **MCP**: el servidor expone al agente la misma vista que tiene el editor.

## Lenguaje

Tres diferenciadores en estudio, sin priorizar hasta cerrar lo pendiente:

1. **Rendimiento garantizado por el compilador**: fallar la compilación si una ruta marcada cae a opcodes genéricos o el JIT hace bail.
2. **Arranque caliente**: incrustar bytecode y código máquina de funciones calientes en el ejecutable.
3. **Capacidades por dependencia**: inferir qué toca cada módulo (red, disco, FFI) y aplicarlo en el gestor de paquetes.

## Qué no

Nada aquí se implementa sin diseño previo ni validación con la suite canónica. Ver [estabilidad](/guias/estabilidad/) para qué puede cambiar antes de 1.0.
