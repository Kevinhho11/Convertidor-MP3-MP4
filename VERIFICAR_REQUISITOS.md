# Verificador de Requisitos para AutoMP3

Este script verifica que todos los requisitos previos estén instalados correctamente.

## 🔍 Cómo Usar

### Windows PowerShell
```powershell
# Abre PowerShell en la carpeta del proyecto y ejecuta:
.\verificar-requisitos.ps1
```

### Windows CMD
```cmd
REM Abre CMD en la carpeta del proyecto y ejecuta:
verificar-requisitos.bat
```

## ✅ Requisitos que Verifica

- ✓ Node.js (v14+)
- ✓ npm (gestor de paquetes)
- ✓ yt-dlp (descargador de videos)
- ✓ FFmpeg (convertidor de formatos)
- ✓ Espacio en disco disponible

## 📋 Qué hacer si algo falla

### Node.js no instalado
```
Descarga e instala desde: https://nodejs.org/
```

### yt-dlp no instalado
```powershell
# Opción 1: Usando pip
pip install yt-dlp

# Opción 2: Descargar manualmente
# https://github.com/yt-dlp/yt-dlp
```

### FFmpeg no instalado
```powershell
# Opción 1: Usando chocolatey
choco install ffmpeg

# Opción 2: Usando scoop
scoop install ffmpeg

# Opción 3: Descargar manualmente
# https://ffmpeg.org/download.html
```

### Sin espacio en disco
- Libera espacio borrando archivos innecesarios
- Se recomienda mínimo 1-2 GB disponibles

## 🚀 Siguiente Paso

Una vez que todos los requisitos estén instalados:

```
1. Haz doble clic en: instalar.bat
2. Espera a que finalice
3. Haz doble clic en: iniciar.ps1
4. ¡Disfruta!
```

---

Última actualización: Enero 2026
