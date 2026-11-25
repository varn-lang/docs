---
title: "Módulos y paquetes"
description: "Organizar código en módulos: export, import, namespaces y la std por esquemas."
---

Un archivo `.vn` es un módulo. Lo que quieras compartir se marca con `export`;
lo demás queda privado del archivo.

## `export` e `import`

`mates.vn`:

```ts
export function doblar(n: int): int { return n * 2 }

export const PI = 3.14159
```

`app.vn`, en la misma carpeta:

```ts
import { doblar, PI } from "./mates.vn"

print(doblar(21))  // 42
print(PI)          // 3.14159
```

El especificador de un fichero vecino es relativo (`./mates.vn`). Los de la
biblioteca estándar usan esquema (`std:fs`, `std:http`, `std:task`, …) y no
llevan ruta:

```ts
import { readText } from "std:fs"
import { spawn } from "std:task"
```

Solo se puede importar lo exportado. Importar un nombre inexistente —o una ruta
que no existe— es error de compilación, no un `undefined` en runtime.

## Namespaces

`namespace` agrupa valores relacionados dentro de un archivo sin crear
fichero nuevo:

```ts
namespace Geometria {
    export function perimetroCuadrado(lado: float): float { return lado * 4.0 }
}

print(Geometria.perimetroCuadrado(2.5))  // 10.0
```

Los miembros no exportados del namespace son privados. Los namespaces también
se importan (`import * as Lib from "./lib.vn"` accede a `Lib.Geometria...`).

## La std por esquemas

Cada área de la estándar vive tras su esquema: `std:fs` (ficheros), `std:http`
(cliente y servidor), `std:task` (`spawn`, `parallel`, canales), `std:test`
(tests), `std:sqlite`, `std:crypto`, `std:time`, `std:path`. El catálogo completo llegará con la página `biblioteca-estandar` (próximamente);
mientras tanto, cada módulo se documenta solo.
