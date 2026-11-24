import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { logout } from './actions';

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

const links = [
  ['/admin', 'Overview'],
  ['/admin/inquiries', 'Inquiries'],
  ['/admin/applications', 'Applications'],
  ['/admin/visitors', 'Visitors'],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {authed && (
        <nav className="mb-8 flex flex-wrap items-center gap-6 border-b border-gray-200 pb-4">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="font-medium hover:underline">{label}</Link>
          ))}
          <form action={logout} className="ml-auto">
            <button className="text-sm text-gray-500 hover:underline">Log out</button>
          </form>
        </nav>
      )}
      {children}
    </div>
  );
}
