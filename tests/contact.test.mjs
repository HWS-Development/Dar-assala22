import test from 'node:test';
import assert from 'node:assert/strict';
import { submitContact, CONTACT_ENDPOINT } from '../src/utils/submitContact.js';

test('contact messages target the correct inbox and require explicit provider acceptance', async () => {
  const payload = { name: 'HWS test', email: 'test@example.org', message: 'Unit test; no live request.' };
  for (const success of [true, 'true']) {
    const result = await submitContact(payload, { fetchImpl: async (url, options) => {
      assert.equal(url, 'https://formsubmit.co/ajax/reservations@riadalassalafes.com');
      assert.equal(url, CONTACT_ENDPOINT);
      assert.equal(options.method, 'POST');
      assert.deepEqual(JSON.parse(options.body), payload);
      return { ok: true, json: async () => ({ success }) };
    } });
    assert.equal(result.success, success);
  }
});

test('HTTP 200 with a failed or missing acceptance must never produce success', async () => {
  for (const data of [{ success: false }, { success: 'false' }, {}, { success: 'true-ish' }]) {
    await assert.rejects(submitContact({}, { fetchImpl: async () => ({ ok: true, json: async () => data }) }));
  }
});

test('network errors, invalid JSON and HTTP errors are not treated as delivery', async () => {
  await assert.rejects(submitContact({}, { fetchImpl: async () => { throw new Error('offline'); } }));
  await assert.rejects(submitContact({}, { fetchImpl: async () => ({ ok: false }) }));
  await assert.rejects(submitContact({}, { fetchImpl: async () => ({ ok: true, json: async () => { throw new Error('invalid JSON'); } }) }));
});

test('an unresponsive provider is aborted instead of keeping the form pending forever', async () => {
  await assert.rejects(submitContact({}, { timeout: 5, fetchImpl: (url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('request aborted')), { once: true });
  }) }), /aborted/);
});
