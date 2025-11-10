import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');

  // Read pkce cookies (do not echo their values back; only presence)
  const verifier = req.cookies.get('pkce_verifier')?.value;
  const storedState = req.cookies.get('pkce_state')?.value;
  // fallback to server-side store if cookie wasn't sent (e.g., cross-site cookies blocked)
  let verifierFromStore: string | undefined;
  if (!verifier && state) {
    try {
      const { getVerifier } = await import('@/lib/pkceStore');
      const fromStore = getVerifier(state);
      if (fromStore) verifierFromStore = fromStore;
    } catch {
      // ignore
    }
  }

  const effectiveVerifier = verifier || verifierFromStore;

  if (!code || !effectiveVerifier) {
    return NextResponse.json({
      error: 'invalid_request',
      message: 'Missing authorization code or PKCE verifier cookie.',
      missing: {
        code: !code,
        pkce_verifier_present: Boolean(verifier) || Boolean(effectiveVerifier),
        pkce_state_present: Boolean(storedState),
      },
      diagnostics: {
        token_endpoint_configured: Boolean(process.env.OAUTH_TOKEN_ENDPOINT || process.env.NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT),
        // show the redirect URI the server will use (defaulting to the client callback page)
        redirect_uri_used: process.env.OAUTH_REDIRECT_URI || process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || `${req.nextUrl.origin}/auth/callback`,
      },
    }, { status: 400 });
  }

  // optional state check
  if (storedState && state !== storedState) {
    return NextResponse.json({ error: 'invalid_state' }, { status: 400 });
  }

  const tokenEndpoint = process.env.OAUTH_TOKEN_ENDPOINT || process.env.NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT;
  const clientId = process.env.OAUTH_CLIENT_ID || process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;
  // match client-side callback page default at /auth/callback
  const redirectUri = process.env.OAUTH_REDIRECT_URI || process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || `${req.nextUrl.origin}/auth/callback`;

  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
    client_id: String(clientId || ''),
  code_verifier: effectiveVerifier,
  });

  if (clientSecret) params.append('client_secret', clientSecret);

  const tokenRes = await fetch(String(tokenEndpoint), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!tokenRes.ok) {
    const text = await tokenRes.text();
    return NextResponse.json({ error: 'token_exchange_failed', details: text }, { status: 500 });
  }

  const data = await tokenRes.json();

  // set httpOnly cookies for access and refresh tokens (adjust flags for production)
  const res = NextResponse.redirect(req.cookies.get('post_login_redirect')?.value || '/dashboard');
  res.cookies.set('access_token', data.access_token, { httpOnly: true, path: '/', sameSite: 'lax', maxAge: data.expires_in || 3600 });
  if (data.refresh_token) {
    res.cookies.set('refresh_token', data.refresh_token, { httpOnly: true, path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 * 30 });
  }

  // clear pkce cookies
  res.cookies.set('pkce_verifier', '', { maxAge: 0 });
  res.cookies.set('pkce_state', '', { maxAge: 0 });

  return res;
}
