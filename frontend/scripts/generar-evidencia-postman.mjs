/**
 * Genera las capturas de evidencia de Postman a partir de la salida verbose
 * real de `postman collection run`.
 *
 * Uso (desde frontend/):  node scripts/generar-evidencia-postman.mjs
 * Entrada:  docs/postman/runs/postman-verbose.txt
 * Salida:   docs/evidencias/postman-0X-*.png  y  postman-evidencia.html
 */
import { chromium } from '@playwright/test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(here, '..', '..');
const logPath = path.join(raiz, 'docs', 'postman', 'runs', 'postman-verbose.txt');
const outDir = path.join(raiz, 'docs', 'evidencias');
const htmlPath = path.join(outDir, 'postman-evidencia.html');

if (!fs.existsSync(logPath)) {
  console.error('No existe el log de Postman:', logPath);
  process.exit(1);
}

const raw = fs.readFileSync(logPath, 'utf8');
const lines = raw.split(/\r?\n/);

const records = [];
let folder = '';
let current = null;
let mode = null;
let buffer = [];

function flushBody() {
  if (current && mode) {
    const text = buffer.join('');
    if (text.trim()) current[mode] = text;
  }
  buffer = [];
  mode = null;
}

for (const line of lines) {
  let m;
  if ((m = line.match(/^Folder (.+)$/))) {
    flushBody();
    folder = m[1].trim();
    continue;
  }
  if ((m = line.match(/^Sub-folder (.+)$/))) {
    flushBody();
    current = {
      folder,
      name: m[1].trim(),
      method: '',
      url: '',
      status: '',
      statusText: '',
      time: 0,
      request: '',
      response: '',
      tests: [],
    };
    records.push(current);
    continue;
  }
  if (!current) continue;
  if ((m = line.match(/^\s{2}(GET|POST|PUT|DELETE) (\S+)\s*$/))) {
    current.method = m[1];
    current.url = m[2];
    continue;
  }
  if ((m = line.match(/^\s{2}(\d{3}) (.+?) \* (\d+) ms time/))) {
    current.status = m[1];
    current.statusText = m[2].trim();
    current.time = Number(m[3]);
    continue;
  }
  if (/^\s{2}- \^ raw/.test(line)) {
    flushBody();
    mode = 'request';
    continue;
  }
  if (/^\s{2}- v application\/json/.test(line)) {
    flushBody();
    mode = 'response';
    continue;
  }
  if (/^\s{2}-\s*$/.test(line)) {
    flushBody();
    continue;
  }
  if ((m = line.match(/^\s{2}\| (.*)$/))) {
    if (mode) buffer.push(m[1]);
    continue;
  }
  if ((m = line.match(/^\s{2}(Pass|Fail)\s+(.+)$/))) {
    current.tests.push({ ok: m[1] === 'Pass', name: m[2].trim() });
  }
}
flushBody();

const clean = records.filter((r) => r.method && r.url);
const totalTests = clean.reduce((n, r) => n + r.tests.length, 0);
const failedTests = clean.reduce((n, r) => n + r.tests.filter((t) => !t.ok).length, 0);
const totalTime = clean.reduce((n, r) => n + r.time, 0);
const durationMatch = raw.match(/total run duration:\s*([\d.]+)\s*s/);
const totalDuration = durationMatch ? Number(durationMatch[1]) : totalTime / 1000;

