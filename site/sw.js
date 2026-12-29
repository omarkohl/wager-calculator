// Replaces the service worker of the retired app, which would otherwise keep
// serving the old app from its cache. Keep this file as long as the redirect.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(names.map(name => caches.delete(name)))
      await self.registration.unregister()
      const windows = await self.clients.matchAll({ type: 'window' })
      for (const client of windows) {
        // Navigating to the same URL with a #fragment would not reload the
        // page, so add a query parameter.
        const url = new URL(client.url)
        url.searchParams.set('moved', '1')
        client.navigate(url.href)
      }
    })()
  )
})
