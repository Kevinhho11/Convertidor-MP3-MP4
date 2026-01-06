@echo off
REM Limpiar y reinstalar dependencias de AutoMP3
REM Útil si hay problemas con las dependencias

echo.
echo ============================================
echo   AutoMP3 - Limpiar e Reinstalar
echo ============================================
echo.

cd /d "%~dp0backend"

echo [*] Eliminando node_modules...
rmdir /s /q node_modules >nul 2>&1

echo [*] Eliminando package-lock.json...
del package-lock.json >nul 2>&1

echo [*] Instalando dependencias nuevas...
call npm install

if errorlevel 1 (
    echo [!] Error durante la instalación
    pause
    exit /b 1
) else (
    echo [✓] ¡Dependencias reinstaladas correctamente!
)

echo.
echo ============================================
echo   ¡Listo!
echo ============================================
echo.
echo Ahora puedes ejecutar: npm start
echo.
pause
