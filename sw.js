"use strict";

/* Service worker do Financeiro.
   Guarda a casca do app (páginas, manifestos e ícones) e as bibliotecas
   externas (Firebase e jsPDF) em cache para abrir rápido e funcionar
   offline. As chamadas de dados ao Firebase/Firestore são de outra origem
   e passam direto, sem cache — os dados são sempre ao vivo (offline, o
   painel usa a cópia guardada no aparelho e a fila de alterações).

   Build 101 (correção offline, igual à do Meu Estúdio v69): antes a
   navegação era rede-primeiro SEM timeout — com Wi-Fi conectado mas sem
   internet (ou sinal fraco) o fetch ficava pendurado e o painel "nem
   abria", mesmo com a casca em cache; a instalação do cache era atômica
   (um arquivo falhando cancelava tudo); as bibliotecas do Firebase não
   estavam no cache (offline, a tela era "a biblioteca não carregou");
   respostas de erro podiam entrar no cache; e navegar para uma página
   não guardada servia o painel por engano. Agora a navegação espera a
   rede no máximo 2,5 s (6 s num ?v=N novo, para a atualização chegar) e
   cai para a cópia em cache da própria página; cada arquivo é guardado
   por si; só respostas ok entram no cache; as fontes do Google ficam em
   cache próprio para abrir igual offline. */

var BUILD_NO_SW = 101;
var CACHE = "dmf-pwa-v15";
var FONT_CACHE = "dmf-fontes-v1"; /* sobrevive às trocas de versão */
var CORE = [
  "./",
  "./index.html",
  "./admin.html",
  "./apresentacao.html",
  "./manifest.webmanifest",
  "./manifest-admin.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./icon-admin.svg"
];
/* Bibliotecas externas que o painel e o admin carregam: sem elas em
   cache, offline a página abre mas o login/painel não funciona. As URLs
   têm versão fixa, então a cópia em cache é sempre a certa. */
var CDN = [
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"
];
var CDN_HOSTS = ["www.gstatic.com", "cdnjs.cloudflare.com"];

