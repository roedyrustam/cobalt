import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { computeDokuSignature } from '../skills/doku-payment-gateway/scripts/snap-signature-verify.mjs';
import { runSmokeTest } from '../skills/doku-payment-gateway/scripts/sandbox-smoke.mjs';

const markdown = readFileSync(new URL('../skills/doku-payment-gateway/references/blueprints.md', import.meta.url), 'utf8').replace(/\r/g, '');

function load(number, exportName) {
  const section = markdown.split(`<a name="blueprint-${number}"></a>`)[1];
  const source = section.match(/```typescript\n([\s\S]*?)```/)[1]
    .replace(/^import crypto from 'crypto';$/m, '')
    .replace(/^export /gm, '');
  return new Function('crypto', 'fetch', `${stripTypeScriptTypes(source)}\nreturn ${exportName};`)(crypto, (...args) => globalThis.fetch(...args));
}

function notification(ageSeconds) {
  const params = {
    clientId: 'BRN-1',
    requestId: 'req-1',
    timestamp: new Date(Date.now() - ageSeconds * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z'),
    requestTarget: '/api/webhooks/doku',
    rawBody: '{"transaction":{"status":"SUCCESS"}}',
    secretKey: 'SK-test'
  };
  const headers = {
    'client-id': params.clientId,
    'request-id': params.requestId,
    'request-timestamp': params.timestamp,
    signature: computeDokuSignature(params).signature
  };
  return { params, headers };
}

test('DOKU skill blueprints', async (t) => {
  await t.test('webhook verification accepts a 12-hour retry and rejects tampering and stale events', () => {
    const verify = load(2, 'verifyDokuCheckoutNotification');
    const run = (age, body) => {
      const { params, headers } = notification(age);
      return verify(params.clientId, params.secretKey, params.requestTarget, headers, body ?? params.rawBody);
    };
    assert.equal(run(12 * 3600), true);
    assert.equal(run(0, '{"transaction":{"status":"FAILED"}}'), false);
    assert.equal(run(25 * 3600), false);
  });

  await t.test('settlement reports duplicate, mismatched amount, and finalized orders', async () => {
    const settle = load(4, 'settleDokuPaymentAtomically');
    const params = { requestId: 'r', invoiceNumber: 'INV-1', paidAmountIdr: 1000, channelCode: 'QRIS' };
    const reason = async (...rowCounts) => {
      const tx = { query: async () => ({ rows: [], rowCount: rowCounts.shift() }) };
      return (await settle(tx, params)).reason;
    };
    assert.equal(await reason(1, 1), 'SETTLED');
    assert.equal(await reason(0), 'DUPLICATE_WEBHOOK');
    assert.equal(await reason(1, 0, 1), 'AMOUNT_MISMATCH');
    assert.equal(await reason(1, 0, 0), 'ALREADY_FINALIZED');
  });

  await t.test('SNAP QRIS sends a numeric X-EXTERNAL-ID and Checkout surfaces API errors', async (ctx) => {
    const DokuService = load(3, 'DokuService');
    const service = new DokuService({ clientId: 'BRN-1', secretKey: 'SK-test', isProduction: false });
    const sent = [];
    ctx.mock.method(globalThis, 'fetch', async (url, init) => {
      sent.push(init.headers);
      return { ok: false, status: 400, json: async () => ({ error: 'bad request' }) };
    });
    await service.generateDirectQris('token', 'ref-1', 1000, 'M1', 'T1');
    assert.match(sent[0]['X-EXTERNAL-ID'], /^\d+$/);
    await assert.rejects(
      service.createCheckoutUrl({ amount: 1000, invoiceNumber: 'INV-1', customerName: 'A', customerEmail: 'a@example.com' }),
      /HTTP 400/
    );
  });
});

test('sandbox smoke test signs both calls the way DOKU documents and only targets the sandbox', async () => {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    return { ok: true, status: 200, text: async () => JSON.stringify({ response: { payment: { url: 'https://sandbox.doku.com/pay' } } }) };
  };
  await runSmokeTest({ clientId: 'BRN-1', secretKey: 'SK-test', fetchImpl });

  assert.equal(calls.length, 2);
  for (const { url, init } of calls) {
    const { pathname, origin } = new URL(url);
    assert.equal(origin, 'https://api-sandbox.doku.com');
    const lines = [
      'Client-Id:BRN-1',
      `Request-Id:${init.headers['Request-Id']}`,
      `Request-Timestamp:${init.headers['Request-Timestamp']}`,
      `Request-Target:${pathname}`
    ];
    if (init.body) lines.push(`Digest:${crypto.createHash('sha256').update(init.body).digest('base64')}`);
    const expected = crypto.createHmac('sha256', 'SK-test').update(lines.join('\n')).digest('base64');
    assert.equal(init.headers.Signature, `HMACSHA256=${expected}`);
  }
});
