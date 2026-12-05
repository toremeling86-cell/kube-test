// Målingen av oppstarten (Wing 04.12, oppstart-maaling-0412.md): A (7ec5a13b) og B (utgivelse 2) startes annenhver gang i en iframe i full skjerm,
// i rekkefølgen A B B A …, og tiden fra siden lastes til `kube:boot:drawn` (første bilde med kuben) og `kube:boot:lift` (sløret løftes) leses fra
// merkene appen alt setter (src/engine/world/marks.ts). Ingenting i appen er endret, og ingenting sendes.
import { erTom, kopi, leggTilbake, tom } from './lagring.js';

const P = new URLSearchParams(location.search);
/** Starter per versjon etter «første gang» (settes etter prøven på PC-en, se kortfila). */
const N = Number(P.get('n') ?? 20);
/** Høyst så lenge (ms) før kortet vises med det som er målt. */
const MAKS_MS = Number(P.get('maks') ?? 180_000);
/** `lift` tas med bare hvis det kommer innen så mange ms etter `drawn` (Wing 04.12): målingen venter ikke på det. */
const LIFT_VENT_MS = 2000;
const TIDSGRENSE_MS = 15_000;
const PAUSE_MS = 500;
const VERSJONER = { A: { navn: '7ec5a13b', url: './a/' }, B: { navn: 'utgivelse 2', url: './b/' } };
/** Regelen (oppstart-maaling-0412.md §3, presisert av Wing 04.12 før målingen på S23), skrevet før målingen. Den endres ikke etter at tallene er kommet. */
const REGEL = 'Det som avgjør, er forskjellen B − A i første bilde med kuben («drawn»): medianen og 90 %-intervallet. Er den øvre grensa høyst +17 ms, holder buntgrensa. Er den nedre grensa over +17 ms, holder den ikke, og det rettes før utgivelsen. Ellers: er medianen høyst 17 ms, holder grensa, og intervallet står på kortet; er medianen over 17 ms, leser Wing tallene og avgjør. «lift» vises, men avgjør ikke.';

const $ = (s) => document.querySelector(s);
const status = (t) => { $('#status').textContent = t; };
const vent = (ms) => new Promise((r) => setTimeout(r, ms));

/** Bunten i iframen (`index-*.js` i dokumentet), til sjekken av bygget (§6). */
const bunten = (f) => {
  try {
    const src = [...(f.contentDocument?.querySelectorAll('script[src]') ?? [])].map((s) => s.getAttribute('src') ?? '').find((x) => /index-[\w-]+\.js$/.test(x));
    return src ? src.split('/').pop() : null;
  } catch {
    return null;
  }
};

/** Skjermen står på (§6): Wake Lock, og på nytt når siden blir synlig igjen. */
let las = null;
const holdSkjermen = async () => {
  try {
    if ('wakeLock' in navigator && !document.hidden) las = await navigator.wakeLock.request('screen');
  } catch {
    /* ikke støttet eller ikke lov: målingen går likevel, og starter mens siden er skjult, tas ut */
  }
};
let skjultUnder = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) skjultUnder = true;
  else void holdSkjermen();
});

/** Én start: en iframe i full skjerm, til `drawn` og `lift` finnes eller tidsgrensen går. */
async function start(url) {
  skjultUnder = document.hidden;
  const f = document.createElement('iframe');
  f.className = 'app';
  f.src = `${url}?oppstart=${Date.now()}`;
  $('#scene').append(f);
  const t0 = performance.now();
  let drawn = null;
  let lift = null;
  let drawnAt = null;
  while (performance.now() - t0 < TIDSGRENSE_MS) {
    await vent(50);
    try {
      const p = f.contentWindow?.performance;
      const m = (n) => p?.getEntriesByName(`kube:boot:${n}`, 'mark')[0]?.startTime ?? null;
      drawn ??= m('drawn');
      lift ??= m('lift');
      if (drawn !== null && drawnAt === null) drawnAt = performance.now();
      // Målingen venter bare på `drawn`; `lift` tas med hvis det kommer innen LIFT_VENT_MS etter.
      if (drawn !== null && (lift !== null || performance.now() - drawnAt > LIFT_VENT_MS)) break;
    } catch {
      /* dokumentet er ikke klart ennå */
    }
  }
  const fikk = bunten(f);
  f.src = 'about:blank';
  await vent(50);
  f.remove();
  return { drawn, lift, tidsavbrudd: drawn === null, bunt: fikk, skjult: skjultUnder };
}

