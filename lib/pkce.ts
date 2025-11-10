export async function generatePKCEPair(): Promise<{ verifier: string; challenge: string }> {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  const verifier = base64UrlEncode(array);

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  const challenge = base64UrlEncode(new Uint8Array(digest));
  return { verifier, challenge };
}

function base64UrlEncode(buffer: Uint8Array): string {
  let str = '';
  for (const byte of buffer) str += String.fromCharCode(byte);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function buildAuthUrl(opts: { authorizationEndpoint: string; clientId: string; redirectUri: string; scope?: string; challenge: string; state?: string; }): string {
  const { authorizationEndpoint, clientId, redirectUri, scope, challenge, state } = opts;
  const params = new URLSearchParams({ client_id: clientId, response_type: 'code', redirect_uri: redirectUri, scope: scope || 'openid profile email', code_challenge: challenge, code_challenge_method: 'S256', state: state || '' });
  return `${authorizationEndpoint}?${params.toString()}`;
}
