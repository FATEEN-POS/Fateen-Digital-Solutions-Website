# إعداد موقع فطين (v21)

## 1) التتبع والنموذج والأسعار والآراء: كله من ملف واحد
عدّل `assets/js/config.js` فقط:
- `ga4` / `metaPixel` / `tiktokPixel`: حط الأرقام وهيشتغلوا لوحدهم.
- `formEndpoint`: رابط Cloudflare Worker أو Apps Script بيستقبل POST (JSON) ويبعت لتليجرام. لو فاضي النموذج بيفتح واتساب.
- `reviews`: آراء حقيقية بموافقة أصحابها، وبتظهر في الهوم تلقائيًا.
- `prices`: أسعار المنتجات (pos, stand, menu, website, automation, finance) وبتظهر في صفحة الأسعار.

## 2) Search Console
ضيف الدومين fateen1.me وابعت `sitemap.xml`. وتحقق بـ DNS من Cloudflare.

## 3) الأمان
GitHub Pages مش بيسمح بـ headers. حط Cloudflare قدام الدومين وفعّل Transform Rules > Modify Response Header بالقيم الموجودة في ملف `_headers`.

## 4) مراجعات مطلوبة منك
- (تم) روابط السوشيال اتصلحت.
- صفحة مناطق الخدمة (/areas/) فيها كلام عن الزيارات الميدانية بالاتفاق: راجعه.
- صفحات القطاعات مكتوبة من اللي موجود فعلًا على الموقع بس. زوّد لقطات وأرقام حقيقية.

## 5) نموذج الديمو على تليجرام (من غير أي خدمة مدفوعة)
1. في تليجرام كلّم BotFather واكتب /newbot واعمل بوت، وهيديك Token. **ماتبعتوش لحد.**
2. ابعت أي رسالة للبوت الجديد، وبعدين افتح في المتصفح: `https://api.telegram.org/bot<TOKEN>/getUpdates` وخد رقم `chat.id`.
3. في Cloudflare: Workers & Pages > Create > Worker، والصق محتوى `worker/worker.js` وانشر.
4. في Settings > Variables and Secrets ضيف سرّين: `TG_TOKEN` و `TG_CHAT`.
5. انسخ رابط الـWorker وحطه في `assets/js/config.js` في `formEndpoint`.
