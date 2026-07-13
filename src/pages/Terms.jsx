import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'orders', heading: 'Orders', body: ['Prices include VAT. We may decline orders for suspected fraud or pricing errors.', 'Once accepted you get an order ID and confirmation. Estimated times are best effort.'] },
  { id: 'reservations', heading: 'Reservations', body: ['We hold tables 15 minutes past the booked time. Parties of 7+ need a phone call.'] },
  { id: 'cancellations', heading: 'Cancellations', body: ['Free to cancel before the kitchen starts. After that, you may be charged for items prepared.'] },
  { id: 'conduct', heading: 'Conduct', body: ['Be cool to our team and to other guests. We can refuse service to anyone behaving badly.'] },
  { id: 'changes', heading: 'Changes', body: ['We may update these terms. Material changes get a new last-updated date here.'] },
];

const ar = [
  { id: 'orders', heading: 'الطلبات', body: ['الأسعار شاملة الضريبة. قد نرفض الطلبات في حال اشتباه باحتيال أو خطأ تسعير.', 'عند القبول ستحصل على رقم الطلب وتأكيد. الأوقات المقدّرة جهد ممكن.'] },
  { id: 'reservations', heading: 'الحجوزات', body: ['نحتفظ بالطاولات ١٥ دقيقة بعد موعد الحجز. المجموعات من ٧ فأكثر بالاتصال الهاتفي.'] },
  { id: 'cancellations', heading: 'الإلغاء', body: ['مجاناً قبل بدء المطبخ. بعد ذلك قد يُحتسب رسم للعناصر المحضّرة.'] },
  { id: 'conduct', heading: 'السلوك', body: ['كن لطيفاً مع فريقنا والضيوف. يحقّ لنا رفض الخدمة لأي سلوك مسيء.'] },
  { id: 'changes', heading: 'التعديلات', body: ['قد نحدّث هذه الشروط. التغييرات الجوهرية يحصل لها تاريخ تحديث جديد هنا.'] },
];

export default function Terms() {
  const { t, lang } = useT();
  return <PolicyPage title={t('terms.title')} subtitle={t('terms.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en} related={[{ to: '/privacy', label: t('footer.privacy') }, { to: '/refund', label: t('footer.refund') }]} />;
}
