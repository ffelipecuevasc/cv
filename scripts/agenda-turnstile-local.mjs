// Página local para obtener un token de Turnstile y probar POST /api/agenda/reservar (E240-I03).
// Vive en scripts/: no está en public/ ni en src/pages/, así que nunca llega a dist/ ni al sitio.
// Solo escucha en este equipo. Uso, con la clave de SITIO (pública) del widget de pruebas:
//   node scripts/agenda-turnstile-local.mjs <clave-de-sitio>
import { createServer } from 'node:http';

const PORT = 8788;
const siteKey = process.argv[2] ?? '';

if (!/^[0-9A-Za-z_-]{10,60}$/.test(siteKey)) {
  console.error('Uso: node scripts/agenda-turnstile-local.mjs <clave-de-sitio>');
  process.exit(1);
}

const page = `<!doctype html>
<html lang="es-CL">
  <head>
    <meta charset="utf-8" />
    <title>Token de Turnstile (solo local)</title>
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
  </head>
  <body>
    <main>
      <h1>Token de Turnstile (solo local)</h1>
      <p>Sirve una sola vez y dura 5 minutos.</p>
      <div
        class="cf-turnstile"
        data-sitekey="${siteKey}"
        data-action="agenda"
        data-callback="showToken"
      ></div>
      <p><textarea id="token" rows="6" cols="80" readonly aria-label="Token"></textarea></p>
      <button type="button" id="copy">Copiar token</button>
      <button type="button" id="again">Pedir otro</button>
    </main>
    <script>
      const box = document.getElementById('token');
      function showToken(token) {
        box.value = token;
      }
      document.getElementById('copy').onclick = () => navigator.clipboard.writeText(box.value);
      document.getElementById('again').onclick = () => {
        box.value = '';
        window.turnstile.reset();
      };
    </script>
  </body>
</html>`;

createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(page);
}).listen(PORT, '127.0.0.1', () => {
  console.log(`Abre http://localhost:${PORT} (usa «localhost», no 127.0.0.1). Ctrl+C para cerrar.`);
});
