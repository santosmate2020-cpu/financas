// Recebe os avisos de vencimento com o app fechado. Não guarda páginas nem dados: o app
// continua sempre abrindo a versão mais nova, direto da internet.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('push', (evento) => {
  let aviso = {}
  try { aviso = evento.data.json() } catch { /* sem texto: mostra o padrão */ }
  evento.waitUntil(self.registration.showNotification(aviso.titulo || 'Finanças do Casal', {
    body: aviso.corpo || 'Abra o app para ver o que está vencendo.',
    icon: 'icone-192.png',
    lang: 'pt-BR',
    tag: 'vencimentos',
    renotify: true,
  }))
})

self.addEventListener('notificationclick', (evento) => {
  evento.notification.close()
  const destino = `${self.registration.scope}#/baixar`
  evento.waitUntil((async () => {
    const janelas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const aberta = janelas.find((j) => j.url.startsWith(self.registration.scope))
    if (!aberta) return self.clients.openWindow(destino)
    aberta.postMessage({ abrir: '/baixar' })
    await aberta.focus()
  })())
})
