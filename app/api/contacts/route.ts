import { NextResponse } from 'next/server';

const contacts: Array<Record<string, unknown>> = [];

export async function GET(request: Request) {
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const list = contacts.filter((c) => c.tenant === tenant);
  return NextResponse.json({ data: list });
}

export async function POST(request: Request) {
  const body = await request.json();
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const id = `${Date.now()}`;
  const item = { id, tenant, ...body };
  contacts.push(item);
  return NextResponse.json({ data: item }, { status: 201 });
}
