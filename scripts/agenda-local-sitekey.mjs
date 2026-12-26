// Para probar la agenda en local con el widget de Turnstile de localhost (E240-I05, ADR-142).
// El build lleva la clave de sitio de producción, que no sirve en localhost. Esto la cambia solo
// en las páginas ya construidas en dist/ que tienen la agenda (las de servicio y Contacto, donde
// cambia también el widget del formulario): no toca el código ni el servidor, y el siguiente
// `pnpm build` lo deshace. Uso, con la clave
// de SITIO (pública) del widget de pruebas:
//   pnpm build && node scripts/agenda-local-sitekey.mjs <clave-de-sitio> && pnpm wrangler dev
// Luego abre http://localhost:8787 (no 127.0.0.1: el servidor exige el nombre «localhost»).
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteKey = process.argv[2] ?? '';
if (!/^[0-9A-Za-z_-]{10,60}$/.test(siteKey)) {
  console.error('Uso: node scripts/agenda-local-sitekey.mjs <clave-de-sitio>');
  process.exit(1);
}

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
let changed = 0;
for (const entry of readdirSync(dist, { recursive: true })) {
  if (!entry.endsWith('.html')) continue;
  const file = join(dist, entry);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('data-agenda-form')) continue;
  writeFileSync(
    file,
    html.replace(/(<div\b[^>]*data-turnstile[^>]*?data-sitekey=")[^"]*(")/g, `$1${siteKey}$2`),
  );
  changed += 1;
}
if (changed === 0) {
  console.error('No encontré la agenda en dist/. Corre antes `pnpm build`.');
  process.exit(1);
}
console.log(`Clave de prueba puesta en ${changed} páginas de dist/.`);
