import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'areas', heading: 'Delivery areas', body: ['We deliver around East London — E1, E2, EC1, EC2, N1.', "Out of range? Pickup is always on the table."] },
  { id: 'fees', heading: 'Fees', body: [{ list: ['£2.99 base delivery.', 'Free over £25 with code BOLT25.', 'Late-night surcharge (after midnight) +£1.50.', 'Small service fee may apply.'] }] },
  { id: 'times', heading: 'Times', body: ['Most orders arrive in 30–40 min. Friday/Saturday past 9pm runs 45–60 min.'] },
  { id: 'pickup', heading: 'Pickup', body: ['Free and fastest. We text you when it\'s ready — skip the line, walk straight in.'] },
];

const ar = [
  { id: 'areas', heading: 'مناطق التوصيل', body: ['نوصل في شرق لندن — E1, E2, EC1, EC2, N1.', 'خارج النطاق؟ الاستلام متاح دائماً.'] },
  { id: 'fees', heading: 'الرسوم', body: [{ list: ['٢٫٩٩ جنيه توصيل أساسي.', 'مجاناً فوق ٢٥ جنيهاً بكود BOLT25.', 'رسم الساعات المتأخرة (بعد منتصف الليل) +١٫٥٠ جنيه.', 'قد يُطبَّق رسم خدمة صغير.'] }] },
  { id: 'times', heading: 'الأوقات', body: ['تصل معظم الطلبات خلال ٣٠–٤٠ دقيقة. الجمعة/السبت بعد ٩م تستغرق ٤٥–٦٠ دقيقة.'] },
  { id: 'pickup', heading: 'الاستلام', body: ['مجاني وأسرع. سنرسل لك رسالة عند الجاهزية — تخطّى الطابور وادخل مباشرة.'] },
];

export default function Shipping() {
  const { t, lang } = useT();
  return <PolicyPage title={t('shipping.title')} subtitle={t('shipping.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en} related={[{ to: '/refund', label: t('footer.refund') }, { to: '/terms', label: t('footer.terms') }]} />;
}
