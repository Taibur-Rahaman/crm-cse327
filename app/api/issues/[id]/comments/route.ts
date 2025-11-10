import { NextResponse, type NextRequest } from 'next/server';

type RouteParams = { id: string } | Promise<{ id: string }>;

const comments: Array<Record<string, unknown>> = [];

export async function GET(request: NextRequest, context: { params: RouteParams }) {
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const params = await context.params;
  const list = comments.filter((c) => c.issueId === params.id && c.tenant === tenant);
  return NextResponse.json({ data: list });
}

export async function POST(request: NextRequest, context: { params: RouteParams }) {
  const body = await request.json();
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const id = `${Date.now()}`;
  const params = await context.params;
  const item = { id, issueId: params.id, tenant, ...body };
  comments.push(item);
  return NextResponse.json({ data: item }, { status: 201 });
}
