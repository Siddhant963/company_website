import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Untyped on purpose: the schema lives in supabase/schema.sql.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let client: SupabaseClient<any> | null = null;

/** Server-only Supabase client using the service-role key (bypasses RLS). */
export function db() {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set');
  client = createClient(url, key, { auth: { persistSession: false } });
  return client;
}
