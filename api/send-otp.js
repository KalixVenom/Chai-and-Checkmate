// Vercel Serverless Function — Send Chai & Checkmate OTP via Resend
// Env vars (set in Vercel Dashboard -> Settings -> Environment Variables):
//   RESEND_API_KEY  (required)
//   OTP_FROM_EMAIL  (optional, defaults to onboarding@resend.dev until domain is verified)

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (_) {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const { to, code, purpose, subject } = body || {};
  const cleanTo = String(to || '').trim().toLowerCase();
  const cleanCode = String(code || '').replace(/\D/g, '');

  if (!cleanTo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTo)) {
    return res.status(400).json({ error: 'Valid recipient email ("to") is required' });
  }
  if (cleanCode.length !== 6) {
    return res.status(400).json({ error: 'A 6-digit OTP code ("code") is required' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.OTP_FROM_EMAIL || 'Chai & Checkmate <onboarding@resend.dev>';
  if (!apiKey) {
    return res.status(500).json({ error: 'RESEND_API_KEY is not configured in Vercel environment variables' });
  }

  const safePurpose = escapeHtml(purpose || 'verification');
  const safeSubject = String(subject || `Chai & Checkmate — Your Verification Code: ${cleanCode}`).slice(0, 140);

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [cleanTo],
        subject: safeSubject,
        html: `
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:480px;margin:0 auto;padding:28px;background:#FDF6E6;border:2px solid #421912;border-radius:16px;color:#421912;">
            <div style="text-align:center;margin-bottom:14px;">
              <div style="font-family:Georgia,serif;font-size:22px;font-weight:800;color:#421912;">Chai &amp; Checkmate</div>
              <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#3A847C;">Pakistani Chess Club</div>
            </div>
            <p style="margin:0 0 16px;font-size:15px;line-height:1.5;">
              Your 6-digit verification code for <strong>${safePurpose}</strong> is:
            </p>
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:34px;font-weight:800;letter-spacing:8px;text-align:center;padding:16px 12px;background:#FFFDF6;border:2px solid #D38A37;border-radius:12px;color:#2B100B;">
              ${cleanCode}
            </div>
            <p style="margin:18px 0 0;font-size:13px;color:#7C5A48;line-height:1.5;">
              This code expires in <strong>5 minutes</strong>. If you didn’t request this code, you can safely ignore this email.
            </p>
          </div>
        `
      })
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return res.status(502).json({
        error: data?.message || 'Resend API rejected the email request',
        statusCode: resp.status
      });
    }

    return res.status(200).json({ ok: true, id: data?.id || null });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to send OTP email' });
  }
}
