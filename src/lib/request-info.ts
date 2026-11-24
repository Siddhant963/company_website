import type { NextRequest } from 'next/server';

export function requestInfo(request: NextRequest) {
  const h = request.headers;
  const dec = (v: string | null) => {
    if (!v) return null;
    try { return decodeURIComponent(v); } catch { return v; }
  };
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null;
  return {
    ip,
    country: h.get('x-vercel-ip-country'),
    region: dec(h.get('x-vercel-ip-country-region')),
    city: dec(h.get('x-vercel-ip-city')),
    user_agent: h.get('user-agent')?.slice(0, 300) ?? null,
  };
}

export const clip = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';
