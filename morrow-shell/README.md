# Morrow

**Morrow** is a Windows desktop companion shell concept: a calm, hybrid interface combining a Nothing-inspired minimalism, translucent glass surfaces, and Windows-style utility.

## Current milestone: UI foundation (0.1.0)

Implemented in this starter:
- Responsive desktop dashboard with a top bar and expandable music island
- Floating app dock and app search palette
- System overview cards, focus/task list, quick settings
- Widgets, quick-file shortcuts, audio centre and settings views
- Accent themes and live clock
- React state for interactions; no fake claims of native OS integration

## Architecture

```text
Morrow
├── React + TypeScript (desktop UI)
│   ├── Workspace / navigation
│   ├── Dock + app launcher
│   ├── Dynamic Island
│   ├── Dashboard + widgets
│   └── Settings + theme state
└── Tauri 2 (native Windows host — next integration milestone)
    ├── Rust command layer
    ├── Windows APIs
    ├── Persistent settings
    ├── Startup + global shortcuts
    └── System telemetry / audio / notifications
```

### Why Tauri 2?
The UI is built with web technologies for fast iteration; Tauri hosts it in a lightweight native desktop window. Rust commands form a narrow, permissioned bridge to Windows APIs. This is a desktop application, not a Vercel-hosted website.

## Run the UI in a browser

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:1420`).

## Build the Windows desktop app

Install the prerequisites:
1. Node.js 20+
2. Rust stable via rustup
3. Microsoft C++ Build Tools (Desktop development with C++)
4. WebView2 Runtime (usually present on Windows 11)

Then initialise the Tauri host:

```bash
npm install
npm run tauri init
```

Use these values when prompted:
- App name: `Morrow`
- Window title: `Morrow`
- Web assets: `../dist`
- Dev URL: `http://localhost:1420`
- Frontend dev command: `npm run dev`
- Frontend build command: `npm run build`

Then run:

```bash
npm run tauri dev
```

## Native integration plan

| Module | Native implementation |
|---|---|
| System telemetry | Windows performance counters / WMI via Rust |
| App discovery + launch | Windows Shell / Start Menu shortcuts |
| Global shortcuts | Tauri global-shortcut plugin |
| Startup | Windows Run key or Startup folder, opt-in |
| Audio | Windows Core Audio APIs |
| Notifications | Windows notification APIs |
| Quick folders | Windows Shell / known folders |
| Settings | SQLite or Tauri Store plugin |

## Safety / scope notes

- This starter does **not** replace Explorer, the Windows taskbar, or the Start menu.
- UI values such as CPU, RAM, storage, and weather are illustrative placeholders until native providers are connected.
- Network, Bluetooth, power, and audio quick controls are UI prototypes; they do not change Windows settings yet.
- No elevated privileges are requested. Native integrations should be opt-in and least-privilege.

## Suggested next steps

1. Add Tauri config and native window lifecycle.
2. Implement app discovery and launch with a safe allowlist.
3. Add native system metrics.
4. Add global shortcut and startup opt-in.
5. Connect audio and notification APIs.
6. Add layout persistence and widget plugin contracts.


## Build a Windows `.exe` installer

This repository includes a Windows build workflow and a local PowerShell builder.

### Easiest: build on GitHub
1. Push this folder to a GitHub repository.
2. Open **Actions** → **Build Morrow for Windows** → **Run workflow**.
3. When it finishes, open the workflow run and download **Morrow-Windows-Installers** from Artifacts.
4. The artifact contains the NSIS `.exe` installer and MSI package.

### Build directly on a Windows PC
Install Node.js 20+, Rust stable, and Microsoft C++ Build Tools, then open PowerShell in this folder and run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\build-windows.ps1
```

The installer is generated under `src-tauri\target\release\bundle\nsis`.

A Windows-native build cannot be produced in this current Linux environment. The workflow above compiles it on a Windows runner; no prebuilt `.exe` is included in this source package.
