# ADR 0033: Pure Downloadable Desktop Studio App (`macOS` + `Windows Pro x64`; Android APK Permanently Killed)

**Status:** Decided by Ambi, 01 Dec 2026 (`10:49 EAT`). Supersedes ADR 0019 item 2, ADR 0030 phone-APK assumptions, and `docs/PHONE-CORE.md` Android NDK / `emulator-5554` / `390px` mobile work.

---

## 1. Decision

Juju `0.6` ships as **ONE world-class downloadable desktop studio application** (`Tauri v2` + native Rust `juju-core` / `juju-stage` / `juju-serve`, plus Linux support) with lightweight one-click installers:
- **macOS (`ARM64` / Universal `.dmg` / `.app`)** — Target Machine 1 (Ambi): Apple Silicon M1 MacBook Air (`16 GB` RAM, `Metal` GPU, `ARM64 NEON`, `h264_videotoolbox`).
  - **CPU:** `Intel Core i5-7Y54 @ 1.20 GHz / 1.61 GHz` (**fanless `4.5W` Kaby Lake Y-series, 2-core / 4-thread** — thermally throttles hard if CPU stays pinned at 100%).
  - **GPU:** `Intel HD Graphics 615` (`128 MB` reserved, shared memory — **HAS dedicated Kaby Lake `h264_qsv` Quick Sync hardware encoder** + `D3D11`/`DX12`).
  - **RAM & Storage:** `8.00 GB LPDDR3` (`7.88 GB` usable; Brave + Notion on taskbar leave **only `~2.8–3.0 GB` free RAM**) + `238 GB` Micron SATA SSD (`183 GB` free).
- **Android APK / NDK / `emulator-5554` / `390px` phone UI:** **PERMANENTLY KILLED.** Zero further engineering or test cycles spent on mobile phone targets. Desktop studio viewport targets `1280px–1440px+`.

---

## 2. Architecture for `90%+` Faster Renders, `< 350 MB` RAM Ceiling & `$0.00` CI

1. **Zero GitHub Actions Minutes (`$0.00` Local Cross-Compile on M1 Mac):**
   - Private repo has `$0` GitHub Actions budget — NEVER rely on cloud CI runners for builds.
   - Cross-compile Windows x64 binaries locally on Ambi's M1 Mac in seconds at `$0.00` via **`cargo-xwin`** (`cargo xwin build --release --target x86_64-pc-windows-msvc`), sharing incremental Rust caches on local SSD, and publish installers via `gh release upload` onto `juju-web` Releases (`0` Actions minutes burned). Keep any private-repo `.github/workflows/` disabled or `workflow_dispatch`-only.
2. **Hard Fanless `i5-7Y54` Rules (`< 350 MB` RAM + `<= 2` Worker Threads + `h264_qsv`):**
   - **Pre-Computed Static-Layer & Glyph-Atlas Caching (`90%` Compute Reduction):** Background plates, Natural Earth vector coastlines, depth rulers, and glyph atlases are decoded/rasterized **ONCE**; per-frame rendering composites ONLY dirty/moving layers.
   - **Strict `< 350 MB` Process RAM Ceiling:** Stream rendered frames 1-by-1 (or tiny `<= 4`-frame pipe windows) straight into the encoder — NEVER buffer full video frame arrays in memory so Brave + Notion never freeze or swap.
   - **Thermal Throttle Guard (`<= 2` CPU Threads on Fanless `7Y54`):** Cap Rayon render pool to `<= 2` threads on Windows / low-power CPUs (`JUJU_MAX_THREADS`) and offload H.264 encoding directly to **`Intel HD Graphics 615` `h264_qsv`** (`h264_qsv` -> `h264_mf` -> `h264_nvenc` -> `libx264 -preset superfast` on Windows; `h264_videotoolbox` on macOS).
3. **Same-Wi-Fi LAN Turbo Discovery (`0` Internet Bandwidth & `0` Cloudflare Burn):**
   - Heavy M1 Metal renders (`BiRefNet`, `Depth Anything V2`, `juju-motion`, `Cesium` pre-bakes) transfer `1 GB` `.mp4` files or pre-baked portable RGBA layer packs directly Mac -> HP over local Wi-Fi in `~10 seconds` with zero ISP upload/download wait and zero Cloudflare Worker `100k/day` request burn!
4. **Native Desktop Studio Superpowers:**
   - Direct local SSD Studio Vault caching (`0` re-downloads across `183 GB` free Micron SSD).
   - Background render queue surviving window close + native macOS/Windows desktop notifications.
   - 1-click **"Open Ready-to-Upload Folder"** (Windows Explorer / macOS Finder) containing `video.mp4`, `thumbnail-1280x720.png`, and `publish-kit.txt` (title, description, chapter timestamps, Offering links).
