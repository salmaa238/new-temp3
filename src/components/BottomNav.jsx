import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';

export default function BottomNav() {
  const { itemCount, setDrawerOpen } = useCart();
  const { t } = useT();
  const tabs = [
    { to: '/', label: t('nav.menu'), icon: Icons.store, end: true },
    { to: '/bookings', label: t('nav.bookings'), icon: Icons.calendar },
    { to: '/orders', label: t('nav.orders'), icon: Icons.bag },
    { to: '/profile', label: t('nav.account'), icon: Icons.user },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-soot-900 bg-sun-50/95 backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Primary"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {tabs.slice(0, 2).map((tab) => <TabLink key={tab.to} {...tab} />)}

        <button
          onClick={() => setDrawerOpen(true)}
          className="relative -mt-7 flex flex-col items-center justify-end pb-1.5"
          aria-label={t('nav.cart')}
        >
          <span className="relative grid h-16 w-16 place-content-center rounded-full border-2 border-soot-900 bg-ketchup-600 text-white shadow-chunky-sm ring-4 ring-sun-50">
            <Icon d={Icons.bag} className="h-6 w-6" strokeWidth={2.5} />
            {itemCount > 0 && (
              <span className="absolute -end-1 -top-1 grid h-6 min-w-[24px] place-content-center rounded-full border-2 border-soot-900 bg-sun-400 px-1 text-[11px] font-black text-soot-900">{itemCount}</span>
            )}
          </span>
          <span className="mt-0.5 text-[10px] font-black uppercase tracking-wide text-soot-900">{t('nav.cart')}</span>
        </button>

        {tabs.slice(2).map((tab) => <TabLink key={tab.to} {...tab} />)}
      </div>
    </nav>
  );
}

function TabLink({ to, label, icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-1 py-3 text-[10px] font-black uppercase tracking-wide transition ${isActive ? 'text-ketchup-600' : 'text-soot-700 hover:text-soot-900'}`
      }
    >
      {({ isActive }) => (
        <>
          <span className={`grid h-8 w-8 place-content-center rounded-full border-2 transition ${isActive ? 'border-soot-900 bg-sun-300' : 'border-transparent'}`}>
            <Icon d={icon} className="h-4 w-4" strokeWidth={2.5} />
          </span>
          {label}
        </>
      )}
    </NavLink>
  );
}
