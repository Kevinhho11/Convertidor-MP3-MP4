# 🎵 AutoMP3 - Descargador de Contenido Multimedia

Una aplicación web moderna para descargar música y videos desde YouTube y otras plataformas, con la capacidad de convertir a MP3 o MP4.

**⭐ IMPORTANTE: Esta versión NO necesita instalar yt-dlp ni ningún binario externo. ¡100% seguro!**

## 📋 Características

✅ **Descarga desde YouTube**
- Soporte completo para YouTube
- URLs de videos cortas (youtu.be)
- URLs de videos estándar (youtube.com)

✅ **Formatos disponibles:**
- MP3 (audio comprimido)
- MP4 (video)

✅ **Interfaz moderna y responsiva**
- Diseño atractivo con gradientes
- Funciona en escritorio y móvil
- Interfaz intuitiva

✅ **Historial de descargas**
- Visualiza tus descargas recientes
- Descarga archivos nuevamente
- Elimina archivos que ya no necesitas

✅ **Seguro y privado**
- Ningún binario externo necesario
- Solo librerías de Node.js
- Sin malware, completamente seguro

## 🚀 Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

- **Node.js** (v14 o superior) - [Descargar](https://nodejs.org/)

**¡Eso es todo!** No necesitas instalar yt-dlp, FFmpeg ni ningún otro programa externo. ✅

### Instalación de Node.js (Windows)

1. Ve a [nodejs.org](https://nodejs.org/)
2. Descarga la versión LTS (Recommended for Most Users)
3. Instala normalmente (next, next, finish)
4. Abre PowerShell y verifica:
   ```powershell
   node --version
   npm --version
   ```

## 📦 Instalación del Proyecto

### 1. Clonar o Descargar el Proyecto

```bash
cd c:\AUTOMP3
```

### 2. Instalar Dependencias del Backend

```powershell
cd backend
npm install
```

### 3. Verificar que yt-dlp esté disponible

```powershell
yt-dlp --version
```

## 🎮 Cómo Usar

### 1. Iniciar el Servidor Backend

```powershell
cd c:\AUTOMP3\backend
npm start
```

Deberías ver:
```
🎵 Servidor ejecutándose en http://localhost:3000
📁 Directorio de descargas: c:\AUTOMP3\backend\downloads
```

### 2. Abrir el Frontend

Abre tu navegador web y ve a:
```
http://localhost:3000
```

O abre el archivo `frontend/index.html` directamente (con funcionalidad limitada).

### 3. Descargar Contenido

1. Pega la URL del video/canción en el campo de entrada
2. Haz clic en "Obtener Información"
3. Selecciona el formato (MP3 o MP4)
4. Haz clic en "Descargar"
5. Espera a que se complete la descarga
6. El archivo se descargará automáticamente

## 📝 Estructura del Proyecto

```
AUTOMP3/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── downloads/  (se crea automáticamente)
└── frontend/
    ├── index.html
    ├── styles.css
    └── script.js
```

## ⚙️ Configuración Avanzada

### Cambiar Puerto

En `backend/server.js`, modifica:
```javascript
const PORT = process.env.PORT || 3000;
```

O establece la variable de entorno:
```powershell
$env:PORT = 8080
npm start
```

### Cambiar Directorio de Descargas

En `backend/server.js`, busca:
```javascript
const downloadDir = path.join(__dirname, 'downloads');
```

Y cambia `'downloads'` por tu ruta preferida.

## 🐛 Solución de Problemas

## ⚙️ Configuración Avanzada

### Cambiar Puerto

En `backend/server.js`, modifica:
```javascript
const PORT = process.env.PORT || 3000;
```

O establece la variable de entorno:
```powershell
$env:PORT = 8080
npm start
```

### Cambiar Directorio de Descargas

En `backend/server.js`, busca:
```javascript
const downloadDir = path.join(__dirname, 'downloads');
```

Y cambia `'downloads'` por tu ruta preferida.

## 🐛 Solución de Problemas

### Error: "No se pudo obtener la información"
- **Causa**: La URL de YouTube no es válida o no tiene acceso
- **Solución**: 
  - Intenta con otra URL
  - Verifica que sea un video público en YouTube
  - Algunos videos pueden tener restricciones regionales

### Error: "No se puede descargar de Spotify"
- **Causa**: Spotify tiene restricciones de descarga
- **Solución**: Por ahora la app soporta principalmente YouTube

### El archivo se descarga pero no puedo abrirlo
- **Causa**: Tu reproductor multimedia no soporta el formato
- **Solución**: 
  - Para MP3: Descarga VLC Media Player (gratis)
  - Para MP4: Usa el reproductor de Windows o VLC

### Error: "El servidor no inicia"
- **Solución**:
  - Verifica que Node.js está instalado: `node --version`
  - Navega a: `cd c:\AUTOMP3\backend`
  - Intenta: `npm install && npm start`
  - Si el puerto 3000 está ocupado, cambia el puerto (ver arriba)

### ¿Por qué no puedo descargar de Spotify?
Spotify tiene restricciones legales sobre descargas. Por eso esta aplicación se enfoca en YouTube, que permite descargas si respetas los derechos de autor.

## ⚠️ Aviso Legal

Esta herramienta está diseñada para uso personal. Asegúrate de:
- Respetar los derechos de autor
- No distribuir contenido protegido
- Cumplir con las leyes locales
- Usar solo para contenido que tengas derecho a descargar

## 🔧 Tecnologías Utilizadas

- **Frontend:**
  - HTML5
  - CSS3 (Responsive Design)
  - JavaScript Vanilla

- **Backend:**
  - Node.js
  - Express.js
  - yt-dlp (descarga de contenido)
  - FFmpeg (conversión de formatos)

## 📞 Soporte

Para reportar problemas o sugerir mejoras:
1. Verifica que tienes las dependencias instaladas
2. Revisa los logs del servidor
3. Intenta en una URL diferente

## 📄 Licencia

Este proyecto es de código abierto para uso personal y educativo.

---

**Desarrollado con ❤️ para los amantes de la música y los videos**

**⭐ ¡SIN DEPENDENCIAS EXTERNAS! ⭐ Solo Node.js!**
