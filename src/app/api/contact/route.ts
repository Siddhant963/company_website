import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { clip, requestInfo } from '@/lib/request-info';

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const row = {
    name: clip(body.name, 200),
    company: clip(body.company, 200),
    email: clip(body.email, 200),
    phone: clip(body.phone, 50),
    service: clip(body.service, 100),
    budget: clip(body.budget, 100),
    message: clip(body.message, 5000),
  };
  if (!row.name || !/^\S+@\S+\.\S+$/.test(row.email)) {
    return Response.json({ error: 'Name and a valid email are required' }, { status: 400 });
  }

  const { ip, country, region, city } = requestInfo(request);
  const geo = { ip, country, region, city };
  const { error } = await db().from('contacts').insert({ ...row, ...geo });
  if (error) {
    console.error('contacts insert failed', error);
    return Response.json({ error: 'Failed to save inquiry' }, { status: 500 });
  }

  // Optional: keep the old Google Sheet / email notification working (best effort).
  const hook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (hook) {
    fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
    }).catch(() => {});
  }

  return Response.json({ success: true });
}
