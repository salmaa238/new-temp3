import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories, getMenuItems, getRestaurant, reviews } from '../data/mockData.js';
import MenuItemCard, { ItemModal } from '../components/MenuItemCard.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Home() {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang) || {};
  const menuItems = useMemo(() => Array.isArray(getMenuItems(t, lang)) ? getMenuItems(t, lang) : [], [t, lang]);
  const featured = useMemo(() => (menuItems || []).filter((m) => ['m1', 'm2', 'm4', 'm8'].includes(m.id)), [menuItems]);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [openItem, setOpenItem] = useState(null);
  const { setOrderType, orderType } = useCart();
  const navigate = useNavigate();

  const visible = useMemo(() => {
    let list = menuItems;
    if (activeCat !== 'all') list = list.filter((m) => m.categoryId === activeCat);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }
    return list;
  }, [activeCat, query, menuItems]);

  const reviewList = Array.isArray(reviews?.[lang]) ? reviews[lang] : (Array.isArray(reviews?.en) ? reviews.en : []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-soot-900 bg-sun-300">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <div className="eyebrow -rotate-2 inline-block animate-bounce2">{t('home.eyebrow')}</div>
            <h1 className="mt-5 font-display text-6xl uppercase leading-[0.9] text-soot-900 md:text-8xl">
              {t('home.heroTitle1')}
              <br />
              <span className="inline-block bg-soot-900 px-3 py-1 text-sun-300 -rotate-1">{t('home.heroTitle2')}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg font-medium text-soot-900">{t('home.heroSubtitle')}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => navigate('/book-table')} className="btn-red !py-4 !text-base">{t('home.orderNow')} →</button>
              <a href="#menu" className="btn-outline !py-4 !text-base">{t('home.viewMenu')}</a>
            </div>

            <div className="mt-7 inline-flex flex-wrap rounded-full border-2 border-soot-900 bg-white p-1">
              {[
                { id: 'dinein', label: t('home.dinein'), icon: Icons.table },
                { id: 'pickup', label: t('home.pickup'), icon: Icons.store },
                { id: 'delivery', label: t('home.delivery'), icon: Icons.truck },
              ].map((ty) => (
                <button
                  key={ty.id}
                  onClick={() => setOrderType(ty.id)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black uppercase transition ${orderType === ty.id ? 'bg-soot-900 text-sun-300' : 'text-soot-900 hover:bg-sun-200'}`}
                >
                  <Icon d={ty.icon} className="h-3.5 w-3.5" strokeWidth={2.5} />
                  {ty.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative md:h-[500px]">
            <div className="absolute inset-0 rotate-3 rounded-bun border-2 border-soot-900 bg-ketchup-600 shadow-chunky-lg" />
            <img src={restaurant.heroImage} alt="" className="relative h-full w-full rounded-bun border-2 border-soot-900 object-cover shadow-chunky-lg" />
            <div className="absolute -end-3 -top-3 rotate-12 rounded-full border-2 border-soot-900 bg-sun-400 px-4 py-2 shadow-chunky-sm animate-wobble">
              <div className="font-display text-xs uppercase leading-tight text-soot-900">From £8.50</div>
            </div>
            <div className="absolute -bottom-3 -start-3 -rotate-3 rounded-2xl border-2 border-soot-900 bg-white px-3 py-2 shadow-chunky-sm">
              <div className="font-display text-xs uppercase leading-tight text-soot-900">⏱ 30-min delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="border-b-2 border-soot-900 bg-soot-900 py-3 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap text-sun-300 font-display text-lg uppercase animate-[spin12_30s_linear_infinite]" style={{ animation: 'none' }}>
          <span>★ {t('home.stripBuy1Get1')}</span>
          <span>★ {t('home.stripFreeShake')}</span>
          <span>★ {t('home.stripLateNight')}</span>
          <span>★ {t('home.stripBuy1Get1')}</span>
          <span>★ {t('home.stripFreeShake')}</span>
        </div>
      </div>

      {/* FEATURED */}
      <section className="bg-sun-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <div className="eyebrow -rotate-1 inline-block">{t('home.featuredEyebrow')}</div>
            <h2 className="section-title mt-4">{t('home.featuredTitle')}</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(featured || []).map((m) => <MenuItemCard key={m.id} item={m} onOpen={setOpenItem} />)}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="border-y-2 border-soot-900 bg-ketchup-600 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block rounded-full border-2 border-soot-900 bg-sun-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-soot-900 -rotate-2">{t('home.menuEyebrow')}</div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-white md:text-6xl">{t('home.menuTitle')}</h2>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md">
              <Icon d={Icons.search} className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-soot-700" strokeWidth={2.5} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('home.searchPlaceholder')} className="input ps-10" />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => setActiveCat('all')} className={`rounded-full border-2 border-soot-900 px-4 py-2 text-xs font-black uppercase transition ${activeCat === 'all' ? 'bg-sun-400 text-soot-900' : 'bg-white text-soot-900 hover:bg-sun-100'}`}>
                {t('home.allItems')}
              </button>
              {(Array.isArray(categories) ? categories : []).map((c) => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className={`flex items-center gap-1.5 rounded-full border-2 border-soot-900 px-4 py-2 text-xs font-black uppercase transition ${activeCat === c.id ? 'bg-sun-400 text-soot-900' : 'bg-white text-soot-900 hover:bg-sun-100'}`}>
                  <span>{c.emoji}</span>{t(c.tKey)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {visible.length === 0 ? (
              <div className="rounded-bun border-2 border-soot-900 bg-white py-16 text-center font-bold text-soot-700">{t('home.noMatch')}</div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(visible || []).map((m) => <MenuItemCard key={m.id} item={m} onOpen={setOpenItem} />)}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-sun-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <div className="eyebrow -rotate-1 inline-block">{t('home.reviewsEyebrow')}</div>
            <h2 className="section-title mt-4">{t('home.reviewsTitle')}</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {(Array.isArray(reviewList) ? reviewList : []).map((r, i) => (
              <figure key={r.author} className={`rounded-bun border-2 border-soot-900 bg-white p-7 shadow-chunky-sm ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
                <div className="mb-3 flex gap-1 text-sun-500">
                  {Array.from({ length: r.stars }).map((_, n) => <Icon key={n} d={Icons.star} className="h-4 w-4" fill="currentColor" stroke="#0a0a0a" strokeWidth={1.5} />)}
                </div>
                <blockquote className="font-display text-lg uppercase leading-snug text-soot-900">"{r.quote}"</blockquote>
                <figcaption className="mt-4 marker text-lg text-ketchup-600">— {r.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + HOURS */}
      <section className="border-t-2 border-soot-900 bg-soot-900 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:px-8 md:items-center">
          <div>
            <div className="inline-block rounded-full border-2 border-soot-900 bg-sun-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-soot-900 -rotate-2">{t('home.hoursEyebrow')}</div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-sun-50 md:text-6xl">{t('home.hoursTitle')}</h2>
            <ul className="mt-8 space-y-3">
              {(Array.isArray(restaurant.hours) ? restaurant.hours : []).map((h) => (
                <li key={h.day} className="flex items-center justify-between rounded-2xl border-2 border-sun-300/30 bg-soot-700 px-5 py-3">
                  <span className="text-xs font-black uppercase tracking-widest text-sun-300">{h.day}</span>
                  <span className="font-display text-lg text-sun-50">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-sun-50/70">{t('home.address')}</p>
          </div>

          <div className="relative rounded-bun border-2 border-soot-900 bg-ketchup-600 p-10 text-center text-white shadow-chunky-lg">
            <div className="absolute -end-3 -top-3 rotate-12 rounded-full border-2 border-soot-900 bg-sun-400 px-3 py-1 shadow-chunky-sm">
              <span className="font-display text-xs uppercase text-soot-900">First order</span>
            </div>
            <h3 className="font-display text-5xl uppercase leading-[0.95] text-white md:text-6xl">{t('home.ctaTitle')}</h3>
            <p className="mx-auto mt-5 max-w-xs font-medium">{t('home.ctaSub')}</p>
            <Link to="/" className="btn-yellow mt-8 inline-flex !py-4 !text-base">{t('home.orderNow')} →</Link>
          </div>
        </div>
      </section>

      {openItem && <ItemModal item={openItem} onClose={() => setOpenItem(null)} />}
    </>
  );
}
