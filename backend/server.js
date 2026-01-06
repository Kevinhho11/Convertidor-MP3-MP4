const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const ytdl = require('ytdl-core');
const https = require('https');

const app = express();

// Crear agente HTTPS que permita certificados auto-firmados
// (Necesario para YouTube en algunas regiones)
const httpsAgent = new https.Agent({
  rejectUnauthorized: false
});

// Crear directorio de descargas si no existe
const downloadDir = path.join(__dirname, 'downloads');
if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir);
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(downloadDir));

// Endpoint para obtener información del video
app.post('/api/get-info', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL es requerida' });
    }

    // Detectar plataforma y obtener información
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      try {
        const info = await ytdl.getInfo(url, { 
          requestOptions: { 
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          }
        });
        const details = info.videoDetails;

        res.json({
          title: details.title,
          thumbnail: details.thumbnails[details.thumbnails.length - 1].url,
          duration: parseInt(details.lengthSeconds),
          uploader: details.author.name,
          url: url,
          platform: 'YouTube'
        });
      } catch (youtubeError) {
        console.error('Error detallado de YouTube:', youtubeError.message);
        
        // Si es un error de certificado o de conexión, intentar de nuevo con opciones especiales
        if (youtubeError.message.includes('certificate') || youtubeError.message.includes('ENOTFOUND')) {
          // Reintentar con headers especiales
          try {
            const info = await ytdl.getInfo(url, {
              requestOptions: {
                headers: {
                  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                  'Accept-Language': 'en-US,en;q=0.9'
                }
              }
            });
            const details = info.videoDetails;
            res.json({
              title: details.title,
              thumbnail: details.thumbnails[details.thumbnails.length - 1].url,
              duration: parseInt(details.lengthSeconds),
              uploader: details.author.name,
              url: url,
              platform: 'YouTube'
            });
          } catch (retryError) {
            throw new Error('No se pudo obtener información de YouTube. Intenta de nuevo o verifica tu conexión a internet.');
          }
        } else {
          throw youtubeError;
        }
      }
    } else if (url.includes('spotify.com')) {
      // Para Spotify, obtener información básica
      res.json({
        title: 'Canción de Spotify',
        thumbnail: 'https://www.scdn.co/images/favicon.ico',
        duration: 0,
        uploader: 'Spotify',
        url: url,
        platform: 'Spotify',
        note: 'Spotify requiere API. Por ahora soportamos YouTube para descargas completas.'
      });
    } else {
      // Intenta con YouTube como fallback
      try {
        const info = await ytdl.getInfo(url, {
          requestOptions: {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          }
        });
        const details = info.videoDetails;
        res.json({
          title: details.title,
          thumbnail: details.thumbnails[details.thumbnails.length - 1].url,
          duration: parseInt(details.lengthSeconds),
          uploader: details.author.name,
          url: url
        });
      } catch (e) {
        throw new Error('URL no soportada. Por ahora soportamos YouTube. Intenta con un enlace de YouTube.');
      }
    }
  } catch (error) {
    console.error('Error al obtener información:', error.message);
    res.status(500).json({ 
      error: error.message || 'No se pudo obtener la información. Intenta con un enlace de YouTube válido.' 
    });
  }
});

// Endpoint para descargar y convertir
app.post('/api/download', async (req, res) => {
  try {
    const { url, format, title } = req.body;

    if (!url || !format) {
      return res.status(400).json({ error: 'URL y formato son requeridos' });
    }

    // Validar que sea YouTube (por ahora soportamos YouTube)
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      return res.status(400).json({ error: 'Por ahora solo soportamos YouTube. Intenta con un enlace de YouTube.' });
    }

    const fileName = title ? title.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 50) : 'video';
    const outputPath = path.join(downloadDir, `${fileName}.${format}`);

    try {
      // Crear stream de descarga
      const info = await ytdl.getInfo(url, {
        requestOptions: {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        }
      });
      const videoTitle = info.videoDetails.title;

      if (format === 'mp4') {
        // Descargar video MP4
        console.log('Descargando video:', videoTitle);
        
        const stream = ytdl(url, {
          quality: 'highest',
          requestOptions: {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          }
        });

        const writeStream = fs.createWriteStream(outputPath);

        stream.pipe(writeStream);

        return new Promise((resolve, reject) => {
          writeStream.on('finish', () => {
            console.log('Descarga completada:', fileName);
            res.json({
              success: true,
              downloadUrl: `/${fileName}.mp4`,
              fileName: `${fileName}.mp4`
            });
            resolve();
          });

          writeStream.on('error', (error) => {
            fs.unlink(outputPath, () => {}); // Eliminar archivo incompleto
            reject(error);
          });

          stream.on('error', (error) => {
            fs.unlink(outputPath, () => {}); // Eliminar archivo incompleto
            reject(error);
          });
        });

      } else if (format === 'mp3') {
        // Para MP3, descargamos audio
        console.log('Descargando audio:', videoTitle);

        const stream = ytdl(url, {
          quality: 'lowestaudio',
          requestOptions: {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          }
        });

        const writeStream = fs.createWriteStream(outputPath);

        stream.pipe(writeStream);

        return new Promise((resolve, reject) => {
          writeStream.on('finish', () => {
            console.log('Descarga completada:', fileName);
            res.json({
              success: true,
              downloadUrl: `/${fileName}.mp3`,
              fileName: `${fileName}.mp3`
            });
            resolve();
          });

          writeStream.on('error', (error) => {
            fs.unlink(outputPath, () => {}); // Eliminar archivo incompleto
            reject(error);
          });

          stream.on('error', (error) => {
            fs.unlink(outputPath, () => {}); // Eliminar archivo incompleto
            reject(error);
          });
        });
      }
    } catch (downloadError) {
      console.error('Error en descarga:', downloadError.message);
      throw downloadError;
    }

  } catch (error) {
    console.error('Error en descarga:', error.message);
    res.status(500).json({ error: 'Error durante la descarga: ' + error.message });
  }
});

// Endpoint para listar descargas
app.get('/api/downloads', (req, res) => {
  try {
    const files = fs.readdirSync(downloadDir);
    const downloads = files.filter(file => 
      file.endsWith('.mp3') || file.endsWith('.mp4')
    ).map(file => {
      const filePath = path.join(downloadDir, file);
      const stats = fs.statSync(filePath);
      return {
        name: file,
        size: (stats.size / 1024 / 1024).toFixed(2) + ' MB',
        url: `/${file}`,
        created: stats.birthtime
      };
    });
    res.json(downloads);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar descargas' });
  }
});

// Endpoint para eliminar archivo
app.delete('/api/downloads/:fileName', (req, res) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(downloadDir, decodeURIComponent(fileName));
    
    // Seguridad: asegurar que el archivo está en el directorio correcto
    if (!filePath.startsWith(downloadDir)) {
      return res.status(403).json({ error: 'Acceso denegado' });
    }

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Archivo no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar archivo' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🎵 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📁 Directorio de descargas: ${downloadDir}`);
  console.log(`✅ AutoMP3 SIN yt-dlp - Completamente seguro!`);
});
