/* Cloudflare Worker: بيستقبل نموذج "احجز ديمو" من fateen1.me ويبعته على تليجرام.
   السرّيات (TG_TOKEN و TG_CHAT) بتتحط في Settings > Variables and Secrets، مش في الكود. */
const ALLOWED = ['https://fateen1.me', 'https://www.fateen1.me'];
const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST' || !ALLOWED.includes(origin)) return new Response('forbidden', { status: 403, headers: cors });

    let p;
    try { p = await req.json(); } catch (e) { return new Response('bad request', { status: 400, headers: cors }); }
    if (p.website) return new Response('ok', { status: 200, headers: cors }); // honeypot

    const name = clip(p.name, 80), biz = clip(p.biz, 120), phone = clip(p.phone, 20).replace(/[^\d+]/g, '');
    if (name.length < 2 || biz.length < 2 || !/^(\+?20|0)?1[0125]\d{8}$/.test(phone))
      return new Response('invalid', { status: 422, headers: cors });

    const text = [
      'طلب ديمو جديد من الموقع',
      'الاسم: ' + name,
      'النشاط: ' + biz,
      'الموبايل: ' + phone,
      'المدينة: ' + clip(p.city, 60),
      'المنتج: ' + clip(p.product, 80),
      'أنسب وقت: ' + clip(p.time, 40),
      'ملاحظة: ' + clip(p.msg, 500),
      'المصدر: ' + clip(p.src, 80),
      'الصفحة: ' + clip(p.page, 200)
    ].join('\n');

    const r = await fetch('https://api.telegram.org/bot' + env.TG_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TG_CHAT, text })
    });
    return new Response(r.ok ? 'ok' : 'upstream error', { status: r.ok ? 200 : 502, headers: cors });
  }
};
