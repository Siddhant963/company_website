'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function visitorId() {
  try {
    let id = localStorage.getItem('vid');
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem('vid', id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

export default function VisitTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: pathname, referrer: document.referrer, visitorId: visitorId() }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);
  return null;
}
