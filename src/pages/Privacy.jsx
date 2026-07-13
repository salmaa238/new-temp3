import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'overview', heading: 'In plain English', body: ['We collect the minimum needed to take your order and keep your account secure. We don\'t sell data. You can wipe it any time.'] },
  { id: 'what', heading: 'What we collect', body: [{ list: ['Name, phone, email.', 'Order and delivery details.', 'Payment metadata (full card numbers stay with our payment provider).', 'Device + usage data for analytics.'] }] },
  { id: 'sharing', heading: 'Who we share with', body: ['Payment provider, SMS provider, delivery partners. Every one is contract-bound.'] },
  { id: 'rights', heading: 'Your rights', body: ['Access, correct, export, or delete your data. Email privacy@boltburger.com — 30-day reply.'] },
];

const ar = [
  { id: 'overview', heading: 'بكل وضوح', body: ['نجمع الحد الأدنى اللازم لاستلام طلبك والحفاظ على أمان حسابك. لا نبيع بياناتك. يمكنك مسحها في أي وقت.'] },
  { id: 'what', heading: 'ما نجمعه', body: [{ list: ['الاسم، الهاتف، البريد.', 'بيانات الطلب والتوصيل.', 'بيانات الدفع الإضافية (أرقام البطاقات تبقى لدى مزود الدفع).', 'بيانات الجهاز والاستخدام للتحليلات.'] }] },
  { id: 'sharing', heading: 'مع من نشاركها', body: ['مزود الدفع، مزود الرسائل النصية، شركاء التوصيل. كل منهم ملزم تعاقدياً.'] },
  { id: 'rights', heading: 'حقوقك', body: ['الوصول، التصحيح، التصدير، الحذف. راسلنا privacy@boltburger.com — رد خلال ٣٠ يوماً.'] },
];

export default function Privacy() {
  const { t, lang } = useT();
  return <PolicyPage title={t('privacy.title')} subtitle={t('privacy.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en} related={[{ to: '/terms', label: t('footer.terms') }, { to: '/refund', label: t('footer.refund') }]} />;
}
