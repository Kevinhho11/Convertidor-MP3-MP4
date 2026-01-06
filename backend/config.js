// Configuración de la aplicación AutoMP3
// Modifica este archivo para personalizar el comportamiento

const CONFIG = {
  // Servidor
  SERVER: {
    PORT: 3000,
    HOST: 'localhost',
    TIMEOUT: 300000, // 5 minutos en milisegundos
  },

  // Descargas
  DOWNLOADS: {
    DIRECTORY: './downloads',
    AUTO_DELETE_AFTER_DAYS: 30, // Eliminar automáticamente después de N días
    MAX_FILE_SIZE: null, // null = sin límite, o en bytes
  },

  // Audio (MP3)
  AUDIO: {
    QUALITY: '192', // kbps: 128, 192, 256, 320
    FORMAT: 'mp3',
  },

  // Video (MP4)
  VIDEO: {
    QUALITY: 'best', // best, worst
    FORMAT: 'mp4',
  },

  // Plataformas habilitadas
  PLATFORMS: {
    YOUTUBE: true,
    SPOTIFY: true,
    DAILYMOTION: true,
    VIMEO: true,
    SOUNDCLOUD: true,
    OTHER: true, // Otras plataformas soportadas por yt-dlp
  },

  // Seguridad
  SECURITY: {
    CORS_ENABLED: true,
    CORS_ORIGIN: '*',
    REQUEST_SIZE_LIMIT: '50mb',
    SANITIZE_FILENAMES: true,
  },

  // Logging
  DEBUG: false,
  LOG_LEVEL: 'info', // debug, info, warn, error

  // Interfaz de Usuario
  UI: {
    THEME: 'dark', // dark, light
    SHOW_THUMBNAILS: true,
    SHOW_FILE_SIZE: true,
    SHOW_UPLOAD_DATE: true,
  }
};

// No modifiques esto a menos que sepas lo que haces
module.exports = CONFIG;
