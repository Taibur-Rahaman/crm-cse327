import { NextResponse } from 'next/server';

// Minimal in-memory store for scaffold/demo purposes only
const issues: Array<Record<string, unknown>> = [];

export async function GET(request: Request) {
  // extract tenant from headers for multi-tenant isolation
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const tenantIssues = issues.filter((i) => i.tenant === tenant);
  return NextResponse.json({ data: tenantIssues });
}

export async function POST(request: Request) {
  const body = await request.json();
  const tenant = request.headers.get('x-tenant-id') || 'default';
  const id = `${Date.now()}`;
  const item = { id, tenant, ...body };
  issues.push(item);
  return NextResponse.json({ data: item }, { status: 201 });
}
