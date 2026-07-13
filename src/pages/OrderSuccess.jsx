import { Link, useSearchParams } from 'react-router-dom';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function OrderSuccess() {
  const { t } = useT();
  const [params] = useSearchParams();
  const table = params.get('table');
  const orderId = 'BB-' + Math.floor(2000 + Math.random() * 9999);
  const currentStep = table ? 2 : 1;

  const steps = [
    { id: 1, label: t('success.stages.received'), emoji: '✅' },
    { id: 2, label: t('success.stages.preparing'), emoji: '🔥' },
    { id: 3, label: t('success.stages.enroute'), emoji: '🛵' },
    { id: 4, label: t('success.stages.delivered'), emoji: '🤘' },
  ];

  return (
    <section className="bg-sun-300">
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <div className="card overflow-hidden">
          <div className="stripes-yellow border-b-2 border-soot-900 p-10 text-center">
            <div className="mx-auto grid h-20 w-20 place-content-center rounded-full border-2 border-soot-900 bg-ketchup-600 text-white text-3xl shadow-chunky animate-bounce2">🍔</div>
            <h1 className="mt-6 font-display text-4xl uppercase leading-tight text-soot-900 md:text-5xl">
              {table ? t('success.sentTitle') : t('success.placedTitle')}
            </h1>
            <p className="mt-4 font-bold text-soot-900">
              {t('success.orderNo')} <span className="px-2 py-0.5 bg-soot-900 text-sun-300 rounded">{orderId}</span>
              {table && <> {t('success.for')} <span className="px-2 py-0.5 bg-soot-900 text-sun-300 rounded">{t('success.table')} {table}</span></>}
            </p>
          </div>

          <div className="bg-white p-8 md:p-10">
            <div className="grid grid-cols-4 gap-3">
              {steps.map((s) => {
                const done = s.id <= currentStep;
                return (
                  <div key={s.id} className="flex flex-col items-center">
                    <div className={`grid h-14 w-14 place-content-center rounded-full border-2 border-soot-900 text-2xl ${done ? 'bg-sun-400 shadow-chunky-sm' : 'bg-white opacity-40'}`}>
                      {s.emoji}
                    </div>
                    <div className={`mt-2 text-center text-[10px] font-black uppercase tracking-wide ${done ? 'text-soot-900' : 'text-soot-400'}`}>{s.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Info icon={Icons.clock} title={t('success.estimated')} body={table ? '15 – 20 min' : '30 – 40 min'} />
              <Info icon={table ? Icons.table : Icons.truck} title={table ? t('success.table') : t('common.delivery')} body={table ? `${t('common.subtotal')} ${table}` : '12 Hanbury Street'} />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/orders" className="btn-red flex-1 !py-4 !text-base">{t('success.trackOrder')} →</Link>
              <Link to="/" className="btn-outline flex-1 !py-4 !text-base">{t('success.backToMenu')}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, title, body }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-soot-900 bg-sun-100 p-4">
      <div className="grid h-10 w-10 place-content-center rounded-full border-2 border-soot-900 bg-white"><Icon d={icon} className="h-4 w-4 text-soot-900" strokeWidth={2.5} /></div>
      <div>
        <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{title}</div>
        <div className="font-display text-base uppercase text-soot-900">{body}</div>
      </div>
    </div>
  );
}
