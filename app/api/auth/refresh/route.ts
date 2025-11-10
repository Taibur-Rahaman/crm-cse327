import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body || !body.refresh_token) {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  }
  const accessToken = `mock-access-${Date.now()}`;
  return NextResponse.json({ access_token: accessToken, token_type: 'Bearer', expires_in: 3600 }, { status: 200 });
}
