/* BLOOM: offline mode. Registers the service worker (sw.js) and tells her when the connection changes. */
(function () {
'use strict';
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.addEventListener('offline', () => toast('You are offline. Bloom still works.'));
window.addEventListener('online', () => toast('Back online.'));
})();
