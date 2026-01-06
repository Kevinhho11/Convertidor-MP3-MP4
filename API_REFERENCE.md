# 📡 AutoMP3 - Referencia de API

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### 1. Obtener Información del Video/Canción

**GET/POST**: `/get-info`

**Descripción**: Obtiene información del video/canción de la URL proporcionada

**Request**:
```json
{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

**Response (200)**:
```json
{
  "title": "Rick Astley - Never Gonna Give You Up",
  "thumbnail": "https://...",
  "duration": 212,
  "uploader": "Rick Astley",
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

**Response (500)**:
```json
{
  "error": "No se pudo obtener la información del video/canción"
}
```

---

### 2. Descargar y Convertir

**POST**: `/download`

**Descripción**: Descarga el video/canción y lo convierte al formato especificado

**Request**:
```json
{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "format": "mp3",
  "title": "Rick Astley - Never Gonna Give You Up"
}
```

**Parameters**:
- `url` (string, requerido): URL del video/canción
- `format` (string, requerido): `mp3` o `mp4`
- `title` (string, opcional): Nombre del archivo

**Response (200)**:
```json
{
  "success": true,
  "downloadUrl": "/rick_astley_never_gonna_give_you_up.mp3",
  "fileName": "rick_astley_never_gonna_give_you_up.mp3"
}
```

**Response (500)**:
```json
{
  "error": "Error durante la descarga: ..."
}
```

---

### 3. Listar Descargas

**GET**: `/downloads`

**Descripción**: Obtiene la lista de descargas guardadas

**Response (200)**:
```json
[
  {
    "name": "rick_astley.mp3",
    "size": "3.50 MB",
    "url": "/rick_astley.mp3",
    "created": "2026-01-06T10:30:00.000Z"
  },
  {
    "name": "video_clip.mp4",
    "size": "125.80 MB",
    "url": "/video_clip.mp4",
    "created": "2026-01-06T09:15:00.000Z"
  }
]
```

---

### 4. Eliminar Descarga

**DELETE**: `/downloads/:fileName`

**Descripción**: Elimina un archivo descargado

**Parameters**:
- `fileName` (string, requerido): Nombre del archivo (URL encoded)

**Response (200)**:
```json
{
  "success": true
}
```

**Response (404)**:
```json
{
  "error": "Archivo no encontrado"
}
```

**Response (403)**:
```json
{
  "error": "Acceso denegado"
}
```

---

## Ejemplos de Uso

### Con cURL

```bash
# Obtener información
curl -X POST http://localhost:3000/api/get-info \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}'

# Descargar como MP3
curl -X POST http://localhost:3000/api/download \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ","format":"mp3"}'

# Listar descargas
curl http://localhost:3000/api/downloads

# Eliminar descarga
curl -X DELETE http://localhost:3000/api/downloads/archivo.mp3
```

### Con JavaScript

```javascript
// Obtener información
const response = await fetch('http://localhost:3000/api/get-info', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://www.youtube.com/watch?v=...' })
});
const info = await response.json();
```

---

## Códigos de Error

| Código | Descripción |
|--------|------------|
| 200 | Solicitud exitosa |
| 400 | Solicitud inválida (parámetros faltantes) |
| 403 | Acceso denegado |
| 404 | Recurso no encontrado |
| 500 | Error del servidor |

---

## Límites y Consideraciones

- **Timeout**: 5 minutos (300,000 ms) para descargas
- **Tamaño máximo de payload**: 50 MB
- **Formatos soportados**: MP3, MP4
- **Plataformas**: YouTube, Spotify, Dailymotion, Vimeo, SoundCloud, etc.

---

## CORS

El servidor permite solicitudes desde:
```
*
```

Para cambiar esto, modifica en `server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://tudominio.com']
}));
```
