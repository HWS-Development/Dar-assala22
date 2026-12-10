export const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/reservations@riadalassalafes.com';

// HTTP 200 alone does not mean the provider accepted a message (for example,
// an unactivated recipient can return a JSON error with a successful status).
export async function submitContact(payload, { fetchImpl = fetch, timeout = 15000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetchImpl(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Contact provider rejected the request');
    const result = await response.json();
    if (result.success !== true && result.success !== 'true') {
      throw new Error('Contact provider did not confirm message acceptance');
    }
    return result;
  } finally {
    clearTimeout(timer);
  }
}