const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
const kvantil = (xs, q) => { const s = [...xs].sort((a, b) => a - b); if (!s.length) return NaN; const i = (s.length - 1) * q; const lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
/** 90 %-intervall for medianforskjellen B − A (bootstrap, 2000 trekk, fast frø så kortet er likt for de samme tallene). */
function intervall(a, b) {
  let x = 12345;
  const rnd = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
  const trekk = (xs) => xs.map(() => xs[Math.floor(rnd() * xs.length)]);
  const d = [];
  for (let i = 0; i < 2000; i++) d.push(median(trekk(b)) - median(trekk(a)));
  return [kvantil(d, 0.05), kvantil(d, 0.95)];
}
const r = (v) => (Number.isFinite(v) ? Math.round(v) : '–');

function kort(maalt, forste, avbrudd, skjulte, feilBygg, tidBrukt) {
  const rad = (v, felt) => {
    const xs = maalt[v].filter((m) => m[felt] !== null).map((m) => m[felt]);
    return `<tr><td>${v} (${VERSJONER[v].navn})</td><td>${xs.length}</td><td>${r(median(xs))}</td><td>${r(kvantil(xs, 0.25))}–${r(kvantil(xs, 0.75))}</td><td>${r(Math.min(...xs))}–${r(Math.max(...xs))}</td></tr>`;
  };
  const tall = (felt) => {
    const a = maalt.A.map((m) => m[felt]).filter((v) => v !== null);
    const b = maalt.B.map((m) => m[felt]).filter((v) => v !== null);
    const [lo, hi] = intervall(a, b);
    return { d: median(b) - median(a), lo, hi };
  };
  const dr = tall('drawn');
  const li = tall('lift');
  let dom = 'For få målinger.';
  if (Number.isFinite(dr.d)) {
    if (dr.hi <= 17) dom = 'Øvre grense høyst +17 ms: buntgrensa holder.';
    else if (dr.lo > 17) dom = 'Nedre grense over +17 ms: buntgrensa holder ikke, og det rettes før utgivelsen.';
    else if (dr.d <= 17) dom = 'Intervallet går over +17 ms, men medianen er høyst 17 ms: buntgrensa holder.';
    else dom = 'Medianen er over 17 ms: Wing leser tallene og avgjør.';
  }
  $('#kort').innerHTML = `
    <h1>Oppstarten: A mot B</h1>
    <p class="liten">n = ${maalt.A.length} (A) og ${maalt.B.length} (B), i rekkefølgen A B B A.</p>
    <p class="regel">${REGEL}</p>
    <h2>Første bilde med kuben (drawn), ms</h2>
    <table><tr><th></th><th>n</th><th>median</th><th>p25–p75</th><th>min–maks</th></tr>${rad('A', 'drawn')}${rad('B', 'drawn')}</table>
    <p class="dom"><b>B − A: ${r(dr.d)} ms</b> (90 %: ${r(dr.lo)} til ${r(dr.hi)}). ${dom}</p>
    <h2>Sløret løftes (lift), ms</h2>
    <table><tr><th></th><th>n</th><th>median</th><th>p25–p75</th><th>min–maks</th></tr>${rad('A', 'lift')}${rad('B', 'lift')}</table>
    <p>B − A: ${r(li.d)} ms (90 %: ${r(li.lo)} til ${r(li.hi)}).</p>
    <h2>Første gang (tom lagring, ikke statistikk)</h2>
    <p>A: drawn ${r(forste.A?.drawn)}, lift ${r(forste.A?.lift)} · B: drawn ${r(forste.B?.drawn)}, lift ${r(forste.B?.lift)}</p>
    ${feilBygg ? `<p class="dom"><b>Stoppet: feil bygg i iframen (${feilBygg}). Tallene over gjelder ikke.</b></p>` : ''}
    <p class="liten">Tidsavbrudd: ${avbrudd} · tatt ut fordi siden var skjult: ${skjulte} · tid brukt: ${Math.round(tidBrukt / 1000)} s · ${navigator.userAgent.replace(/\s+/g, ' ').slice(0, 120)}</p>`;
  $('#kort').hidden = false;
  $('#scene').hidden = true;
  status('');
}

async function main() {
  // §6: bare i en tom opprinnelse (inkognito). Ellers kan tjenestearbeideren på testlenken svare med appen, og lagringen fra før ville påvirke målingen.
  if (!(await erTom())) {
    status('');
    $('#kort').innerHTML = '<h1>Åpne lenken i en inkognitofane.</h1>';
    $('#kort').hidden = false;
    $('#scene').hidden = true;
    return;
  }
  const bygg = await (await fetch('./byggene.json', { cache: 'no-store' })).json();
  status(`Målingen tar rundt ${Math.round(MAKS_MS / 60000)} minutter. La skjermen stå på, og ikke trykk på noe.`);
  await holdSkjermen();
  await vent(2500);
  const t0 = performance.now();
  const forsteTom = tom();
  const egen = {};
  const forste = {};
  const maalt = { A: [], B: [] };
  let avbrudd = 0;
  let skjulte = 0;
  let feilBygg = null;
  const sjekk = (v, m) => {
    if (m.bunt !== bygg[v.toLowerCase()]) feilBygg = `${v}: ventet ${bygg[v.toLowerCase()]}, fikk ${m.bunt ?? 'ingen'}`;
    return feilBygg === null;
  };
  // §2: første start av hver versjon fra tom lagring, og den lagringen tas vare på for de senere startene av samme versjon. A ser aldri dataene til B.
  for (const v of ['A', 'B']) {
    await leggTilbake(forsteTom);
    status(`Første gang: ${v}`);
    forste[v] = await start(VERSJONER[v].url);
    if (forste[v].tidsavbrudd) avbrudd++;
    localStorage.removeItem('kube.graphics.starting.v1');
    egen[v] = await kopi();
    if (!sjekk(v, forste[v])) break;
    await vent(PAUSE_MS);
  }
  const rekke = [];
  for (let i = 0; i < N; i++) rekke.push(...(i % 2 ? ['B', 'A'] : ['A', 'B']));
  for (let i = 0; i < rekke.length && feilBygg === null; i++) {
    if (performance.now() - t0 > MAKS_MS - 8000) break;
    const v = rekke[i];
    await leggTilbake(egen[v]);
    status(`${i + 1} av ${rekke.length}`);
    const m = await start(VERSJONER[v].url);
    localStorage.removeItem('kube.graphics.starting.v1');
    egen[v] = await kopi();
    if (!sjekk(v, m)) break;
    if (m.tidsavbrudd) avbrudd++;
    // En start der siden var skjult, teller ikke (§6).
    if (m.skjult) skjulte++;
    else if (!m.tidsavbrudd) maalt[v].push(m);
    await vent(PAUSE_MS);
  }
  // Inkognito: alt er borte når fana lukkes. Lagringen tømmes likevel her, så ingenting står igjen mens fana er åpen.
  await leggTilbake(forsteTom);
  if (las) await las.release().catch(() => undefined);
  kort(maalt, forste, avbrudd, skjulte, feilBygg, performance.now() - t0);
  window.__oppstart = { maalt, forste, avbrudd, skjulte, feilBygg, tom: await erTom() };
}

main().catch((e) => { status(`Feil: ${e?.message ?? e}`); });
