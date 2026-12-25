// Receives the form on mangachasers.com/contact/ and emails it to TO_EMAIL,
// a secret set in Cloudflare so the private address is never in this public repo.
const ORIGINS = ['https://mangachasers.com', 'https://www.mangachasers.com'];
const FROM = 'form@mangachasers.com';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (ORIGINS.includes(origin)) {
      headers['Access-Control-Allow-Origin'] = origin;
      headers['Access-Control-Allow-Headers'] = 'Content-Type';
      headers['Access-Control-Allow-Methods'] = 'GET, POST';
    }
    const reply = (status, text) => new Response(text, { status, headers });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    // The page shows the form only if this returns 200.
    if (request.method === 'GET') return env.TO_EMAIL ? reply(200, 'ready') : reply(503, 'TO_EMAIL is not set');
    if (request.method !== 'POST') return reply(405, 'Method not allowed');
    if (!ORIGINS.includes(origin)) return reply(403, 'Forbidden');

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!(await env.LIMITER.limit({ key: ip })).success) return reply(429, 'Too many messages');

    let data;
    try { data = await request.json(); } catch { return reply(400, 'Bad request'); }
    const field = (key) => (typeof data?.[key] === 'string' ? data[key].trim() : '');
    if (field('website')) return reply(200, 'sent'); // hidden field: only bots fill it in

    const name = field('name').replace(/\s+/g, ' ');
    const email = field('email');
    const message = field('message');
    if (!name || !message || name.length > 100 || email.length > 200 || message.length > 5000 ||
        !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(400, 'Please check the form');

    try {
      await env.EMAIL.send({
        from: FROM,
        to: env.TO_EMAIL,
        replyTo: email,
        subject: `Website message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    } catch (err) {
      console.error('send failed', err.code, err.message);
      return reply(502, 'Could not send');
    }
    return reply(200, 'sent');
  },
};
