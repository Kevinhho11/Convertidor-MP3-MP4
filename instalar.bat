@echo off
REM Script de instalación automática para AutoMP3
REM VERSIÓN SIN yt-dlp - 100% SEGURO

echo.
echo ============================================
echo   AutoMP3 - Asistente de Instalación
echo   VERSIÓN SEGURA (Sin yt-dlp)
echo ============================================
echo.

REM Verificar si Node.js está instalado
echo [*] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [!] Error: Node.js no está instalado
    echo [!] Descárgalo desde: https://nodejs.org/
    pause
    exit /b 1
) else (
    echo [✓] Node.js encontrado: 
    node --version
)

REM Instalar dependencias del backend
echo.
echo [*] Instalando dependencias del backend...
cd /d "%~dp0backend"
if errorlevel 1 (
    echo [!] Error: No se encontró la carpeta backend
    pause
    exit /b 1
)

call npm install
if errorlevel 1 (
    echo [!] Error: Falló la instalación de dependencias
    pause
    exit /b 1
) else (
    echo [✓] Dependencias instaladas correctamente
)

echo.
echo ============================================
echo   ✓ ¡Instalación completada!
echo ============================================
echo.
echo Para iniciar la aplicación:
echo.
echo 1. Opción A (Automática):
echo    Haz doble clic en: iniciar.ps1
echo.
echo 2. Opción B (Manual):
echo    Abre PowerShell en: c:\AUTOMP3\backend
echo    Ejecuta: npm start
echo.
echo 3. Abre tu navegador en:
echo    http://localhost:3000
echo.
echo ============================================
pause

