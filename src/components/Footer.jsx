import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Icon, Icons, BoltLogo } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { getRestaurant } from '../data/mockData.js';

export default function Footer() {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => { e.preventDefault(); setDone(true); setEmail(''); setTimeout(() => setDone(false), 3500); };

  const cols = [
    { title: t('footer.eat'), links: [
      { to: '/', label: t('nav.menu') }, { to: '/table', label: t('footer.tableOrdering') }, { to: '/orders', label: t('footer.myOrders') },
    ]},
    { title: t('footer.visit'), links: [
      { to: '/book-table', label: t('footer.bookTable') }, { to: '/bookings', label: t('footer.myBookings') },
      { to: '/about', label: t('footer.aboutUs') }, { to: '/contact', label: t('nav.contact') },
    ]},
    { title: t('footer.legal'), links: [
      { to: '/terms', label: t('footer.terms') }, { to: '/privacy', label: t('footer.privacy') },
      { to: '/refund', label: t('footer.refund') }, { to: '/shipping', label: t('footer.shipping') },
    ]},
  ];

  return (
    <footer className="border-t-2 border-soot-900 bg-soot-900 text-sun-50">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <BoltLogo className="h-12 w-12" />
              <div>
                <div className="font-display text-2xl uppercase">{restaurant.name}</div>
                <div className="marker text-lg text-sun-300">{restaurant.tagline}</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-sun-50/80">{t('footer.tagline')}</p>
            <div className="mt-6 space-y-2 text-xs text-sun-50/80">
              <div className="flex items-center gap-2"><Icon d={Icons.pin} className="h-3.5 w-3.5 text-sun-300" /> {restaurant.address}</div>
              <div className="flex items-center gap-2"><Icon d={Icons.phone} className="h-3.5 w-3.5 text-sun-300" /> {restaurant.phone}</div>
              <div className="flex items-center gap-2"><Icon d={Icons.mail} className="h-3.5 w-3.5 text-sun-300" /> {restaurant.email}</div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="mb-4 font-display text-sm uppercase tracking-widest text-sun-300">{c.title}</div>
              <ul className="space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="text-sun-50/80 hover:text-sun-300">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <div className="mb-4 font-display text-sm uppercase tracking-widest text-sun-300">{t('footer.newsletter')}</div>
            <p className="mb-3 text-xs text-sun-50/80">{t('footer.newsletterSub')}</p>
            <form onSubmit={submit} className="space-y-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('footer.emailPlaceholder')} className="w-full rounded-full border-2 border-soot-900 bg-white px-4 py-2 text-xs font-medium text-soot-900 placeholder:text-soot-400 focus:outline-none focus:ring-4 focus:ring-sun-400" />
              <button type="submit" className="w-full rounded-full border-2 border-soot-900 bg-sun-400 px-4 py-2 text-[11px] font-black uppercase tracking-wide text-soot-900 hover:bg-sun-300">
                {done ? '✓ Sauced.' : t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="stripes-yellow border-t-2 border-soot-900 py-3">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 text-[10px] font-black uppercase tracking-widest text-soot-900 md:flex-row md:px-8">
          <div>© {new Date().getFullYear()} {restaurant.name}</div>
          <div>{t('footer.rights')}</div>
        </div>
      </div>
    </footer>
  );
}
