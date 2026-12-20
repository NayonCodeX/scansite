"use strict";
/* ScanSite PWA service worker v3 (2026-12-20).
   Network-first for same-origin GET so the website-only scanner and
   auto-scan always run fresh code online; cached shell is only an
   offline fallback. Cross-origin scanner API calls are never cached. */
var CACHE_VERSION="scansite-v3";
var APP_SHELL=["./","./index.html","./manifest.json","./icon.svg","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE_VERSION).then(function(c){return c.addAll(APP_SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return x===CACHE_VERSION?null:caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;var u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
e.respondWith(fetch(e.request).then(function(r){if(r&&r.ok){var c=r.clone();caches.open(CACHE_VERSION).then(function(cache){cache.put(e.request,c);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("./index.html");});}));});
