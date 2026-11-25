---
title: "Installation"
description: "Requirements, build profiles, PATH and verification."
sidebar:
  order: 1
---

## Requirements

- Rust `1.97.1` via rustup (the pin applies itself).
- Edition 2024.
- Linker: `cc` / `gcc` / `clang` on Unix; MSVC or `rust-lld` on Windows.

```bash
git clone https://github.com/varn-lang/varn
cd varn
```

## Profiles

| Profile | Use |
|---|---|
| `quick` | Daily iteration: `opt-level=3` without LTO, fast builds. |
| `release` | Validation gate and CI. |
| `dev-it` | LSP/DAP editing, never for bench or matrix. |
| `dist` | CI release only, not local except packaging. |

## Build

Iteration:

```bash
cargo build --profile quick --bin vn
```

Gate / CI:

```bash
cargo build --release --bin vn
```

Dist (CI only, not local except packaging):

```bash
cargo build --profile dist --bin vn --target <triple>
```

Binary: `target/<profile>/vn` (+`.exe` on Windows). CI covers `x86_64-pc-windows-msvc`, `x86_64-unknown-linux-gnu` and `aarch64-unknown-linux-gnu`; macOS is neither published nor tested for now.

## Official binaries

Each release publishes one binary per target (`vn-v$VERSION-$target.{tar.gz,zip}`) with `SHA256SUMS.txt` and tag `v$VERSION` (version from `Cargo.toml`, today `0.1.0`).

`dist/` is in `.gitignore`: `dist/std.vnb` is the std image built by `vn std-bundle`, not a release asset.

## PATH

```powershell
Copy-Item target\quick\vn.exe "$env:USERPROFILE\.cargo\bin\vn.exe" -Force
```

```bash
sudo cp target/quick/vn /usr/local/bin/vn
```

## Verification

```bash
vn doctor
vn run tests/main.vn
```

CI matrix: std `dev-checkout` / `@embedded` × JIT / `VN_NO_JIT=1`. Locally, `scripts/verify.ps1 -Fast` adds the cache quadrant (`VN_JIT_CACHE=verify`).

## Runtime env

| Variable | Effect (code) |
|---|---|
| `VN_STD=@embedded\|<path>` | Stdlib source. Order: project manifest `std` key → `VN_STD` → `std/` in an ancestor of the binary → embedded image |
| `VN_NO_JIT=1` | Forces interpreter |
| `VN_GC_TRACE=1` | One line per minor collection |
| `RUST_BACKTRACE=1\|full` | Rust panic stack trace |

Full variable list: [environment variables](/guias/cli/entorno/).
