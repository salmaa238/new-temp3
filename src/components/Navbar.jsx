import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { getRestaurant } from '../data/mockData.js';
import { Icon, Icons, BoltLogo } from './Icons.jsx';
import LanguageToggle from './LanguageToggle.jsx';

export default function Navbar() {
  const { itemCount, setDrawerOpen } = useCart();
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const mainLinks = [
    { to: '/', label: t('nav.menu') },
    { to: '/book-table', label: t('nav.reservations') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];
  const accountLinks = [
    { to: '/login', label: t('nav.signIn') },
    { to: '/register', label: t('nav.createAccount') },
    { to: '/orders', label: t('nav.myOrders') },
    { to: '/bookings', label: t('nav.myBookings') },
    { to: '/addresses', label: t('nav.addresses') },
    { to: '/profile', label: t('nav.profile') },
    { to: '/logout', label: t('nav.signOut') },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="stripes-yellow border-b-2 border-soot-900 py-1.5 text-center text-[11px] font-black uppercase tracking-wide text-soot-900">
        🔥 FREE DELIVERY ON ORDERS £25+ · CODE BOLT25 · 🔥
      </div>
      <header className="sticky top-0 z-30 border-b-2 border-soot-900 bg-sun-50/95 backdrop-blur supports-[backdrop-filter]:bg-sun-50/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="flex items-center gap-2">
            <button className="md:hidden grid h-10 w-10 place-content-center rounded-full border-2 border-soot-900 bg-white text-soot-900 hover:bg-sun-300 transition" onClick={() => setOpen(true)} aria-label={t('nav.open')}>
              <Icon d={Icons.menu} className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="transition-transform group-hover:rotate-12"><BoltLogo className="h-10 w-10" /></span>
              <span>
                <span className="block font-display text-xl leading-none uppercase tracking-tight text-soot-900">{restaurant.name}</span>
                <span className="marker block text-[14px] leading-none text-ketchup-600 mt-0.5">{restaurant.tagline}</span>
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {mainLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-soot-900 text-sun-300' : 'text-soot-900 hover:bg-sun-200'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              className="relative hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-soot-900 bg-white text-soot-900 hover:bg-sun-300 transition"
              onClick={() => navigate('/profile')}
              aria-label={t('nav.account')}
            >
              <Icon d={Icons.user} className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <button
              className="relative hidden md:inline-flex h-10 items-center gap-2 rounded-full border-2 border-soot-900 bg-ketchup-600 px-4 text-xs font-black uppercase tracking-wide text-white shadow-chunky-sm hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-none transition"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('nav.cart')}
            >
              <Icon d={Icons.bag} className="h-4 w-4" strokeWidth={2.5} />
              <span>{t('nav.cart')}</span>
              {itemCount > 0 && (
                <span className="ms-1 inline-grid min-w-[20px] place-content-center rounded-full border-2 border-soot-900 bg-sun-300 px-1 text-[10px] text-soot-900">{itemCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-soot-900/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside
            className="absolute start-0 top-0 flex h-full w-[88vw] max-w-[340px] flex-col bg-sun-50 shadow-2xl border-e-2 border-soot-900"
            style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="flex items-center justify-between gap-3 border-b-2 border-soot-900 bg-white px-5 py-4">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                <BoltLogo className="h-10 w-10" />
                <div>
                  <div className="font-display text-lg leading-none uppercase text-soot-900">{restaurant.name}</div>
                  <div className="marker text-[14px] leading-none text-ketchup-600 mt-0.5">{restaurant.tagline}</div>
                </div>
              </Link>
              <button className="grid h-9 w-9 place-content-center rounded-full border-2 border-soot-900 bg-white text-soot-900 hover:bg-sun-300" onClick={() => setOpen(false)} aria-label={t('common.close')}>
                <Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[11px] font-black uppercase tracking-widest text-soot-700">{t('nav.browse')}</div>
                <LanguageToggle />
              </div>
              <div className="space-y-2">
                {mainLinks.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-2xl border-2 border-soot-900 px-4 py-3 text-sm font-bold uppercase transition ${isActive ? 'bg-soot-900 text-sun-300' : 'bg-white text-soot-900 hover:bg-sun-200'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>

              <div className="mt-6 mb-2 text-[11px] font-black uppercase tracking-widest text-soot-700">{t('nav.account')}</div>
              <div className="space-y-2 pb-4">
                {accountLinks.map((l) => (
                  <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2 text-sm font-bold text-soot-900 hover:bg-sun-200">
                    {l.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-soot-900 bg-ketchup-600 px-5 py-3 text-[10px] font-black uppercase tracking-widest text-white">
              © {new Date().getFullYear()} {restaurant.name}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
