// Función para limpiar caché y forzar actualización
function limpiarCacheYActualizar() {
    // Mostrar feedback visual
    const boton = document.getElementById('reload-button');
    boton.textContent = 'Actualizando...';
    boton.style.backgroundColor = '#ff6b35';
    boton.disabled = true;
    
    // Limpiar caché del navegador
    if ('caches' in window) {
        caches.keys().then(function(names) {
            for (let name of names) {
                caches.delete(name);
            }
        });
    }
    
    // Pequeña pausa para mostrar el feedback
    setTimeout(() => {
        // Forzar recarga completa sin caché
        window.location.reload(true);
    }, 500);
}

// Ejecutar automáticamente al cargar la página
window.addEventListener('load', function() {
    // Verificar si es la primera vez que carga o si hay parámetro de versión
    const urlParams = new URLSearchParams(window.location.search);
    const version = urlParams.get('v');
    
    // Si no hay versión en la URL, agregar timestamp para evitar caché
    if (!version) {
        const timestamp = Date.now();
        const newUrl = window.location.href.split('?')[0] + '?v=' + timestamp;
        window.location.href = newUrl;
    }
});

// Botón manual de actualización
document.getElementById('reload-button').addEventListener('click', function() {
    limpiarCacheYActualizar();
});