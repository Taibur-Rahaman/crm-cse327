import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body || !body.code) return NextResponse.json({ error: 'invalid_request' }, { status: 400 });

  const tokenEndpoint = process.env.OAUTH_TOKEN_ENDPOINT || process.env.NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT;
  const clientId = process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID || process.env.OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;
  const redirectUri = process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || process.env.OAUTH_REDIRECT_URI || 'http://localhost:3000/auth/callback';

  if (!tokenEndpoint) return NextResponse.json({ error: 'no_token_endpoint' }, { status: 500 });

  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    code: String(body.code),
    redirect_uri: redirectUri,
    client_id: String(clientId || ''),
  });

  if (body.code_verifier) params.append('code_verifier', String(body.code_verifier));
  if (clientSecret) params.append('client_secret', clientSecret);

  const res = await fetch(String(tokenEndpoint), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const text = await res.text();
  // Return provider response plus small, non-sensitive diagnostics to aid local debugging.
  // Never include client_secret or other secrets in diagnostics.
  const diagnostics = {
    requested: { redirect_uri: redirectUri, has_code_verifier: !!body.code_verifier, client_id_present: !!clientId },
    provider_status: res.status,
    provider_ok: res.ok,
  };

  try {
    const data = JSON.parse(text);
    return NextResponse.json({ provider: data, diagnostics }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'invalid_token_response', text, diagnostics }, { status: 502 });
  }
}
