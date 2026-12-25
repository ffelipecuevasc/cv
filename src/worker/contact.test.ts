/* El envío de correo se comparte con la agenda (E240-I03): el contrato de Contacto no cambia. */
import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { PRIVACY_POLICY_VERSION } from '../data/privacy-policy.ts';
import { handleContact } from './contact.ts';

const ENV = {
  CF_ACCOUNT_ID: 'cuenta',
  CF_EMAIL_TOKEN: 'token',
  TURNSTILE_SECRET_KEY: 'secreto',
  CONTACTO_DESTINO: 'destino@example.com',
};

const request = () =>
  new Request('https://felipecuevas.dev/api/contacto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: 'Ana',
      correo: 'ana@example.com',
      asunto: 'Hola',
      mensaje: 'Un mensaje.',
      consentimiento: true,
      versionPolitica: PRIVACY_POLICY_VERSION,
      idioma: 'es',
      turnstileToken: 'x',
    }),
  });

function fake(t: TestContext, mail: () => Response) {
  const sent: Record<string, unknown>[] = [];
  const signals: unknown[] = [];
  const logs: string[] = [];
  t.mock.method(console, 'error', (line: string) => logs.push(line));
  t.mock.method(globalThis, 'fetch', async (input: string, init: RequestInit) => {
    if (input.includes('siteverify')) return new Response('{"success":true}');
    sent.push(JSON.parse(init.body as string));
    signals.push(init.signal);
    return mail();
  });
  return { sent, signals, logs };
}

test('Contacto: mismo correo y misma respuesta', async (t) => {
  const { sent, signals, logs } = fake(t, () => new Response('{"success":true}'));
  const response = await handleContact(request(), ENV);

  assert.deepEqual([response.status, await response.json()], [200, { ok: true }]);
  assert.deepEqual(Object.keys(sent[0]), ['from', 'to', 'reply_to', 'subject', 'text']);
  assert.equal(sent[0].from, 'formulario@felipecuevas.dev');
  assert.equal(sent[0].reply_to, 'ana@example.com');
  assert.equal(sent[0].subject, '[Contacto] Hola — Ana');
  assert.deepEqual(logs, []);
  assert.deepEqual(signals, [undefined], 'Contacto no pone plazo al envío');
});

test('Contacto: si el correo falla, 502 y el mismo registro de antes', async (t) => {
  const { sent, logs } = fake(t, () => new Response('{"success":false}', { status: 403 }));
  const response = await handleContact(request(), ENV);

  assert.equal(response.status, 502);
  assert.equal(sent.length, 1, 'Contacto no reintenta');
  assert.deepEqual(logs, ['[contacto] email_rejected status=403']);
});

test('Contacto: sin conexión, 502, un intento y el mismo registro de antes', async (t) => {
  const { sent, logs } = fake(t, () => {
    throw new TypeError('fetch failed');
  });
  const response = await handleContact(request(), ENV);

  assert.equal(response.status, 502);
  assert.equal(sent.length, 1);
  assert.deepEqual(logs, ['[contacto] email_unreachable']);
});
