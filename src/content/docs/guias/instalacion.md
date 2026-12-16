---
title: "Instalación"
description: "Requisitos, perfiles de compilación, PATH y verificación de vn en Windows y Linux."
sidebar:
  order: 1
---

## Requisitos

- Rust `1.97.1` vía rustup (el pin se aplica solo).
- Edición 2024.
- Linker: `cc` / `gcc` / `clang` en Unix; MSVC o `rust-lld` en Windows.

```bash
git clone https://github.com/varn-lang/varn
cd varn
```

## Perfiles

| Perfil | Uso |
|---|---|
| `quick` | Iteración diaria: `opt-level=3` sin LTO, compilación rápida. |
| `release` | Puerta de validación y CI. |
| `dev-it` | Edición LSP/DAP, nunca para bench ni matriz. |
| `dist` | Solo CI de release, no uso local salvo empaquetar. |

## Build

Iteración:

```bash
cargo build --profile quick --bin vn
```

Puerta / CI:

```bash
cargo build --release --bin vn
```

Dist (solo CI, no local salvo empaquetar):

```bash
cargo build --profile dist --bin vn --target <triple>
```

Binario: `target/<perfil>/vn` (+`.exe` en Windows). CI cubre `x86_64-pc-windows-msvc`, `x86_64-unknown-linux-gnu` y `aarch64-unknown-linux-gnu`; macOS no se publica ni se prueba por ahora.

## Binarios oficiales

Cada release publica el binario por target (`vn-v$VERSION-$target.{tar.gz,zip}`) con `SHA256SUMS.txt` y tag `v$VERSION` (versión de `Cargo.toml`, hoy `0.1.0`).

Instalación directa, con verificación de checksum:

```powershell
# Windows
irm https://varn.twwk.cc/install.ps1 | iex
```

```bash
# Linux
curl -fsSL https://varn.twwk.cc/install.sh | sh
```

Ambos aceptan una versión concreta (`-Version v0.2.0` en PowerShell, `sh -s -- v0.2.0` en sh).

`dist/` está en `.gitignore`: `dist/std.vnb` es la imagen de la std que construye `vn std-bundle`, no un asset de release.

## PATH

```powershell
Copy-Item target\quick\vn.exe "$env:USERPROFILE\.cargo\bin\vn.exe" -Force
```

```bash
sudo cp target/quick/vn /usr/local/bin/vn
```

## Verificación

```bash
vn doctor
vn run tests/main.vn
```

Matriz de CI: std `dev-checkout` / `@embedded` × JIT / `VN_NO_JIT=1`. En local, `scripts/verify.ps1 -Fast` añade el cuadrante de caché (`VN_JIT_CACHE=verify`).

## Env runtime

| Variable | Efecto (código) |
|---|---|
| `VN_STD=@embedded\|<path>` | Origen stdlib. Orden: clave `std` del manifiesto del proyecto → `VN_STD` → `std/` en un ancestro del binario → imagen embebida |
| `VN_NO_JIT=1` | Fuerza intérprete |
| `VN_GC_TRACE=1` | Línea por colección menor |
| `RUST_BACKTRACE=1\|full` | Stack trace pánico Rust |

Lista completa de variables: [variables de entorno](/guias/cli/entorno/).

