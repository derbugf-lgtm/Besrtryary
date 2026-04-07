const CACHE_NAME = 'bestiary-v1';
const ASSETS = [
  './index.html',
  './manifest.json'
];

// Установка приложения и сохранение файлов
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Работа в офлайн-режиме
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
