import { useNavigate, useParams } from 'react-router-dom';
import { getRestaurant } from '../data/mockData.js';
import { Icon, Icons, BoltLogo } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function QRTableLanding() {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang);
  const { tableId = 'B05' } = useParams();
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-sun-300">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative mx-auto max-w-2xl px-4 py-12 md:px-8 md:py-20">
        <div className="card overflow-hidden">
          <div className="border-b-2 border-soot-900 bg-ketchup-600 p-8 text-center text-white">
            <BoltLogo className="mx-auto h-16 w-16" />
            <div className="inline-block mt-4 rounded-full border-2 border-soot-900 bg-sun-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-soot-900">{t('qr.welcome')}</div>
            <h1 className="mt-4 font-display text-4xl uppercase leading-tight text-white md:text-5xl">{t('qr.title')}</h1>
            <p className="mx-auto mt-3 max-w-md text-sm font-medium">
              {t('qr.sub')} <span className="text-sun-300 font-black">{t('table.tableNum')} {tableId}</span>. {t('qr.hint')}
            </p>
          </div>

          <div className="grid gap-px bg-soot-900 sm:grid-cols-2">
            <div className="bg-white p-6">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600 mb-2">{t('qr.wifi')} 📶</div>
              <div className="text-sm">{t('qr.network')}: <span className="font-black">BoltGuest</span></div>
              <div className="text-sm">{t('qr.password')}: <span className="font-black">smash2024</span></div>
            </div>
            <div className="bg-white p-6">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600 mb-2">{t('qr.needHelp')} 🙋</div>
              <div className="text-sm">{t('qr.needHelpBody')}</div>
            </div>
          </div>

          <div className="flex flex-col gap-3 p-6 sm:flex-row">
            <button onClick={() => navigate(`/table?table=${tableId}`)} className="btn-red flex-1 !py-4 !text-base">{t('qr.start')} →</button>
            <button onClick={() => navigate('/')} className="btn-outline flex-1 !py-4 !text-base">{t('qr.browse')}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
