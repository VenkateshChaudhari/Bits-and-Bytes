// Use relative /api path in dev/proxy or VITE_API_BASE_URL in production (auto-adds https:// if omitted)
const rawApiBase = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const API_BASE = rawApiBase
  ? /^https?:\/\//i.test(rawApiBase)
    ? rawApiBase
    : `https://${rawApiBase}`
  : '';

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const ALLOWED_RESUME_EXTS = ['.pdf', '.doc', '.docx'];

export function validateResumeFile(file) {
  if (!file) {
    return {
      title: 'Resume required',
      message: 'Please attach your resume (PDF, DOC, or DOCX, up to 5 MB).',
    };
  }
  const lowerName = file.name.toLowerCase();
  if (!ALLOWED_RESUME_EXTS.some((ext) => lowerName.endsWith(ext))) {
    return {
      title: 'Invalid resume format',
      message: 'Please upload a PDF, DOC, or DOCX file.',
    };
  }
  if (file.size > MAX_RESUME_BYTES) {
    return {
      title: 'File too large',
      message: 'Resume file size must not exceed 5 MB.',
    };
  }
  return null;
}

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

export async function submitQuote(payload) {
  const response = await fetch(`${API_BASE}/api/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { status: response.status, data: await parseJsonSafe(response) };
}

export async function submitApplication(formData) {
  const response = await fetch(`${API_BASE}/api/applications`, {
    method: 'POST',
    body: formData,
  });
  return { status: response.status, data: await parseJsonSafe(response) };
}