function fetchComTimeout(req, ms) {
  var ctrl = ("AbortController" in self) ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms) : null;
  var opts = ctrl ? { signal: ctrl.signal } : undefined;
  return fetch(req, opts).then(function (res) {
    if (timer) clearTimeout(timer);
    return res;
  }, function (err) {
    if (timer) clearTimeout(timer);
    throw err;
  });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* Cada arquivo por si: se um falhar (404, rede caída no meio), os
         outros — principalmente o index.html e as bibliotecas —
         continuam guardados. cache:"reload" nos arquivos do próprio
         site fura o cache HTTP de 10 min do GitHub Pages, para a cópia
         guardada ser a da versão nova, não a da anterior. */
      var tarefas = CORE.map(function (url) {
        return fetch(url, { cache: "reload" }).then(function (res) {
          if (res && res.ok) return cache.put(url, res);
        }).catch(function () {});
      }).concat(CDN.map(function (url) {
        return fetch(url).then(function (res) {
          if (res && (res.ok || res.type === "opaque")) return cache.put(url, res);
        }).catch(function () {});
      }));
      return Promise.all(tarefas);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.match("./index.html").then(function (shell) {
        if (!shell) return null;
        /* Só apaga os caches antigos se a casca nova está guardada; sem
           ela, o cache antigo continua sendo a reserva offline — nunca
           ficar sem cópia nenhuma. */
        return caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (key) {
            if (key !== CACHE && key !== FONT_CACHE) return caches.delete(key);
          }));
        }).then(function () {
          /* limpa cópias de navegação com ?v=/?check= acumuladas */
          return cache.keys().then(function (reqs) {
            return Promise.all(reqs.map(function (req) {
              if (/[?&](v|check)=/.test(req.url)) return cache.delete(req);
            }));
          });
        });
      });
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  /* Fontes do Google: cache primeiro (abrem igual offline), a rede
     atualiza em segundo plano. Sem cache e sem rede, responde vazio em
     vez de travar a abertura — o painel usa a fonte do aparelho. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(FONT_CACHE).then(function (cache) {
        return cache.match(req).then(function (hit) {
          var rede = fetch(req).then(function (res) {
            if (res && (res.ok || res.type === "opaque")) {
              cache.put(req, res.clone()).catch(function () {});
            }
            return res;
          }).catch(function () { return null; });
          if (hit) return hit;
          return rede.then(function (res) {
            return res || new Response("", { status: 504 });
          });
        });
      })
    );
    return;
  }

  /* Bibliotecas externas (Firebase, jsPDF): cache primeiro — offline
     elas vêm da cópia guardada na instalação. Sem cópia, tenta a rede
     com teto de espera: rede pendurada não pode travar a abertura para
     sempre; estourando o teto, a página mostra o erro de carregamento
     em vez de ficar em branco. */
  if (CDN_HOSTS.indexOf(url.hostname) >= 0) {
    event.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetchComTimeout(req, 8000).then(function (res) {
          if (res && (res.ok || res.type === "opaque")) {
            var copy = res.clone();
            caches.open(CACHE).then(function (cache) {
              cache.put(req, copy).catch(function () {});
            });
          }
          return res;
        }).catch(function () {
          return new Response("", { status: 504 });
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return; // dados do Firebase etc.: direto da rede

  /* Verificação de atualização do painel (index.html?check=...): sempre
     direto da rede, sem ler nem gravar cache — é assim que ele descobre
     se saiu versão nova. Offline, a verificação só falha em silêncio. */
  if (url.searchParams.has("check")) return;

  if (req.mode === "navigate") {
    /* Cada página tem a própria cópia: o painel (raiz ou index.html), o
       admin e a apresentação nunca são confundidos um com o outro. */
    var pagina = "./index.html";
    if (/\/admin\.html$/.test(url.pathname)) pagina = "./admin.html";
    else if (/\/apresentacao\.html$/.test(url.pathname)) pagina = "./apresentacao.html";
    else if (!/\/$/.test(url.pathname) && !/\/index\.html$/.test(url.pathname)) pagina = null;

    /* Rede primeiro (pega a versão nova), mas com teto: 2,5 s na
       navegação comum e 6 s num ?v=N mais novo que este SW (a
       atualização chegando merece esperar um pouco mais). Estourando o
       teto ou sem rede, abre a cópia em cache da própria página. */
    var vParam = parseInt(url.searchParams.get("v") || "0", 10);
    var tetoMs = vParam > BUILD_NO_SW ? 6000 : 2500;
    event.respondWith(
      fetchComTimeout(req, tetoMs).then(function (res) {
        if (!res || !res.ok) throw new Error("http " + (res && res.status));
        if (pagina) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(pagina, copy).catch(function () {});
          });
        }
        return res;
      }).catch(function () {
        var busca = pagina ? caches.match(pagina) : caches.match(req);
        return busca.then(function (hit) {
          if (hit) return hit;
          /* Sem cópia nenhuma (nunca abriu online neste aparelho): avisa
             em vez de mostrar o erro do navegador. */
          return new Response(
            "<!doctype html><html lang=\"pt-BR\"><meta charset=\"utf-8\">" +
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
            "<title>Financeiro</title>" +
            "<body style=\"font-family:system-ui,sans-serif;padding:32px 24px;text-align:center;color:#333\">" +
            "<h2>Financeiro</h2>" +
            "<p>Você está sem internet e o painel ainda não foi guardado neste aparelho.</p>" +
            "<p>Conecte-se à internet e abra o painel uma vez — depois disso ele abre e funciona também sem internet.</p>" +
            "</body></html>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          );
        });
      })
    );
    return;
  }

  /* Demais arquivos do próprio site: cache primeiro, rede atualiza em
     segundo plano; só respostas ok entram no cache. */
  event.respondWith(
    caches.match(req).then(function (hit) {
      var rede = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(req, copy).catch(function () {});
          });
        }
        return res;
      }).catch(function () { return null; });
      if (hit) return hit;
      return rede.then(function (res) {
        return res || new Response("", { status: 504 });
      });
    })
  );
});
