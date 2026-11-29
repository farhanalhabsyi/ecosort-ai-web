// Vercel Serverless Function — Secure Proxy untuk Gemini REST API.
// API key disimpan di Vercel Environment Variables (GEMINI_API_KEY)
// sehingga TIDAK PERNAH terlihat di browser pengguna.

const ALLOWED_MODELS = new Set([
  'gemini-3.5-flash-lite',
  'gemini-3.7-flash',
  'gemini-3.8-flash',
]);

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      error: { message: 'Method not allowed. Gunakan POST.' },
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'GANTI-DENGAN-API-KEY') {
    return res.status(500).json({
      error: {
        message:
          'GEMINI_API_KEY belum diatur pada Environment Variables di Vercel Dashboard.',
      },
    });
  }

  try {
    const payload =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const requestedModel =
      typeof payload.model === 'string' ? payload.model.trim() : '';
    const model = ALLOWED_MODELS.has(requestedModel)
      ? requestedModel
      : process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

    const geminiBody = {
      contents: payload.contents,
      generationConfig: payload.generationConfig,
    };

    if (payload.systemInstruction) {
      geminiBody.systemInstruction = payload.systemInstruction;
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model,
    )}:generateContent`;

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(geminiBody),
    });

    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader(
      'Content-Type',
      upstream.headers.get('content-type') || 'application/json; charset=utf-8',
    );
    return res.send(text);
  } catch (err) {
    return res.status(502).json({
      error: {
        message: `Gagal menghubungi server Gemini dari proxy: ${
          err instanceof Error ? err.message : 'Unknown error'
        }`,
      },
    });
  }
}
