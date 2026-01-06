# 🔧 Solución de Errores de Certificado y Conexión

## Problema: "self-signed certificate in certificate chain"

Este error ocurre cuando:
- YouTube tiene certificados SSL especiales en algunas regiones
- Tu conexión pasa por un proxy o firewall
- Tu antivirus está interceptando conexiones HTTPS

## ✅ Soluciones (en orden):

### Solución 1: Reintentar
- Simplemente intenta de nuevo haciendo clic en "Obtener Información"
- A veces es un error temporal

### Solución 2: Esperar unos minutos
- A veces YouTube bloquea temporalmente las conexiones
- Espera 5-10 minutos e intenta de nuevo

### Solución 3: Cambiar DNS (Si usas conexión corporativa/escolar)
```
Cambiar DNS a:
- 8.8.8.8 (Google DNS)
- 1.1.1.1 (Cloudflare DNS)
```

### Solución 4: Desactivar Antivirus temporalmente
- Algunos antivirus bloquean conexiones a YouTube
- Intenta desactivarlo temporalmente

### Solución 5: Usar VPN
- Si YouTube está bloqueado en tu región
- Usa una VPN gratuita como:
  - ProtonVPN
  - Windscribe
  - Hotspot Shield

### Solución 6: Actualizar Node.js
```powershell
# En PowerShell:
node --version

# Si tienes versión antigua (< 14), descarga la nueva desde:
# https://nodejs.org/
```

### Solución 7: Verificar Internet
```powershell
# En PowerShell, verifica que puedas acceder a YouTube:
powershell -Command "Invoke-WebRequest -Uri 'https://www.youtube.com' | Select-Object StatusCode"

# Deberías ver: 200 (significa que está disponible)
```

## Para URLs de Spotify:

Spotify tiene restricciones legales. Solo soportamos YouTube por ahora.

**Alternativa**: Si quieres un video de una canción:
1. Busca "Canción + lyrics video" en YouTube
2. Copia ese enlace
3. ¡Listo! Descárgalo con AutoMP3

## Problemas comunes y soluciones rápidas:

| Error | Causa | Solución |
|-------|-------|----------|
| Certificate chain | SSL/TLS | Reintentar o esperar |
| ENOTFOUND | Sin internet | Verifica conexión |
| Rate limit | YouTube bloquea | Espera 10 minutos |
| Video privado | Video bloqueado | Intenta otro video |
| Video eliminado | No existe | Verifica el enlace |

## ¿Nada funciona?

1. Reinicia tu computadora
2. Reinicia tu router/módem
3. Intenta con un video diferente
4. Usa una VPN
5. Intenta en otra red (WiFi diferente/datos móviles)
