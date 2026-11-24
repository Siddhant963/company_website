import { setStatus } from './actions';

export const fmt = (d: string) =>
  new Date(d).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

export const place = (r: { city?: string | null; region?: string | null; country?: string | null }) =>
  [r.city, r.region, r.country].filter(Boolean).join(', ') || '—';

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100 align-top">{children}</tbody>
      </table>
    </div>
  );
}

export function StatusSelect({ table, id, status }: { table: string; id: string; status: string }) {
  return (
    <form action={setStatus} className="flex gap-1">
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} className="rounded border border-gray-300 px-1 py-1">
        <option value="new">New</option>
        <option value="in_progress">In progress</option>
        <option value="done">Done</option>
        <option value="rejected">Rejected</option>
      </select>
      <button className="rounded bg-black px-2 text-white">Save</button>
    </form>
  );
}

export function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}
