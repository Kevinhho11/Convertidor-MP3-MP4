const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const urlInput = document.getElementById('urlInput');
const infoBtn = document.getElementById('infoBtn');
const downloadBtn = document.getElementById('downloadBtn');
const infoSection = document.getElementById('infoSection');
const loadingSection = document.getElementById('loadingSection');
const successSection = document.getElementById('successSection');
const errorSection = document.getElementById('errorSection');
const downloadsList = document.getElementById('downloadsList');
const downloadLink = document.getElementById('downloadLink');

// Event Listeners
infoBtn.addEventListener('click', getVideoInfo);
downloadBtn.addEventListener('click', downloadFile);
document.addEventListener('DOMContentLoaded', loadDownloads);

// Obtener información del video
async function getVideoInfo() {
    const url = urlInput.value.trim();

    if (!url) {
        showError('Por favor, ingresa una URL válida de YouTube');
        return;
    }

    try {
        showLoading();

        const response = await fetch(`${API_URL}/get-info`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al obtener información');
        }

        displayVideoInfo(data);
        hideLoading();
        showInfo();

    } catch (error) {
        hideLoading();
        let errorMessage = error.message;
        
        // Mejorar mensajes de error específicos
        if (errorMessage.includes('certificate')) {
            errorMessage = 'Problema de certificado SSL. Intenta de nuevo o verifica tu conexión a internet.';
        } else if (errorMessage.includes('ENOTFOUND') || errorMessage.includes('getaddrinfo')) {
            errorMessage = 'No hay conexión a internet. Verifica que estés conectado.';
        } else if (errorMessage.includes('YouTube')) {
            errorMessage = 'Verifica que sea un enlace válido de YouTube (youtube.com o youtu.be)';
        }
        
        showError(errorMessage);
        console.error('Error completo:', error);
    }
}

// Mostrar información del video
function displayVideoInfo(info) {
    document.getElementById('thumbnail').src = info.thumbnail || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%23282828" width="150" height="150"/%3E%3C/svg%3E';
    document.getElementById('videoTitle').textContent = info.title || 'Sin título';
    document.getElementById('videoUploader').textContent = `👤 ${info.uploader || 'Canal desconocido'}`;
    
    const minutes = Math.floor((info.duration || 0) / 60);
    const seconds = (info.duration || 0) % 60;
    document.getElementById('videoDuration').textContent = `⏱️ Duración: ${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Descargar archivo
async function downloadFile() {
    const url = urlInput.value.trim();
    const format = document.querySelector('input[name="format"]:checked').value;
    const title = document.getElementById('videoTitle').textContent;

    if (!url || !format) {
        showError('Selecciona un formato antes de descargar');
        return;
    }

    try {
        downloadBtn.disabled = true;
        showLoading();

        const response = await fetch(`${API_URL}/download`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url, format, title })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error en la descarga');
        }

        hideLoading();
        showSuccess(data.downloadUrl, data.fileName);
        resetForm();
        await new Promise(resolve => setTimeout(resolve, 2000));
        loadDownloads();

    } catch (error) {
        hideLoading();
        let errorMessage = error.message;
        
        // Mejorar mensajes de error específicos
        if (errorMessage.includes('certificate')) {
            errorMessage = 'Problema de certificado. Intenta de nuevo en unos momentos.';
        } else if (errorMessage.includes('ENOTFOUND')) {
            errorMessage = 'Problema de conexión. Verifica tu internet e intenta de nuevo.';
        }
        
        showError(errorMessage || 'Error al descargar el archivo. Intenta de nuevo.');
        console.error(error);
    } finally {
        downloadBtn.disabled = false;
    }
}

// Cargar descargas previas
async function loadDownloads() {
    try {
        const response = await fetch(`${API_URL}/downloads`);
        const downloads = await response.json();

        if (downloads.length === 0) {
            downloadsList.innerHTML = '<p class="empty-state">No hay descargas aún</p>';
            return;
        }

        downloadsList.innerHTML = downloads
            .sort((a, b) => new Date(b.created) - new Date(a.created))
            .map(download => `
                <div class="download-item">
                    <div class="download-info">
                        <h4>📁 ${decodeURIComponent(download.name)}</h4>
                        <p>Tamaño: ${download.size} | Descargado: ${new Date(download.created).toLocaleString('es-ES')}</p>
                    </div>
                    <div class="download-actions">
                        <a href="${download.url}" download class="btn btn-primary" style="margin: 0;">Descargar</a>
                        <button class="btn btn-danger" onclick="deleteDownload('${encodeURIComponent(download.name)}')">Eliminar</button>
                    </div>
                </div>
            `).join('');

    } catch (error) {
        downloadsList.innerHTML = '<p class="empty-state">Error al cargar las descargas</p>';
        console.error(error);
    }
}

// Eliminar descarga
async function deleteDownload(fileName) {
    if (!confirm('¿Estás seguro de que quieres eliminar este archivo?')) return;

    try {
        const response = await fetch(`${API_URL}/downloads/${fileName}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadDownloads();
        } else {
            showError('No se pudo eliminar el archivo');
        }
    } catch (error) {
        showError('Error al eliminar el archivo');
        console.error(error);
    }
}

// Funciones de UI
function showInfo() {
    infoSection.classList.remove('hidden');
}

function hideInfo() {
    infoSection.classList.add('hidden');
}

function showLoading() {
    loadingSection.classList.remove('hidden');
    successSection.classList.add('hidden');
    errorSection.classList.add('hidden');
}

function hideLoading() {
    loadingSection.classList.add('hidden');
}

function showSuccess(url, fileName) {
    downloadLink.href = url;
    downloadLink.download = fileName;
    successSection.classList.remove('hidden');
    errorSection.classList.add('hidden');
    infoSection.classList.add('hidden');
}

function showError(message) {
    document.getElementById('errorMessage').textContent = '❌ ' + message;
    errorSection.classList.remove('hidden');
    successSection.classList.add('hidden');
    loadingSection.classList.add('hidden');
}

function resetForm() {
    urlInput.value = '';
    hideInfo();
    successSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    downloadBtn.disabled = false;
}
