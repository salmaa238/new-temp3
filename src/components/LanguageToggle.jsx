import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';

export default function LanguageToggle({ className = '' }) {
  const { lang, toggle, t } = useT();
  return (
    <button
      onClick={toggle}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-soot-900 bg-white px-3 text-[11px] font-black uppercase tracking-wide text-soot-900 transition hover:bg-sun-300 ${className}`}
      aria-label={t('common.language')}
    >
      <Icon d={Icons.globe} className="h-3.5 w-3.5" strokeWidth={2.5} />
      <span className={lang === 'en' ? '' : 'opacity-40'}>EN</span>
      <span className="opacity-40">/</span>
      <span className={lang === 'ar' ? '' : 'opacity-40'}>ع</span>
    </button>
  );
}
