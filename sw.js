const CACHE_NAME = 'asistencia-mediterraneo-v1';
const ARCHIVOS = [
    'index.html',
    'manifest.json',
    'icon-192.png',
    'icon-512.png'
];

// Instalar: guarda los archivos en caché
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(ARCHIVOS);
        })
    );
});

// Fetch: busca en caché primero, si no, va a internet
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request).then(function(respuesta) {
            return respuesta || fetch(event.request);
        })
    );
});

// Activar: borra cachés viejos
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(key) { return key !== CACHE_NAME; })
                    .map(function(key) { return caches.delete(key); })
            );
        })
    );
});