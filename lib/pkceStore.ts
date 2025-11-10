type Entry = { verifier: string; expiresAt: number };

const STORE = new Map<string, Entry>();

export function putVerifier(state: string, verifier: string, ttlSeconds = 60 * 10) {
  const expiresAt = Date.now() + ttlSeconds * 1000;
  STORE.set(state, { verifier, expiresAt });
}

export function getVerifier(state: string) {
  const e = STORE.get(state);
  if (!e) return null;
  if (Date.now() > e.expiresAt) {
    STORE.delete(state);
    return null;
  }
  // optional: delete after read to make it single-use
  STORE.delete(state);
  return e.verifier;
}

// simple cleanup loop
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of STORE.entries()) {
    if (v.expiresAt <= now) STORE.delete(k);
  }
}, 60 * 1000).unref?.();

export default { putVerifier, getVerifier };
