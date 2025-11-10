import { NextResponse } from 'next/server';

export async function POST() {
  // revoke tokens server-side if stored
  return NextResponse.json({ success: true });
}
