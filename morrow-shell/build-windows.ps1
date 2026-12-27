$ErrorActionPreference = "Stop"

Write-Host "Morrow Windows installer builder" -ForegroundColor Cyan
Write-Host "This script requires Node.js 20+, Rust stable, and Microsoft C++ Build Tools."
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "Node.js/npm was not found. Install Node.js 20+ first."
}
if (-not (Get-Command cargo -ErrorAction SilentlyContinue)) {
  throw "Rust/Cargo was not found. Install Rust stable first."
}

npm install
if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

npm run tauri -- build --bundles nsis,msi
if ($LASTEXITCODE -ne 0) { throw "Tauri Windows build failed." }

Write-Host ""
Write-Host "Build complete. Installer files are in:" -ForegroundColor Green
Write-Host "src-tauri\target\release\bundle\nsis"
Write-Host "src-tauri\target\release\bundle\msi"
