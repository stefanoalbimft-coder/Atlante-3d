// Atlante 3D Realistic V50.1 — online preview, network only.
// This worker replaces older workers at this path, without touching other projects.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
// No fetch listener: no cached HTML or models are served by this worker.
