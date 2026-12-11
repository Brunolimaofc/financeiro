"use strict";

/* Service worker do Financeiro.
   Guarda a casca do app (página, manifest e ícones) em cache para abrir
   rápido e funcionar offline. As chamadas ao Firebase/Firestore são de
   outra origem e passam direto, sem cache — os dados são sempre ao vivo. */

var CACHE = "dmf-pwa-v13";
var CORE = [
  "./index.html",
  "./admin.html",
  "./manifest.webmanifest",
  "./manifest-admin.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./icon-admin.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key !== CACHE) return caches.delete(key);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Firebase, fontes etc.: direto da rede

  // Verificação de atualização do painel (index.html?check=...): sempre
  // direto da rede, sem ler nem gravar cache — é assim que ele descobre
  // se saiu versão nova. Offline, a verificação só falha em silêncio.
  if (url.searchParams.has("check")) return;

  // Navegação: rede primeiro (pega a versão nova) e cache como reserva offline.
  // Cada página é guardada sob a própria URL (antes tudo caía em
  // "./index.html" e navegar para o admin sobrescrevia o painel em cache).
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match("./index.html");
        });
      })
    );
    return;
  }

  // Demais arquivos do próprio site: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      });
    })
  );
});
