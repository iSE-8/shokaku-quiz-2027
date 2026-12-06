/* Local HTML remains usable; only a secure origin supports a service worker. */
if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'});
      // Activate updates only after old windows close, never during a quiz.
      const check = () => registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && navigator.onLine) check();
      });
      window.addEventListener('online', check);
      if (navigator.onLine) check();
    } catch (error) {
      console.warn('PWA setup failed; online quiz remains available.', error);
    }
  });
}
