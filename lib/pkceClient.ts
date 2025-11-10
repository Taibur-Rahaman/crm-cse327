// Client-side PKCE helpers using Web Crypto
export async function generatePKCEPair() {
  // Generate code_verifier
  const random = new Uint8Array(64);
  crypto.getRandomValues(random);
  const code_verifier = base64UrlEncode(random);

  // generate S256 challenge
  const data = new TextEncoder().encode(code_verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const code_challenge = base64UrlEncode(new Uint8Array(digest));

  return { code_verifier, code_challenge };
}

function base64UrlEncode(buf: Uint8Array) {
  let str = '';
  for (let i = 0; i < buf.byteLength; i++) {
    str += String.fromCharCode(buf[i]);
  }
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function generateRandomState() {
  return Math.random().toString(36).substring(2, 15);
}
