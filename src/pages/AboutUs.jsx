import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { getRestaurant } from '../data/mockData.js';

export default function AboutUs() {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang) || {};
  const values = [
    { emoji: '🔥', body: t('about.v1') },
    { emoji: '🥤', body: t('about.v2') },
    { emoji: '🌙', body: t('about.v3') },
  ];

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} subtitle={t('about.subtitle')} />

      <section className="bg-sun-50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div className="relative">
            <div className="absolute inset-0 -rotate-3 rounded-bun border-2 border-soot-900 bg-ketchup-600 shadow-chunky-lg" />
            <img src={restaurant.heroImage} alt="" className="relative rounded-bun border-2 border-soot-900 shadow-chunky-lg aspect-[4/5] w-full object-cover" />
          </div>
          <div>
            <div className="eyebrow -rotate-2 inline-block">{t('about.p1Title')}</div>
            <h2 className="section-title mt-4">{t('about.p1Title')}</h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-soot-900">{t('about.p1')}</p>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-soot-900 bg-ketchup-600 py-16 md:py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div className="order-2 md:order-1">
            <div className="inline-block rounded-full border-2 border-soot-900 bg-sun-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-soot-900 -rotate-2">{t('about.p2Title')}</div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-white md:text-6xl">{t('about.p2Title')}</h2>
            <p className="mt-6 text-lg font-medium leading-relaxed">{t('about.p2')}</p>
          </div>
          <div className="order-1 relative md:order-2">
            <div className="absolute inset-0 rotate-3 rounded-bun border-2 border-soot-900 bg-sun-400 shadow-chunky-lg" />
            <img src={restaurant.ambientImage} alt="" className="relative rounded-bun border-2 border-soot-900 shadow-chunky-lg aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-sun-50 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {values.map((v, i) => (
              <div key={i} className={`card p-7 text-center ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'} hover:rotate-0 transition-transform`}>
                <div className="mx-auto text-5xl animate-bounce2">{v.emoji}</div>
                <p className="mt-5 font-display text-lg uppercase leading-tight">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
