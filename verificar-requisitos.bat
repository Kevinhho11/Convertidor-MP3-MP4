@echo off
REM Script de verificación de requisitos para AutoMP3
REM VERSIÓN SIN yt-dlp - 100% SEGURO

cls
echo.
echo ══════════════════════════════════════════════════════════════
echo   VERIFICADOR DE REQUISITOS - AutoMP3
echo   VERSIÓN SEGURA (Sin necesidad de yt-dlp)
echo ══════════════════════════════════════════════════════════════
echo.

REM Variables de control
set NODEJS_OK=0
set ISSUES=0

REM Verificar Node.js
echo [*] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo [✓] Node.js instalado: %NODE_VERSION%
    set NODEJS_OK=1
) else (
    echo [✗] Node.js NO está instalado
    echo     Descarga desde: https://nodejs.org/
    set /a ISSUES=%ISSUES%+1
)

echo.

REM Verificar npm
echo [*] Verificando npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo [✓] npm instalado: %NPM_VERSION%
) else (
    echo [✗] npm NO está instalado
    echo     npm viene con Node.js. Reinstala desde: https://nodejs.org/
    set /a ISSUES=%ISSUES%+1
)

echo.
echo ══════════════════════════════════════════════════════════════

REM Mostrar resumen
if %ISSUES% equ 0 (
    echo.
    echo [✓] ¡TODOS LOS REQUISITOS ESTÁN INSTALADOS!
    echo.
    echo ¡Excelente! AutoMP3 no necesita yt-dlp ni FFmpeg.
    echo Solo necesitabas Node.js y ya lo tienes.
    echo.
    echo Ahora puedes ejecutar:
    echo   1. instalar.bat       (para instalar dependencias)
    echo   2. iniciar.ps1        (para iniciar la aplicación)
    echo.
) else (
    echo.
    echo [!] Hay %ISSUES% requisito(s) que deben instalarse
    echo.
    echo Por favor, instala los programas indicados arriba.
    echo Cuando hayas instalado todo, ejecuta este script de nuevo.
    echo.
)

pause

