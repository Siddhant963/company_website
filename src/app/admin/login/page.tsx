'use client';

import { useActionState } from 'react';
import { login } from '../actions';

export default function LoginPage() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <div className="mx-auto max-w-sm px-4 py-24">
      <h1 className="mb-6 text-2xl font-bold">Admin login</h1>
      <form action={action} className="space-y-4">
        <input
          name="password" type="password" required autoFocus placeholder="Password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-black px-4 py-3 text-white disabled:opacity-60">
          {pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
