import { NextResponse } from 'next/server';

const calls: Array<Record<string, unknown>> = [];

export async function POST(request: Request) {
  // create a new call session
  const body = await request.json();
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const id = `${Date.now()}`;
  const call = { id, tenant, status: 'created', createdAt: Date.now(), meta: body };
  calls.push(call);
  return NextResponse.json({ data: call }, { status: 201 });
}

export async function GET(request: Request) {
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const list = calls.filter((c) => c.tenant === tenant);
  return NextResponse.json({ data: list });
}
