import { NextResponse, type NextRequest } from 'next/server';

type RouteParams = { id: string } | Promise<{ id: string }>;

const signals: Array<Record<string, unknown>> = [];

export async function POST(request: NextRequest, context: { params: RouteParams }) {
  const body = await request.json();
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const id = `${Date.now()}`;
  const params = await context.params;
  const item = { id, callId: params.id, tenant, ...body };
  signals.push(item);
  return NextResponse.json({ data: item }, { status: 201 });
}

export async function GET(request: NextRequest, context: { params: RouteParams }) {
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const params = await context.params;
  const list = signals.filter((s) => s.callId === params.id && s.tenant === tenant);
  return NextResponse.json({ data: list });
}
