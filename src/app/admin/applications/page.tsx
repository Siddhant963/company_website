import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { Table, StatusSelect, fmt, place } from '../ui';

export const dynamic = 'force-dynamic';

export default async function Applications() {
  await requireAdmin();
  const { data } = await db().from('applications').select('*').order('created_at', { ascending: false }).limit(500);

  // Resumes live in a private bucket; hand out short-lived signed links.
  const paths = (data ?? []).map((r) => r.resume_path).filter(Boolean) as string[];
  const { data: signed } = paths.length
    ? await db().storage.from('resumes').createSignedUrls(paths, 600)
    : { data: [] };
  const urlFor = new Map((signed ?? []).map((s) => [s.path, s.signedUrl]));

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Job applications ({data?.length ?? 0})</h1>
      <Table head={['Date', 'Applicant', 'Contact', 'Position', 'Cover note', 'Resume', 'Location', 'Status']}>
        {data?.map((r) => (
          <tr key={r.id}>
            <td className="whitespace-nowrap px-3 py-2">{fmt(r.created_at)}</td>
            <td className="px-3 py-2 font-bold">{r.name}</td>
            <td className="px-3 py-2"><a className="underline" href={`mailto:${r.email}`}>{r.email}</a><br />{r.phone}</td>
            <td className="px-3 py-2">{r.position}</td>
            <td className="max-w-sm whitespace-pre-wrap px-3 py-2">{r.cover_note}</td>
            <td className="px-3 py-2">
              {r.resume_path && urlFor.get(r.resume_path)
                ? <a className="underline" href={urlFor.get(r.resume_path) ?? undefined} target="_blank" rel="noreferrer">{r.resume_name ?? 'Download'}</a>
                : '—'}
            </td>
            <td className="px-3 py-2">{place(r)}</td>
            <td className="px-3 py-2"><StatusSelect table="applications" id={r.id} status={r.status} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
