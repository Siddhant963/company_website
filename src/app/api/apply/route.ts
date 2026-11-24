import { NextRequest } from 'next/server';
import { randomUUID } from 'node:crypto';
import { db } from '@/lib/db';
import { clip, requestInfo } from '@/lib/request-info';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXT = ['pdf', 'doc', 'docx'];

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const name = clip(formData.get('fullName'), 200);
  const email = clip(formData.get('email'), 200);
  const phone = clip(formData.get('phone'), 50);
  const position = clip(formData.get('position'), 200);
  const coverNote = clip(formData.get('coverNote'), 5000);

  if (!name || !phone || !position || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }

  let resumePath: string | null = null;
  let resumeName: string | null = null;
  const file = formData.get('resume');
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_BYTES) {
      return Response.json({ error: 'Resume must be under 5 MB' }, { status: 400 });
    }
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXT.includes(ext)) {
      return Response.json({ error: 'Resume must be PDF, DOC or DOCX' }, { status: 400 });
    }
    resumePath = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${ext}`;
    resumeName = file.name.slice(0, 200);
    const { error: upErr } = await db()
      .storage.from('resumes')
      .upload(resumePath, await file.arrayBuffer(), { contentType: file.type || undefined });
    if (upErr) {
      console.error('resume upload failed', upErr);
      return Response.json({ error: 'Failed to upload resume' }, { status: 500 });
    }
  }

  const { ip, country, region, city } = requestInfo(request);
  const geo = { ip, country, region, city };
  const { error } = await db().from('applications').insert({
    name, email, phone, position,
    cover_note: coverNote,
    resume_path: resumePath,
    resume_name: resumeName,
    ...geo,
  });
  if (error) {
    console.error('applications insert failed', error);
    return Response.json({ error: 'Failed to save application' }, { status: 500 });
  }

  return Response.json({ success: true });
}
