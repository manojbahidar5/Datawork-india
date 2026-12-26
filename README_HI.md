# DataWork India — वास्तविक वेबसाइट MVP

यह Next.js + Supabase + Razorpay आधारित शुरुआती वास्तविक ऐप है। यह prototype HTML से आगे बढ़कर database में customer requests और operator applications जमा करता है और server-side Razorpay order/signature flow देता है।

## पहले से तय नियम
- ₹199 Monthly: केवल Excel Data Entry और Basic Data Entry।
- ₹499 One-time: सभी categories की पात्रता, skill verification के बाद।
- हर operator profile और payment की Admin जाँच आवश्यक।
- किसी भी membership से काम/आय की गारंटी नहीं।
- Tally online और on-site दोनों।

## इसे लाइव करने के लिए जरूरी
1. Supabase पर नया project बनाएँ।
2. SQL Editor में `supabase/schema.sql` पूरा चलाएँ।
3. `.env.example` की कॉपी `.env.local` बनाएँ और Supabase URL, anon key, service role key भरें।
4. Razorpay account में Test Mode keys लेकर `.env.local` में भरें। Live mode तभी चालू करें जब KYC/merchant approval और policy pages तैयार हों।
5. Terminal में `npm install`, फिर `npm run dev` चलाएँ।
6. Vercel पर GitHub repository import करके वही Environment Variables सेट करें और Deploy करें।
7. Razorpay Dashboard में webhook URL `https://YOUR_DOMAIN/api/payments/webhook` जोड़ें; event `payment.captured` चुनें और webhook secret सेट करें।

## सुरक्षा / अभी बाकी काम
यह MVP launch-ready production admin console नहीं है। Public form insert करता है, लेकिन admin moderation, role-based dashboards, operator assignment UI, password recovery, customer order tracking, file uploads, email/SMS alerts, refunds, audit logs, anti-spam/rate-limits और legal policy pages को production launch से पहले जोड़ना होगा। Razorpay payment endpoints में application ownership binding और idempotency review भी जरूरी है। अभी public-facing form को advertise करने से पहले developer/security review कराएँ।

## Admin setup
पहले Supabase Auth में अपने admin email से user बनाएँ। Production version में admin role server-side verified claim / protected allowlist से लागू करें; केवल browser metadata को भरोसेमंद admin permission न मानें। `ADMIN_EMAIL` को environment में रखें।

## जरूरी व्यावसायिक जानकारी
लाइव करने से पहले official business phone, email, registered business name/address, GST स्थिति (यदि लागू), refund/cancellation terms, privacy policy, terms of service, customer service rates और operator payout policy तय करें।
