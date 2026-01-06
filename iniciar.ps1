# Script para iniciar AutoMP3
# Haz clic derecho y selecciona "Ejecutar con PowerShell"

Write-Host @"
╔════════════════════════════════════════╗
║         🎵 AutoMP3 Launcher 🎵         ║
╚════════════════════════════════════════╝
"@ -ForegroundColor Green

# Obtener la ruta del directorio actual
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $projectRoot "backend"

# Verificar si existen las carpetas necesarias
if (-not (Test-Path $backendPath)) {
    Write-Host "[!] Error: No se encontró la carpeta backend" -ForegroundColor Red
    Write-Host "[!] Asegúrate de estar en el directorio correcto del proyecto" -ForegroundColor Red
    Read-Host "Presiona Enter para salir"
    exit
}

# Verificar si node_modules existe
if (-not (Test-Path (Join-Path $backendPath "node_modules"))) {
    Write-Host "[!] Las dependencias no están instaladas" -ForegroundColor Yellow
    Write-Host "[*] Instalando dependencias..." -ForegroundColor Cyan
    Push-Location $backendPath
    npm install
    Pop-Location
}

# Cambiar al directorio del backend
Push-Location $backendPath

Write-Host ""
Write-Host "[✓] Iniciando servidor AutoMP3..." -ForegroundColor Green
Write-Host "[✓] Accede a: http://localhost:3000" -ForegroundColor Green
Write-Host "[✓] Presiona Ctrl+C para detener el servidor" -ForegroundColor Yellow
Write-Host ""

# Iniciar el servidor
npm start

Pop-Location
