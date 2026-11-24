'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken, passwordMatches } from '@/lib/auth';

export async function login(_prev: string | null, formData: FormData): Promise<string | null> {
  const ok = await passwordMatches(String(formData.get('password') ?? ''));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 800)); // slow down brute force
    return 'Incorrect password';
  }
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/admin/login');
}

const STATUSES = ['new', 'in_progress', 'done', 'rejected'];

export async function setStatus(formData: FormData) {
  await requireAdmin();
  const table = String(formData.get('table'));
  const id = String(formData.get('id'));
  const status = String(formData.get('status'));
  if (!['contacts', 'applications'].includes(table) || !STATUSES.includes(status)) return;
  await db().from(table).update({ status }).eq('id', id);
  revalidatePath('/admin', 'layout');
}
