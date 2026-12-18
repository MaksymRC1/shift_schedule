const CACHE_NAME = 'shift-schedule-cache-v36';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './style.css?v=36',
  './app.js',
  './app.js?v=36',
  './manifest.json',
  './favicon.png',
  './icons/icon.svg',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/qr-code.png'
];

function decodeBase64UrlToBytes(b64url) {
  if (!b64url || b64url.length > 8192 || !/^[A-Za-z0-9_-]+$/.test(b64url)) return null;
  try {
    const padLen = (4 - (b64url.length % 4)) % 4;
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const text = new TextDecoder('utf-8').decode(bytes);
    if (!text.startsWith('BEGIN:VCALENDAR\r\n') || !text.trimEnd().endsWith('END:VCALENDAR')) {
      return null;
    }
    return bytes;
  } catch {
    return null;
  }
}

// Install Event - Cache Core Assets & Skip Waiting Immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activate Event - Clean Up Old Caches & Take Control Immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Offline ICS Generator + Network-First App Shell + Cache-First Icons
self.addEventListener('fetch', (event) => {
  const url = event.request.url;

  if (event.request.method === 'GET') {
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.origin === self.location.origin && parsedUrl.pathname.endsWith('/paes-reminder.ics')) {
        const raw = parsedUrl.searchParams.get('d') || '';
        const bytes = decodeBase64UrlToBytes(raw);
        if (bytes) {
          event.respondWith(
            new Response(bytes, {
              status: 200,
              headers: {
                'Content-Type': 'text/calendar; charset=utf-8',
                'Content-Disposition': 'attachment; filename="paes-shift.ics"',
                'Cache-Control': 'no-store',
                'X-Content-Type-Options': 'nosniff'
              }
            })
          );
          return;
        }
      }
    } catch {
      // Fall through to standard handling
    }
  }

  if (
    url.includes('/api/') ||
    url.includes('/_vercel/') ||
    url.includes('api.telegram.org') ||
    url.includes('api.qrserver.com')
  ) {
    return;
  }

  if (event.request.method !== 'GET') return;

  const isNavigate = event.request.mode === 'navigate';
  let pathname = '';
  try {
    pathname = new URL(url).pathname;
  } catch {
    pathname = '';
  }

  const isAppShell =
    isNavigate ||
    pathname === '/' ||
    pathname.endsWith('.html') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.json');

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      const cacheKey = isNavigate ? './index.html' : event.request;

      if (isAppShell) {
        return fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200 && url.startsWith(self.location.origin)) {
              cache.put(cacheKey, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {
            return cache.match(cacheKey).then((exact) => {
              if (exact) return exact;
              return cache.match(cacheKey, { ignoreSearch: true }).then((fallback) => {
                if (fallback) return fallback;
                if (isNavigate) return cache.match('./index.html');
                return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
              });
            });
          });
      }

      return cache.match(cacheKey).then((cachedResponse) => {
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200 && url.startsWith(self.location.origin)) {
              cache.put(cacheKey, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {
            return cachedResponse || new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
          });

        return cachedResponse || fetchPromise;
      });
    })
  );
});
