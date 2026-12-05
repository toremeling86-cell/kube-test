// Lagringen på opprinnelsen (Wing 04.12, oppstart-maaling-0412.md §2 og §6): en kopi av alt appen kan skrive (localStorage, sessionStorage,
// IndexedDB, Cache Storage og tjenestearbeiderne), og en vei tilbake. Målingen går bare i en tom opprinnelse (inkognito), gir hver versjon sin
// egen lagring, og tømmer alt etter siste start.

const LS_FLAGG = 'oppstart.maaling.uferdig';
const BACKUP_DB = 'oppstart-maaling-kopi';

const lesStore = (s) => {
  const ut = {};
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i);
    if (k !== null && k !== LS_FLAGG) ut[k] = s.getItem(k);
  }
  return ut;
};
const skrivStore = (s, data) => {
  const behold = s.getItem(LS_FLAGG);
  s.clear();
  for (const [k, v] of Object.entries(data)) s.setItem(k, v);
  if (behold !== null && s === localStorage) s.setItem(LS_FLAGG, behold);
};

const req = (r) => new Promise((ok, feil) => { r.onsuccess = () => ok(r.result); r.onerror = () => feil(r.error); });
const ferdig = (tx) => new Promise((ok, feil) => { tx.oncomplete = () => ok(); tx.onerror = () => feil(tx.error); tx.onabort = () => feil(tx.error); });

/** Alle databasene (utenom kopien vår) med lagrene, indeksene og alle postene. */
async function lesIdb() {
  if (!indexedDB.databases) return [];
  const ut = [];
  for (const { name, version } of await indexedDB.databases()) {
    if (!name || name === BACKUP_DB) continue;
    const db = await req(indexedDB.open(name, version));
    const lagre = [];
    for (const navn of db.objectStoreNames) {
      const tx = db.transaction(navn, 'readonly');
      const st = tx.objectStore(navn);
      const indekser = [...st.indexNames].map((i) => { const ix = st.index(i); return { navn: i, keyPath: ix.keyPath, unique: ix.unique, multiEntry: ix.multiEntry }; });
      const nokler = await req(st.getAllKeys());
      const verdier = await req(st.getAll());
      lagre.push({ navn, keyPath: st.keyPath, autoIncrement: st.autoIncrement, indekser, poster: nokler.map((k, i) => [k, verdier[i]]) });
      await ferdig(tx);
    }
    db.close();
    ut.push({ name, version, lagre });
  }
  return ut;
}

const slettDb = (name) => new Promise((ok) => { const r = indexedDB.deleteDatabase(name); r.onsuccess = r.onerror = r.onblocked = () => ok(); });

async function skrivIdb(dbs) {
  if (indexedDB.databases) for (const { name } of await indexedDB.databases()) if (name && name !== BACKUP_DB) await slettDb(name);
  for (const d of dbs) {
    const r = indexedDB.open(d.name, d.version);
    r.onupgradeneeded = () => {
      const db = r.result;
      for (const l of d.lagre) {
        const st = db.createObjectStore(l.navn, { keyPath: l.keyPath ?? undefined, autoIncrement: l.autoIncrement });
        for (const i of l.indekser) st.createIndex(i.navn, i.keyPath, { unique: i.unique, multiEntry: i.multiEntry });
      }
    };
    const db = await req(r);
    for (const l of d.lagre) {
      const tx = db.transaction(l.navn, 'readwrite');
      const st = tx.objectStore(l.navn);
      for (const [k, v] of l.poster) (l.keyPath === null ? st.put(v, k) : st.put(v));
      await ferdig(tx);
    }
    db.close();
  }
}

async function lesCacher() {
  if (!('caches' in self)) return [];
  const ut = [];
  for (const navn of await caches.keys()) {
    const c = await caches.open(navn);
    const poster = [];
    for (const rq of await c.keys()) {
      const rs = await c.match(rq);
      if (!rs) continue;
      poster.push({ url: rq.url, status: rs.status, statusText: rs.statusText, headers: [...rs.headers], kropp: await rs.blob() });
    }
    ut.push({ navn, poster });
  }
  return ut;
}

async function skrivCacher(cs) {
  if (!('caches' in self)) return;
  for (const navn of await caches.keys()) await caches.delete(navn);
  for (const { navn, poster } of cs) {
    const c = await caches.open(navn);
    for (const p of poster) await c.put(p.url, new Response(p.kropp, { status: p.status, statusText: p.statusText, headers: p.headers }));
  }
}

const sw = () => ('serviceWorker' in navigator ? navigator.serviceWorker : null);
async function lesSw() {
  const s = sw();
  return s ? (await s.getRegistrations()).map((r) => r.scope) : [];
}
/** Tjenestearbeidere som ikke fantes i kopien, tas bort. De som fantes, står (de kan ikke gjenskapes fra en kopi, men målingen rører dem ikke: byggene har egne baner). */
async function skrivSw(scopes) {
  const s = sw();
  if (!s) return;
  for (const r of await s.getRegistrations()) if (!scopes.includes(r.scope)) await r.unregister();
}

/** En kopi av alt på opprinnelsen. */
export async function kopi() {
  return { ls: lesStore(localStorage), ss: lesStore(sessionStorage), idb: await lesIdb(), cacher: await lesCacher(), sw: await lesSw() };
}

/** Legger en kopi tilbake: alt som ikke er i kopien, tas bort. */
export async function leggTilbake(k) {
  skrivStore(localStorage, k.ls);
  skrivStore(sessionStorage, k.ss);
  await skrivIdb(k.idb);
  await skrivCacher(k.cacher);
  await skrivSw(k.sw);
}

/** Tom lagring, som for en ny bruker. */
export const tom = () => ({ ls: {}, ss: {}, idb: [], cacher: [], sw: [] });

/** En lik sammenligning av to kopier (for prøven på PC-en): nøklene og innholdet, uten blobene i Cache Storage (de sammenlignes på størrelse). */
export async function avtrykk(k) {
  const cs = k.cacher.map((c) => ({ navn: c.navn, poster: c.poster.map((p) => [p.url, p.status, p.kropp.size]) }));
  return JSON.stringify({ ls: k.ls, ss: k.ss, idb: k.idb, cacher: cs, sw: [...k.sw].sort() });
}

/** Opprinnelsen er tom (inkognito, §6): ingen localStorage, ingen IndexedDB, ingen Cache Storage og ingen tjenestearbeider. */
export async function erTom() {
  if (localStorage.length > 0) return false;
  if (indexedDB.databases && (await indexedDB.databases()).length > 0) return false;
  if ('caches' in self && (await caches.keys()).length > 0) return false;
  if ('serviceWorker' in navigator && (await navigator.serviceWorker.getRegistrations()).length > 0) return false;
  return true;
}
