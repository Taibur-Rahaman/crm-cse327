import { NextRequest, NextResponse } from 'next/server';
import { randomBytes, createHash } from 'crypto';
import { putVerifier } from '@/lib/pkceStore';

export async function GET(req: NextRequest) {
  // Inline PKCE generation (code_verifier + code_challenge S256)
  const base64URLEncode = (buf: Buffer) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const sha256 = (plain: string) => createHash('sha256').update(plain).digest();
  const code_verifier = base64URLEncode(randomBytes(64));
  const code_challenge = base64URLEncode(sha256(code_verifier));

  const state = Math.random().toString(36).slice(2);

  const clientId = process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID || process.env.OAUTH_CLIENT_ID;
  const authorizationEndpoint = process.env.NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT || process.env.OAUTH_AUTH_ENDPOINT;
  // prefer public env var; fall back to app client callback page at /auth/callback
  const redirectUri = process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || process.env.OAUTH_REDIRECT_URI || `${req.nextUrl.origin}/auth/callback`;
  const scope = process.env.NEXT_PUBLIC_OAUTH_SCOPE || 'openid profile email';

  // Validate required configuration (guard against literal 'undefined')
  if (!authorizationEndpoint || authorizationEndpoint === 'undefined' || String(authorizationEndpoint).trim() === '' || !clientId || clientId === 'undefined' || String(clientId).trim() === '') {
    return NextResponse.json({ error: 'oauth_configuration_missing', message: 'Set NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT and NEXT_PUBLIC_OAUTH_CLIENT_ID (or OAUTH_* equivalents) in env.' }, { status: 500 });
  }

  if (!code_challenge || code_challenge === 'undefined' || !code_verifier || code_verifier === 'undefined') {
    return NextResponse.json({ error: 'pkce_generation_failed', message: 'PKCE generation returned invalid values' }, { status: 500 });
  }

  // Ensure authorizationEndpoint is an absolute URL
  try {
    // will throw if not absolute
    new URL(String(authorizationEndpoint));
  } catch {
    return NextResponse.json({ error: 'invalid_authorization_endpoint', value: authorizationEndpoint }, { status: 500 });
  }

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: String(clientId || ''),
    redirect_uri: redirectUri,
    scope,
    code_challenge: code_challenge,
    code_challenge_method: 'S256',
    state,
  });

  const redirectUrl = `${authorizationEndpoint}?${params.toString()}`;

  const res = NextResponse.redirect(redirectUrl);
  // store verifier in httpOnly cookie for the callback to use; short expiry
  // Use SameSite=None and Secure so the cookie is sent on cross-site redirects from the provider
  res.cookies.set('pkce_verifier', code_verifier, { httpOnly: true, path: '/', sameSite: 'none', secure: true, maxAge: 60 * 10 });
  // also store state to validate if desired
  res.cookies.set('pkce_state', state, { httpOnly: true, path: '/', sameSite: 'none', secure: true, maxAge: 60 * 10 });

  // store verifier server-side as a fallback keyed by state (useful when cookies are blocked)
  try {
    putVerifier(state, code_verifier, 60 * 10);
  } catch (err) {
    // best-effort; don't block the redirect
    console.warn('pkce fallback store failed', err);
  }

  return res;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Expect client to send code_challenge and state, and optionally code_verifier
    const code_challenge = body?.code_challenge;
    const state = body?.state || Math.random().toString(36).slice(2);
    const clientProvidedVerifier = body?.code_verifier;

    const clientId = process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID || process.env.OAUTH_CLIENT_ID;
    const authorizationEndpoint = process.env.NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT || process.env.OAUTH_AUTH_ENDPOINT;
  const redirectUri = process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || process.env.OAUTH_REDIRECT_URI || `${req.nextUrl.origin}/auth/callback`;
    const scope = process.env.NEXT_PUBLIC_OAUTH_SCOPE || 'openid profile email';

    if (!authorizationEndpoint || !clientId) {
      return NextResponse.json({ error: 'oauth_configuration_missing' }, { status: 500 });
    }

    if (!code_challenge) {
      return NextResponse.json({ error: 'missing_code_challenge' }, { status: 400 });
    }

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: String(clientId || ''),
      redirect_uri: redirectUri,
      scope,
      code_challenge: code_challenge,
      code_challenge_method: 'S256',
      state,
    });

    const redirectUrl = `${authorizationEndpoint}?${params.toString()}`;

    const res = NextResponse.json({ redirect: redirectUrl });

    // If client sent verifier, persist it server-side and set cookie as fallback
    const code_verifier = clientProvidedVerifier;
    if (code_verifier) {
      try {
        res.cookies.set('pkce_verifier', code_verifier, { httpOnly: true, path: '/', sameSite: 'none', secure: true, maxAge: 60 * 10 });
        res.cookies.set('pkce_state', state, { httpOnly: true, path: '/', sameSite: 'none', secure: true, maxAge: 60 * 10 });
      } catch {
        // ignore cookie set failures
      }
      try {
        putVerifier(state, code_verifier, 60 * 10);
      } catch {
        // ignore
      }
    }

    return res;
    } catch {
      return NextResponse.json({ error: 'invalid_request_body' }, { status: 400 });
    }
}
