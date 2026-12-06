/* Kubelo, testsiden: TESTSIDE_GAMMEL_SW_FJERNER_SEG (build/testside.ts, Wing 06.12.2026). */
// Appen lå på /kube-test/ til 06.12.2026, og tjenestearbeideren dens tok alle sidebesøk under /kube-test/. Nå ligger forsiden her og appen på /kube-test/play/, med sin egen.
// Denne versjonen tar over, sletter den gamle appens lagre, avregistrerer seg og laster de skjulte sidene den styrte, på nytt fra nettet. En side som synes, røres ikke.
const GAMMEL = "/kube-test/";
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const navn = await caches.keys().catch(() => []);
      await Promise.all(navn.filter((k) => k.startsWith('kube:' + GAMMEL + ':') || k === 'kube-steder:' + GAMMEL).map((k) => caches.delete(k).catch(() => false)));
      await self.registration.unregister().catch(() => false);
      // Bare faner som er skjult, lastes på nytt (Wing 06.12): en fane som synes, lastes aldri på nytt mens noen ser på den. Den får forsiden neste gang den lastes, for da er denne borte.
      const sider = await self.clients.matchAll({ type: 'window' }).catch(() => []);
      await Promise.all(sider.filter((c) => c.visibilityState === 'hidden').map((c) => c.navigate(c.url).catch(() => null)));
    })(),
  );
});
