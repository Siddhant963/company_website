import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { Table, StatusSelect, fmt, place } from '../ui';

export const dynamic = 'force-dynamic';

export default async function Inquiries() {
  await requireAdmin();
  const { data } = await db().from('contacts').select('*').order('created_at', { ascending: false }).limit(500);
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Inquiries ({data?.length ?? 0})</h1>
      <Table head={['Date', 'Who', 'Contact', 'Interest', 'Message', 'Location', 'Status']}>
        {data?.map((r) => (
          <tr key={r.id}>
            <td className="whitespace-nowrap px-3 py-2">{fmt(r.created_at)}</td>
            <td className="px-3 py-2"><b>{r.name}</b><br />{r.company}</td>
            <td className="px-3 py-2"><a className="underline" href={`mailto:${r.email}`}>{r.email}</a><br />{r.phone}</td>
            <td className="px-3 py-2">{r.service}<br />{r.budget}</td>
            <td className="max-w-md whitespace-pre-wrap px-3 py-2">{r.message}</td>
            <td className="px-3 py-2">{place(r)}</td>
            <td className="px-3 py-2"><StatusSelect table="contacts" id={r.id} status={r.status} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
