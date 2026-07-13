import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'principle', heading: 'Our deal', body: ["Burger's wrong? We fix it. Fast. Hit us within 24 hours."] },
  { id: 'eligible', heading: 'When you can request a refund', body: [{ list: ['Missing item.', 'Wrong item.', 'Quality way below standard.', "Didn't arrive within a reasonable window."] }] },
  { id: 'process', heading: 'How to request', body: ['Open the order in My Orders and tap "Need help?" — or email support@boltburger.com with your order ID.', 'Decisions within 1 business day. Refunds appear in 5–10 business days.'] },
  { id: 'partial', heading: 'Partial refunds', body: ['For minor issues we may offer store credit or a partial refund — whichever feels fair.'] },
];

const ar = [
  { id: 'principle', heading: 'اتفاقنا', body: ['البرجر خطأ؟ نُصلحه. بسرعة. تواصل معنا خلال ٢٤ ساعة.'] },
  { id: 'eligible', heading: 'متى يمكنك طلب الاسترداد', body: [{ list: ['عنصر مفقود.', 'عنصر خاطئ.', 'جودة دون المستوى بكثير.', 'لم يصل ضمن نافذة معقولة.'] }] },
  { id: 'process', heading: 'كيف تطلب', body: ['افتح الطلب في «طلباتي» واضغط «مساعدة» — أو راسل support@boltburger.com مع رقم الطلب.', 'القرارات خلال يوم عمل. تظهر المبالغ المستردة خلال ٥–١٠ أيام عمل.'] },
  { id: 'partial', heading: 'استرداد جزئي', body: ['للحالات البسيطة قد نقدّم رصيداً أو استرداداً جزئياً — أيهما أعدل.'] },
];

export default function Refund() {
  const { t, lang } = useT();
  return <PolicyPage title={t('refund.title')} subtitle={t('refund.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en} related={[{ to: '/terms', label: t('footer.terms') }, { to: '/shipping', label: t('footer.shipping') }]} />;
}
