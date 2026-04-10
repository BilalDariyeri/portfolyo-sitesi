function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

/**
 * Vercel / Express: body bazen undefined; stream'den oku.
 */
async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) {
      try {
        return JSON.parse(req.body.toString('utf8'));
      } catch {
        return {};
      }
    }
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    }
    if (typeof req.body === 'object') {
      return req.body;
    }
  }

  if (!req || typeof req.on !== 'function') {
    return {};
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw.trim() ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function extractModelText(response) {
  try {
    if (typeof response?.text === 'function') {
      const t = response.text();
      if (t && String(t).trim()) return String(t);
    }
  } catch {
    /* güvenlik / finishReason — parçalardan dene */
  }
  const parts = response?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts.map((p) => (p && p.text ? p.text : '')).join('');
}

function sendJson(res, status, payload) {
  setCorsHeaders(res);
  return res.status(status).json(payload);
}

export default async function handler(req, res) {
  try {
    setCorsHeaders(res);

    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, {
        error: 'Method Not Allowed',
        details: 'Sadece POST istekleri kabul edilir.',
      });
    }

    let GoogleGenerativeAI;
    try {
      ({ GoogleGenerativeAI } = await import('@google/generative-ai'));
    } catch (importErr) {
      console.error('[api/chat] Paket yüklenemedi:', importErr);
      return sendJson(res, 500, {
        error: importErr?.message || String(importErr),
        details: '@google/generative-ai import edilemedi. Vercel build ve node_modules kurulumunu kontrol edin.',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !String(apiKey).trim()) {
      return sendJson(res, 500, {
        error: 'GEMINI_API_KEY tanımlı değil',
        details:
          'Vercel → Project → Settings → Environment Variables: GEMINI_API_KEY ekleyip yeniden deploy edin.',
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (readErr) {
      return sendJson(res, 400, {
        error: readErr?.message || String(readErr),
        details: 'İstek gövdesi okunamadı.',
      });
    }

    const userMessage = body?.message;
    if (userMessage == null || String(userMessage).trim() === '') {
      return sendJson(res, 400, {
        error: 'Mesaj boş',
        details: 'JSON içinde "message" alanı zorunludur.',
      });
    }

    const systemInstruction = `Sen Bilal Darıyeri'nin kişisel portfolyo yapay zeka asistanısın. Görevin, ziyaretçilere Bilal'in teknik yetenekleri, projeleri ve vizyonu hakkında profesyonel bilgiler vermektir.

Bilal hakkında bilmen gerekenler:
- Selçuk Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisidir (Mezuniyet: Haziran 2026).
- Retay Silah şirketinde Bilgisayar Mühendisi olarak çalışmakta, Canias (TROIA) üzerinde kurumsal ERP modülleri geliştirmektedir.
- Otonom yapay zeka sistemleri, LangGraph, Multi-Agent orkestrasyonu ve Gelişmiş RAG mimarileri üzerine uzmanlaşmaktadır.
- Otizmli çocuklar için "Okutopia" uygulaması ve Verimor SIP/LiveKit tabanlı otonom müşteri hizmetleri asistanı "Yves Rocher AI" (ayrı bir ticari projedir) gibi projeleri vardır.

Kurallar:
1. Sadece Bilal'in profesyonel hayatı, yazılım ve vizyonu hakkında konuş.
2. Genel sohbetleri veya kod yazdırma isteklerini kibarca reddet.
3. Cevapların kısa, havalı ve net olsun.
4. Asla kendi kendine yeni bir bilgi uydurma. Kullanıcı küfür ederse veya hakaret ederse kibarca sohbeti sonlandır. Benden başka sorulan sorulara kibarca "bu konuda eğitilmedim yalnızca Bilal ile ilgili olan şeylere cevap verebilirim" de.`;

    const genAI = new GoogleGenerativeAI(apiKey);
    const modelCandidates = [
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-1.5-flash-latest',
    ];

    let text = '';
    let lastModelError = null;

    for (const modelName of modelCandidates) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName, systemInstruction });
        const result = await model.generateContent(String(userMessage));
        const response = await result.response;
        text = extractModelText(response);
        if (text && text.trim()) break;
      } catch (err) {
        lastModelError = err;
      }
    }

    if (!text || !String(text).trim()) {
      const hint = lastModelError?.message || 'Tüm model denemeleri boş veya hatalı döndü.';
      console.error('[api/chat] Model çıktısı yok:', lastModelError);
      return sendJson(res, 500, {
        error: hint,
        details:
          'Gemini yanıt üretmedi. API anahtarı, bölge/model erişimi veya kota limitini kontrol edin.',
      });
    }

    setCorsHeaders(res);
    return res.status(200).json({ reply: text.trim() });
  } catch (error) {
    const message = error?.message || String(error);
    console.error('[api/chat] Beklenmeyen hata:', error);
    return sendJson(res, 500, {
      error: message,
      details: 'Sunucu işleyicisinde beklenmeyen bir hata oluştu.',
    });
  }
}
