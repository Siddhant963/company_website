import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { Table, fmt, place } from '../ui';

export const dynamic = 'force-dynamic';

export default async function Visitors() {
  await requireAdmin();
  const { data } = await db().from('visits').select('*').order('created_at', { ascending: false }).limit(500);
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Recent page views</h1>
      <Table head={['Time', 'Page', 'Location', 'IP', 'Device', 'Referrer']}>
        {data?.map((v) => (
          <tr key={v.id}>
            <td className="whitespace-nowrap px-3 py-2">{fmt(v.created_at)}</td>
            <td className="px-3 py-2">{v.path}</td>
            <td className="px-3 py-2">{place(v)}</td>
            <td className="px-3 py-2">{v.ip ?? '—'}</td>
            <td className="px-3 py-2">{v.device}</td>
            <td className="max-w-xs truncate px-3 py-2">{v.referrer || 'direct'}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
