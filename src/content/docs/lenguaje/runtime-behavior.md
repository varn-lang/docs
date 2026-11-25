---
title: "Comportamiento en runtime"
description: "Cómo se ejecuta lo que declaras: intérprete, JIT, heap, isolates y std."
---

Lo que declaras es lo que corre: sin máquina virtual externa, sin recolección impredecible.

## Dos motores

Varn ejecuta bytecode en su VM y acelera las funciones calientes con un JIT (Cranelift). `VN_NO_JIT=1` fuerza el intérprete; `vn debug -p tiers` muestra qué funciones rutea cada motor. Detalle en [arquitectura](/arquitectura/architecture/) y [JIT](/arquitectura/jit-abi-v2-spec/).

## Memoria

El hilo principal comparte un heap con GC. Cada isolate crea su propio heap y solo se comunica por canales tipados (ver [concurrencia](/lenguaje/async-concurrency/)). Detalle en [runtime](/arquitectura/runtime-architecture/) y [VM](/arquitectura/vm-architecture/).

## Módulos y std

La estándar siempre se carga desde una imagen `std.vnb`: en un checkout se construye desde `std/` en la caché; en un binario release va embebida (`VN_STD=@embedded`). Detalle en [módulos](/arquitectura/modules-system/).

`import.meta.main` es `true` solo en el módulo de entrada del proceso; en módulos importados y en los que carga un isolate es `false`. `import.meta.dirname` es el directorio del módulo actual (cada módulo ve el suyo).

## Números

`int` es entero de 64 bits sin wrap: desbordar lanza `IntegerOverflow`, `int / int` trunca hacia cero y dividir por cero lanza `DivisionByZero`. Convierte entre anchos con `as`.

## Closures

Capturan por upvalue del frame padre: cada iteración de un `for` tiene su propia variable (ver [variables](/lenguaje/variables/)).
