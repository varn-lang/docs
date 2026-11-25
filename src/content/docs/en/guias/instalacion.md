---
title: "Installation"
sidebar:
  order: 1
---

# Installing Varn

Code rules. Sources: `Cargo.toml`, `rust-toolchain.toml`, `crates/vn-cli/src/cli.rs`, `.github/workflows/ci.yml`.

## Requirements

- Pinned toolchain: `channel = "1.97.1"` (`rust-toolchain.toml`). Use rustup, the pin applies itself.
- Edition 2024 (`Cargo.toml`).
- Linker: `cc`/`gcc`/`clang` on Unix; MSVC or `rust-lld` on Windows.

```bash
git clone https://github.com/varn-lang/varn
cd varn
```

## Profiles (`Cargo.toml`)

| Profile | Flags | Use |
|---|---|---|
| `quick` | inherits release, `opt-level=3`, `lto=false`, `codegen-units=16` (`Cargo.toml`) | Daily iteration (Law 13, AGENTS.md) |
| `release` | `opt-level=3`, `lto="thin"`, `codegen-units=1`, `panic="abort"` (`Cargo.toml`) | Validation gate, CI test-matrix (`ci.yml`) |
| `dev-it` | inherits quick, `opt-level=0` (`Cargo.toml`) | LSP/DAP editing, never matrix nor bench |
| `dist` | inherits release, `lto="fat"`, `strip="symbols"` (`Cargo.toml`) | CI release only (`ci.yml`) |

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

Binary: `target/<profile>/vn` (`+.exe` on Windows). CI covers 3 targets (`ci.yml`): `x86_64-pc-windows-msvc`, `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu`. macOS is neither published nor tested for now.

## Official binaries

Release CI (`ci.yml`): push to main → dist build per target → smoke (`--version` + `run ./tests/main.vn`) → asset `vn-v$VERSION-$target.{tar.gz,zip}` + `SHA256SUMS.txt` → tag `v$VERSION` (version from `Cargo.toml`, today `0.1.0`).

`dist/` is in `.gitignore`: `dist/std.vnb` is the std image built by `vn std-bundle` (CI uses it in the `@embedded` quadrants), not a release asset.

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

Gate matrix = 4 quadrants (`ci.yml`): std `dev-checkout`/`@embedded` × JIT/`VN_NO_JIT=1`. One fails = everything fails. Locally, `scripts/verify.ps1 -Fast` adds quadrant 5 (`VN_JIT_CACHE=verify`).

## Runtime env

| Variable | Effect (code) |
|---|---|
| `VN_STD=@embedded\|<path>` | Stdlib source. Order: project manifest `std` key → `VN_STD` → `std/` in an ancestor of the binary → embedded image |
| `VN_NO_JIT=1` | Forces interpreter |
| `VN_GC_TRACE=1` | One line per minor collection |
| `RUST_BACKTRACE=1\|full` | Rust panic stack trace |

Full variable list: [CLI reference](/guias/cli/#environment-variables).
