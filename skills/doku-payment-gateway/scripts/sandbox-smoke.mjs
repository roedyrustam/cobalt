#!/usr/bin/env node
/**
 * DOKU sandbox smoke test: creates a Checkout order, then reads its status.
 * The base URL is fixed to the sandbox so it cannot create a real charge.
 *
 * Usage: node --env-file=.env skills/doku-payment-gateway/scripts/sandbox-smoke.mjs
 */

import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeDokuSignature } from './snap-signature-verify.mjs';

const SANDBOX = 'https://api-sandbox.doku.com';

async function call({ clientId, secretKey, fetchImpl }, method, requestTarget, body) {
  const requestId = crypto.randomUUID();
  const timestamp = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const rawBody = body === undefined ? undefined : JSON.stringify(body);
  const { signature } = computeDokuSignature({ clientId, requestId, timestamp, requestTarget, rawBody, secretKey });

  const response = await fetchImpl(`${SANDBOX}${requestTarget}`, {
    method,
    headers: {
      'Client-Id': clientId,
      'Request-Id': requestId,
      'Request-Timestamp': timestamp,
      Signature: signature,
      ...(rawBody === undefined ? {} : { 'Content-Type': 'application/json' })
    },
    body: rawBody,
    signal: AbortSignal.timeout(30_000)
  });

  const text = await response.text();
  if (!response.ok) throw new Error(`${method} ${requestTarget} returned HTTP ${response.status}: ${text}`);
  return JSON.parse(text);
}

export async function runSmokeTest({ clientId, secretKey, fetchImpl = fetch }) {
  if (!clientId || !secretKey) throw new Error('Set DOKU_CLIENT_ID and DOKU_SECRET_KEY (sandbox credentials).');
  const credentials = { clientId, secretKey, fetchImpl };
  const invoiceNumber = `SMOKE-${Date.now()}`;

  const created = await call(credentials, 'POST', '/checkout/v1/payment', {
    order: { amount: 10_000, invoice_number: invoiceNumber },
    payment: { payment_due_date: 60 }
  });
  const paymentUrl = created.response?.payment?.url;
  if (!paymentUrl) throw new Error(`Checkout response has no payment URL: ${JSON.stringify(created)}`);

  const status = await call(credentials, 'GET', `/orders/v1/status/${invoiceNumber}`);
  return { invoiceNumber, paymentUrl, status };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await runSmokeTest({ clientId: process.env.DOKU_CLIENT_ID, secretKey: process.env.DOKU_SECRET_KEY });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
