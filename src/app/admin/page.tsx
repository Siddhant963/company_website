import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { Stat, Table } from './ui';

export const dynamic = 'force-dynamic';

async function count(table: string, status?: string) {
  let q = db().from(table).select('*', { count: 'exact', head: true });
  if (status) q = q.eq('status', status);
  return (await q).count ?? 0;
}

function top(rows: Record<string, unknown>[], key: string, n = 8) {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = (r[key] as string | null) || 'Unknown';
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, n);
}

export default async function Overview() {
  await requireAdmin();
  const since = new Date(new Date().getTime() - 30 * 864e5).toISOString();
  const [inq, newInq, apps, newApps, { data: visits }] = await Promise.all([
    count('contacts'),
    count('contacts', 'new'),
    count('applications'),
    count('applications', 'new'),
    db().from('visits').select('visitor_id,path,country,city,created_at').gte('created_at', since).limit(20000),
  ]);
  const v = (visits ?? []) as Record<string, unknown>[];
  const unique = new Set(v.map((r) => r.visitor_id)).size;

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Overview</h1>
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-6">
        <Stat label="Page views (30d)" value={v.length} />
        <Stat label="Unique visitors (30d)" value={unique} />
        <Stat label="Inquiries" value={inq} />
        <Stat label="New inquiries" value={newInq} />
        <Stat label="Applications" value={apps} />
        <Stat label="New applications" value={newApps} />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {([['Top countries', 'country'], ['Top cities', 'city'], ['Top pages', 'path']] as const).map(([title, key]) => (
          <div key={key}>
            <h2 className="mb-2 font-semibold">{title}</h2>
            <Table head={['Name', 'Views']}>
              {top(v, key).map(([k, n]) => (
                <tr key={k}><td className="px-3 py-2">{k}</td><td className="px-3 py-2">{n}</td></tr>
              ))}
            </Table>
          </div>
        ))}
      </div>
    </>
  );
}
