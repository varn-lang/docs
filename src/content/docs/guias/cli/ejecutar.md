---
title: "Ejecutar y comprobar"
description: "run, check, eval, repl, test, bench, debug y permisos de vn."
sidebar:
  order: 0
---

`vn <comando> --help` es la referencia viva; esta página la resume.

| Comando | Uso | Notas |
|---|---|---|
| `run` | `vn run [OPTIONS] [FILE] [-- ARGS...]` | `-e/--eval CODE`, `-v`, `--trace`, permisos (abajo), `--compare-tiers` (corre el programa en intérprete, JIT y JIT tier 1 y compara salidas) |
| `check` | `vn check [-v] [PATH...]` | Verifica tipos de cada archivo y de todas sus dependencias sin generar código; los directorios se recorren recursivamente y sin argumentos se usa `main` de `vn.toml`. Sale con 3 si algún archivo tiene diagnósticos. Los errores de emisión (p. ej. demasiadas constantes) solo aparecen en `run`/`build` |
| `eval` | `vn eval [-v] [permisos] CODE` | Evalúa una expresión o programa corto |
| `repl` | `vn repl [--debug-bytecode] [permisos]` | Bucle interactivo; cada línea es un programa aparte |
| `test` | `vn test [PATH] [-f FILTER] [-j JOBS] [--fail-fast] [-v] [permisos]` | Ejecuta cada `.vn` de PATH (por defecto `tests/`, un nivel). PATH admite globs (`tests/*jit*.vn`); cada fichero corre aislado en su propio directorio temporal, así que los tests en paralelo no comparten disco |
| `bench` | `vn bench [FILE] [-e CODE] [--runs N=10] [--show-output] [-v] [--all-rows] [--min-clif-coverage PCT] [permisos]` | Tiempos por fase; `--min-clif-coverage` falla si la cobertura JIT queda por debajo |
| `debug` | `vn debug [FILE] [-e CODE] [-p PHASE=all] [--fn NAME] [--list-phases] [--natives] [permisos]` | Inspección por fase; `--natives` imprime la tabla de operaciones nativas; ver [inspección](/guias/inspeccion/) |

## Permisos

Sin ningún `--allow-*` el programa corre con todos los permisos. Con alguno, solo lo pedido. `--sandbox` lo niega todo. Detalle en [frontera con el host](/arquitectura/host-boundary-spec/).

`-A/--allow-all`, `--allow-read[=PATHS]`, `--allow-write[=PATHS]`, `--allow-net[=HOSTS]`, `--allow-env[=VARS]`, `--allow-ffi`, `--allow-ui`, `--sandbox`.