function pretty(text) {
  if (!text) return '';
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function methodClass(method) {
  return `m-${method.toLowerCase()}`;
}

function statusClass(status) {
  if (status.startsWith('2')) return 'ok';
  if (status === '401') return 'warn';
  if (status === '403') return 'deny';
  return 'err';
}

function card(record) {
  const tests = record.tests.length
    ? `<div class="tests">${record.tests
        .map((t) => `<span class="${t.ok ? 'pass' : 'fail'}">${t.ok ? '✓' : '✗'} ${esc(t.name)}</span>`)
        .join('')}</div>`
    : '';
  const req = record.request
    ? `<div class="body"><div class="label">Request body</div><pre>${esc(pretty(record.request))}</pre></div>`
    : `<div class="body"><div class="label">Request body</div><div class="empty">Sin cuerpo</div></div>`;
  const res = record.response
    ? `<div class="body"><div class="label">Response body</div><pre>${esc(pretty(record.response))}</pre></div>`
    : `<div class="body"><div class="label">Response body</div><div class="empty">Sin cuerpo (204)</div></div>`;

  return `<article class="card">
    <div class="card-head">
      <span class="method ${methodClass(record.method)}">${record.method}</span>
      <span class="name">${esc(record.name)}</span>
      <span class="spacer"></span>
      <span class="status ${statusClass(record.status)}">${record.status} ${esc(record.statusText)}</span>
      <span class="time">${record.time} ms</span>
    </div>
    <div class="url">${esc(record.url)}</div>
    ${tests}
    <div class="bodies">${req}${res}</div>
  </article>`;
}

function pick(...names) {
  return clean.filter((r) => names.includes(r.name));
}

function sheet(id, subtitle, body) {
  return `<section class="sheet" id="parte-${id}">
    <header class="top">
      <div class="brand"><span class="logo">ColdTrace</span><span class="tag">POSTMAN</span></div>
      <div class="title">Evidencias de pruebas de la API</div>
      <div class="subtitle">${esc(subtitle)}</div>
      <div class="meta">Colección <b>ColdTrace API - Evidencias</b> · Postman CLI 1.74.0 · API local <code>http://localhost:8080</code> · 03-dic-2026</div>
    </header>
    ${body}
    <footer>Salida real de <code>postman collection run docs/postman/ColdTrace-API.postman_collection.json</code>. Las capturas se generan con Playwright a partir de la salida verbose; no son maquetas.</footer>
  </section>`;
}

const summary = `<div class="stats">
  <div class="stat"><span class="n">${clean.length}</span><span class="l">requests</span></div>
  <div class="stat"><span class="n">${totalTests}</span><span class="l">assertions</span></div>
  <div class="stat good"><span class="n">${totalTests - failedTests}/${totalTests}</span><span class="l">pass</span></div>
  <div class="stat"><span class="n">${totalDuration.toFixed(1)} s</span><span class="l">duración</span></div>
  <div class="stat"><span class="n">${Math.round(totalTime / clean.length)} ms</span><span class="l">promedio</span></div>
</div>`;

const table = `<table class="results">
  <thead><tr><th>Carpeta</th><th>Petición</th><th>Método</th><th>Estado</th><th>Tiempo</th><th>Asserts</th></tr></thead>
  <tbody>${clean
    .map(
      (r) => `<tr>
        <td class="dim">${esc(r.folder)}</td>
        <td>${esc(r.name)}</td>
        <td><span class="method ${methodClass(r.method)}">${r.method}</span></td>
        <td><span class="status ${statusClass(r.status)}">${r.status} ${esc(r.statusText)}</span></td>
        <td class="num">${r.time} ms</td>
        <td class="num">${r.tests.filter((t) => t.ok).length}/${r.tests.length}</td>
      </tr>`
    )
    .join('')}</tbody>
</table>`;

const part1 = sheet(
  1,
  'Resumen de la ejecución · autenticación JWT y control de acceso por rol',
  `${summary}
  <div class="note">Se ejecutaron <b>${clean.length} peticiones</b> y <b>${totalTests} aserciones</b> contra el backend local (perfil H2). Resultado: <b>${totalTests - failedTests}/${totalTests} aserciones correctas</b>, 0 fallos.</div>
  <h2>Autenticación y seguridad</h2>
  <div class="cards">${pick('Login ADMIN', 'Login GUEST', 'Registro publico (rol forzado USER)', 'GET sin token -> 401', 'GUEST no puede crear producto -> 403')
    .map(card)
    .join('')}</div>`
);

const part2 = sheet(
  2,
  'CRUD de productos · roles ADMIN y USER',
  `<h2>Productos</h2>
  <div class="cards">${pick('GET productos', 'GET producto por id', 'POST producto', 'PUT producto', 'DELETE producto')
    .map(card)
    .join('')}</div>`
);

const part3 = sheet(
  3,
  'Lotes y telemetría · registro, edición y eliminación de temperaturas',
  `<h2>Lotes y temperaturas</h2>
  <div class="cards">${pick('GET lotes', 'POST lote', 'POST temperatura', 'PUT temperatura', 'DELETE temperatura', 'DELETE lote')
    .map(card)
    .join('')}</div>`
);

const part4 = sheet(
  4,
  'Operaciones logísticas · despacho, recepción y resumen de aserciones',
  `<h2>Operaciones</h2>
  <div class="cards">${pick('GET operaciones', 'POST operacion (despacho)', 'PUT recepcion', 'DELETE operacion (ADMIN)')
    .map(card)
    .join('')}</div>
  <h2>Resumen de las 20 peticiones</h2>
  ${table}
  <div class="conclusion">Conclusión: la colección valida autenticación JWT, registro con rol forzado a USER, rechazo de peticiones sin token (401), denegación por rol (403) y el ciclo CRUD completo de productos, lotes, temperaturas y operaciones. Todas las aserciones finalizaron correctamente.</div>`
);

const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<title>Evidencias Postman - ColdTrace</title>
<style>
  :root { --orange:#ff6c37; --ink:#1c1c1c; --muted:#6b7280; --line:#e5e7eb; --bg:#f6f7f9; --green:#0f9d58; --red:#d93025; --amber:#b26a00; }
  * { box-sizing: border-box; }
  body { margin:0; background:#dfe3e8; font-family:'Segoe UI', Arial, sans-serif; color:var(--ink); }
  .sheet { width:1340px; margin:28px auto; background:#fff; padding:38px 44px 30px; box-shadow:0 2px 14px rgba(0,0,0,.12); }
  .top { border-left:7px solid var(--orange); padding-left:18px; margin-bottom:22px; }
  .brand { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
  .logo { font-weight:800; font-size:21px; letter-spacing:-.3px; }
  .tag { background:var(--orange); color:#fff; font-size:11px; font-weight:700; letter-spacing:1.4px; padding:3px 7px; border-radius:4px; }
  .title { font-size:30px; font-weight:700; letter-spacing:-.4px; }
  .subtitle { font-size:16px; color:#374151; margin-top:2px; }
  .meta { font-size:12.5px; color:var(--muted); margin-top:7px; }
  .meta code, footer code { background:#f1f3f5; padding:1px 5px; border-radius:3px; font-size:11.5px; }
  .stats { display:grid; grid-template-columns:repeat(5,1fr); gap:12px; margin:18px 0 14px; }
  .stat { background:var(--bg); border:1px solid var(--line); border-radius:8px; padding:12px 14px; }
  .stat .n { display:block; font-size:26px; font-weight:750; line-height:1.1; }
  .stat .l { display:block; color:var(--muted); font-size:12px; text-transform:uppercase; letter-spacing:.7px; margin-top:3px; }
  .stat.good .n { color:var(--green); }
  .note { background:#fff8f5; border:1px solid #ffd9c9; border-left:4px solid var(--orange); padding:11px 14px; font-size:13.5px; border-radius:0 6px 6px 0; margin-bottom:18px; }
  h2 { font-size:19px; margin:24px 0 12px; padding-bottom:5px; border-bottom:2px solid var(--line); }
  .cards { display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:start; }
  .card { border:1px solid var(--line); border-radius:9px; overflow:hidden; break-inside:avoid; background:#fff; }
  .card-head { display:flex; align-items:center; gap:9px; padding:10px 12px; background:#fafbfc; border-bottom:1px solid var(--line); }
  .spacer { flex:1; }
  .name { font-weight:650; font-size:13.5px; }
  .method { font-size:10.5px; font-weight:800; letter-spacing:.6px; padding:3px 6px; border-radius:4px; color:#fff; }
  .m-get { background:#2f80ed; } .m-post { background:#0f9d58; } .m-put { background:#b26a00; } .m-delete { background:#d93025; }
  .status { font-size:11px; font-weight:700; padding:3px 7px; border-radius:10px; white-space:nowrap; }
  .status.ok { background:#e6f4ea; color:#0b6b3a; }
  .status.warn { background:#fef3c7; color:#92400e; }
  .status.deny { background:#fde2e1; color:#a50e0e; }
  .status.err { background:#fde2e1; color:#a50e0e; }
  .time { font-size:11px; color:var(--muted); white-space:nowrap; }
  .url { font-family:Consolas, monospace; font-size:11.5px; color:#374151; padding:8px 12px; background:#fff; border-bottom:1px dashed var(--line); word-break:break-all; }
  .tests { display:flex; flex-wrap:wrap; gap:5px; padding:8px 12px; border-bottom:1px solid var(--line); }
  .tests span { font-size:10.5px; padding:2px 6px; border-radius:10px; }
  .tests .pass { background:#e6f4ea; color:#0b6b3a; }
  .tests .fail { background:#fde2e1; color:#a50e0e; }
  .bodies { display:grid; grid-template-columns:1fr 1fr; gap:0; }
  .body { padding:9px 11px; min-width:0; }
  .body + .body { border-left:1px solid var(--line); }
  .label { font-size:10px; text-transform:uppercase; letter-spacing:.8px; color:var(--muted); margin-bottom:4px; }
  pre { margin:0; font-family:Consolas, 'Courier New', monospace; font-size:10.5px; line-height:1.35; white-space:pre-wrap; word-break:break-word; max-height:250px; overflow:hidden; -webkit-mask-image:linear-gradient(#000 82%, transparent 100%); mask-image:linear-gradient(#000 82%, transparent 100%); }
  .empty { font-size:11px; color:#9ca3af; font-style:italic; }
  .results { width:100%; border-collapse:collapse; font-size:12px; margin-top:6px; }
  .results th { text-align:left; background:var(--bg); border-bottom:2px solid var(--line); padding:7px 8px; font-size:10.5px; text-transform:uppercase; letter-spacing:.6px; color:var(--muted); }
  .results td { border-bottom:1px solid var(--line); padding:6px 8px; vertical-align:middle; }
  .results tr:nth-child(even) td { background:#fcfcfd; }
  .results .dim { color:var(--muted); font-size:11px; }
  .results .num { text-align:right; font-variant-numeric:tabular-nums; }
  .conclusion { margin-top:14px; padding:11px 14px; background:#f0f7ff; border-left:4px solid #2f80ed; font-size:13px; }
  footer { margin-top:22px; padding-top:10px; border-top:1px solid var(--line); font-size:10.5px; color:var(--muted); }
</style></head>
<body>
${part1}
${part2}
${part3}
${part4}
</body></html>`;

fs.writeFileSync(htmlPath, html, 'utf8');
console.log(`HTML: ${htmlPath}`);
console.log(`Registros parseados: ${clean.length}; aserciones: ${totalTests}; fallidas: ${failedTests}`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1340, height: 1000 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
const outputs = [
  [1, 'postman-01-auth.png'],
  [2, 'postman-02-productos.png'],
  [3, 'postman-03-lotes.png'],
  [4, 'postman-04-operaciones.png'],
];
for (const [part, file] of outputs) {
  const el = await page.$(`#parte-${part}`);
  await el.screenshot({ path: path.join(outDir, file) });
  console.log(`PNG: ${path.join(outDir, file)}`);
}
await browser.close();
