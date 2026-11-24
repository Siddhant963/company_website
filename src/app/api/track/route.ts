import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { clip, requestInfo } from '@/lib/request-info';

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor/i;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 204 });
  }

  const path = clip(body.path, 300);
  const visitorId = clip(body.visitorId, 64);
  const info = requestInfo(request);
  if (!path.startsWith('/') || path.startsWith('/admin') || !visitorId) {
    return new Response(null, { status: 204 });
  }
  if (!info.user_agent || BOT.test(info.user_agent)) return new Response(null, { status: 204 });

  const ua = info.user_agent;
  const device = /tablet|ipad/i.test(ua) ? 'tablet' : /mobi|android|iphone/i.test(ua) ? 'mobile' : 'desktop';

  const { error } = await db().from('visits').insert({
    visitor_id: visitorId,
    path,
    referrer: clip(body.referrer, 300) || null,
    device,
    ...info,
  });
  if (error) console.error('visit insert failed', error);
  return new Response(null, { status: 204 });
}
