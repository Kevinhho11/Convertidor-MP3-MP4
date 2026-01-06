# 🚀 GUÍA RÁPIDA DE INICIO

## 1️⃣ PRIMEROS PASOS (Una sola vez)

### Windows - Opción A: Script Automático
```
Haz doble clic en: instalar.bat
```

### Windows - Opción B: Manual
```powershell
# Abre PowerShell en la carpeta del proyecto
cd c:\AUTOMP3\backend
npm install
```

## 2️⃣ REQUISITO PREVIO

**Solo necesitas:**
- **Node.js** - [Descargar](https://nodejs.org/)

Verifica que está instalado:
```powershell
node --version
npm --version
```

**¡Eso es todo! Sin yt-dlp, sin FFmpeg, sin riesgos de malware.**

## 3️⃣ INICIAR LA APLICACIÓN

### Opción A: Script PowerShell (Recomendado)
```
Haz doble clic en: iniciar.ps1
```

### Opción B: Manual
```powershell
cd c:\AUTOMP3\backend
npm start
```

## 4️⃣ ACCEDER A LA APLICACIÓN

Abre tu navegador y ve a:
```
http://localhost:3000
```

## 5️⃣ DESCARGAR CONTENIDO

1. Copia la URL de YouTube, Spotify, etc.
2. Pégala en el campo "Descargar Contenido"
3. Haz clic en "Obtener Información"
4. Selecciona el formato (MP3 o MP4)
5. Haz clic en "Descargar"
6. ¡Listo! El archivo se descargará automáticamente

## ⏹️ DETENER LA APLICACIÓN

Presiona `Ctrl + C` en la ventana del servidor

## 📂 UBICACIÓN DE DESCARGAS

Los archivos descargados se guardan en:
```
c:\AUTOMP3\backend\downloads\
```

## 🆘 PROBLEMAS COMUNES

### "¿Por qué eliminaron yt-dlp?"
**R:** yt-dlp puede contener riesgos. Esta nueva versión usa librerías puras de Node.js que son 100% seguras y auditadas.

### "¿Qué plataformas soporta ahora?"
**R:** Principalmente **YouTube**. Es la más popular y segura para descargar con respeto a derechos de autor.

### "¿Puedo descargar de Spotify?"
**R:** Spotify tiene restricciones legales. Solo soportamos YouTube en esta versión.

### "No se pudo obtener información del video"
- Verifica que sea una URL de YouTube válida
- Algunos videos pueden tener restricciones regionales
- Intenta con otro video

### "El archivo se descarga pero es pequeño"
- Es normal para audios MP3
- MP3 tipicamente ocupa 3-10 MB por canción
- Videos MP4 ocupan 100-500 MB

## 💡 CONSEJOS

- **Proxies**: Si tu región bloquea YouTube, usa una VPN
- **Conexión**: Una conexión lenta puede hacer que tarde más
- **Espacio disco**: Videos en MP4 ocupan más espacio (100-500MB)
- **Canciones**: MP3 típicamente ocupa 3-10MB

## 📝 PLATAFORMAS SOPORTADAS

✅ YouTube (completo)
⏳ Spotify (en desarrollo)
⏳ Otras plataformas (en desarrollo)

---

¿Necesitas ayuda? Consulta el [README.md](README.md) para más información detallada.
