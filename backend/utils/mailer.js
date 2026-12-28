const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Bits & Bytes Demo <onboarding@resend.dev>';

function formatEmail({ type, id, data = {} }) {
  if (type === 'quote') {
    const service = data.service_interested || 'General Inquiry';
    return {
      subject: `New Quote Request #${id} — ${service}`,
      text: [
        'A new quote / contact inquiry was submitted on Bits and Bytes Services.',
        '',
        `Request ID: #${id}`,
        `Full Name: ${data.full_name || 'N/A'}`,
        `Company: ${data.company || 'N/A'}`,
        `Email: ${data.email || 'N/A'}`,
        `Phone: ${data.phone || 'N/A'}`,
        `Service Interested: ${service}`,
        `Preferred City: ${data.preferred_city || 'N/A'}`,
        `Message: ${data.message || 'N/A'}`,
      ].join('\n'),
    };
  }

  if (type === 'application') {
    const position = data.position || 'Open Role';
    const sizeKb = data.resume_size ? ` (${(data.resume_size / 1024).toFixed(1)} KB)` : '';
    return {
      subject: `New Job Application #${id} — ${position}`,
      text: [
        'A new careers application was submitted on Bits and Bytes Services.',
        '',
        `Application ID: #${id}`,
        `Full Name: ${data.full_name || 'N/A'}`,
        `Email: ${data.email || 'N/A'}`,
        `Phone: ${data.phone || 'N/A'}`,
        `Position: ${position}`,
        `Resume: ${data.resume_filename || 'N/A'}${sizeKb}`,
        `About: ${data.bio || 'N/A'}`,
      ].join('\n'),
    };
  }

  if (type === 'course') {
    const course = data.course_name || 'General';
    return {
      subject: `New Course Request #${id} — ${course}`,
      text: [
        'A new course inquiry was submitted on Bits and Bytes Services.',
        '',
        `Request ID: #${id}`,
        `Full Name: ${data.full_name || 'N/A'}`,
        `Email: ${data.email || 'N/A'}`,
        `Phone: ${data.phone || 'N/A'}`,
        `Course Name: ${course}`,
        `Preferred Mode: ${data.preferred_mode || 'N/A'}`,
        `Message: ${data.message || 'N/A'}`,
      ].join('\n'),
    };
  }

  const lines = Object.entries(data).map(([key, value]) => `${key}: ${value ?? 'N/A'}`);
  return {
    subject: `New ${type || 'Form'} Request #${id}`,
    text: [`A new submission was received (#${id}).`, '', ...lines].join('\n'),
  };
}

export async function notifyAdmin({ type, id, data }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const fromEmail = process.env.FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (!apiKey || !adminEmail) {
    console.log('Admin email notification skipped: RESEND_API_KEY or ADMIN_EMAIL is not set.');
    return;
  }

  try {
    const { subject, text } = formatEmail({ type, id, data });
    const payload = {
      from: fromEmail,
      to: [adminEmail],
      subject,
      text,
    };

    if (data?.email) {
      payload.reply_to = data.email;
    }

    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(
        `Admin email notification failed (${response.status}): ${errorText || response.statusText}`
      );
      return;
    }

    console.log(`Admin email notification sent for ${type} request #${id}.`);
  } catch (err) {
    console.error(`Admin email notification error for ${type} request #${id}:`, err.message);
  }
}
